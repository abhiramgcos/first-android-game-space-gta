import{a as cl}from"./chunk-KQMNUNOG.js";import{a as Ki,b as sl,c as Gr,d as kr,k as ha,l as ma,p as ll}from"./chunk-FEOBYYVQ.js";import{Ad as zi,Ao as da,Ba as er,Bo as rl,Cd as $s,Dd as Wi,Dm as So,Do as pa,El as Hr,Fd as et,Go as rr,Hc as Qs,He as Ui,Ho as no,Ii as un,Je as la,Ke as bn,Le as Oi,Md as pi,Mr as sr,Nk as Ja,Ok as Go,Qa as tr,Sk as co,Tk as il,Uk as Fr,Vd as Xi,Wo as ar,Xd as lo,Xl as Br,Xn as ol,Xo as al,Y as Ys,Z as Ks,_ as js,aa as qa,ac as nr,af as or,ba as Ya,be as Pr,bi as Sn,bl as mi,ca as Ka,cf as Lr,cg as el,ck as fa,cp as Yi,da as ja,df as Mi,ea as Za,ee as Ni,ef as Ir,fa as Qa,fe as Tn,ff as ca,fi as Nr,fl as gi,ga as $a,ie as ir,j as Xs,jd as to,jf as qi,jg as tl,ji as fn,kd as Dn,ke as xo,ko as es,l as qs,la as Zs,ld as ie,le as Js,lf as Nn,lk as ua,md as jt,mk as ri,n as Wa,ni as nl,o as di,oa as $o,ok as Ur,q as Xa,qf as hi,r as In,tf as Dr,wa as Jo,wk as Or,xp as ko,yk as Bo,za as Cr,zd as Ci}from"./chunk-5PMHWPC6.js";function Fi(n){let t=n>>>0;return function(){t=t+1831565813|0;let l=Math.imul(t^t>>>15,1|t);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}var Zp=(n,t,o)=>t+Math.floor(n()*(o-t+1));function ul(n,t){let o=0;for(let s=0;s<t.length;s++)o+=t[s][1];let l=n()*o;for(let s=0;s<t.length;s++)if(l-=t[s][1],l<=0)return t[s][0];return t[t.length-1][0]}function Vr(n){let t=2166136261;for(let o=0;o<n.length;o++)t^=n.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function Qp(){let n=new Map,t=0,o=[];function l(s,f){if(t>0){o.push(s,f);return}let r=n.get(s);if(!r)return;let c=r.indexOf(f);c>=0&&r.splice(c,1)}return{on(s,f){let r=n.get(s);return r||(r=[],n.set(s,r)),r.push(f),()=>l(s,f)},off:l,emit(s,f){let r=n.get(s);if(!(!r||r.length===0)){t++;try{for(let c=0;c<r.length;c++)r[c](f)}finally{if(t--,t===0&&o.length){for(let c=0;c<o.length;c+=2)l(o[c],o[c+1]);o.length=0}}}},clear(){n.clear()}}}var Gt=(n,t,o)=>n<t?t:n>o?o:n;var ji=(n,t,o,l)=>n+(t-n)*(1-Math.exp(-o*l)),ts=(n,t,o)=>{let l=Gt((o-n)/(t-n),0,1);return l*l*(3-2*l)},fl=Math.PI*2;function ns(n){return n=(n+Math.PI)%fl,n<0&&(n+=fl),n-Math.PI}function $p(n,t){let o=n.length-1,l=n[t];return t!==o&&(n[t]=n[o]),n.length=o,l}function ga(n,t,o,l,s){let f=t.x-n.x,r=t.y-n.y,c=t.z-n.z,m=o.x*o.x+o.y*o.y+o.z*o.z-l*l,i=2*(f*o.x+r*o.y+c*o.z),T=f*f+r*r+c*c,E=-1;if(Math.abs(m)<1e-6)Math.abs(i)>1e-6&&(E=-T/i);else{let a=i*i-4*m*T;if(a>=0){let y=Math.sqrt(a),w=(-i-y)/(2*m),Z=(-i+y)/(2*m);E=Math.min(w,Z),E<0&&(E=Math.max(w,Z))}}return E<0?(s.x=t.x,s.y=t.y,s.z=t.z,-1):(s.x=t.x+o.x*E,s.y=t.y+o.y*E,s.z=t.z+o.z*E,E)}function Vo(n,t,o){let l=t.x-n.x,s=t.y-n.y,f=t.z-n.z,r=o.x-n.x,c=o.y-n.y,m=o.z-n.z,i=l*l+s*s+f*f,T=i>0?(r*l+c*s+m*f)/i:0;T=T<0?0:T>1?1:T;let E=n.x+l*T-o.x,a=n.y+s*T-o.y,y=n.z+f*T-o.z;return E*E+a*a+y*y}function dl(n){let t=new Map,o=1/n,l=0,s=(f,r,c)=>f*73856093^r*19349663^c*83492791|0;return{insert(f){let r=f.radius,c=f.position,m=Math.floor((c.x-r)*o),i=Math.floor((c.x+r)*o),T=Math.floor((c.y-r)*o),E=Math.floor((c.y+r)*o),a=Math.floor((c.z-r)*o),y=Math.floor((c.z+r)*o);for(let w=m;w<=i;w++)for(let Z=T;Z<=E;Z++)for(let O=a;O<=y;O++){let Q=s(w,Z,O),Y=t.get(Q);Y||(Y=[],t.set(Q,Y)),Y.push(f)}f._hs=0},query(f,r,c){l++,c.length=0;let m=Math.floor((f.x-r)*o),i=Math.floor((f.x+r)*o),T=Math.floor((f.y-r)*o),E=Math.floor((f.y+r)*o),a=Math.floor((f.z-r)*o),y=Math.floor((f.z+r)*o);for(let w=m;w<=i;w++)for(let Z=T;Z<=E;Z++)for(let O=a;O<=y;O++){let Q=t.get(s(w,Z,O));if(Q)for(let Y=0;Y<Q.length;Y++){let oe=Q[Y];oe._hs!==l&&(oe._hs=l,c.push(oe))}}return c.length},remove(f){for(let r of t.values()){let c=r.indexOf(f);c>=0&&r.splice(c,1)}},clear(){t.clear()}}}var pl=.9,hl=40,Uc=22,_a=(n,t,o)=>n<t?t:n>o?o:n;function th(n){let t=ll(),o=null,l=!1,s=null,f=null,r=null,c=null,m=null,i=null,T=new Float64Array(hl);function E(S,d){let M=o.createGain();return M.gain.value=S,d&&M.connect(d),M}function a(S,d,M,C){let W=o.createBiquadFilter();return W.type=S,W.frequency.value=d,W.Q.value=M||.7,C&&W.connect(C),W}function y(S,d,M,C,W,re,Fe){let rt=o.createOscillator();return rt.type=S,rt.frequency.setValueAtTime(d,C),M!==d&&rt.frequency.exponentialRampToValueAtTime(Math.max(1,M),C+(Fe||W)),rt.connect(re),rt.start(C),rt.stop(C+W+.03),rt}function w(S,d,M,C,W){let re=o.createBufferSource();return re.buffer=S,re.loop=!0,W&&W!==1&&(re.playbackRate.value=W),re.connect(C),re.start(d,Math.random()*(S.duration-.05)),re.stop(d+M+.03),re}function Z(S,d,M,C,W){let re=S.gain;return re.setValueAtTime(1e-4,d),re.exponentialRampToValueAtTime(Math.max(2e-4,C),d+M),re.exponentialRampToValueAtTime(1e-4,d+W),S}function O(S,d,M,C,W){return Z(E(1e-4,W),S,d,M,C)}function Q(S,d,M){let C=O(S,.003,.16,.13,a("lowpass",5200,.8,M));return y("square",1650*d,260*d,S,.13,C,.11),y("sine",900*d,170*d,S,.12,O(S,.003,.13,.12,M),.1),w(m,S,.03,O(S,.001,.07,.03,a("highpass",3200,.7,M))),.14}function Y(S,d,M){let C=a("lowpass",2600*d,4,M);C.frequency.setValueAtTime(2600*d,S),C.frequency.exponentialRampToValueAtTime(500*d,S+.18);let W=O(S,.004,.16,.19,C);return y("sawtooth",620*d,125*d,S,.19,W,.17),y("sawtooth",640*d,131*d,S,.19,W,.17),.2}function oe(S,d,M){let C=a("bandpass",300*d,1.2,M);return C.frequency.setValueAtTime(300*d,S),C.frequency.exponentialRampToValueAtTime(2600*d,S+.22),C.frequency.exponentialRampToValueAtTime(800*d,S+.7),w(m,S,.72,O(S,.04,.42,.72,C)),y("sawtooth",95*d,50*d,S,.55,O(S,.01,.12,.55,a("lowpass",320,.8,M))),.75}function Ae(S,d,M){return y("square",1900*d,1900*d,S,.035,O(S,.002,.07,.035,a("highpass",800,.7,M))),.04}function nt(S,d,M){return y("square",880*d,880*d,S,.09,O(S,.003,.1,.09,a("lowpass",3500,.7,M))),y("square",1320*d,1320*d,S+.11,.12,O(S+.11,.003,.1,.12,a("lowpass",3800,.7,M))),.25}function Ge(S,d,M){let C=a("lowpass",3200*d,.7,M);return C.frequency.setValueAtTime(3200*d,S),C.frequency.exponentialRampToValueAtTime(260*d,S+.55),w(m,S,.7,O(S,.004,.5,.7,C)),y("sine",140*d,42*d,S,.32,O(S,.004,.5,.32,M),.25),w(m,S,.16,O(S,.002,.12,.16,a("highpass",2e3,.7,M))),.72}function je(S,d,M){y("sine",85*d,26*d,S,1.25,O(S,.006,.75,1.25,M),.9);let C=a("lowpass",1400*d,.8,M);C.frequency.setValueAtTime(1400*d,S),C.frequency.exponentialRampToValueAtTime(85*d,S+1.7),w(i,S,2.6,O(S,.008,.8,2.6,C)),w(m,S,.28,O(S,.002,.26,.28,a("highpass",1500,.7,M)));let W=a("lowpass",2200*d,.7,M);return W.frequency.setValueAtTime(2200*d,S),W.frequency.exponentialRampToValueAtTime(180*d,S+.9),w(m,S,.9,O(S,.005,.3,.9,W)),2.65}function De(S,d,M){return y("square",240*d,90*d,S,.11,O(S,.002,.16,.11,a("lowpass",2400,.7,M)),.1),w(m,S,.07,O(S,.001,.24,.07,a("bandpass",2500*d,2,M))),y("triangle",1250*d,760*d,S,.13,O(S,.002,.06,.13,M)),.14}function Vt(S,d,M){let C=O(S,.004,.09,.42,M);return y("sine",1046*d,1046*d,S,.42,C),y("sine",1571*d,1571*d,S,.42,C),y("sine",2353*d,2353*d,S,.38,O(S,.004,.06,.38,M)),y("sine",720*d,340*d,S,.3,O(S,.003,.09,.3,M)),w(m,S,.22,O(S,.003,.09,.22,a("bandpass",6200,3,M))),.45}function At(S,d,M){let C=[784,1175,1568];for(let W=0;W<3;W++){let re=S+W*.06;y("triangle",C[W]*d,C[W]*d,re,.13,O(re,.004,.14,.13,M))}return .27}function Nt(S,d,M){let C=[523.3,659.3,784,1046.5,1318.5];for(let W=0;W<5;W++){let re=S+W*.07,Fe=W===4?.6:.32;y("triangle",C[W]*d,C[W]*d,re,Fe,O(re,.005,.12,Fe,M)),y("sine",C[W]*2*d,C[W]*2*d,re,Fe*.8,O(re,.005,.04,Fe*.8,M))}return .95}function at(S,d,M){let C=a("lowpass",400,2,M);C.frequency.setValueAtTime(400,S),C.frequency.exponentialRampToValueAtTime(4200,S+.45),y("sawtooth",120*d,980*d,S,.6,O(S,.01,.18,.6,C),.45);let W=a("bandpass",500,1.4,M);return W.frequency.setValueAtTime(500*d,S),W.frequency.exponentialRampToValueAtTime(3200*d,S+.45),w(m,S,.6,O(S,.02,.17,.6,W)),.62}function Ze(S,d,M){return y("sine",220*d,520*d,S,.22,O(S,.005,.17,.22,M),.15),w(m,S,.16,O(S,.004,.2,.16,a("lowpass",1200*d,.7,M))),.24}function yt(S,d,M,C){let W=C>.6?C:2.4,re=W*.8,Fe=a("lowpass",300,6,M);Fe.frequency.setValueAtTime(300,S),Fe.frequency.exponentialRampToValueAtTime(6e3,S+re);let rt=E(1e-4,Fe);rt.gain.setValueAtTime(1e-4,S),rt.gain.exponentialRampToValueAtTime(.16,S+re),rt.gain.exponentialRampToValueAtTime(1e-4,S+W),y("sawtooth",70*d,1100*d,S,W,rt,re),y("sawtooth",70.7*d,1112*d,S,W,rt,re);let lt=a("bandpass",400,2,M);lt.frequency.setValueAtTime(400*d,S),lt.frequency.exponentialRampToValueAtTime(5e3*d,S+re);let Ne=E(1e-4,lt);Ne.gain.setValueAtTime(1e-4,S),Ne.gain.exponentialRampToValueAtTime(.24,S+re),Ne.gain.exponentialRampToValueAtTime(1e-4,S+W),w(m,S,W,Ne);let ze=S+re*.98,gt=a("lowpass",8e3,.7,M);return gt.frequency.setValueAtTime(8e3,ze),gt.frequency.exponentialRampToValueAtTime(200,ze+.9),w(m,ze,.95,O(ze,.02,.5,.95,gt)),y("sine",120*d,30*d,ze,.85,O(ze,.01,.6,.85,M),.8),re+1}function _e(S,d,M,C){let W=C>.4?C:1.9,re=W*.5,Fe=E(1,M),rt=o.createOscillator();rt.type="sine",rt.frequency.value=9;let lt=E(.28,Fe.gain);rt.connect(lt),rt.start(S),rt.stop(S+W+.05);let Ne=a("lowpass",250*d,1,Fe);Ne.frequency.setValueAtTime(250*d,S),Ne.frequency.exponentialRampToValueAtTime(1600*d,S+re),Ne.frequency.exponentialRampToValueAtTime(300*d,S+W);let ze=E(1e-4,Ne);ze.gain.setValueAtTime(1e-4,S),ze.gain.exponentialRampToValueAtTime(.6,S+re),ze.gain.exponentialRampToValueAtTime(1e-4,S+W),w(i,S,W,ze);let gt=a("bandpass",900*d,.7,Fe),b=E(1e-4,gt);b.gain.setValueAtTime(1e-4,S),b.gain.exponentialRampToValueAtTime(.16,S+re),b.gain.exponentialRampToValueAtTime(1e-4,S+W),w(m,S,W,b);let Ht=E(1e-4,M);return Ht.gain.setValueAtTime(1e-4,S),Ht.gain.exponentialRampToValueAtTime(.12,S+re),Ht.gain.exponentialRampToValueAtTime(1e-4,S+W),y("sine",50*d,50*d,S,W,Ht),W+.05}function ht(S,d,M){let C=a("lowpass",3e3,.7,M);return y("square",880*d,880*d,S,.12,O(S,.005,.11,.12,C)),y("square",660*d,660*d,S+.18,.14,O(S+.18,.005,.11,.14,C)),.35}function Wt(S,d,M){return y("triangle",1400*d,700*d,S,.03,O(S,.001,.13,.03,M)),.035}let en={laser:{fn:Q,gap:.045,max:6,pri:0},enemyLaser:{fn:Y,gap:.08,max:5,pri:0},missile:{fn:oe,gap:.12,max:3,pri:1},lock:{fn:Ae,gap:.09,max:2,pri:0},locked:{fn:nt,gap:.3,max:1,pri:1},explosionS:{fn:Ge,gap:.06,max:5,pri:1},explosionL:{fn:je,gap:.15,max:3,pri:2},hit:{fn:De,gap:.05,max:4,pri:0},shieldHit:{fn:Vt,gap:.08,max:2,pri:1},pickup:{fn:At,gap:.06,max:3,pri:1},upgrade:{fn:Nt,gap:.3,max:1,pri:2},jumpPad:{fn:at,gap:.3,max:1,pri:2},jump:{fn:Ze,gap:.15,max:2,pri:1},warp:{fn:yt,gap:1,max:1,pri:2},reentry:{fn:_e,gap:1,max:1,pri:2},alarm:{fn:ht,gap:.6,max:1,pri:2},click:{fn:Wt,gap:.03,max:2,pri:2}};for(let S in en)en[S].last=-1e9,en[S].ends=new Float64Array(en[S].max);function F(S){let d=0;for(let M=0;M<hl;M++)T[M]>S&&d++;return d}function V(S,d){let M=0;for(let C=1;C<S.length;C++)S[C]<S[M]&&(M=C);S[M]=d}function he(S,d){let M=en[S];if(!M||!l||t.muted||o.state!=="running")return!1;let C=o.currentTime;if(C-M.last<M.gap)return!1;let W=0;for(let Ne=0;Ne<M.ends.length;Ne++)M.ends[Ne]>C&&W++;if(W>=M.max||F(C)>=Uc+M.pri*4)return!1;let re=1,Fe=1,rt=0,lt=0;if(d&&(typeof d.volume=="number"&&(re=_a(d.volume,0,2)),d.pitch>0&&(Fe=_a(d.pitch,.25,4)),typeof d.pan=="number"&&d.pan===d.pan&&(rt=_a(d.pan,-1,1)),d.duration>0&&(lt=Math.min(d.duration,8))),re<.01)return!1;M.last=C;try{let Ne=E(re,f);if(rt!==0&&o.createStereoPanner){let gt=o.createStereoPanner();gt.pan.value=rt,gt.connect(Ne),Ne=gt}let ze=M.fn(C+.005,Fe,Ne,lt);return V(M.ends,C+ze),V(T,C+ze),!0}catch{return!1}}let L=null,Ee={on:!1,th:0,boost:!1,set:!1},xe={on:!1,th:-1,boost:!1,t:-1};function St(){let S=o.currentTime,d=E(0,r),M=a("lowpass",300,2.5,d),C=o.createOscillator();C.type="sawtooth",C.frequency.value=45;let W=o.createOscillator();W.type="sawtooth",W.frequency.value=45.6,C.connect(M),W.connect(M);let re=o.createOscillator();re.type="sine",re.frequency.value=22.5,re.connect(E(.7,d));let Fe=o.createOscillator();Fe.type="sine",Fe.frequency.value=6.3;let rt=E(1.2,null);Fe.connect(rt),rt.connect(C.frequency),rt.connect(W.frequency);let lt=E(0,d),Ne=a("bandpass",900,.9,lt),ze=o.createBufferSource();ze.buffer=m,ze.loop=!0,ze.connect(Ne);let gt=E(0,d),b=a("bandpass",1800,1.5,gt),Ht=o.createOscillator();Ht.type="square",Ht.frequency.value=180,Ht.connect(b);let Ft=E(0,d),an=a("highpass",400,.7,a("lowpass",3e3,.7,Ft)),mn=o.createBufferSource();mn.buffer=m,mn.loop=!0,mn.playbackRate.value=.8,mn.connect(an);for(let yn of[C,W,re,Fe,Ht])yn.start(S);ze.start(S,.3),mn.start(S,1.1),L={out:d,lp:M,o1:C,o2:W,sub:re,hissG:lt,hissF:Ne,bG:gt,bo:Ht,rG:Ft}}function Se(S,d,M){let C=_a(+d||0,0,1),W=!!M;if(Ee.on=!!S,Ee.th=C,Ee.boost=W,Ee.set=!0,!l)return;L||St();let re=o.currentTime;if(xe.on===Ee.on&&xe.boost===W&&Math.abs(xe.th-C)<.03&&re-xe.t<.5)return;xe.on=Ee.on,xe.boost=W,xe.th=C,xe.t=re;let Fe=.12;if(!S){L.out.gain.setTargetAtTime(0,re,.15),L.bG.gain.setTargetAtTime(0,re,.1),L.rG.gain.setTargetAtTime(0,re,.1);return}let rt=42+50*C+(W?16:0);L.o1.frequency.setTargetAtTime(rt,re,Fe),L.o2.frequency.setTargetAtTime(rt*1.007+.6,re,Fe),L.sub.frequency.setTargetAtTime(rt*.5,re,Fe),L.lp.frequency.setTargetAtTime(220+900*C+(W?1400:0),re,Fe),L.out.gain.setTargetAtTime(.085+.05*C+(W?.02:0),re,.2),L.hissG.gain.setTargetAtTime(.012+.035*C+(W?.02:0),re,Fe),L.hissF.frequency.setTargetAtTime(700+1600*C,re,Fe),L.bo.frequency.setTargetAtTime(rt*4,re,Fe),L.bG.gain.setTargetAtTime(W?.03:0,re,.08),L.rG.gain.setTargetAtTime(W?.05:0,re,.08)}let Pt={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},ot=null,Me=null,Qe=!1;function ct(S){let d=o.currentTime,M={id:S,out:E(0,c),srcs:[]},C=M.out,W=Ne=>(M.srcs.push(Ne),Ne),re=(Ne,ze,gt)=>{let b=o.createBufferSource();return b.buffer=Ne,b.loop=!0,ze&&(b.playbackRate.value=ze),b.connect(gt),b.start(d,Math.random()*(Ne.duration-.1)),W(b)},Fe=(Ne,ze,gt,b)=>{let Ht=o.createOscillator();Ht.type=b||"sine",Ht.frequency.value=Ne;let Ft=E(ze,null);return Ht.connect(Ft),Ft.connect(gt),Ht.start(d),W(Ht)},rt=(Ne,ze,gt)=>{let b=o.createOscillator();b.type="sine",b.frequency.value=Ne;let Ht=E(ze,gt);return b.connect(Ht),b.start(d),W(b),Ht},lt=.5;switch(S){case"desert":{let Ne=E(.5,C);Fe(.09,.3,Ne.gain);let ze=a("bandpass",520,.8,Ne);Fe(.13,260,ze.frequency),re(m,.7,a("lowpass",1400,.7,ze)),re(i,1,a("lowpass",250,.7,E(.25,C))),lt=.55;break}case"ice":{let Ne=a("bandpass",680,10,E(1.3,C));Fe(.21,300,Ne.frequency);let ze=a("bandpass",1150,14,E(1,C));Fe(.16,380,ze.frequency),re(m,1,Ne),re(m,.9,ze),re(m,.6,a("lowpass",380,.7,E(.3,C))),lt=.5;break}case"lava":{let Ne=E(.9,C);Fe(.33,.35,Ne.gain),re(i,1,a("lowpass",120,.9,Ne)),rt(38,.06,C);let ze=E(.03,C);Fe(6.5,.03,ze.gain,"square"),re(m,1,a("bandpass",1800,1.5,ze)),lt=.6;break}case"jungle":{let Ne=E(.6,C);Fe(.27,.4,Ne.gain);let ze=E(.12,Ne);Fe(24,.12,ze.gain,"square"),re(m,1,a("bandpass",4700,7,ze));let gt=E(.5,C);Fe(.19,.35,gt.gain);let b=E(.1,gt);Fe(31,.1,b.gain,"square"),re(m,.95,a("bandpass",3300,9,b)),rt(110,.03,C),rt(164.8,.02,C),re(i,1,a("lowpass",500,.7,E(.25,C))),lt=.5;break}case"ocean":{let Ne=E(.55,C);Fe(.11,.45,Ne.gain);let ze=a("lowpass",650,.7,Ne);Fe(.11,250,ze.frequency),re(m,1,ze);let gt=E(.06,C);Fe(.11,.05,gt.gain),re(m,1.1,a("highpass",2500,.7,gt)),re(i,1,a("lowpass",200,.7,E(.4,C))),lt=.6;break}case"crystal":{let Ne=[1318.5,1760,2637,3520];for(let gt=0;gt<4;gt++){let b=rt(Ne[gt],.012,C);Fe(.3+gt*.19,.012,b.gain)}let ze=E(.05,C);Fe(.23,.04,ze.gain),re(m,1,a("bandpass",6500,3,ze)),rt(220,.02,C),lt=.55;break}default:{let Ne=E(.5,C);Fe(.07,.2,Ne.gain),re(i,1,a("lowpass",180,.7,Ne));let ze=rt(55,.05,C);Fe(.05,.02,ze.gain),rt(82.5,.025,C),lt=.45}}return C.gain.setValueAtTime(0,d),C.gain.linearRampToValueAtTime(lt,d+1.5),M}function st(S){let d=o.currentTime,M=S.out.gain;M.cancelAndHoldAtTime?M.cancelAndHoldAtTime(d):M.cancelScheduledValues(d),M.setTargetAtTime(0,d,.35);for(let W=0;W<S.srcs.length;W++)try{S.srcs[W].stop(d+2)}catch{}let C=S.out;S.srcs.length&&(S.srcs[0].onended=()=>{try{C.disconnect()}catch{}})}function bt(S){let d=S&&Pt[S]?S:S?"desert":"space";Me=d,Qe=!0,l&&(ot&&ot.id===d||(ot&&st(ot),ot=ct(d)))}function qe(S,d){let M=Math.max(1,Math.floor(o.sampleRate*S)),C=o.createBuffer(1,M,o.sampleRate),W=C.getChannelData(0);if(d==="brown"){let Fe=0,rt=0;for(let Ne=0;Ne<M;Ne++){Fe=(Fe+.02*(Math.random()*2-1))/1.02,W[Ne]=Fe;let ze=Fe<0?-Fe:Fe;ze>rt&&(rt=ze)}let lt=rt>0?.9/rt:1;for(let Ne=0;Ne<M;Ne++)W[Ne]*=lt}else for(let Fe=0;Fe<M;Fe++)W[Fe]=Math.random()*2-1;let re=Math.min(M>>3,Math.floor(o.sampleRate*.02));for(let Fe=0;Fe<re;Fe++){let rt=Fe/re;W[M-re+Fe]=W[M-re+Fe]*(1-rt)+W[Fe]*rt}return C}function Et(){s=E(t.muted?0:pl,o.destination);let S=s;if(o.createDynamicsCompressor){let d=o.createDynamicsCompressor();d.threshold.value=-2,d.knee.value=0,d.ratio.value=20,d.attack.value=.002,d.release.value=.12,d.connect(s);let M=o.createDynamicsCompressor();M.threshold.value=-16,M.knee.value=10,M.ratio.value=3.5,M.attack.value=.004,M.release.value=.25,M.connect(d),S=M}f=E(.8,S),r=E(1,S),c=E(.5,S),m=qe(2,"white"),i=qe(3,"brown"),l=!0}let G=!1;function Ce(){if(G||typeof window>"u"||!window.addEventListener)return;G=!0;let S=()=>{o&&o.state==="suspended"&&!ye&&o.resume(),(!o||o.state==="running")&&(G=!1,window.removeEventListener("pointerdown",S,!0),window.removeEventListener("touchend",S,!0),window.removeEventListener("keydown",S,!0))};window.addEventListener("pointerdown",S,!0),window.addEventListener("touchend",S,!0),window.addEventListener("keydown",S,!0)}let ye=!1;function Pe(){if(ye=!1,t.init(),!l){if(o=t.ctx,!o)return;try{Et()}catch{l=!1,o=null;return}}o.state!=="running"&&Ce(),Qe&&bt(Me==="space"?null:Me),Ee.set&&(xe.t=-1,Se(Ee.on,Ee.th,Ee.boost))}function ke(){let S=t.toggleMute();return s&&s.gain.setTargetAtTime(S?0:pl,o.currentTime,.02),S}function Te(){ye=!0,t.suspend()}return{init:Pe,play:he,engine:Se,ambience:bt,toggleMute:ke,suspend:Te,get muted(){return t.muted},get ready(){return l},get context(){return o},get voices(){return l?F(o.currentTime):0},names:Object.keys(en)}}var ml=new Ci,va=new ie,Oc=new Dn,Ea=new Ci().makeScale(0,0,0),ai=class{constructor(t,o,l,s={}){this.capacity=l,this.mesh=new Js(t,o,l),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Qs),this.free_=new Int32Array(l),this.freeCount=l;for(let f=0;f<l;f++)this.free_[f]=l-1-f,this.mesh.setMatrixAt(f,Ea);if(this.live=0,s.colors){let f=new et(1,1,1);for(let r=0;r<l;r++)this.mesh.setColorAt(r,f)}this.dirtyM=!0,this.dirtyC=!!s.colors,s.parent&&s.parent.add(this.mesh),s.name&&(this.mesh.name=s.name)}alloc(){return this.freeCount===0?-1:(this.live++,this.free_[--this.freeCount])}free(t){t<0||(this.mesh.setMatrixAt(t,Ea),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0)}setTransform(t,o,l,s){typeof s=="number"?va.set(s,s,s):s?va.set(s.x,s.y,s.z):va.set(1,1,1),ml.compose(o,l||Oc.identity(),va),this.mesh.setMatrixAt(t,ml),this.dirtyM=!0}setMatrix(t,o){this.mesh.setMatrixAt(t,o),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,Ea),this.dirtyM=!0}setColor(t,o){this.mesh.setColorAt(t,o),this.dirtyC=!0}commit(){this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,Ea),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var rn=768,Kn=256,vn=160,Un=48,gl=72,Fc=180,Sa=Math.PI*2,zr=795548221;function si(){zr=zr+1831565813|0;let n=Math.imul(zr^zr>>>15,1|zr);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}var Rt=(n,t)=>n+(t-n)*si(),zn=0,Wn=0,Xn=0;function Ti(){let n=si()*2-1,t=si()*Sa,o=Math.sqrt(1-n*n);zn=o*Math.cos(t),Wn=o*Math.sin(t),Xn=n}function El(n,t){let o=new Float32Array(t*3);for(let l=0;l<t;l++){let s=l/(t-1),f=0;for(;f<n.length-2&&n[f+1][0]<s;)f++;let r=n[f],c=n[f+1],m=Math.min(1,Math.max(0,(s-r[0])/(c[0]-r[0])));for(let i=1;i<=3;i++)o[l*3+i-1]=r[i]+(c[i]-r[i])*m}return o}var os=64,Hc=El([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],os),Bc=El([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],os);function Gc(){let n=new Mi(1,1),t=n.getAttribute("position"),o=new Map,l=[],s=[];for(let r=0;r<t.count;r++){let c=t.getX(r),m=t.getY(r),i=t.getZ(r),T=Math.round(c*1e4)+","+Math.round(m*1e4)+","+Math.round(i*1e4),E=o.get(T);E===void 0&&(E=l.length/3,o.set(T,E),l.push(c,m,i)),s.push(E)}n.dispose();let f=new lo;return f.setAttribute("position",new Xi(l,3)),f.setAttribute("normal",new Xi(l.slice(),3)),f.setIndex(s),f}function kc(){let n=new Mi(1,0),t=n.getAttribute("position");for(let o=0;o<t.count;o++){let l=t.getX(o),s=t.getY(o),f=t.getZ(o),r=Math.sin(l*12.9898+s*78.233+f*37.719)*43758.5453,c=.62+.5*(r-Math.floor(r));t.setXYZ(o,l*c,s*c*.62,f*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function Vc(){let t=[.3,.84,.95,1],o=[0,.35,1,0],l=[],s=[],f=[];for(let c=0;c<t.length;c++)for(let m=0;m<48;m++){let i=m/48*Sa;l.push(Math.cos(i)*t[c],Math.sin(i)*t[c],0),s.push(o[c],o[c],o[c])}for(let c=0;c<t.length-1;c++)for(let m=0;m<48;m++){let i=c*48+m,T=c*48+(m+1)%48,E=i+48,a=T+48;f.push(i,T,a,i,a,E)}let r=new lo;return r.setAttribute("position",new Xi(l,3)),r.setAttribute("color",new Xi(s,3)),r.setIndex(f),r}function zc(n){let t=new Uint8Array(n*n*4),o=Math.sqrt(3),l=3;for(let f=0;f<n;f++)for(let r=0;r<n;r++){let c=(r+.5)/n*o,m=(f+.5)/n*l,i=1e9,T=1e9;for(let y=-1;y<=3;y++)for(let w=-1;w<=2;w++){let Z=w*o+(y&1?o/2:0),O=y*1.5,Q=c-Z,Y=m-O,oe=Q*Q+Y*Y;oe<i?(T=i,i=oe):oe<T&&(T=oe)}let E=Math.max(0,1-(Math.sqrt(T)-Math.sqrt(i))/.26),a=(f*n+r)*4;t[a]=t[a+1]=t[a+2]=Math.round(255*E*E),t[a+3]=255}let s=new ir(t,n,n,tr,er);return s.colorSpace=nr,s.wrapS=s.wrapT=$o,s.magFilter=Jo,s.minFilter=Cr,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Wc(){let n=new qi(1,40,12,0,Sa,0,Math.PI*.5);n.rotateX(-Math.PI/2);let t=n.getAttribute("position"),o=n.getIndex(),l=t.count,s=gl+Fc,f=l+s*4,r=new Float32Array(f*3),c=new Float32Array(f*4),m=new Float32Array(f*4);r.set(t.array.subarray(0,l*3));let i=[];for(let E=0;E<o.count;E++)i.push(o.getX(E));for(let E=0;E<s;E++){let a=E>=gl,y=si()*Sa,w=a?2+26*Math.sqrt(si()):2.6+7*si(),Z=si(),O=.6+.8*si(),Q=si();for(let oe=0;oe<4;oe++){let Ae=l+E*4+oe;r[Ae*3+2]=-1,c[Ae*4]=y,c[Ae*4+1]=w,c[Ae*4+2]=Z,c[Ae*4+3]=O,m[Ae*4]=oe===0||oe===3?-1:1,m[Ae*4+1]=oe>=2?1:0,m[Ae*4+2]=a?2:1,m[Ae*4+3]=Q}let Y=l+E*4;i.push(Y,Y+1,Y+2,Y,Y+2,Y+3)}n.dispose();let T=new lo;return T.setAttribute("position",new pi(r,3)),T.setAttribute("aA",new pi(c,4)),T.setAttribute("aB",new pi(m,4)),T.setIndex(i),T}function _l(n,t,o,l,s,f,r,c,m,i){let T=0,E=1,a=0;(r>.9||r<-.9)&&(T=1,E=0);let y=E*c-a*r,w=a*f-T*c,Z=T*r-E*f,O=1/Math.sqrt(y*y+w*w+Z*Z);y*=O,w*=O,Z*=O;let Q=r*Z-c*w,Y=c*y-f*Z,oe=f*w-r*y;n[t]=y*m,n[t+1]=w*m,n[t+2]=Z*m,n[t+3]=0,n[t+4]=Q*m,n[t+5]=Y*m,n[t+6]=oe*m,n[t+7]=0,n[t+8]=f*i,n[t+9]=r*i,n[t+10]=c*i,n[t+11]=0,n[t+12]=o,n[t+13]=l,n[t+14]=s,n[t+15]=1}function is(n,t,o,l,s,f){n[t]=f,n[t+1]=0,n[t+2]=0,n[t+3]=0,n[t+4]=0,n[t+5]=f,n[t+6]=0,n[t+7]=0,n[t+8]=0,n[t+9]=0,n[t+10]=f,n[t+11]=0,n[t+12]=o,n[t+13]=l,n[t+14]=s,n[t+15]=1}function vl(n,t,o){n.clearUpdateRanges(),n.addUpdateRange(0,Math.max(1,t)*o)}var pn=new ie,bi=new Dn,xa=new et;function ah(n){let t=n.scene,o=n.camera,l=n.isPhone?.75:1,s=new Wi;s.name="fx",t.add(s);let f=Gc(),r=new Ki({transparent:!0,depthWrite:!1,blending:In,fog:!1});r.colorNode=fn(Fr(Bo(co(ar,rr)),1.7));let c=new ai(f,r,rn,{colors:!0,parent:s,name:"fx-glow"});c.mesh.renderOrder=6;let m=new Ki({transparent:!0,depthWrite:!1});{let x=Bo(co(ar,rr)),D=gi(0,.9,x),ne=sr.r.mul(al.y.mul(.28).add(.86)),ue=fn(1,.42,.12).mul(sr.r.mul(4));m.fragmentNode=nl(mi(fn(ne),ue,sr.b),sr.g.mul(D))}let i=new ai(f,m,Kn,{colors:!0,parent:s,name:"fx-smoke"});i.mesh.renderOrder=5;let T=new sl({flatShading:!0});T.emissiveNode=Ja(sr.sub(1),fn(0)).mul(1.5);let E=new ai(kc(),T,vn,{colors:!0,parent:s,name:"fx-debris"}),a=new Ki({vertexColors:!0,transparent:!0,depthWrite:!1,blending:In,side:di,fog:!1}),y=new ai(Vc(),a,Un,{colors:!0,parent:s,name:"fx-rings"});y.mesh.renderOrder=7;let w=un(0),Z=un(0),O=un(new ie(0,0,-1)),Q=un(new ie(1,0,0)),Y=un(new ie(0,1,0)),oe=un(new et(.45,1.5,3.2)),Ae=new Ki({transparent:!0,depthWrite:!1,blending:In,side:di,fog:!1}),nt=zc(128);{let x=da,D=co(x,O),ne=gi(.2,1,D),ue=Sn(1).sub(gi(0,.17,Bo(Sn(1).sub(D).sub(Z)))),Le=Nr(co(x,Q).mul(5/Math.sqrt(3)),co(x,Y).mul(5/3)),B=ko(nt,Le).r,de=Fr(Sn(1).sub(Bo(co(ar,rr))),2.5),le=ne.mul(ne).mul(B.mul(1.8).add(.28)).add(ue.mul(B.mul(.9).add(.55))).add(de.mul(.32));Ae.colorNode=fn(oe).mul(le.mul(w))}let Ge=new Tn(new qi(1,32,18),Ae);Ge.name="fx-shield",Ge.visible=!1,Ge.frustumCulled=!1,Ge.renderOrder=8,s.add(Ge);let je=un(0),De=un(0),Vt=un(0),At=un(0),Nt=un(1),at=un(0),Ze=un(0),yt=un(3),_e=un(2),ht=un(.05),Wt=un(.05),en=un(Math.max(3,(o.near||.3)*8)),F=un(new et(1.5,1.75,2.3)),V=new Ki({transparent:!0,depthWrite:!1,blending:In,side:di,fog:!1});{let x=So("aA","vec4"),D=So("aB","vec4"),ne=Go(.5,D.z),ue=Go(1.5,D.z),Le=mi(je,De,ue),B=ua(x.z.add(mi(at,Ze,ue).mul(x.w))),de=mi(mi(Sn(-60),Sn(-420),ue),mi(Sn(3),Sn(10),ue),B),le=mi(yt,_e,ue).mul(x.w.mul(.5).add(.5)),me=mi(ht,Wt,ue).mul(Go(.002,Le)).mul(D.x),ee=Ur(x.x),Ie=ri(x.x),Oe=fn(ee.mul(x.y).sub(Ie.mul(me)),Ie.mul(x.y).add(ee.mul(me)),de.sub(D.y.mul(le)));V.positionNode=mi(da.mul(en),Oe,ne);let Ve=Hr(B,"vFxProg"),K=Sn(1).sub(D.y),Ct=gi(0,.22,Ve).mul(Sn(1).sub(gi(.9,1,Ve))),zt=mi(fn(2.4,.85,.24),fn(3,2.2,1.2),D.w).mul(je),ln=mi(fn(.5,.95,3),fn(2.4,2.7,3.2),D.w).mul(De.mul(1.3)),Mn=mi(zt,ln,ue).mul(K.mul(K)).mul(Sn(1).sub(D.x.mul(D.x))).mul(Ct),Tt=da,mt=Tt.z.negate(),Ot=Sn(1).sub(mt),on=Or(Tt.y,Tt.x.add(1e-4)),Cn=ri(on.mul(7).add(At.mul(2.3))).mul(ri(on.mul(12).sub(At.mul(3.4)).add(Ot.mul(5)))).mul(.5).add(.5),jn=ri(Ot.mul(20).sub(At.mul(14)).add(on.mul(3))).mul(.5).add(.5),Zn=Hr(Cn,"vFxTong"),Qn=Hr(jn,"vFxFlow"),$n=Hr(Ja(mt,0),"vFxCos"),cn=gi(.35,1.3,ol.sub(.5).mul(2).length()),ui=mi(fn(1,.3,.06),fn(1.8,1.15,.55),Zn).mul(cn.mul(Zn.mul(Qn).mul(1.3).add(.4))).add(fn(.8,.42,.16).mul(Fr($n,6).mul(.3))).mul(je.mul(Nt)),Jn=fn(.4,.7,1.5).mul(Fr($n,14).mul(De.mul(De).mul(1.8).add(.1)).add(cn.mul(.25))).mul(De),Qo=ui.add(Jn).add(fn(F).mul(Vt));V.colorNode=mi(Qo,Mn,ne)}let he=new Tn(Wc(),V);he.name="fx-veil",he.frustumCulled=!1,he.visible=!1,he.renderOrder=20,o.add(he);let L=x=>new Float32Array(x),Ee=c.mesh.instanceMatrix.array,xe=c.mesh.instanceColor.array,St=new Int32Array(rn),Se=0,Pt=0,ot=L(rn),Me=L(rn),Qe=L(rn),ct=L(rn),st=L(rn),bt=L(rn),qe=L(rn),Et=L(rn),G=L(rn),Ce=L(rn),ye=L(rn),Pe=L(rn),ke=L(rn),Te=L(rn),S=L(rn),d=L(rn),M=L(rn),C=L(rn),W=L(rn),re=L(rn),Fe=L(rn),rt=L(rn),lt=L(rn),Ne=new Uint8Array(rn),ze=new Uint8Array(rn),gt=new Uint8Array(rn),b=i.mesh.instanceMatrix.array,Ht=i.mesh.instanceColor.array,Ft=new Int32Array(Kn),an=0,mn=0,yn=L(Kn),vi=L(Kn),ni=L(Kn),Ln=L(Kn),k=L(Kn),ge=L(Kn),Je=L(Kn),vt=L(Kn),ut=L(Kn),Xt=L(Kn),tn=L(Kn),P=L(Kn),X=L(Kn),fe=L(Kn),se=L(Kn),we=L(Kn),Ue=E.mesh.instanceMatrix.array,He=E.mesh.instanceColor.array,We=new Int32Array(vn),N=0,$=0,pe=L(vn),ae=L(vn),be=L(vn),ce=L(vn),A=L(vn),U=L(vn),J=L(vn),j=L(vn),te=L(vn),H=L(vn),I=L(vn),it=L(vn),ve=L(vn),tt=L(vn),dt=L(vn),wt=L(vn),Zt=L(vn),pt=L(vn),ft=L(vn),Lt=L(vn),It=L(vn),Dt=L(vn),Bt=L(vn),_t=y.mesh.instanceMatrix.array,nn=y.mesh.instanceColor.array,gn=new Int32Array(Un),wn=0,Vn=0,Gi=L(Un),Gn=L(Un),Ji=L(Un),go=L(Un),_o=L(Un),oo=L(Un),Po=L(Un),eo=L(Un),Lo=L(Un),Io=L(Un),vo=L(Un),Sr=L(Un),Ko=L(Un),Mr=L(Un),jo=L(Un),ia=L(Un),Tr=L(Un),br=L(Un),Rr=L(Un),qn=0,ro=0,ao=0,so=0,fi=!1,Do=0,Ri=0,No=0,Uo=0,Oo=0,Fo=-1,ii=0,Zo=!1,Ai=0,Ii=0,Di=0,Ei=1,yi=1,wi=1,e=!1,u={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function g(){let x=o.matrixWorld.elements;Do=x[12],Ri=x[13],No=x[14],Uo=-x[8],Oo=-x[9],Fo=-x[10];let D=Math.sqrt(Uo*Uo+Oo*Oo+Fo*Fo)||1;Uo/=D,Oo/=D,Fo/=D}function _(x,D){g();let ne=x.x-Do,ue=x.y-Ri,Le=x.z-No;ii=Math.sqrt(ne*ne+ue*ue+Le*Le),Zo=ne*Uo+ue*Oo+Le*Fo<-D}let p=(x,D,ne)=>x<=D?1:x>=ne?.25:1-.75*(x-D)/(ne-D);function h(x,D){Ai=Ii=Di=0;let ne=n.player;if(ne&&ne.position&&ne.velocity&&ne.alive!==!1){let Le=x.x-ne.position.x,B=x.y-ne.position.y,de=x.z-ne.position.z,le=(ne.radius||2.6)*2.5+D;if(Le*Le+B*B+de*de<le*le)return Ai=ne.velocity.x,Ii=ne.velocity.y,Di=ne.velocity.z,!0}let ue=n.enemies&&n.enemies.list;if(ue)for(let Le=0;Le<ue.length;Le++){let B=ue[Le];if(!B||!B.position||!B.velocity)continue;let de=x.x-B.position.x,le=x.y-B.position.y,me=x.z-B.position.z,ee=(B.radius||3)*1.6+D;if(de*de+le*le+me*me<ee*ee)return Ai=B.velocity.x,Ii=B.velocity.y,Di=B.velocity.z,!0}return!1}function v(x){if(e=!1,x==null||(typeof x=="number"?(xa.setHex(x),x=xa):typeof x=="string"&&(xa.set(x),x=xa),typeof x.r!="number"))return;let D=Math.max(x.r,x.g,x.b);D>0&&(Ei=x.r/D,yi=x.g/D,wi=x.b/D,e=!0)}function R(x,D,ne,ue,Le,B){let de=c.alloc();return de<0?-1:(St[Se++]=de,de>=Pt&&(Pt=de+1,c.mesh.count=Pt),c.mesh.visible=!0,ot[de]=x,Me[de]=D,Qe[de]=ne,ct[de]=0,st[de]=0,bt[de]=0,qe[de]=0,Et[de]=0,G[de]=0,Ce[de]=0,ye[de]=ue,Pe[de]=Le,ke[de]=B,Te[de]=0,S[de]=0,d[de]=1,M[de]=1,C[de]=1,W[de]=0,lt[de]=0,Ne[de]=0,ze[de]=0,gt[de]=1,de)}function z(x,D,ne,ue,Le,B,de){let le=i.alloc();if(le<0){if(!de||an===0)return-1;let me=0,ee=-1;for(let Ie=0;Ie<an;Ie++){let Oe=Ft[Ie],Ve=Je[Oe]/vt[Oe];Ve>me&&(me=Ve,ee=Ie)}if(ee<0)return-1;le=Ft[ee],i.hide(le)}else Ft[an++]=le,le>=mn&&(mn=le+1,i.mesh.count=mn);return i.mesh.visible=!0,yn[le]=x,vi[le]=D,ni[le]=ne,Ln[le]=0,k[le]=0,ge[le]=0,Je[le]=0,vt[le]=ue,ut[le]=Le,Xt[le]=B,tn[le]=.6,P[le]=0,X[le]=.14,fe[le]=.26,se[le]=.55,we[le]=0,le}function q(x,D,ne,ue,Le){let B=E.alloc();return B<0?-1:(We[N++]=B,B>=$&&($=B+1,E.mesh.count=$),E.mesh.visible=!0,pe[B]=x,ae[B]=D,be[B]=ne,ce[B]=0,A[B]=0,U[B]=0,J[B]=0,j[B]=0,te[B]=0,H[B]=1,I[B]=0,it[B]=0,ve[B]=0,tt[B]=0,dt[B]=ue,wt[B]=Le,Zt[B]=1,pt[B]=1,ft[B]=1,Lt[B]=.32,It[B]=.33,Dt[B]=.36,Bt[B]=0,B)}function Re(x,D,ne,ue,Le,B,de,le,me){let ee=y.alloc();if(ee<0)return-1;gn[wn++]=ee,ee>=Vn&&(Vn=ee+1,y.mesh.count=Vn),y.mesh.visible=!0,Gi[ee]=x,Gn[ee]=D,Ji[ee]=ne,Ko[ee]=0,Mr[ee]=ue,jo[ee]=Le,ia[ee]=B,Tr[ee]=2.4,br[ee]=1.6,Rr[ee]=1;let Ie=0,Oe=1,Ve=0;(le>.9||le<-.9)&&(Ie=1,Oe=0);let K=Oe*me-Ve*le,Ct=Ve*de-Ie*me,zt=Ie*le-Oe*de,ln=1/Math.sqrt(K*K+Ct*Ct+zt*zt);return K*=ln,Ct*=ln,zt*=ln,go[ee]=K,_o[ee]=Ct,oo[ee]=zt,Po[ee]=le*zt-me*Ct,eo[ee]=me*K-de*zt,Lo[ee]=de*Ct-le*K,Io[ee]=de,vo[ee]=le,Sr[ee]=me,ee}function Be(x,D,ne,ue,Le,B,de,le,me){let ee,Ie,Oe,Ve=n.world;if(fi&&Ve&&Ve.heightAt&&D-Ve.heightAt(x,ne)<ue*.6+3)ee=0,Ie=1,Oe=0;else{ee=Do-x,Ie=Ri-D,Oe=No-ne;let Ct=Math.sqrt(ee*ee+Ie*Ie+Oe*Oe)||1;Ti(),ee=ee/Ct+zn*.55,Ie=Ie/Ct+Wn*.55,Oe=Oe/Ct+Xn*.55;let zt=Math.sqrt(ee*ee+Ie*Ie+Oe*Oe)||1;ee/=zt,Ie/=zt,Oe/=zt}let K=Re(x,D,ne,Le,ue*.25,ue,ee,Ie,Oe);K<0||(Tr[K]=B,br[K]=de,Rr[K]=le,Ko[K]=-(me||0))}function Ke(x,D,ne){if(!x||(D=D>0?Math.min(D,40):1,_(x,0),ii>7e3))return;let ue=Math.sqrt(D),Le=3.2*Math.pow(D,.85),B=p(ii,220+30*D,2400)*l,de=.85+.15*ue;v(ne),h(x,Le);let le=Ai*.4,me=Ii*.4,ee=Di*.4,Ie=x.x,Oe=x.y,Ve=x.z,K=R(Ie,Oe,Ve,.14+.025*D,Le*.9,Le*1.6);K>=0&&(ze[K]=1,gt[K]=2,ct[K]=le,st[K]=me,bt[K]=ee,e?(d[K]=3.2+1.8*Ei,M[K]=3.2+1.8*yi,C[K]=3.2+1.8*wi):(d[K]=5,M[K]=4.5,C[K]=3.6)),K=R(Ie,Oe,Ve,.38*de,Le*.35,Le*.75),K>=0&&(Ne[K]=1,d[K]=1,ze[K]=1,ct[K]=le,st[K]=me,bt[K]=ee,Te[K]=2,S[K]=-.12);let Ct=Math.max(3,Math.round((5+3*ue)*Math.max(.5,B)));for(let Tt=0;Tt<Ct;Tt++){Ti();let mt=Le*.28*si(),Ot=Le*Rt(1.1,2.6);if(K=R(Ie+zn*mt,Oe+Wn*mt,Ve+Xn*mt,Rt(.5,.95)*de,Le*Rt(.22,.4),Le*Rt(.55,.95)),K<0)break;Ne[K]=1,d[K]=Rt(.45,.7),ze[K]=1,Te[K]=3.5,S[K]=-.15,ct[K]=zn*Ot+le,st[K]=Wn*Ot+me,bt[K]=Xn*Ot+ee,Ce[K]=-Rt(0,.05*ue)}if(e)for(let Tt=0;Tt<3;Tt++){Ti();let mt=Le*Rt(1.5,3);if(K=R(Ie,Oe,Ve,Rt(.3,.5)*de,Le*.3,Le*Rt(.7,1)),K<0)break;d[K]=Ei*2.6,M[K]=yi*2.6,C[K]=wi*2.6,ze[K]=1,gt[K]=2,Te[K]=4,ct[K]=zn*mt+le,st[K]=Wn*mt+me,bt[K]=Xn*mt+ee}let zt=Math.round((10+6*ue)*B);for(let Tt=0;Tt<zt;Tt++){Ti();let mt=Le*Rt(3,9)*Rt(.6,1.2);if(K=R(Ie,Oe,Ve,Rt(.5,1.3)*de,Rt(.1,.22)*(.7+.3*ue),.06),K<0)break;Ne[K]=2,d[K]=Rt(.7,1.2),Te[K]=1.2,S[K]=.55,W[K]=.03,ct[K]=zn*mt+le,st[K]=Wn*mt+me+(fi?mt*.25:0),bt[K]=Xn*mt+ee}let ln=Math.round((3+2*ue)*B*(fi?1:.6));for(let Tt=0;Tt<ln;Tt++){Ti();let mt=Le*.45*si(),Ot=z(Ie+zn*mt,Oe+Wn*mt,Ve+Xn*mt,Rt(1.8,3.2)*de*(fi?1:.6),Le*.35,Le*Rt(1.1,1.6),!0);if(Ot<0)break;let on=Le*Rt(.3,.8);Ln[Ot]=zn*on+le*.6,k[Ot]=Wn*on+me*.6,ge[Ot]=Xn*on+ee*.6,Je[Ot]=-Rt(.08,.28),tn[Ot]=1.2,P[Ot]=fi?1.4:0,X[Ot]=.1,fe[Ot]=Rt(.18,.28),se[Ot]=fi?.72:.42,we[Ot]=1}let Mn=D>=4?Math.floor(D/2.5):0;for(let Tt=0;Tt<Mn;Tt++){Ti();let mt=Le*Rt(.4,1.1),Ot=Ie+zn*mt,on=Oe+Wn*mt,Cn=Ve+Xn*mt,jn=Rt(.12,.9),Zn=Le*Rt(.35,.55);K=R(Ot,on,Cn,.12,Zn*.9,Zn*1.5),K>=0&&(Ce[K]=-jn,ze[K]=1,gt[K]=2,d[K]=5.5,M[K]=4.8,C[K]=3.8);for(let Qn=0;Qn<3;Qn++){Ti();let $n=Zn*Rt(1.2,2.4);if(K=R(Ot,on,Cn,Rt(.45,.8),Zn*.3,Zn*Rt(.6,1)),K<0)break;Ne[K]=1,d[K]=Rt(.55,.8),ze[K]=1,Te[K]=3.5,S[K]=-.15,Ce[K]=-jn,ct[K]=zn*$n,st[K]=Wn*$n,bt[K]=Xn*$n}for(let Qn=0;Qn<Math.round(5*B);Qn++){Ti();let $n=Zn*Rt(4,9);if(K=R(Ot,on,Cn,Rt(.5,1.1),Rt(.12,.25),.06),K<0)break;Ne[K]=2,d[K]=Rt(.7,1.1),Te[K]=1.2,S[K]=.55,W[K]=.03,Ce[K]=-jn,ct[K]=zn*$n,st[K]=Wn*$n,bt[K]=Xn*$n}}if(D>=2){let Tt=e?2.2:0;Be(Ie,Oe,Ve,Le*3.2,.5+.04*D,e?Ei*Tt+.6:2.4,e?yi*Tt+.5:1.6,e?wi*Tt+.4:1,.02)}if(wr.autoShake){let Tt=.2*ue/(1+ii/(25+12*D)*(ii/(25+12*D)));Tt>.03&&Ps(Math.min(.4,Tt))}}function Xe(x,D,ne,ue){if(!x||(_(x,20),ii>650||Zo&&ii>25))return;let Le=Math.max(1,Math.round((ue>0?ue:8)*p(ii,60,650)*l)),B=4,de=2.8,le=1.3;v(ne),e&&(B=Ei*3.6+.4,de=yi*3.6+.4,le=wi*3.6+.4),h(x,2);let me=0,ee=0,Ie=0,Oe=!1;if(D&&(D.x||D.y||D.z)){let K=Math.sqrt(D.x*D.x+D.y*D.y+D.z*D.z);me=D.x/K,ee=D.y/K,Ie=D.z/K,Oe=!0}for(let K=0;K<Le;K++){Ti();let Ct=zn,zt=Wn,ln=Xn;if(Oe){Ct=me+zn*.8,zt=ee+Wn*.8,ln=Ie+Xn*.8;let mt=Math.sqrt(Ct*Ct+zt*zt+ln*ln)||1;Ct/=mt,zt/=mt,ln/=mt}let Mn=Rt(35,110),Tt=R(x.x,x.y,x.z,Rt(.12,.32),Rt(.07,.14),.04);if(Tt<0)break;ct[Tt]=Ct*Mn,st[Tt]=zt*Mn,bt[Tt]=ln*Mn,qe[Tt]=Ai,Et[Tt]=Ii,G[Tt]=Di,Te[Tt]=2.5,S[Tt]=.5,W[Tt]=.032,d[Tt]=B,M[Tt]=de,C[Tt]=le}let Ve=R(x.x,x.y,x.z,.08,Rt(.5,.8),1.3);Ve>=0&&(d[Ve]=B*.7+.9,M[Ve]=de*.7+.9,C[Ve]=le*.7+.9,gt[Ve]=2,qe[Ve]=Ai,Et[Ve]=Ii,G[Ve]=Di)}function Mt(x,D,ne,ue){if(!x||(_(x,30),ii>550||Zo&&ii>30))return;v(ne),e||(Ei=.4,yi=.9,wi=1),ue?(Ai=ue.x,Ii=ue.y,Di=ue.z):h(x,3);let Le=0,B=0,de=-1;if(D&&(D.x||D.y||D.z)){let me=Math.sqrt(D.x*D.x+D.y*D.y+D.z*D.z);Le=D.x/me,B=D.y/me,de=D.z/me}let le=R(x.x+Le*.9,x.y+B*.9,x.z+de*.9,.065,.42,.3);le>=0&&(d[le]=Ei*2.6+.7,M[le]=yi*2.6+.7,C[le]=wi*2.6+.7,re[le]=Le,Fe[le]=B,rt[le]=de,lt[le]=3.2,qe[le]=Ai,Et[le]=Ii,G[le]=Di),le=R(x.x,x.y,x.z,.05,.55,.25),le>=0&&(d[le]=Ei*1.5+1.6,M[le]=yi*1.5+1.6,C[le]=wi*1.5+1.6,gt[le]=2,qe[le]=Ai,Et[le]=Ii,G[le]=Di)}function kt(x,D){if(!x||(D=D>0?Math.min(D,30):1,_(x,0),ii>1600))return;let ne=D<1.5?1:2,ue=.8+.2*Math.sqrt(D);for(let Le=0;Le<ne;Le++){Ti();let B=.3*D*si(),de=z(x.x+zn*B,x.y+Wn*B,x.z+Xn*B,Rt(1.6,2.6)*ue,.5*D,Rt(1.6,2.2)*D,!0);if(de<0)return;let le=.6*D;Ln[de]=zn*le,k[de]=Wn*le,ge[de]=Xn*le,P[de]=fi?1.6:0,tn[de]=.8,X[de]=Rt(.12,.17),fe[de]=Rt(.22,.3),se[de]=fi?.6:.4}}function Yt(x,D,ne,ue){if(!x||(_(x,0),ii>950))return;let Le=Math.round((D>0?Math.min(D,60):6)*p(ii,150,950)*l),B=ue>0?ue:1,de=.32,le=.33,me=.36;ne!=null&&(v(ne),e&&(de=.18+Ei*.42,le=.18+yi*.42,me=.18+wi*.42)),h(x,4);for(let ee=0;ee<Le;ee++){Ti();let Ie=q(x.x,x.y,x.z,fi?Rt(2.4,4):Rt(3,5),Rt(.25,.75)*B);if(Ie<0)break;let Oe=Rt(10,34)*(.8+.2*B);ce[Ie]=zn*Oe+Ai*.5,A[Ie]=Wn*Oe+Ii*.5+(fi?Rt(6,14):0),U[Ie]=Xn*Oe+Di*.5,Ti();let Ve=Rt(2,10);I[Ie]=zn*Ve,it[Ie]=Wn*Ve,ve[Ie]=Xn*Ve,Ti();let K=si()*Math.PI,Ct=Math.sin(K);J[Ie]=zn*Ct,j[Ie]=Wn*Ct,te[Ie]=Xn*Ct,H[Ie]=Math.cos(K),Zt[Ie]=Rt(.7,1.4),pt[Ie]=Rt(.6,1.3),ft[Ie]=Rt(.7,1.5);let zt=Rt(.75,1.15);Lt[Ie]=de*zt,It[Ie]=le*zt,Dt[Ie]=me*zt,Bt[Ie]=Rt(.6,1)}}function _n(x,D,ne){if(!x||(D=D>0?Math.min(D,40):1,_(x,0),ii>5e3))return;let ue=3.2*Math.pow(D,.85);v(ne);let Le=e?Ei*2.6+.3:2.4,B=e?yi*2.6+.3:1.6,de=e?wi*2.6+.3:1;Be(x.x,x.y,x.z,ue*3.4,.45+.05*D,Le,B,de,0);let le=R(x.x,x.y,x.z,.12,ue*.6,ue*1.1);le>=0&&(d[le]=Le*.8,M[le]=B*.8,C[le]=de*.8,gt[le]=2,ze[le]=1)}let sn=0,Kt=.45,Yn=new ie;function xi(x,D){let ne=n.player,ue=ne&&ne.position?ne.position:x;if(!ue)return;x&&(x.x!==ue.x||x.y!==ue.y||x.z!==ue.z)?pn.set(x.x-ue.x,x.y-ue.y,x.z-ue.z):D?pn.set(-D.x,-D.y,-D.z):pn.set(0,0,-1),pn.lengthSq()<1e-8&&pn.set(0,0,-1),ne&&ne.quaternion&&pn.applyQuaternion(bi.copy(ne.quaternion).invert());let Le=ne&&ne.radius||2.6;pn.x/=Le*1.3,pn.y/=Le*.85,pn.z/=Le*1.6,pn.normalize(),O.value.copy(pn),Math.abs(pn.y)<.9?Q.value.set(0,1,0).cross(pn).normalize():Q.value.set(1,0,0).cross(pn).normalize(),Y.value.copy(pn).cross(Q.value),sn=Kt,Yn.set(ue.x,ue.y,ue.z),Ge.visible=!0,Ar(),x&&Xe(x,D||null,6284287,5)}function Ar(){let x=n.player,D=x&&x.radius||2.6;x&&x.position?Ge.position.copy(x.position):Ge.position.copy(Yn),x&&x.quaternion&&Ge.quaternion.copy(x.quaternion),Ge.scale.set(D*1.3,D*.85,D*1.6);let ne=sn/Kt;w.value=ne*ne*1.15,Z.value=(1-ne)*1.7}let Cs=new WeakMap;function xc(x,D){let ne=Cs.get(x);if(ne)return ne;let ue=x.position.clone();for(let Ie=x.parent;Ie&&Ie!==D;Ie=Ie.parent)ue.multiply(Ie.scale).applyQuaternion(Ie.quaternion).add(Ie.position);(!x.geometry||!x.geometry.boundingSphere)&&x.geometry&&x.geometry.computeBoundingSphere&&x.geometry.computeBoundingSphere();let Le=x.geometry&&x.geometry.boundingSphere?x.geometry.boundingSphere.radius:.5,B=.5,de=1.4,le=2,me=x.material,ee=x.geometry&&x.geometry.getAttribute?x.geometry.getAttribute("color"):null;if(me&&me.vertexColors&&ee){let Ie=-1;for(let Oe=0;Oe<ee.count;Oe++){let Ve=ee.getX(Oe),K=ee.getY(Oe),Ct=ee.getZ(Oe),zt=Ve+K+Ct;zt>Ie&&(Ie=zt,B=Ve,de=K,le=Ct)}}else me&&me.color&&(B=me.color.r,de=me.color.g,le=me.color.b);return ne={local:ue,sx:x.scale.x,sy:x.scale.y,sz:x.scale.z,size:Math.max(.15,Le*Math.max(x.scale.x,x.scale.y)),r:B,g:de,b:le,ph:si()*100,acc:si()},Cs.set(x,ne),ne}function Sc(x,D){if(!x||!x.userData)return;let ne=x.userData.engines;if(!ne)return;let ue=D>0?Math.min(D,2):0,Le=n.time&&n.time.dt||1/60,B=ne.length!==void 0?ne.length:1,de=ue>.05&&x.visible!==!1&&c.live<rn*.7,le=0;if(de){let ee=x.position,Ie=ee.x-Do,Oe=ee.y-Ri,Ve=ee.z-No,K=Ie*Ie+Oe*Oe+Ve*Ve;K>700*700?de=!1:le=(8+14*ue)*(K>62500?.35:1)*l}let me=!x.parent||x.parent===t||x.parent.isScene;for(let ee=0;ee<B;ee++){let Ie=ne.length!==void 0?ne[ee]:ne;if(!Ie||!Ie.scale)continue;let Oe=xc(Ie,x),Ve=1+.07*Math.sin(qn*41+Oe.ph)+.05*Math.sin(qn*67.3+Oe.ph*1.7),K=(.7+.35*ue)*Ve,Ct=(.55+1.1*ue)*Ve;if(Ie.scale.set(Oe.sx*K,Oe.sy*K,Oe.sz*Ct),!!de)for(Oe.acc+=Le*le;Oe.acc>=1;){Oe.acc-=1,me?pn.copy(Oe.local).multiply(x.scale).applyQuaternion(x.quaternion).add(x.position):pn.copy(Oe.local).applyMatrix4(x.matrixWorld),bi.copy(x.quaternion);let zt=2*(bi.x*bi.z+bi.w*bi.y),ln=2*(bi.y*bi.z-bi.w*bi.x),Mn=1-2*(bi.x*bi.x+bi.y*bi.y);Ti();let Tt=Oe.size*.3,mt=R(pn.x+zn*Tt,pn.y+Wn*Tt,pn.z+Xn*Tt,Rt(.25,.4),Oe.size*Rt(.6,.9),Oe.size*.12);if(mt<0){Oe.acc=0;break}let Ot=4+8*ue;ct[mt]=zt*Ot,st[mt]=ln*Ot,bt[mt]=Mn*Ot,Te[mt]=2;let on=.32*Math.min(1,ue);d[mt]=Oe.r*on,M[mt]=Oe.g*on,C[mt]=Oe.b*on}}}let Oa=0,ki=0,oa=0,Si=0,Vi=0,ra=0;function Mc(x){Oa=x>0?Math.min(1,x):0}function Tc(x){let D=x>0?Math.min(1,x):0;D>=.97&&oa<.97?Vi=Math.max(Vi,1):D===0&&ra>.8&&(Vi=Math.max(Vi,.55)),D===0?ra=0:ra=Math.max(ra,D),oa=D}function bc(x,D){x?(v(x),e&&F.value.setRGB(Ei*2,yi*2,wi*2)):F.value.setRGB(1.5,1.75,2.3),Vi=Math.max(Vi,D>0?D:1)}let Ho=0,aa=new ie,yr=new ie;function Ps(x){x>0&&(Ho=Math.min(1,Ho+x))}function Rc(x,D){if(D&&D!==n&&(n=D),!(x>0))return;x>.1&&(x=.1),qn+=x,g();let ne=n.world;ro=ao=so=0,ne&&ne.gravityAt&&(pn.set(Do,Ri,No),ne.gravityAt(pn,pn),ro=pn.x||0,ao=pn.y||0,so=pn.z||0),fi=ro*ro+ao*ao+so*so>.25,Ac(x),yc(x),wc(x,ne),Cc(x),Pc(x),Lc(x),Ic(x),u.glow=Se,u.smoke=an,u.debris=N,u.rings=wn,u.shield=Ge.visible,u.veil=he.visible}function Ac(x){let D=ro*x,ne=ao*x,ue=so*x,Le=Ee,B=xe,de=0;for(let le=Se-1;le>=0;le--){let me=St[le],ee=Ce[me]+x;if(Ce[me]=ee,ee<0){me>=de&&(de=me+1);continue}let Ie=ye[me];if(ee>=Ie){c.free(me),St[le]=St[--Se];continue}me>=de&&(de=me+1);let Oe=ee/Ie,Ve=ct[me],K=st[me],Ct=bt[me],zt=Te[me];if(zt!==0){let cn=1/(1+zt*x);Ve*=cn,K*=cn,Ct*=cn}let ln=S[me];ln!==0&&(Ve+=D*ln,K+=ne*ln,Ct+=ue*ln),ct[me]=Ve,st[me]=K,bt[me]=Ct;let Mn=ot[me]+=(Ve+qe[me])*x,Tt=Me[me]+=(K+Et[me])*x,mt=Qe[me]+=(Ct+G[me])*x,Ot=Oe;if(ze[me]===1){let cn=1-Oe;Ot=1-cn*cn*cn}let Cn=Pe[me]+(ke[me]-Pe[me])*Ot,jn=me*3,Zn=Ne[me];if(Zn===0){let cn=1-Oe,ui=gt[me],Jn=ui===1?cn:ui===2?cn*cn:cn*cn*cn;B[jn]=d[me]*Jn,B[jn+1]=M[me]*Jn,B[jn+2]=C[me]*Jn}else{let cn=Zn===1?Hc:Bc,ui=(Oe*(os-1)|0)*3,Jn=d[me];B[jn]=cn[ui]*Jn,B[jn+1]=cn[ui+1]*Jn,B[jn+2]=cn[ui+2]*Jn}let Qn=me*16,$n=W[me];if($n!==0){let cn=Ve*Ve+K*K+Ct*Ct;if(cn>1e-6){let ui=Math.sqrt(cn),Jn=1/ui;_l(Le,Qn,Mn,Tt,mt,Ve*Jn,K*Jn,Ct*Jn,Cn,Cn+ui*$n)}else is(Le,Qn,Mn,Tt,mt,Cn)}else lt[me]!==0?_l(Le,Qn,Mn,Tt,mt,re[me],Fe[me],rt[me],Cn,Cn*lt[me]):is(Le,Qn,Mn,Tt,mt,Cn)}Pt=de,Eo(c,Se,de)}function yc(x){let D=b,ne=Ht,ue=0;for(let Le=an-1;Le>=0;Le--){let B=Ft[Le],de=Je[B]+x;if(Je[B]=de,de<0){B>=ue&&(ue=B+1);continue}let le=vt[B];if(de>=le){i.free(B),Ft[Le]=Ft[--an];continue}B>=ue&&(ue=B+1);let me=de/le,ee=1/(1+tn[B]*x),Ie=Ln[B]*ee,Oe=k[B]*ee,Ve=ge[B]*ee,K=P[B];if(K!==0){let on=.25*K*x;Ie-=ro*on,Oe-=ao*on,Ve-=so*on}Ln[B]=Ie,k[B]=Oe,ge[B]=Ve;let Ct=yn[B]+=Ie*x,zt=vi[B]+=Oe*x,ln=ni[B]+=Ve*x,Mn=1-me,Tt=1-Mn*Mn;is(D,B*16,Ct,zt,ln,ut[B]+(Xt[B]-ut[B])*Tt);let mt=B*3,Ot=we[B]*(me<.22?1-me/.22:0);ne[mt]=X[B]+(fe[B]-X[B])*me,ne[mt+1]=se[B]*(me<.1?me*10:1)*Mn*Math.sqrt(Mn),ne[mt+2]=Ot*Ot}mn=ue,Eo(i,an,ue)}function wc(x,D){let ne=Ue,ue=He,Le=fi&&D&&D.heightAt,B=D&&D.hazardLevel!==null&&D.hazardLevel!==void 0?D.hazardLevel:-1/0,de=1/(1+(fi?.5:.15)*x),le=0;for(let me=N-1;me>=0;me--){let ee=We[me],Ie=tt[ee]+x;tt[ee]=Ie;let Oe=dt[ee];if(Ie>=Oe){E.free(ee),We[me]=We[--N];continue}let Ve=(ce[ee]+ro*x)*de,K=(A[ee]+ao*x)*de,Ct=(U[ee]+so*x)*de,zt=pe[ee]+Ve*x,ln=ae[ee]+K*x,Mn=be[ee]+Ct*x,Tt=wt[ee];if(Le){let Ws=D.heightAt(zt,Mn)+Tt*.4;ln<Ws&&(ln=Ws,K<0&&(K=-K*.35),Ve*=.6,Ct*=.6,I[ee]*=.7,it[ee]*=.7,ve[ee]*=.7)}if(ln<B){E.free(ee),We[me]=We[--N];continue}ee>=le&&(le=ee+1),ce[ee]=Ve,A[ee]=K,U[ee]=Ct,pe[ee]=zt,ae[ee]=ln,be[ee]=Mn;let mt=J[ee],Ot=j[ee],on=te[ee],Cn=H[ee],jn=I[ee]*.5*x,Zn=it[ee]*.5*x,Qn=ve[ee]*.5*x,$n=mt+jn*Cn+Zn*on-Qn*Ot,cn=Ot+Zn*Cn+Qn*mt-jn*on,ui=on+Qn*Cn+jn*Ot-Zn*mt,Jn=Cn-jn*mt-Zn*Ot-Qn*on,Qo=1/Math.sqrt($n*$n+cn*cn+ui*ui+Jn*Jn);mt=$n*Qo,Ot=cn*Qo,on=ui*Qo,Cn=Jn*Qo,J[ee]=mt,j[ee]=Ot,te[ee]=on,H[ee]=Cn;let Is=Ie/Oe,Nc=Is>.75?(1-Is)*4:1,Fa=Tt*Nc,Ha=Fa*Zt[ee],Ba=Fa*pt[ee],Ga=Fa*ft[ee],Ds=mt+mt,ka=Ot+Ot,sa=on+on,Ns=mt*Ds,Us=mt*ka,Os=mt*sa,Fs=Ot*ka,Hs=Ot*sa,Bs=on*sa,Gs=Cn*Ds,ks=Cn*ka,Vs=Cn*sa,oi=ee*16;ne[oi]=(1-(Fs+Bs))*Ha,ne[oi+1]=(Us+Vs)*Ha,ne[oi+2]=(Os-ks)*Ha,ne[oi+3]=0,ne[oi+4]=(Us-Vs)*Ba,ne[oi+5]=(1-(Ns+Bs))*Ba,ne[oi+6]=(Hs+Gs)*Ba,ne[oi+7]=0,ne[oi+8]=(Os+ks)*Ga,ne[oi+9]=(Hs-Gs)*Ga,ne[oi+10]=(1-(Ns+Fs))*Ga,ne[oi+11]=0,ne[oi+12]=zt,ne[oi+13]=ln,ne[oi+14]=Mn,ne[oi+15]=1;let zs=Ie<1.1?1-Ie/1.1:0,Va=Bt[ee]*zs*zs,za=ee*3;ue[za]=Lt[ee]+Va*3.2,ue[za+1]=It[ee]+Va*1.15,ue[za+2]=Dt[ee]+Va*.3}$=le,Eo(E,N,le)}function Cc(x){let D=_t,ne=nn,ue=0;for(let Le=wn-1;Le>=0;Le--){let B=gn[Le],de=Ko[B]+x;if(Ko[B]=de,de<0){B>=ue&&(ue=B+1);continue}let le=Mr[B];if(de>=le){y.free(B),gn[Le]=gn[--wn];continue}B>=ue&&(ue=B+1);let me=de/le,ee=1-me,Ie=1-ee*ee*ee,Oe=jo[B]+(ia[B]-jo[B])*Ie,Ve=B*16;D[Ve]=go[B]*Oe,D[Ve+1]=_o[B]*Oe,D[Ve+2]=oo[B]*Oe,D[Ve+3]=0,D[Ve+4]=Po[B]*Oe,D[Ve+5]=eo[B]*Oe,D[Ve+6]=Lo[B]*Oe,D[Ve+7]=0,D[Ve+8]=Io[B]*Oe,D[Ve+9]=vo[B]*Oe,D[Ve+10]=Sr[B]*Oe,D[Ve+11]=0,D[Ve+12]=Gi[B],D[Ve+13]=Gn[B],D[Ve+14]=Ji[B],D[Ve+15]=1;let K=ee*ee,Ct=B*3;ne[Ct]=Tr[B]*K,ne[Ct+1]=br[B]*K,ne[Ct+2]=Rr[B]*K}Vn=ue,Eo(y,wn,ue)}function Eo(x,D,ne){let ue=x.mesh;ue.count=Math.max(1,ne),ue.visible=D>0,D>0&&(x.dirtyM=!0,x.dirtyC=!0),x.dirtyM&&vl(ue.instanceMatrix,ne,16),x.dirtyC&&vl(ue.instanceColor,ne,3),x.commit()}function Pc(x){if(sn<=0){Ge.visible=!1;return}if(sn-=x,sn<=0){sn=0,Ge.visible=!1,w.value=0;return}Ar()}function Lc(x){let D=1-Math.exp(-x*10);ki+=(Oa-ki)*D,ki<.002&&Oa===0&&(ki=0),Si+=(oa-Si)*D,Si<.002&&oa===0&&(Si=0),Vi*=Math.exp(-x*3.2),Vi<.004&&(Vi=0);let ne=ki>0||Si>0||Vi>0;if(he.visible=ne,!ne){at.value=0,Ze.value=0;return}At.value=qn,je.value=ki,De.value=Si,Vt.value=Vi,Nt.value=.82+.12*Math.sin(qn*37)*Math.sin(qn*23.7)+.1*si(),at.value+=x*(70+150*ki)/63,Ze.value+=x*(30+1900*Si*Si)/430,yt.value=3+9*ki,ht.value=.05+.05*ki,_e.value=1.5+110*Si*Si,Wt.value=.035+.1*Si}function Ic(x){Ho=Math.max(0,Ho-x*1.25);let D=Math.max(ki*.34,Si*Si*.26),ne=Math.max(Ho,D),ue=ne*ne;if(ue<=0){aa.set(0,0,0),yr.set(0,0,0),wr.shakeRoll=0;return}let Le=Math.sin(qn*23.1+.3)*.6+Math.sin(qn*37.7+1.9)*.4,B=Math.sin(qn*26.3+4.1)*.6+Math.sin(qn*41.9+.7)*.4,de=Math.sin(qn*21.7+2.6)*.6+Math.sin(qn*33.1+5.3)*.4,le=Math.sin(qn*19.3+3.3)*.6+Math.sin(qn*29.9+1.1)*.4,me=Math.sin(qn*24.9+5.9)*.6+Math.sin(qn*35.3+2.2)*.4;aa.set(Le*.7*ue,B*.7*ue,de*.7*ue),yr.set(le*.035*ue,me*.035*ue,Le*.07*ue),wr.shakeRoll=yr.z}function Ls(){for(let x=0;x<Se;x++)c.free(St[x]);for(let x=0;x<an;x++)i.free(Ft[x]);for(let x=0;x<N;x++)E.free(We[x]);for(let x=0;x<wn;x++)y.free(gn[x]);Se=an=N=wn=0,Pt=mn=$=Vn=0,Eo(c,0,0),Eo(i,0,0),Eo(E,0,0),Eo(y,0,0),sn=0,Ge.visible=!1,w.value=0,Ho=0,aa.set(0,0,0),yr.set(0,0,0),wr.shakeRoll=0,u.glow=u.smoke=u.debris=u.rings=0,u.shield=!1}function Dc(){Ls(),c.dispose(),i.dispose(),E.dispose(),y.dispose(),s.remove(Ge),o.remove(he),t.remove(s),Ge.geometry.dispose(),he.geometry.dispose(),f.dispose(),r.dispose(),m.dispose(),T.dispose(),a.dispose(),Ae.dispose(),V.dispose(),nt.dispose()}let wr={explosion:Ke,sparks:Xe,muzzle:Mt,smoke:kt,debris:Yt,shockwave:_n,shieldHit:xi,engineGlow:Sc,reentry:Mc,hyperspace:Tc,flash:bc,shake:Ps,shakeOffset:aa,shakeRoll:0,shakeRot:yr,update:Rc,clear:Ls,dispose:Dc,autoShake:!0,counts:u,get live(){return Se+an+N+wn},get trauma(){return Ho},get reentryLevel(){return ki},get hyperspaceLevel(){return Si},_meshes:[c.mesh,i.mesh,E.mesh,y.mesh,Ge,he]};return wr}var Xc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qc=`#ifdef USE_ALPHAHASH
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
#endif`,Yc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qc=`#ifdef USE_AOMAP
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
#endif`,$c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jc=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,zf=`uniform sampler2D dfgLUT;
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tu=`#if defined( USE_POINTS_UV )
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
#endif`,nu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ru=`#if defined( USE_MORPHCOLORS )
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
#endif`,au=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`#ifdef USE_MORPHTARGETS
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
#endif`,lu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hu=`#ifdef USE_NORMALMAP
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
#endif`,mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Su=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ru=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Au=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pu=`float getShadowMask() {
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
}`,Lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iu=`#ifdef USE_SKINNING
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
#endif`,Du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nu=`#ifdef USE_SKINNING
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
#endif`,Uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ou=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bu=`#ifdef USE_TRANSMISSION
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
#endif`,Gu=`#ifdef USE_TRANSMISSION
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qu=`uniform sampler2D t2D;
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
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ku=`uniform float backgroundBlurriness;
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
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`#include <common>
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
}`,$u=`#if DEPTH_PACKING == 3200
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
}`,Ju=`#define DISTANCE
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
}`,ed=`#define DISTANCE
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,id=`uniform float scale;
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
}`,od=`uniform vec3 diffuse;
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
}`,rd=`#include <common>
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
}`,ad=`uniform vec3 diffuse;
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
}`,sd=`#define LAMBERT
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
}`,ld=`#define LAMBERT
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
}`,cd=`#define MATCAP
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
}`,fd=`#define MATCAP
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
}`,ud=`#define NORMAL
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
}`,dd=`#define NORMAL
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
}`,pd=`#define PHONG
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
}`,hd=`#define PHONG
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
}`,md=`#define STANDARD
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
}`,gd=`#define STANDARD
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
}`,_d=`#define TOON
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
}`,vd=`#define TOON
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
}`,Ed=`uniform float size;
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
}`,xd=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,Md=`uniform vec3 color;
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
}`,Td=`uniform float rotation;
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
}`,bd=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Xc,alphahash_pars_fragment:qc,alphamap_fragment:Yc,alphamap_pars_fragment:Kc,alphatest_fragment:jc,alphatest_pars_fragment:Zc,aomap_fragment:Qc,aomap_pars_fragment:$c,batching_pars_vertex:Jc,batching_vertex:ef,begin_vertex:tf,beginnormal_vertex:nf,bsdfs:of,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:sf,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:ff,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:pf,color_vertex:hf,common:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:Ef,emissivemap_pars_fragment:xf,colorspace_fragment:Sf,colorspace_pars_fragment:Mf,envmap_fragment:Tf,envmap_common_pars_fragment:bf,envmap_pars_fragment:Rf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Ff,envmap_vertex:yf,fog_vertex:wf,fog_pars_vertex:Cf,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Df,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Uf,lights_pars_begin:Of,lights_toon_fragment:Hf,lights_toon_pars_fragment:Bf,lights_phong_fragment:Gf,lights_phong_pars_fragment:kf,lights_physical_fragment:Vf,lights_physical_pars_fragment:zf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,lightprobes_pars_fragment:Yf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Qf,map_fragment:$f,map_pars_fragment:Jf,map_particle_fragment:eu,map_particle_pars_fragment:tu,metalnessmap_fragment:nu,metalnessmap_pars_fragment:iu,morphinstance_vertex:ou,morphcolor_vertex:ru,morphnormal_vertex:au,morphtarget_pars_vertex:su,morphtarget_vertex:lu,normal_fragment_begin:cu,normal_fragment_maps:fu,normal_pars_fragment:uu,normal_pars_vertex:du,normal_vertex:pu,normalmap_pars_fragment:hu,clearcoat_normal_fragment_begin:mu,clearcoat_normal_fragment_maps:gu,clearcoat_pars_fragment:_u,iridescence_pars_fragment:vu,opaque_fragment:Eu,packing:xu,premultiplied_alpha_fragment:Su,project_vertex:Mu,dithering_fragment:Tu,dithering_pars_fragment:bu,roughnessmap_fragment:Ru,roughnessmap_pars_fragment:Au,shadowmap_pars_fragment:yu,shadowmap_pars_vertex:wu,shadowmap_vertex:Cu,shadowmask_pars_fragment:Pu,skinbase_vertex:Lu,skinning_pars_vertex:Iu,skinning_vertex:Du,skinnormal_vertex:Nu,specularmap_fragment:Uu,specularmap_pars_fragment:Ou,tonemapping_fragment:Fu,tonemapping_pars_fragment:Hu,transmission_fragment:Bu,transmission_pars_fragment:Gu,uv_pars_fragment:ku,uv_pars_vertex:Vu,uv_vertex:zu,worldpos_vertex:Wu,background_vert:Xu,background_frag:qu,backgroundCube_vert:Yu,backgroundCube_frag:Ku,cube_vert:ju,cube_frag:Zu,depth_vert:Qu,depth_frag:$u,distance_vert:Ju,distance_frag:ed,equirect_vert:td,equirect_frag:nd,linedashed_vert:id,linedashed_frag:od,meshbasic_vert:rd,meshbasic_frag:ad,meshlambert_vert:sd,meshlambert_frag:ld,meshmatcap_vert:cd,meshmatcap_frag:fd,meshnormal_vert:ud,meshnormal_frag:dd,meshphong_vert:pd,meshphong_frag:hd,meshphysical_vert:md,meshphysical_frag:gd,meshtoon_vert:_d,meshtoon_frag:vd,points_vert:Ed,points_frag:xd,shadow_vert:Sd,shadow_frag:Md,sprite_vert:Td,sprite_frag:bd},Ye={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new to(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new to(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},xl={basic:{uniforms:hi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:hi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:hi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:hi([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:hi([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new et(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:hi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:hi([Ye.points,Ye.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:hi([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:hi([Ye.common,Ye.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:hi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:hi([Ye.sprite,Ye.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:hi([Ye.common,Ye.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:hi([Ye.lights,Ye.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};xl.physical={uniforms:hi([xl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new to(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new to},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new to},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Rd=new jt;Rd.set(-1,0,0,0,1,0,0,0,1);var c_={[qa]:"LINEAR_TONE_MAPPING",[Ya]:"REINHARD_TONE_MAPPING",[Ka]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};var f_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);var p_={[qa]:"Linear",[Ya]:"Reinhard",[Ka]:"Cineon",[ja]:"ACESFilmic",[Qa]:"AgX",[$a]:"Neutral",[Za]:"Custom"};var h_={[Xs]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};var m_={[Zs]:"ENVMAP_MODE_REFRACTION"};var g_={[Ys]:"ENVMAP_BLENDING_MULTIPLY",[Ks]:"ENVMAP_BLENDING_MIX",[js]:"ENVMAP_BLENDING_ADD"};var Ad=new jt;Ad.set(-1,0,0,0,1,0,0,0,1);var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Rn(n,t=!1){let o=n[0].index!==null,l=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),f={},r={},c=n[0].morphTargetsRelative,m=new lo;m.morphTargetsRelative=c;let i=0;for(let T=0;T<n.length;++T){let E=n[T],a=0,y=0;if(o!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let w in E.attributes){if(!l.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;f[w]===void 0&&(f[w]=[]),f[w].push(E.attributes[w]),a++}if(a!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". Make sure all geometries have the same number of attributes."),null;if(c!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let w in E.morphAttributes){if(!s.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[w].length!==n[0].morphAttributes[w].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+'. All geometries must have the same number of morph targets for the "'+w+'" morph attribute.'),null;r[w]===void 0&&(r[w]=[]),r[w].push(E.morphAttributes[w]),y++}if(y!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". Make sure all geometries have the same number of morph attributes."),null;if(t){let w;if(o)w=E.index.count;else if(E.attributes.position!==void 0)w=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". The geometry must have either an index or a position attribute"),null;m.addGroup(i,w,T),i+=w}}if(o){let T=0,E=[];for(let a=0;a<n.length;++a){let y=n[a].index;for(let w=0;w<y.count;++w)E.push(y.getX(w)+T);T+=n[a].attributes.position.count}m.setIndex(E)}for(let T in f){let E=Sl(f[T]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+T+" attribute."),null;m.setAttribute(T,E)}for(let T in r){let E=r[T][0].length;if(E!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[T]=[];for(let a=0;a<E;++a){let y=[];for(let Z=0;Z<r[T].length;++Z)y.push(r[T][Z][a]);let w=Sl(y);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+T+" morphAttribute."),null;m.morphAttributes[T].push(w)}}}return m}function Sl(n){let t,o,l,s=-1,f=0;for(let i=0;i<n.length;++i){let T=n[i];if(t===void 0&&(t=T.array.constructor),t!==T.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=T.itemSize),o!==T.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(l===void 0&&(l=T.normalized),l!==T.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=T.gpuType),s!==T.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=T.count*o}let r=new t(f),c=new pi(r,o,l),m=0;for(let i=0;i<n.length;++i){let T=n[i];if(T.isInterleavedBufferAttribute){let E=m/o;for(let a=0,y=T.count;a<y;a++)for(let w=0;w<o;w++){let Z=T.getComponent(a,w);c.setComponent(a+E,w,Z)}}else r.set(T.array,m);m+=T.count*o}return s!==void 0&&(c.gpuType=s),c}var On=300,Fn=40,rs=64,yd=14,wd=2.4,Cd=.12,Pd=.25,Ld=Math.cos(40*Math.PI/180),Id=.065,Dd=1400*1400,Nd=1.6,Ud=1.7,Od=.5;function Zi(n,t,o,l){let s=n.index?n.toNonIndexed():n;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,r=new Float32Array(f*3);for(let c=0;c<f;c++)r[c*3]=t,r[c*3+1]=o,r[c*3+2]=l;return s.setAttribute("color",new pi(r,3)),s}function Ml(n,t,o,l){let s=n.attributes.position,f=n.attributes.color;for(let r=0;r<s.count;r++){let c=Math.pow(1-Gt((s.getZ(r)-t)/(o-t),0,1),l);f.setXYZ(r,f.getX(r)*c,f.getY(r)*c,f.getZ(r)*c)}return n}var fo=(n,t)=>new to(n,t);function Fd(){let n=new Ir([fo(0,-.5),fo(.075,-.3),fo(.11,.25),fo(.06,.44),fo(0,.5)],6);n.rotateX(Math.PI/2);let t=new Ir([fo(0,-.62),fo(.22,-.2),fo(.3,.2),fo(0,.64)],6);return t.rotateX(Math.PI/2),Rn([Zi(n,1.45,1.45,1.45),Zi(t,.3,.3,.3)])}function Hd(){let n=[],t=new bn(.15,.15,1.5,8);t.rotateX(Math.PI/2),n.push(Zi(t,.86,.88,.92));let o=new Oi(.15,.46,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.98),n.push(Zi(o,.95,.35,.12));let l=new bn(.162,.162,.16,8);l.rotateX(Math.PI/2),l.translate(0,0,-.4),n.push(Zi(l,.95,.35,.12));let s=new Ui(.62,.035,.34);s.translate(0,0,.58);let f=new Ui(.035,.62,.34);f.translate(0,0,.58),n.push(Zi(s,.4,.42,.46),Zi(f,.4,.42,.46));let r=new bn(.15,.11,.14,8);return r.rotateX(Math.PI/2),r.translate(0,0,.82),n.push(Zi(r,.2,.2,.22)),Rn(n)}function Bd(){let n=new Oi(.34,1,8,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);let t=new Oi(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let o=new Mi(.3,0);return o.translate(0,0,.04),Rn([Ml(Zi(n,.55,.55,.55),0,1,1.4),Ml(Zi(t,1.3,1.3,1.3),0,.7,1.1),Zi(o,1.1,1.1,1.1)])}function P_(n){let t=n.scene,o={vertexColors:!0,transparent:!0,blending:In,depthWrite:!1,fog:!1},l=new ai(Fd(),new Ni(o),On,{colors:!0,parent:t,name:"bolts"}),s=new ai(Hd(),new Dr({vertexColors:!0,metalness:.35,roughness:.45}),Fn,{colors:!0,parent:t,name:"missiles"}),f=new Ni(Object.assign({side:di},o)),r=new ai(Bd(),f,Fn,{colors:!0,parent:t,name:"missileTails"}),c=new Float64Array(On*3),m=new Float64Array(On*3),i=new Float64Array(On*3),T=new Float64Array(On*3),E=new Float64Array(On*4),a=new Float64Array(On),y=new Float64Array(On),w=new Float64Array(On),Z=new Float64Array(On),O=new Float64Array(On),Q=new Float64Array(On),Y=new Float64Array(On),oe=new Float64Array(On),Ae=new Uint8Array(On),nt=new Uint8Array(On),Ge=new Uint8Array(On),je=new Int32Array(On),De=0,Vt=new Array(On).fill(null),At=new Array(On).fill(null),Nt=new Int32Array(On),at=0,Ze=new Float64Array(Fn*3),yt=new Float64Array(Fn*3),_e=new Float64Array(Fn*3),ht=new Float64Array(Fn),Wt=new Float64Array(Fn),en=new Float64Array(Fn),F=new Float64Array(Fn),V=new Float64Array(Fn),he=new Float64Array(Fn),L=new Float64Array(Fn),Ee=new Float64Array(Fn),xe=new Float64Array(Fn),St=new Float64Array(Fn),Se=new Int32Array(Fn),Pt=new Uint8Array(Fn),ot=new Uint8Array(Fn),Me=new Array(Fn).fill(null),Qe=new Array(Fn).fill(null),ct=new Int32Array(Fn),st=0,bt=0,qe=new ie,Et=new ie,G=new ie,Ce=new ie,ye=new ie,Pe=new ie,ke=new ie,Te=new ie,S=new Dn,d={x:0,y:0,z:0},M={x:0,y:0,z:0},C={x:0,y:0,z:0},W={dist:0,point:new ie,normal:new ie,ref:null},re=new ie,Fe=new ie(0,0,1),rt=new ie(0,0,-1),lt=new Array(rs).fill(null),Ne=new Float64Array(rs),ze={},gt=new et(.35,2.4,3.2),b=new et(3.4,.55,.45),Ht=[new et(.7,2.3,3),new et(1.7,1.6,3.6),new et(3,1,.45)],Ft=new et(3.2,1.6,.6),an=new et(3.3,.8,.4),mn=new et(3.1,1.9,.85),yn=new et(3.4,.65,.35),vi=new et(1,1,1),ni=new et(1,.55,.5),Ln=0,k=0,ge=0;function Je(N,$,pe,ae){let be=$.x-N.x,ce=$.y-N.y,A=$.z-N.z,U=Math.sqrt(be*be+ce*ce+A*A);if(U<1e-9)return 0;let J=pe.x-N.x,j=pe.y-N.y,te=pe.z-N.z,H=(J*be+j*ce+te*A)/U,I=J*J+j*j+te*te-ae*ae;if(I<=0)return 0;let it=H*H-I,ve=it>0?H-Math.sqrt(it):H;return ve<0?0:ve>U?U:ve}function vt(N,$,pe,ae,be,ce,A,U){let J=N*ae+$*be+pe*ce,j=Math.cos(A);if(J>=j)return U.set(ae,be,ce);let te=ae-N*J,H=be-$*J,I=ce-pe*J,it=Math.sqrt(te*te+H*H+I*I);it<1e-6&&(Math.abs($)<.9?(te=-pe,H=0,I=N):(te=0,H=pe,I=-$),it=Math.sqrt(te*te+H*H+I*I)||1);let ve=Math.sin(A);return U.set(N*j+te/it*ve,$*j+H/it*ve,pe*j+I/it*ve)}function ut(N){let $=N*3,pe=N*4,ae=Math.min(O[N],Q[N]*y[N]+.9),be=.5*ae/(Q[N]||1);qe.set(c[$]-T[$]*be,c[$+1]-T[$+1]*be,c[$+2]-T[$+2]*be),S.set(E[pe],E[pe+1],E[pe+2],E[pe+3]),Ce.set(Z[N],Z[N],ae),l.setTransform(N,qe,S,Ce)}function Xt(N,$,pe,ae){G.set($,pe,ae),S.setFromUnitVectors(Fe,G);let be=N*4;E[be]=S.x,E[be+1]=S.y,E[be+2]=S.z,E[be+3]=S.w}function tn(N){let $=Nt[N];if(l.free($),Vt[$]=null,At[$]=null,Ae[$]===0&&Y[$]>0){for(let pe=0;pe<De;pe++)if(je[pe]===$){je[pe]=je[--De];break}}Ge[$]=0,Y[$]=0,Nt[N]=Nt[--at]}function P(N){let $=N*3;G.set(_e[$],_e[$+1],_e[$+2]),S.setFromUnitVectors(rt,G),qe.set(Ze[$],Ze[$+1],Ze[$+2]),s.setTransform(N,qe,S,1);let pe=.85+.3*Math.abs(Math.sin(he[N]*61+N*1.7)),ae=(1.6+1.6*Gt(ht[N]/300,0,1))*pe;qe.set(Ze[$]-_e[$]*.9,Ze[$+1]-_e[$+1]*.9,Ze[$+2]-_e[$+2]*.9),Ce.set(1,1,ae),r.setTransform(Se[N],qe,S,Ce)}function X(N){let $=ct[N];s.free($),r.free(Se[$]),Me[$]=null,Qe[$]=null,ct[N]=ct[--st]}function fe(N,$,pe,ae){if(!$||!pe)return-1;ae=ae||ze;let be=N==="player",ce=l.alloc();if(ce<0){let I=-1,it=1/0;for(let ve=0;ve<at;ve++){let tt=Nt[ve];a[tt]<it&&(it=a[tt],I=tt)}if(I<0)return-1;if(ce=I,Ae[ce]===0&&Y[ce]>0){for(let ve=0;ve<De;ve++)if(je[ve]===ce){je[ve]=je[--De];break}}}else Nt[at++]=ce;let A=pe.x,U=pe.y,J=pe.z,j=Math.sqrt(A*A+U*U+J*J);j<1e-9?(A=0,U=0,J=-1):(A/=j,U/=j,J/=j);let te=ae.speed>0?ae.speed:be?450:280,H=ce*3;return c[H]=m[H]=i[H]=$.x,c[H+1]=m[H+1]=i[H+1]=$.y,c[H+2]=m[H+2]=i[H+2]=$.z,T[H]=A*te,T[H+1]=U*te,T[H+2]=J*te,Q[ce]=te,a[ce]=ae.life>0?ae.life:be?1.7:2.6,y[ce]=0,oe[ce]=0,w[ce]=ae.damage!=null?ae.damage:be?10:8,Z[ce]=ae.size>0?ae.size:1,O[ce]=Gt(te*.011,1.4,6.5)*(.7+.3*Z[ce]),Y[ce]=ae.homing>0?Math.min(1,ae.homing):0,At[ce]=Y[ce]>0&&ae.target?ae.target:null,Vt[ce]=N||null,Ae[ce]=be?1:0,nt[ce]=be?Z[ce]>1.2?1:0:2,Ge[ce]=0,!be&&Y[ce]>0&&(je[De++]=ce),l.setColor(ce,ae.color||(be?gt:b)),ce>=l.mesh.count&&(l.mesh.count=ce+1),Xt(ce,A,U,J),ut(ce),ce}function se(N,$,pe,ae,be){if(!$||!pe)return-1;be=be||ze;let ce=s.alloc();if(ce<0)return-1;let A=r.alloc();if(A<0)return s.free(ce),-1;let U=N==="player",J=pe.x,j=pe.y,te=pe.z,H=Math.sqrt(J*J+j*j+te*te);H<1e-9?(J=0,j=0,te=-1):(J/=H,j/=H,te/=H);let I=ce*3;return Ze[I]=yt[I]=$.x,Ze[I+1]=yt[I+1]=$.y,Ze[I+2]=yt[I+2]=$.z,_e[I]=J,_e[I+1]=j,_e[I+2]=te,ht[ce]=be.speed>0?be.speed:U?120:90,Wt[ce]=be.maxSpeed>0?be.maxSpeed:U?330:230,en[ce]=be.accel>0?be.accel:280,F[ce]=be.turnRate>0?be.turnRate:U?3.3:1.9,V[ce]=be.life>0?be.life:U?4.5:6,L[ce]=be.damage!=null?be.damage:U?60:22,Ee[ce]=be.splash>0?be.splash:U?16:10,he[ce]=0,xe[ce]=0,St[ce]=0,Me[ce]=N||null,Qe[ce]=ae&&ae.position?ae:null,ot[ce]=Qe[ce]?1:0,Pt[ce]=U?1:0,Se[ce]=A,s.setColor(ce,U?vi:ni),r.setColor(A,be.color||(U?mn:yn)),ct[st++]=ce,ce>=s.mesh.count&&(s.mesh.count=ce+1),A>=r.mesh.count&&(r.mesh.count=A+1),P(ce),n.audio&&n.audio.play("missile"),ce}function we(N,$,pe,ae,be,ce,A){let U=A.world,J=A.fx,j=A.enemies,te=A.player,H=L[N],I=Ee[N],it=Pt[N]===1;if(Te.set($,pe,ae),J&&J.explosion&&J.explosion(Te,it?1.15:1,it?Ft:an),k<=0&&A.audio&&(A.audio.play("explosionS"),k=.05),it){ce!=null&&U&&U.hitObstacle&&U.hitObstacle(ce,H,Te);let ve=j&&j.list,tt=0;if(ve)for(let dt=0;dt<ve.length&&tt<rs;dt++){let wt=ve[dt];if(!wt||wt.alive===!1||!wt.position)continue;if(wt===be){lt[tt]=wt,Ne[tt++]=H;continue}let Zt=wt.position.x-$,pt=wt.position.y-pe,ft=wt.position.z-ae,Lt=Math.sqrt(Zt*Zt+pt*pt+ft*ft)-(wt.radius||2);Lt<I&&(lt[tt]=wt,Ne[tt++]=H*.6*(1-Math.max(0,Lt)/I))}for(let dt=0;dt<tt;dt++)j.damage&&j.damage(lt[dt],Ne[dt],Te,"player"),lt[dt]=null}else if(te&&te.alive!==!1&&te.position&&te.damage)if(be===te)te.damage(H,Te,Me[N]);else{let ve=te.position.x-$,tt=te.position.y-pe,dt=te.position.z-ae,wt=Math.sqrt(ve*ve+tt*tt+dt*dt)-(te.radius||2.6);wt<I&&te.damage(H*.6*(1-Math.max(0,wt)/I),Te,Me[N])}}function Ue(N,$){if($=$||n,!(N>0))return;ge++,Ln-=N,k-=N;let pe=$.world,ae=$.player,be=$.enemies,ce=$.fx,A=be&&be.list,U=!!(pe&&pe.raycast),J=!!(ae&&ae.alive!==!1&&ae.position),j=$.camera?$.camera.position:null;for(let te=0;te<at;){let H=Nt[te],I=H*3;if(Ge[H]){tn(te);continue}if(a[H]-=N,y[H]+=N,Y[H]>0){let pt=At[H];if(pt&&pt.alive!==!1&&pt.position){let ft=Q[H],Lt=T[I]/ft,It=T[I+1]/ft,Dt=T[I+2]/ft,Bt=pt.position.x-c[I],_t=pt.position.y-c[I+1],nn=pt.position.z-c[I+2],gn=Math.sqrt(Bt*Bt+_t*_t+nn*nn);gn>.001&&(Bt/=gn,_t/=gn,nn/=gn,Lt*Bt+It*_t+Dt*nn<.2?At[H]=null:(vt(Lt,It,Dt,Bt,_t,nn,Y[H]*wd*N,G),T[I]=G.x*ft,T[I+1]=G.y*ft,T[I+2]=G.z*ft,Xt(H,G.x,G.y,G.z)))}else At[H]=null}m[I]=c[I],m[I+1]=c[I+1],m[I+2]=c[I+2],c[I]+=T[I]*N,c[I+1]+=T[I+1]*N,c[I+2]+=T[I+2]*N,oe[H]+=Q[H]*N,d.x=m[I],d.y=m[I+1],d.z=m[I+2],M.x=c[I],M.y=c[I+1],M.z=c[I+2];let it=.35*Z[H],ve=0,tt=1/0,dt=null,wt=-1;if(Ae[H]===1){if(A)for(let pt=0;pt<A.length;pt++){let ft=A[pt];if(!ft||ft.alive===!1||!ft.position)continue;let Lt=(ft.radius||2)+it;if(Vo(d,M,ft.position)<=Lt*Lt){let It=Je(d,M,ft.position,Lt);It<tt&&(tt=It,dt=ft,ve=1)}}for(let pt=0;pt<st;pt++){let ft=ct[pt];if(Pt[ft]===1)continue;C.x=Ze[ft*3],C.y=Ze[ft*3+1],C.z=Ze[ft*3+2];let Lt=Ud+it;if(Vo(d,M,C)<=Lt*Lt){let It=Je(d,M,C,Lt);It<tt&&(tt=It,wt=ft,dt=null,ve=4)}}for(let pt=0;pt<De;pt++){let ft=je[pt];if(Ge[ft])continue;C.x=c[ft*3],C.y=c[ft*3+1],C.z=c[ft*3+2];let Lt=Z[ft]*Od+it;if(Vo(d,M,C)<=Lt*Lt){let It=Je(d,M,C,Lt);It<tt&&(tt=It,wt=ft,dt=null,ve=5)}}}else if(J){let pt=(ae.radius||2.6)+it;Vo(d,M,ae.position)<=pt*pt&&(tt=Je(d,M,ae.position,pt),ve=2)}let Zt=a[H]<=0;if(U&&(ve!==0||Zt||oe[H]>=yd)){let pt=i[I],ft=i[I+1],Lt=i[I+2],It=M.x-pt,Dt=M.y-ft,Bt=M.z-Lt,_t=Math.sqrt(It*It+Dt*Dt+Bt*Bt);if(_t>1e-6&&(Et.set(pt,ft,Lt),G.set(It/_t,Dt/_t,Bt/_t),W.ref=null,pe.raycast(Et,G,_t,W))){let nn=!0;if(ve!==0){let gn=Q[H]*N||1,wn=d.x+(M.x-d.x)*tt/gn-pt,Vn=d.y+(M.y-d.y)*tt/gn-ft,Gi=d.z+(M.z-d.z)*tt/gn-Lt;nn=W.dist*W.dist<wn*wn+Vn*Vn+Gi*Gi}nn&&(ve=3)}i[I]=M.x,i[I+1]=M.y,i[I+2]=M.z,oe[H]=0}if(ve!==0){let pt=Ht[nt[H]];if(ve===3)Ae[H]===1&&W.ref!=null&&pe.hitObstacle&&pe.hitObstacle(W.ref,w[H],W.point),ce&&ce.sparks&&ce.sparks(W.point,W.normal,pt,4);else{let ft=Math.sqrt((M.x-d.x)**2+(M.y-d.y)**2+(M.z-d.z)**2)||1,Lt=tt/ft;if(Pe.set(d.x+(M.x-d.x)*Lt,d.y+(M.y-d.y)*Lt,d.z+(M.z-d.z)*Lt),ve===1)ye.subVectors(Pe,dt.position),ye.lengthSq()<1e-8&&ye.set(-T[I],-T[I+1],-T[I+2]),ye.normalize(),be.damage&&be.damage(dt,w[H],Pe,"player"),ce&&ce.sparks&&ce.sparks(Pe,ye,pt,5),Ln<=0&&$.audio&&($.audio.play("hit"),Ln=.06);else if(ve===2){let It=Vt[H];It&&It.position?Et.copy(It.position):Et.set(M.x-T[I]*.5,M.y-T[I+1]*.5,M.z-T[I+2]*.5),ae.damage&&ae.damage(w[H],Et,It)}else if(ve===5)Ge[wt]=1,l.hide(wt),Te.set(c[wt*3],c[wt*3+1],c[wt*3+2]),ce&&ce.sparks&&ce.sparks(Te,null,Ht[2],10),Ln<=0&&$.audio&&($.audio.play("hit"),Ln=.06);else if(ve===4){for(let It=0;It<st;It++)if(ct[It]===wt){ce&&ce.explosion&&(Te.set(Ze[wt*3],Ze[wt*3+1],Ze[wt*3+2]),ce.explosion(Te,.6,an)),k<=0&&$.audio&&($.audio.play("explosionS"),k=.05),X(It);break}}}tn(te);continue}if(Zt){tn(te);continue}ut(H),te++}bt=0;for(let te=0;te<st;){let H=ct[te],I=H*3,it=Pt[H]===1;he[H]+=N,V[H]-=N;let ve=Qe[H];if(ve&&(ve.alive===!1||!ve.position)&&(ve=Qe[H]=null),!ve&&ot[H]&&(St[H]-=N,St[H]<=0)){if(St[H]=Pd,it){if(be&&be.nearestInCone){Et.set(Ze[I],Ze[I+1],Ze[I+2]),G.set(_e[I],_e[I+1],_e[I+2]);let Dt=be.nearestInCone(Et,G,Ld,900);ve=Dt&&Dt.alive!==!1?Dt:null}}else J&&(ve=ae);Qe[H]=ve}if(ve&&!it&&ve===ae&&bt++,ve&&he[H]>Cd){Et.set(Ze[I],Ze[I+1],Ze[I+2]),ga(Et,ve.position,ve.velocity||re,Math.max(60,ht[H]),ke);let Dt=ke.x-Et.x,Bt=ke.y-Et.y,_t=ke.z-Et.z,nn=Math.sqrt(Dt*Dt+Bt*Bt+_t*_t);if(nn>.001){Dt/=nn,Bt/=nn,_t/=nn,vt(_e[I],_e[I+1],_e[I+2],Dt,Bt,_t,F[H]*N,G);let gn=Math.sqrt(G.x*G.x+G.y*G.y+G.z*G.z)||1;_e[I]=G.x/gn,_e[I+1]=G.y/gn,_e[I+2]=G.z/gn}}ht[H]=Math.min(Wt[H],ht[H]+en[H]*N);let tt=ht[H]*N;yt[I]=Ze[I],yt[I+1]=Ze[I+1],yt[I+2]=Ze[I+2],Ze[I]+=_e[I]*tt,Ze[I+1]+=_e[I+1]*tt,Ze[I+2]+=_e[I+2]*tt,d.x=yt[I],d.y=yt[I+1],d.z=yt[I+2],M.x=Ze[I],M.y=Ze[I+1],M.z=Ze[I+2];let dt=!1,wt=null,Zt=1/0,pt=null;if(it){if(A)for(let Dt=0;Dt<A.length;Dt++){let Bt=A[Dt];if(!Bt||Bt.alive===!1||!Bt.position)continue;let _t=(Bt.radius||2)+Nd;if(Vo(d,M,Bt.position)<=_t*_t){let nn=Je(d,M,Bt.position,_t);nn<Zt&&(Zt=nn,wt=Bt,dt=!0)}}}else if(J){let Dt=(ae.radius||2.6)+1.2;Vo(d,M,ae.position)<=Dt*Dt&&(Zt=Je(d,M,ae.position,Dt),wt=ae,dt=!0)}let ft=0,Lt=0,It=0;if(dt){let Dt=tt>1e-9?Zt/tt:0;ft=d.x+(M.x-d.x)*Dt,Lt=d.y+(M.y-d.y)*Dt,It=d.z+(M.z-d.z)*Dt}if(U&&tt>1e-6&&(Et.set(d.x,d.y,d.z),G.set(_e[I],_e[I+1],_e[I+2]),W.ref=null,pe.raycast(Et,G,tt+.6,W)&&(!dt||W.dist<Zt)&&(dt=!0,wt=null,pt=W.ref,ft=W.point.x,Lt=W.point.y,It=W.point.z)),!dt&&V[H]<=0&&(dt=!0,ft=M.x,Lt=M.y,It=M.z),dt){we(H,ft,Lt,It,wt,pt,$),X(te);continue}if(xe[H]-=N,xe[H]<=0&&(xe[H]=Id,ce&&ce.smoke)){let Dt=!0;if(j){let Bt=j.x-M.x,_t=j.y-M.y,nn=j.z-M.z;Dt=Bt*Bt+_t*_t+nn*nn<Dd}Dt&&(qe.set(M.x-_e[I]*1.3,M.y-_e[I+1]*1.3,M.z-_e[I+2]*1.3),ce.smoke(qe,.55))}P(H),te++}He(),l.commit(),s.commit(),r.commit()}function He(){let N=-1,$=-1,pe=-1;for(let ae=0;ae<at;ae++)Nt[ae]>N&&(N=Nt[ae]);for(let ae=0;ae<st;ae++){let be=ct[ae];be>$&&($=be),Se[be]>pe&&(pe=Se[be])}l.mesh.count=N+1,s.mesh.count=$+1,r.mesh.count=pe+1}function We(){for(let N=0;N<at;N++){let $=Nt[N];Vt[$]=null,At[$]=null}for(let N=0;N<st;N++){let $=ct[N];Me[$]=null,Qe[$]=null}at=0,st=0,De=0,bt=0,Ge.fill(0),Y.fill(0),l.clear(),s.clear(),r.clear(),He(),l.commit(),s.commit(),r.commit()}return He(),{fireBolt:fe,fireMissile:se,update:Ue,clear:We,get count(){return at+st},get boltCount(){return at},get missileCount(){return st},get incoming(){return bt},meshes:[l.mesh,s.mesh,r.mesh],dispose(){l.dispose(),s.dispose(),r.dispose()}}}var Tl=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],lr={};for(let n of Tl)lr[n.id]=n;var Gd=["","I","II","III","IV","V","VI","VII","VIII"];function bl(n,t){let o=lr[n];return o?t>1?o.name+" "+(Gd[t]||t):o.name:String(n).toUpperCase()}function Rl(n,t,o=3){let l=typeof n=="function"?n:Math.random,s=t||{},f=[];for(let c of Tl){let m=s[c.id]|0;m>=c.maxLevel||f.push([c.id,c.weight*(m===0?1:1-.12*m)])}let r=[];for(;r.length<o&&f.length;){let c=0;for(let T=0;T<f.length;T++)c+=f[T][1];let m=l()*c,i=f.length-1;for(let T=0;T<f.length;T++)if(m-=f[T][1],m<=0){i=T;break}r.push(f[i][0]),f.splice(i,1)}return r}var Ma=[{id:"laser",name:"LASER BEAM",short:"LASER",dur:14,color:"#ff5a86",glow:[3.6,.7,1.4],desc:"Hold FIRE for a continuous beam"},{id:"aegis",name:"AEGIS SHIELD",short:"AEGIS",dur:8,color:"#7fdcff",glow:[.8,2.6,3.8],desc:"Invulnerable bubble"},{id:"net",name:"NET LAUNCHER",short:"NETS",dur:45,color:"#9dff6a",glow:[1.3,3.6,.8],desc:"MISSILE fires nets that trap ships",charges:3},{id:"infinity",name:"INFINITY BOOST",short:"INFINITY",dur:300,color:"#ffe14f",glow:[3.6,3,.6],desc:"Unlimited, faster boost for 5 minutes"},{id:"overdrive",name:"OVERDRIVE",short:"OVERDRIVE",dur:15,color:"#ffa43c",glow:[3.8,1.7,.4],desc:"Double fire rate"},{id:"damage",name:"DOUBLE DAMAGE",short:"2\xD7 DAMAGE",dur:15,color:"#ff4fd8",glow:[3.6,.7,3.2],desc:"Every weapon hits twice as hard"},{id:"emp",name:"EMP NOVA",short:"EMP",dur:0,color:"#b58cff",glow:[2,1.2,4],desc:"Shockwave: damages and stuns everything nearby"},{id:"storm",name:"MISSILE STORM",short:"STORM",dur:12,color:"#ff6a3c",glow:[3.8,1,.3],desc:"Unlimited rapid missiles"},{id:"nano",name:"NANO REPAIR",short:"NANO",dur:12,color:"#5dff7a",glow:[.8,3.6,1],desc:"Hull repairs itself"}],To={};for(let n of Ma)To[n.id]=n;var kd={laser:8,aegis:8,net:8,infinity:6,overdrive:9,damage:7,emp:6,storm:7,nano:8},Vd={desert:{infinity:3,storm:2,overdrive:1.4},ice:{aegis:2.2,net:2,laser:1.5},lava:{damage:3,overdrive:2,storm:1.4},jungle:{net:3,nano:2.2},ocean:{aegis:3,nano:2,infinity:1.4},crystal:{laser:3,emp:2.2}};function zd(n,t){let o=Vd[n]||{},l=t==="surface"?1.7:1;return Ma.map(s=>[s.id,kd[s.id]*(o[s.id]?1+(o[s.id]-1)*l:1)])}function Ta(n,t,o){let l=zd(t,o),s=0;for(let r of l)s+=r[1];let f=(typeof n=="function"?n():Math.random())*s;for(let r of l)if(f-=r[1],f<=0)return r[0];return l[l.length-1][0]}var Hi=["repair","shield","missiles","energy","credits","core","upgrade","power"],Wr={repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0},power:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:24,size:2.1,beacon:!0}},Wd=160,Al=5,Xd=30,qd=4,as=2.2,Yd=32;function Qt(n,t,o,l){let s=n.index?n.toNonIndexed():n;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,r=new Float32Array(f*3);for(let c=0;c<f;c++)r[c*3]=t,r[c*3+1]=o,r[c*3+2]=l;return s.setAttribute("color",new pi(r,3)),s}var io=(n,t,o,l)=>(n.translate(t,o,l),n),Qi=(n,t,o)=>new Ui(n,t,o);function Kd(n){let t=new or;t.moveTo(n[0],n[1]);for(let o=2;o<n.length;o+=2)t.lineTo(n[o],n[o+1]);return t.closePath(),t}function ss(n,t,o){let l=new Lr(n,{depth:t,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:6});return l.translate(0,0,-t/2),l}function jd(){return Rn([Qt(Qi(1.7,.52,.5),.45,2.6,.7),Qt(Qi(.52,1.7,.5),.45,2.6,.7),Qt(new Nn(1.18,.075,5,20),.8,1.6,.9)])}function Zd(){let n=new or;n.moveTo(0,1.05),n.quadraticCurveTo(.55,.98,.88,.78),n.lineTo(.8,0),n.quadraticCurveTo(.62,-.68,0,-1.08),n.quadraticCurveTo(-.62,-.68,-.8,0),n.lineTo(-.88,.78),n.quadraticCurveTo(-.55,.98,0,1.05);let t=new or;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),Rn([Qt(ss(n,.28,.06),.3,.8,2.4),Qt(ss(t,.5,.03),.9,1.9,3.8)])}function Qd(){let n=[];for(let o=0;o<3;o++){let l=o*Math.PI*2/3,s=Math.cos(l)*.34,f=Math.sin(l)*.34;n.push(Qt(io(new bn(.18,.18,1.3,8),s,-.1,f),1,.95,.9)),n.push(Qt(io(new Oi(.18,.42,8),s,.76,f),3,1.25,.28)),n.push(Qt(io(Qi(.5,.26,.04),s,-.68,f),.5,.45,.4))}let t=new Nn(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),n.push(Qt(t,2.6,1.1,.22)),Rn(n)}function $d(){let n=Kd([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return Rn([Qt(ss(n,.3,.05),.5,2.4,3.2),Qt(new Nn(1.2,.06,4,20),.25,.9,1.2)])}function Jd(){let n=new bn(.85,.85,.2,14);n.rotateX(Math.PI/2);let t=new ca(.4,0);return t.scale(1,1,.5),Rn([Qt(n,1.9,1.45,.25),Qt(new Nn(.85,.075,4,18),3,2.4,.5),Qt(t,3.2,2.6,.8)])}function e0(){let n=new ca(.8,0);n.scale(1,1.45,1);let t=new Nn(1.2,.06,4,22);t.rotateX(Math.PI/2);let o=new Nn(1.05,.05,4,20);return o.rotateX(Math.PI/2+.9),o.rotateY(.6),Rn([Qt(n,3.2,.6,2.8),Qt(t,2.2,.8,2.2),Qt(o,1.6,.5,1.8)])}function t0(){let n=[Qt(Qi(1.42,1.42,1.42),.32,.22,.06)],t=.76,o=.17,l=1.68;for(let s of[-t,t])for(let f of[-t,t])n.push(Qt(io(Qi(l,o,o),0,s,f),2.8,1.9,.35)),n.push(Qt(io(Qi(o,l,o),s,0,f),2.8,1.9,.35)),n.push(Qt(io(Qi(o,o,l),s,f,0),2.8,1.9,.35));for(let s of[-1,1])n.push(Qt(io(Qi(.7,.18,.06),0,0,s*.73),3.2,2.6,1),Qt(io(Qi(.18,.7,.06),0,0,s*.73),3.2,2.6,1)),n.push(Qt(io(Qi(.06,.18,.7),s*.73,0,0),3.2,2.6,1),Qt(io(Qi(.06,.7,.18),s*.73,0,0),3.2,2.6,1));return Rn(n)}function n0(){let n=(l,s)=>{let f=l.attributes.position,r=l.attributes.color;for(let c=0;c<f.count;c++){let m=s*Math.pow(1-Gt(f.getY(c),0,1),1.6);r.setXYZ(c,m,m,m)}return l},t=new bn(1,1,1,10,1,!0);t.translate(0,.5,0);let o=new bn(.32,.32,1,6,1,!0);return o.translate(0,.5,0),Rn([n(Qt(t,1,1,1),.55),n(Qt(o,1,1,1),1.4)])}function i0(){let n=new Mi(.62,0),t=new Mi(.9,0),o=new Nn(1.25,.07,4,24);o.rotateX(Math.PI/2);let l=new Nn(1.08,.06,4,22);l.rotateX(Math.PI/2+1);let s=[Qt(n,1.6,1.6,1.6),Qt(o,1.25,1.25,1.25),Qt(l,.95,.95,.95)],f=Qt(t,.22,.22,.22);s.push(f);for(let r=0;r<4;r++){let c=r*Math.PI/2,m=new ca(.2,0);m.scale(1,2.2,1),m.translate(Math.cos(c)*1.25,0,Math.sin(c)*1.25),s.push(Qt(m,1.4,1.4,1.4))}return Rn(s)}var o0={repair:jd,shield:Zd,missiles:Qd,energy:$d,credits:Jd,core:e0,upgrade:t0,power:i0};function B_(n){let t=n.scene,o=new Ni({vertexColors:!0}),l={};for(let F of Hi)l[F]=new ai(o0[F](),o,Wr[F].cap,{colors:!0,parent:t,name:"pickup_"+F});let s=new Ni({vertexColors:!0,transparent:!0,blending:In,depthWrite:!1,fog:!1,side:di}),f=new ai(n0(),s,Yd,{colors:!0,parent:t,name:"pickupBeacons"}),r={},c={};for(let F of Hi){let V=Wr[F].glow;r[F]=new et(V[0],V[1],V[2]),c[F]=new et(V[0]*.2,V[1]*.2,V[2]*.2)}let m=[],i=[];for(let F=0;F<Wd;F++)i.push({kind:"",position:new ie,velocity:new ie,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0,power:"",netId:0,claimT:0,tint:new et(1,1,1)});let T=new ie,E=new ie,a=new Dn,y=new zi,w=new et,Z=new ie(0,1,0),O=new ie(0,0,0),Q=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3],["power",6]],Y=[];for(let F=0;F<4;F++)Y.push({kind:"",position:new ie,label:"",color:"",credits:0,score:0});let oe=0,Ae=0,nt=()=>typeof n.rng=="function"?n.rng():Math.random();function Ge(F,V,he){if(!F||F.kind!=="surface"||!F.heightAt)return-1/0;let L=F.heightAt(V,he);if(!Number.isFinite(L))return-1/0;let Ee=F.hazardLevel;return Ee!=null&&Number.isFinite(Ee)&&L<Ee&&(L=Ee),L}function je(F){let V=m[F];l[V.kind].free(V.slot),V.beacon>=0&&f.free(V.beacon),V.slot=-1,V.beacon=-1,V.kind="";let he=m.length-1;F!==he&&(m[F]=m[he]),m.length=he,i.push(V)}function De(F){let V=-1,he=1/0;for(let L=0;L<m.length;L++){let Ee=m[L];if(F&&Ee.kind!==F)continue;let xe=(Ee.life===1/0?1e6:Ee.life)+(Ee.kind==="core"?1e7:0);xe<he&&(he=xe,V=L)}return V}function Vt(F,V,he){let L=l[F];if(!L||!V)return null;let Ee=L.alloc();if(Ee<0){let Se=De(F);if(Se<0||(je(Se),Ee=L.alloc(),Ee<0))return null}if(!i.length){let Se=De(null);Se>=0&&je(Se)}let xe=i.pop();if(!xe)return L.free(Ee),null;if(xe.kind=F,xe.slot=Ee,xe.position.set(V.x,V.y,V.z),he&&he.velocity?xe.velocity.copy(he.velocity):xe.velocity.set(0,0,0),xe.life=he&&he.life>0?he.life:1/0,xe.age=0,xe.phase=nt()*Math.PI*2,xe.pull=0,xe.attracted=!1,xe.settled=!1,xe.netId=he&&he.netId?he.netId:0,xe.claimT=0,xe.power="",F==="power"){let Se=n.world;xe.power=he&&To[he.power]?he.power:Ta(nt,Se&&Se.envId,Se&&Se.kind==="surface"?"surface":"space");let Pt=To[xe.power].glow;xe.tint.setRGB(Pt[0]*.55,Pt[1]*.55,Pt[2]*.55)}else xe.tint.setRGB(1,1,1);xe.beacon=Wr[F].beacon?f.alloc():-1,xe.beacon>=0&&(f.setColor(xe.beacon,F==="power"?w.copy(xe.tint).multiplyScalar(.36):c[F]),xe.beacon>=f.mesh.count&&(f.mesh.count=xe.beacon+1)),Ee>=L.mesh.count&&(L.mesh.count=Ee+1);let St=Ge(n.world,xe.position.x,xe.position.z);return xe.ground=St,Number.isFinite(St)&&xe.position.y<St+as&&(xe.position.y=St+as),m.push(xe),Nt(xe,n.player),xe}function At(F){if(!F)return null;let V=n.player,he=1,L=1,Ee=1,xe=1;V&&(he=V.maxHull?V.hull/V.maxHull:1,L=V.maxShield?V.shield/V.maxShield:1,Ee=V.maxMissiles?V.missiles/V.maxMissiles:1,xe=V.energy!=null?V.energy:1),Q[0][1]=46,Q[1][1]=12*(xe<.4?1.6:1),Q[2][1]=11*(Ee<.35?2:1),Q[3][1]=11*(L<.4?1.6:1),Q[4][1]=9*(1+2*(1-Gt(he,0,1))),Q[5][1]=3;let St=ul(nt,Q),Se=Vt(St,F,null);if(!Se)return null;Se.life=Xd;let Pt=nt()*Math.PI*2,ot=3+nt()*6;return Se.velocity.set(Math.cos(Pt)*ot,Number.isFinite(Se.ground)?9+nt()*5:(nt()-.5)*ot,Math.sin(Pt)*ot),Se}function Nt(F,V){let L=Wr[F.kind].size;if(F.age<.35){let Se=F.age/.35;L*=.2+.8*(1+2.2*(Se-1)**3+1.2*(Se-1)**2)}F.life<qd&&Math.sin(F.life*16)<-.2&&(L=1e-4),F.claimT>0&&(L=1e-4);let Ee=Ae*(F.kind==="credits"?2.8:F.kind==="core"?.9:1.5)+F.phase,xe=F.kind==="credits"?0:.22*Math.sin(Ae*1.3+F.phase);y.set(xe,Ee,0),a.setFromEuler(y),T.copy(F.position),F.attracted||(T.y+=Math.sin(Ae*2.4+F.phase)*.35),l[F.kind].setTransform(F.slot,T,a,L);let St=(.82+.25*Math.sin(Ae*4+F.phase))*(F.attracted?1.4:1);if(l[F.kind].setColor(F.slot,w.copy(F.tint).multiplyScalar(St)),F.beacon>=0){let Se=2.2;if(V&&V.position){let ot=V.position.x-F.position.x,Me=V.position.z-F.position.z;Se=.35+1.85*Gt((Math.sqrt(ot*ot+Me*Me)-15)/60,0,1)}let Pt=Number.isFinite(F.ground)?F.ground:F.position.y-40;T.set(F.position.x,Pt,F.position.z),E.set(Se,Number.isFinite(F.ground)?220:120,Se),f.setTransform(F.beacon,T,null,L>.001?E:O)}}function at(F,V){let he=V.player;if(F.kind==="power"){let ot=To[F.power];if(F.netId){V.onClaimItem&&V.onClaimItem(F.netId);return}V.powers&&V.powers.activate(F.power);let Me=Y[oe=oe+1&3];Me.kind="power",Me.position.copy(F.position),Me.label=ot?ot.name+(ot.desc?" \xB7 "+ot.desc.toUpperCase():""):"POWER-UP",Me.color=ot?ot.color:"#fff",Me.credits=0,Me.score=40,V.fx&&V.fx.sparks&&V.fx.sparks(F.position,Z,r.power,18),V.events&&V.events.emit("pickupCollected",Me);return}let L=he&&he.applyPickup?he.applyPickup(F.kind):null,Ee="",xe=Wr[F.kind].color,St=0;switch(F.kind){case"repair":Ee=L>0?"+"+Math.round(L)+" HULL":"HULL REPAIRED";break;case"shield":Ee="SHIELDS RECHARGED";break;case"missiles":Ee=L>0?"+"+Math.round(L)+" MISSILES":"MISSILES FULL";break;case"energy":Ee="ENERGY RESTORED";break;case"credits":St=Math.round((20+8*(V.difficulty||0))/5)*5,Ee="+"+St+" CREDITS";break;case"core":Ee="DATA CORE SECURED";break;case"upgrade":{let ot=typeof L=="string"?lr[L]:null;ot?(Ee=bl(ot.id,he.upgrades&&he.upgrades[ot.id]||1).toUpperCase(),xe=ot.color):Ee="SYSTEMS RESTORED";break}}V.audio&&V.audio.play(F.kind==="upgrade"||F.kind==="core"?"upgrade":"pickup");let Se=V.fx;Se&&(Se.sparks&&Se.sparks(F.position,Z,r[F.kind],F.kind==="credits"?8:14),(F.kind==="upgrade"||F.kind==="core")&&Se.shockwave&&Se.shockwave(F.position,.8,r[F.kind]));let Pt=Y[oe=oe+1&3];Pt.kind=F.kind,Pt.position.copy(F.position),Pt.label=Ee,Pt.color=xe,Pt.credits=St,Pt.score=F.kind==="core"?100:F.kind==="upgrade"?50:20,V.events&&V.events.emit("pickupCollected",Pt)}function Ze(F,V){return at(F,V),F.netId?(F.claimT=1.5,F.attracted=!1,F.velocity.set(0,0,0),!1):!0}function yt(F){for(let V=m.length-1;V>=0;V--)if(m[V].netId===F)return je(V),!0;return!1}function _e(F,V){if(V=V||n,!(F>0))return;Ae+=F;let he=V.player,L=V.world,Ee=!!(he&&he.alive!==!1&&he.position),xe=Ee?he.stats&&he.stats.magnetRadius||30:0,St=xe*xe,Se=Al*Al,Pt=Math.exp(-1.6*F);for(let ot=m.length-1;ot>=0;ot--){let Me=m[ot];if(Me.age+=F,Me.life!==1/0&&(Me.life-=F,Me.life<=0)){je(ot);continue}if(Me.claimT>0){Me.claimT-=F,Nt(Me,null);continue}let Qe=0,ct=0,st=0,bt=1/0;if(Ee){if(Qe=he.position.x-Me.position.x,ct=he.position.y-Me.position.y,st=he.position.z-Me.position.z,bt=Qe*Qe+ct*ct+st*st,bt<Se){Ze(Me,V)&&je(ot);continue}!Me.attracted&&bt<St&&(Me.attracted=!0,Me.pull=25)}if(Me.attracted&&Ee){let qe=Math.sqrt(bt);Me.pull=Math.min(Me.pull+170*F,(he.speed||0)+95);let Et=Math.min(qe,Me.pull*F);Me.position.x+=Qe/qe*Et,Me.position.y+=ct/qe*Et,Me.position.z+=st/qe*Et;let G=he.position.x-Me.position.x,Ce=he.position.y-Me.position.y,ye=he.position.z-Me.position.z;if(G*G+Ce*Ce+ye*ye<Se){Ze(Me,V)&&je(ot);continue}}else if(!Me.settled){Me.position.addScaledVector(Me.velocity,F),Me.velocity.multiplyScalar(Pt);let qe=Ge(L,Me.position.x,Me.position.z);if(Me.ground=qe,Number.isFinite(qe)){let Et=qe+as;Me.position.y>Et+.02?Me.velocity.y-=28*F:(Me.position.y=Et,Me.velocity.y<0&&(Me.velocity.y=0),Me.velocity.lengthSq()<.05&&(Me.settled=!0))}else Me.velocity.lengthSq()<4e-4&&(Me.settled=!0)}Nt(Me,Ee?he:null)}Wt();for(let ot=0;ot<Hi.length;ot++)l[Hi[ot]].commit();f.commit()}let ht={};function Wt(){let F=-1;for(let V=0;V<Hi.length;V++)ht[Hi[V]]=-1;for(let V=0;V<m.length;V++){let he=m[V];he.slot>ht[he.kind]&&(ht[he.kind]=he.slot),he.beacon>F&&(F=he.beacon)}for(let V=0;V<Hi.length;V++)l[Hi[V]].mesh.count=ht[Hi[V]]+1;f.mesh.count=F+1}function en(){for(;m.length;)je(m.length-1);for(let F of Hi)l[F].clear(),l[F].commit();f.clear(),f.commit(),Wt()}return Wt(),{spawn:Vt,drop:At,update:_e,clear:en,list:m,removeNet:yt,meshes:Hi.map(F=>l[F].mesh).concat([f.mesh]),dispose(){for(let F of Hi)l[F].dispose();f.dispose()}}}var k_=["desert","ice","lava","jungle","ocean","crystal"],bo={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:.002380952380952381,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:.0025,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:.0025,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:.002631578947368421,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:.002777777777777778,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:.002380952380952381,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var cr=Math.PI/180,li={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},r0=.13,a0=.6,s0=.3,l0=6,c0=2.4,yl=1.9,Xr=4,f0=1.7,u0=.7,wl=40,d0=10,Cl=9,p0=3,h0=.1,m0=3.2,g0=2,_0=24,Pl=1.1,v0=75,Ll=27,E0=.45,x0=.05,S0=.2,M0=1,T0=.4,b0=900,Il=700,Dl=900,R0=1050,Nl=.6,A0=Math.cos(4*cr),Ul=Math.cos(6*cr),Ol=Math.cos(18*cr),y0=Math.cos(25*cr),w0=Math.cos(9*cr),ls=320,Fl=5*cr,C0=.3,Hl=new ie(-2,-.08,-1.95),Bl=new ie(2,-.08,-1.95),ba=new ie(0,-.42,-3.05),P0=new ie(-1.3,-.55,-.5),L0=new ie(1.3,-.55,-.5),Gl=new et(.35,2.4,3.2),I0=new et(1.1,1.7,4.4),cs=new et(.37,.89,1),kl=new et(3,1.5,.5),D0=new et(1.6,2.2,2.6),N0=new et(2.4,2.6,3.2),U0=new et(.6,.65,.75);function zo(n,t,o,l){let s=n.index?n.toNonIndexed():n;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,r=new Float32Array(f*3);for(let c=0;c<f;c++)r[c*3]=t,r[c*3+1]=o,r[c*3+2]=l;return s.setAttribute("color",new pi(r,3)),s}function Vl(n,t,o,l){let s=n.attributes.position,f=n.attributes.color;for(let r=0;r<s.count;r++){let c=Math.pow(1-Gt((s.getZ(r)-t)/(o-t),0,1),l);f.setXYZ(r,f.getX(r)*c,f.getY(r)*c,f.getZ(r)*c)}return n}var Pn=(n,t,o,l)=>(n.translate(t,o,l),n),Ro=n=>(n.rotateX(Math.PI/2),n),Bi=(n,t,o)=>new Ui(n,t,o);function zl(n){let t=new or;t.moveTo(n[0],n[1]);for(let o=2;o<n.length;o+=2)t.lineTo(n[o],n[o+1]);return t.closePath(),t}function O0(n,t,o,l,s,f,r,c){let m=new ie(n,t,o),i=new ie(l,s,f),T=new ie().subVectors(i,m),E=Bi(r,c,T.length());return E.applyQuaternion(new Dn().setFromUnitVectors(new ie(0,0,1),T.normalize())),Pn(E,(n+l)/2,(t+s)/2,(o+f)/2)}function F0(){let n=[],t=[],o=[],l=(_e,ht)=>n.push(zo(_e,ht[0],ht[1],ht[2])),s=(_e,ht)=>t.push(zo(_e,ht[0],ht[1],ht[2])),f=[.8,.82,.88],r=[.6,.63,.7],c=[.2,.22,.26],m=[.14,.15,.18],i=[.12,.52,.7],T=[.95,.42,.12],E=[.85,.86,.9],a=[.35,2,2.8],y=[.3,1.5,2.1],w=[1.2,2.6,3.2],Z=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],O=new Ir(Z.map(_e=>new to(_e[0],_e[1])),10);O.rotateX(-Math.PI/2),O.scale(1,.72,1),l(O,f),l(Pn(Bi(.34,.26,2.3),0,.5,1.15),r),l(Pn(Bi(.5,.16,.8),0,-.4,-1.1),c),l(Pn(Ro(new bn(.06,.06,.8,6)),0,-.42,-2.6),m),l(Pn(Bi(.05,.4,.05),0,.82,1.7),c);for(let _e of[-1,1]){let ht=new Lr(zl([_e*.55,-.5,_e*3.75,1.25,_e*3.95,1.95,_e*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});ht.rotateX(Math.PI/2),ht.translate(0,-.06,0),l(ht,r),l(Pn(Bi(.9,.04,.42),_e*3.2,0,1.62),i),s(O0(_e*.62,0,-.53,_e*3.74,0,1.2,.07,.05),a),l(Pn(Ro(new bn(.46,.5,2.7,12)),_e*.98,-.1,1.6),r),l(Pn(Ro(new bn(.53,.53,.2,12)),_e*.98,-.1,.22),c),l(Pn(Ro(new bn(.41,.47,.42,12)),_e*.98,-.1,3.13),c),s(Pn(new Nn(.42,.045,5,14),_e*.98,-.1,3.35),a),l(Pn(Ro(new bn(.17,.2,1.4,8)),_e*2,-.08,.35),c),l(Pn(Ro(new bn(.06,.07,1.5,6)),_e*2,-.08,-1.05),m),s(Pn(Ro(new bn(.085,.085,.12,6)),_e*2,-.08,-1.82),w);let Wt=new Lr(zl([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});Wt.translate(0,0,-.04),Wt.rotateY(-Math.PI/2),Wt.rotateZ(-_e*.3),Wt.translate(_e*.98,.3,1.45),l(Wt,i),s(Pn(Bi(.07,.05,.42),_e*1.32,1.42,2.72),a);let en=Bi(.95,.05,.42);en.rotateY(_e*.35),en.translate(_e*.62,-.02,-1.7),l(en,r),l(Pn(Bi(.08,.22,.7),_e*1.3,-.28,-.1),c),l(Pn(Ro(new bn(.11,.11,1.3,8)),_e*1.3,-.5,-.2),E);let F=new Oi(.11,.3,8);F.rotateX(-Math.PI/2),F.translate(_e*1.3,-.5,-1),l(F,T),l(Pn(Bi(.16,.12,.85),_e*3.88,-.12,1.6),c),o.push(zo(Pn(new Mi(.13,0),_e*3.9,-.06,1.15),_e<0?3:.3,_e<0?.25:3,_e<0?.2:.55)),s(Pn(Bi(.04,.05,2.2),_e*.78,.02,.2),y),s(Pn(Bi(.035,.035,2),_e*.54,.36,-.95),y)}s(Pn(Bi(.06,.035,1.9),0,.64,1.15),y),o.push(zo(Pn(new Mi(.1,0),0,.7,2.3),2.6,2.6,2.6));let Q=new Dr({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),Y=new Dr({color:729650,metalness:.9,roughness:.1,emissive:new et(.03,.2,.3)}),oe=new Ni({vertexColors:!0}),Ae=new Ni({vertexColors:!0}),nt=new Ni({vertexColors:!0,transparent:!0,blending:In,depthWrite:!1,side:di,fog:!1}),Ge=new qi(.5,14,7,0,Math.PI*2,0,Math.PI/2);Ge.scale(1.12,.95,2.5),Ge.translate(0,.33,-.95);let je=new Oi(.38,1,12,1,!0);je.rotateX(Math.PI/2),je.translate(0,0,.5);let De=new Oi(.2,.7,10,1,!0);De.rotateX(Math.PI/2),De.translate(0,0,.35);let Vt=new la(.37,14),At=Rn([Vl(zo(je,.45,1.8,2.8),0,1,1.3),Vl(zo(De,1.6,2.5,3.2),0,.7,1),zo(Vt,1.1,2,2.8)]),Nt=new Wi,at=[new Tn(Rn(n),Q),new Tn(Ge,Y),new Tn(Rn(t),oe),new Tn(Rn(o),Ae)];for(let _e of at)Nt.add(_e);let Ze=[];for(let _e of[-1,1]){let ht=new Tn(At,nt);ht.position.set(_e*.98,-.1,3.35),ht.renderOrder=2,Nt.add(ht),Ze.push(ht)}let yt=0;return Nt.traverse(_e=>{_e.isMesh&&(yt+=(_e.geometry.index?_e.geometry.index.count:_e.geometry.attributes.position.count)/3)}),{group:Nt,engines:Ze,hullMat:Q,engineMat:nt,navMat:Ae,tris:yt}}function Y_(n){let t=F0(),o=new Wi;o.name="player";let l=new Wi;l.name="player-visual",l.add(t.group),o.add(l),o.userData.engines=t.engines,o.userData.visual=l,o.userData.bank=0,o.userData.triangles=t.tris,n.scene&&n.scene.add(o);let s=o.position,f=o.quaternion,r=new ie,c={},m={},i=n,T=0,E=0,a=0,y=0,w=0,Z=0,O=!1,Q=0,Y=0,oe=0,Ae=0,nt=0,Ge=0,je=0,De=0,Vt=0,At=0,Nt=0,at=0,Ze=1,yt=0,_e=0,ht=0,Wt=0,en=0,F=0,V=0,he=0,L=0,Ee=0,xe=!0,St=!1,Se=new ie,Pt=new ie,ot=new ie,Me=new ie,Qe=new ie,ct=new ie,st=new ie,bt=new ie,qe=new ie,Et=new ie,G=new ie,Ce=new ie,ye=new ie,Pe=new ie,ke=new ie,Te=new ie,S=new Dn,d=new Dn,M=new zi,C=new Ci,W=new ie,re=new ie(0,1,0),Fe=new ie(0,0,1),rt={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},lt={speed:450,damage:10,life:1.7,color:Gl,size:1,homing:0,target:null},Ne={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},ze=[];for(let A=0;A<8;A++)ze.push({amount:0,dir:new ie,shieldOnly:!1,source:null});let gt=0,b={object:o,position:s,velocity:r,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new ie,stats:c,upgrades:m,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,pw:{laser:0,aegis:0,net:0,nets:0,infinity:0,overdrive:0,damage:0,storm:0,nano:0,netted:0},forward(A){return(A||new ie).set(0,0,-1).applyQuaternion(f)},up(A){return(A||new ie).set(0,1,0).applyQuaternion(f)},right(A){return(A||new ie).set(1,0,0).applyQuaternion(f)},update:N,setMode:pe,placeAt:ae,damage:ni,applyPickup:vi,applyUpgrade:yn,setVisible:be,reset:ce};function Ht(A){let U=i.audio;U&&U.play&&U.play(A)}let Ft=A=>m[A]|0;function an(){let A=Ft("engine"),U=Ft("plasma"),J=Ft("regen"),j=Ft("missiles");c.cruise=li.cruise*(1+.07*A),c.boostSpeed=li.boostSpeed*(1+.08*A),c.brakeSpeed=li.brakeSpeed,c.turnRate=li.turnRate*(1+.06*A),c.boostDrain=li.boostDrain*(1-.15*A),c.fireRate=li.fireRate*(1+.2*Ft("rapid")),c.plasma=U,c.damage=li.damage*(1+.15*Ft("power"))*(1+.35*U),c.boltSpeed=li.boltSpeed,c.boltSize=1+.3*U,c.boltLife=li.boltLife,c.spread=Ft("spread"),c.twin=Ft("twin"),c.homing=.15*Ft("homing"),c.maxHull=li.maxHull+25*Ft("hull"),c.maxShield=li.maxShield+25*Ft("shield"),c.shieldRegen=li.shieldRegen*(1+.4*J),c.shieldRegenDelay=li.shieldRegenDelay-.6*J,c.maxMissiles=li.maxMissiles+2*j,c.missileDamage=li.missileDamage*(1+.25*j),c.magnetRadius=li.magnetRadius+25*Ft("magnet"),c.armor=.1*Ft("armor"),b.maxHull=c.maxHull,b.maxShield=c.maxShield,b.maxMissiles=c.maxMissiles}function mn(){let A=Ft("twin"),U=Ft("plasma")>0?"PLASMA":"BLASTER";A>=2?U="TRI "+U:A===1&&(U="TWIN "+U),Ft("spread")>0&&(U+=" + SPREAD"),Ft("homing")>0&&(U="SEEKER "+U),b.weaponName=U}function yn(A){let U=lr[A];if(!U)return!1;let J=m[A]|0;if(J>=U.maxLevel)return!1;m[A]=J+1;let j=b.maxHull,te=b.maxShield,H=b.maxMissiles;return an(),b.hull=Math.min(b.maxHull,b.hull+(b.maxHull-j)+(A==="hull"?25:0)),b.shield=A==="shield"?b.maxShield:Math.min(b.maxShield,b.shield+(b.maxShield-te)),b.missiles=A==="missiles"?b.maxMissiles:Math.min(b.maxMissiles,b.missiles+(b.maxMissiles-H)),b.lastUpgrade=A,mn(),!0}function vi(A){switch(A){case"repair":{let U=Math.max(0,Math.min(b.maxHull-b.hull,Math.max(30,b.maxHull*.35)));return b.hull+=U,U}case"shield":{let U=Math.max(0,b.maxShield-b.shield);return b.shield=b.maxShield,De=0,U}case"missiles":{let U=Math.max(0,Math.min(b.maxMissiles-b.missiles,4));return b.missiles+=U,U}case"energy":return b.energy=1,O=!1,1;case"upgrade":{let U=Rl(i.rng,m,1);return U.length&&yn(U[0])?U[0]:(b.hull=b.maxHull,b.shield=b.maxShield,b.missiles=b.maxMissiles,null)}default:return 0}}function ni(A,U,J){if(!b.alive||!(A>0))return 0;let j=J==="hazard";if(!j&&b.invuln>0)return 0;if(b.pw.aegis>0)return!j&&i.fx&&i.fx.shieldHit&&(U&&typeof U.x=="number"?ye.subVectors(U,s):ye.set(0,0,-1).applyQuaternion(f),ye.normalize(),Pe.copy(s).addScaledVector(ye,b.radius*2.2),i.fx.shieldHit(Pe,ye)),0;A*=1-(c.armor||0),U&&typeof U.x=="number"?ye.set(U.x-s.x,U.y-s.y,U.z-s.z):J&&J.position?ye.subVectors(J.position,s):j?ye.set(0,-1,0):ye.set(0,0,-1).applyQuaternion(f),ye.lengthSq()<1e-8&&ye.set(0,0,-1).applyQuaternion(f),ye.normalize();let te=Math.min(Math.max(0,b.shield),A);b.shield-=te;let H=A-te;b.hull-=H,De=c.shieldRegenDelay;let I=H<=1e-6;j||(b.invuln=I?x0:S0);let it=i.fx;Pe.copy(s).addScaledVector(ye,b.radius*1.15),it&&(te>0&&it.shieldHit&&it.shieldHit(Pe,ye),H>0&&it.sparks&&it.sparks(Pe,ye,kl,10)),H>0&&(Ee=1),(!j||Nt<=0)&&(Ht(I?"shieldHit":"hit"),j&&(Nt=.8));let ve=ze[gt=gt+1&7];return ve.amount=A,ve.dir.copy(ye),ve.shieldOnly=I,ve.source=J||null,i.events&&i.events.emit("playerHit",ve),b.hull<=0?Ln():b.hull<b.maxHull*.25&&yt<=0&&(Ht("alarm"),yt=5),A}function Ln(){if(!b.alive)return;b.alive=!1,b.hull=0,b.boosting=!1,X(),b.aimTarget=null;let A=i.fx;A&&(A.explosion&&A.explosion(s,3.2,N0),A.debris&&A.debris(s,26,U0),A.shockwave&&A.shockwave(s,2.4,cs)),Ht("explosionL"),o.visible=!1,i.events&&i.events.emit("playerDied",{position:s.clone()})}function k(A,U,J){let j=c,te=b.pw.infinity>0;b.pw.netted>0&&(J*=.3),b.boosting=!!U.boost&&(te||!O&&b.energy>0),b.boosting?(te?(b.energy=1,O=!1):(b.energy-=j.boostDrain*A,b.energy<=0&&(b.energy=0,O=!0)),Q=0):(Q+=A,Q>a0&&(b.energy=Math.min(1,b.energy+r0*A)),O&&b.energy>=s0&&(O=!1));let H=(b.boosting?j.boostSpeed*(te?1.22:1):U.brake?j.brakeSpeed:j.cruise)*J;Z=ji(Z,H,H>Z?b.boosting?2.2:1.3:2.6,A)}function ge(A,U){let J=c;k(A,U,1),Se.set(0,0,-1).applyQuaternion(f),Pt.set(0,1,0).applyQuaternion(f),ot.set(1,0,0).applyQuaternion(f);let j=J.turnRate*(b.boosting?.82:U.brake?1.2:1),te=Gt(U.steerY||0,-1,1)*j,H=-Gt(U.steerX||0,-1,1)*j;b.boundaryWarning=0;let I=i.world;if(I&&I.bounds&&I.bounds.radius>0){let wt=I.bounds.center||W,Zt=I.bounds.radius;Qe.subVectors(wt,s);let pt=Qe.length();if(b.boundaryWarning=ts(Zt*.9,Zt,pt),pt>Zt){let ft=Gt((pt-Zt)/180,.15,1);Qe.multiplyScalar(1/pt);let Lt=Qe.dot(ot),It=Qe.dot(Pt),Dt=Qe.dot(Se),Bt=Math.atan2(-Lt,Dt),_t=Math.atan2(It,Math.sqrt(Lt*Lt+Dt*Dt));H=H*(1-.75*ft)+Gt(Bt*1.6,-1,1)*j*ft,te=te*(1-.75*ft)+Gt(_t*1.6,-1,1)*j*ft}}T=ji(T,te,10,A),E=ji(E,H,10,A);let it=Math.sqrt(Math.max(0,1-Se.y*Se.y)),ve=Math.atan2(ot.y,Pt.y);a=ji(a,Gt(-c0*ve,-yl,yl)*it,6,A),M.set(T*A,E*A,a*A,"YXZ"),f.multiply(S.setFromEuler(M)).normalize(),Se.set(0,0,-1).applyQuaternion(f);let tt=1-Math.exp(-l0*A);r.x+=(Se.x*Z-r.x)*tt,r.y+=(Se.y*Z-r.y)*tt,r.z+=(Se.z*Z-r.z)*tt,s.addScaledVector(r,A);let dt=I&&I.planet;b.altitude=dt&&dt.position?Math.max(0,s.distanceTo(dt.position)-(dt.radius||0)):0}function Je(A,U){let J=c,j=i.world;k(A,U,Ze);let te=J.turnRate*(b.boosting?.85:1),H=-Gt(U.steerX||0,-1,1)*te;if(b.boundaryWarning=0,j&&j.bounds&&j.bounds.radius>0){let Gn=j.bounds.center||W,Ji=j.bounds.radius,go=Gn.x-s.x,_o=Gn.z-s.z,oo=Math.sqrt(go*go+_o*_o);if(b.boundaryWarning=ts(Ji*.9,Ji,oo),oo>Ji){let Po=Gt((oo-Ji)/120,.15,1),eo=ns(Math.atan2(-go,-_o)-y);H=H*(1-.75*Po)+Gt(eo*1.6,-1,1)*te*Po}}E=ji(E,H,9,A),y=ns(y+E*A),w=ji(w,Gt(U.steerY||0,-1,1)*u0,4.5,A),T=0,a=0,M.set(w,y,0,"YXZ"),f.setFromEuler(M);let I=-1/0,it=-1/0;j&&j.heightAt&&(I=j.heightAt(s.x,s.z),it=j.heightAt(s.x+r.x*.25,s.z+r.z*.25),Number.isFinite(I)||(I=-1/0),Number.isFinite(it)||(it=I));let ve=Math.max(I,it),tt=Number.isFinite(I)&&Number.isFinite(it)?Gt((it-I)/.25,-80,80):0,dt=!1;St=!1;let wt=j?j.hazardLevel:null;if(wt!=null&&Number.isFinite(wt)&&ve<wt&&(St=!0,ve=wt,tt=0,j.hazardAt)){ke.set(s.x,wt-.5,s.z);let Gn=j.hazardAt(ke);dt=!!(Gn&&Gn.damagePerSec>0)}let Zt=dt?f0:Xr,pt=s.y-ve,ft=Math.cos(w),Lt=-Math.sin(y)*ft,It=-Math.cos(y)*ft,Dt=1-Math.exp(-m0*vt(j)*A);if(r.x+=(Lt*Z-r.x)*Dt,r.z+=(It*Z-r.z)*Dt,U.jump&&Ae<=0){r.y=Math.max(r.y,0)+_0,Ae=Pl,nt=.35,Ht("jump");let Gn=i.fx;Gn&&Gn.shockwave&&Number.isFinite(ve)&&pt<12&&(Me.set(s.x,ve+.3,s.z),Gn.shockwave(Me,.45,cs))}let Bt=-9;j&&j.gravityAt&&(j.gravityAt(s,qe),Bt=qe.y),Bt*=g0;let _t=Bt,nn=r.y,gn=nn-tt,wn=Z*Math.sin(w),Vn=w>.06;if(Vn&&(_t-=Bt*Math.min(1,w/.3),wn>nn&&(_t+=(wn-nn)*p0)),nt>0||Vn||pt>Zt+9||gn>4&&pt>Zt+.8)w<-.06&&nn>wn&&(_t+=(wn-nn)*2.2),pt<Zt+3&&gn<0&&(_t+=wl*Math.max(0,Zt-pt)-Cl*1.2*gn);else{_t-=Bt;let Gn=Zt-pt;_t+=(Gn>0?wl:d0)*Gn-Cl*gn}if(_t-=nn*h0,r.y+=_t*A,s.addScaledVector(r,A),Number.isFinite(ve)){let Gn=ve+(dt?-.4:.9);s.y<Gn&&(s.y=Gn,r.y<tt&&(r.y=Math.max(0,tt)))}b.altitude=Number.isFinite(ve)?s.y-ve:0,ht-=A,St&&!dt&&b.altitude<Zt+2.5&&Z>35&&ht<=0&&i.fx&&i.fx.sparks&&(ht=.06,Me.set(s.x,ve+.15,s.z),i.fx.sparks(Me,re,D0,3))}function vt(A){if(!A)return 1;if(typeof A.traction=="number")return A.traction;let U=A.envId&&bo[A.envId];return U&&typeof U.traction=="number"?U.traction:1}function ut(A){if(!b.alive||b.mode!=="hover"||Ge>0||!A)return;let U=A.strength>0?A.strength:1,J=U<6?U*v0:U,j=0,te=1,H=0,I=A.dir;if(I&&(I.x||I.y||I.z)){let ve=Math.sqrt(I.x*I.x+I.y*I.y+I.z*I.z);j=I.x/ve,te=I.y/ve,H=I.z/ve}r.y<0&&(r.y=0),r.x+=j*J,r.y+=te*J,r.z+=H*J,nt=1.2,Ge=.6,Ht("jumpPad");let it=i.fx;it&&it.shockwave&&it.shockwave(A.position||s,1.2,cs)}n.events&&n.events.on&&n.events.on("jumpPad",ut);function Xt(){let A=i.world;if(!(!A||!A.collideSphere))for(let U=0;U<3;U++){let J=A.collideSphere(s,b.radius,st);if(!(J>0))break;st.lengthSq()<1e-8&&(r.lengthSq()>1e-6?st.copy(r).negate():st.set(0,1,0)),st.normalize(),s.addScaledVector(st,Math.min(J,20)+.02);let j=r.dot(st);if(j>=0)continue;let te=-j;if(!(b.mode==="hover"&&st.y>.62)&&te>Ll){if(r.addScaledVector(st,-j*(1+E0)),Z*=.55,b.mode==="space"?(ot.set(1,0,0).applyQuaternion(f),Pt.set(0,1,0).applyQuaternion(f),E-=st.dot(ot)*2.6,T+=st.dot(Pt)*2.6):E-=(st.x*Math.cos(y)-st.z*Math.sin(y))*2.6,je<=0&&(je=.4,bt.copy(s).addScaledVector(st,-b.radius),b.damage((te-Ll)*.55+3,bt,"collision"),i.fx&&i.fx.sparks&&i.fx.sparks(bt,st,kl,16),!b.alive))return}else r.addScaledVector(st,-j)}}function tn(A){Ze=1,b.hazard=null;let U=i.world;if(!U||!U.hazardAt){Vt=0;return}ke.copy(s),b.mode==="hover"&&(ke.y-=b.radius*.85);let J=U.hazardAt(ke);if(!J){Vt=0,At=0;return}b.hazard=J.type||"hazard",(J.slow>0||J.type==="water")&&(Ze=1-Gt(J.slow>0?J.slow:.45,0,.9));let j=J.damagePerSec||0;if(j>0){if(Vt+=j*A,At-=A,At<=0){At=T0;let te=Vt;Vt=0,b.damage(te,null,"hazard")}at-=A,at<=0&&i.fx&&i.fx.smoke&&(at=.15,i.fx.smoke(s,.9))}}function P(A,U,J){let j=A.radius||0,te=A.position.x-s.x,H=A.position.y-s.y,I=A.position.z-s.z,it=te*te+H*H+I*I,ve=J+j;if(it>ve*ve)return!1;let tt=te*Se.x+H*Se.y+I*Se.z;if(tt<=0)return!1;let dt=tt*Math.sqrt(Math.max(0,1-U*U))/U+j*.75;return it-tt*tt<=dt*dt}function X(){b.lockTarget=null,b.locked=!1,b.lockProgress=0,F=0}function fe(A,U){_e-=A;let J=b.lockTarget;J&&(J.alive===!1||!J.position||!P(J,b.locked?y0:Ol,b.locked?R0:Dl))&&(J=null),!J&&U&&(J=U.nearestInCone(s,Se,Ol,Dl),J&&(J.alive===!1||!J.position)&&(J=null)),J!==b.lockTarget&&(b.lockTarget=J,b.locked=!1,F=0,J&&_e<=0&&(Ht("lock"),_e=.3)),J&&!b.locked&&(F+=A,F>=Nl&&(b.locked=!0,Ht("locked"))),b.lockProgress=J?b.locked?1:F/Nl:0}function se(A,U,J){G.copy(J).applyQuaternion(d).add(s),Qe.subVectors(Et,G),Qe.lengthSq()<1e-6&&Qe.copy(Se),Qe.normalize(),A.fireBolt("player",G,Qe,lt),U&&U.muzzle&&U.muzzle(G,Qe,lt.color,r)}function we(A,U,J){let j=c,te=i.fx;d.copy(f).multiply(l.quaternion),lt.speed=J,lt.life=j.boltLife,lt.size=j.boltSize,lt.homing=j.homing,lt.target=j.homing>0?U||(b.locked?b.lockTarget:null):null,lt.color=j.plasma>0?I0:Gl;let H=b.pw.damage>0?2:1;if(lt.damage=j.damage*H*(j.twin>=2?.75:j.twin===1?.8:1),j.twin>=1?(se(A,te,Hl),se(A,te,Bl),j.twin>=2&&se(A,te,ba)):(Wt^=1,se(A,te,Wt?Bl:Hl)),j.spread>0){lt.damage=j.damage*.55*H,lt.life=j.boltLife*.65,lt.size=j.boltSize*.85,lt.homing=0,lt.target=null,G.copy(ba).applyQuaternion(d).add(s),Qe.subVectors(Et,G).normalize(),Ce.set(0,1,0).applyQuaternion(d);for(let I=1;I<=j.spread;I++)Me.copy(Qe).applyAxisAngle(Ce,I*Fl),A.fireBolt("player",G,Me,lt),Me.copy(Qe).applyAxisAngle(Ce,-I*Fl),A.fireBolt("player",G,Me,lt)}Y+=1/(j.fireRate*(b.pw.overdrive>0?2:1)),Ht("laser")}function Ue(A){let U=b.pw,J=i.powers,j=b.locked&&b.lockTarget&&b.lockTarget.alive!==!1?b.lockTarget:null;if(d.copy(f).multiply(l.quaternion),U.nets>0&&J&&J.launchNet){oe=.6,G.copy(ba).applyQuaternion(d).add(s),J.launchNet(G,Se,j||b.aimTarget,Math.max(60,Z)),--U.nets<=0&&(U.net=0);return}let te=U.storm>0;if(oe=te?.13:C0,!te&&b.missiles<=0||!A||!A.fireMissile){Ht("click");return}en^=1,G.copy(en?L0:P0).applyQuaternion(d).add(s),Ne.speed=Math.max(60,Z)+45,Ne.damage=c.missileDamage*(U.damage>0?2:1),A.fireMissile("player",G,Se,j||(te?b.aimTarget:null),Ne),te||b.missiles--}function He(A,U){Y-=A,oe-=A,Y<-A&&(Y=-A),Se.set(0,0,-1).applyQuaternion(f);let J=i.enemies,j=i.weapons,te=!!(J&&J.nearestInCone);fe(A,te?J:null);let H=te?J.nearestInCone(s,Se,A0,b0):null;H&&(H.alive===!1||!H.position)&&(H=null);let I=c.boltSpeed+Math.max(0,r.dot(Se)),it=!1;if(H){ga(s,H.position,H.velocity||W,I,Et),Qe.subVectors(Et,s);let dt=Qe.length();it=dt>1&&Qe.dot(Se)>=dt*w0}it||(H=null,Et.copy(s).addScaledVector(Se,ls)),b.aimTarget=H,b.aimPoint.copy(Et);let ve=!!U.fire;if(!ve&&te&&Y<=0&&i.settings&&i.settings.autoFire){let dt=H&&P(H,Ul,Il)?H:J.nearestInCone(s,Se,Ul,Il);ve=!!(dt&&dt.alive!==!1)}let tt=i.powers;b.pw.laser>0&&tt&&tt.laser?ve?(d.copy(f).multiply(l.quaternion),G.copy(ba).applyQuaternion(d).add(s),Qe.subVectors(Et,G),Qe.lengthSq()<1e-6&&Qe.copy(Se),Qe.normalize(),tt.laser(A,G,Qe,b.pw.damage>0?2:1)):tt.laser(A,null):ve&&Y<=0&&j&&j.fireBolt&&we(j,H,I),U.missile&&oe<=0&&Ue(j)}function We(A){let U=c,J=U.turnRate||1,j=Gt(Z/U.boostSpeed,0,1),te=.93+.07*Math.sin(L*53)*Math.sin(L*37),H=(.55+j*.7+(b.boosting?.55:0))*te;b.boosting?t.engineMat.color.setRGB(H*1.3,H*1.1,H*.95):t.engineMat.color.setRGB(H,H,H);let I=i.fx;if(I&&I.engineGlow)I.engineGlow(o,.35+j*.75+(b.boosting?.6:0));else{let dt=(.5+j*1.1+(b.boosting?.9:0))*te;t.engines[0].scale.set(1,1,dt),t.engines[1].scale.set(1,1,dt)}let it,ve=0;if(b.mode==="hover"){let dt=Math.cos(y),wt=-Math.sin(y),Zt=r.x*dt+r.z*wt;it=Gt(E/J,-1.2,1.2)*.62-Gt(Zt/45,-.3,.3);let pt=i.world;if(pt&&pt.groundNormalAt&&!St&&b.altitude<Xr+7){pt.groundNormalAt(s.x,s.z,ct);let ft=1-Gt((b.altitude-Xr)/7,0,1),Lt=Math.max(.25,ct.y),It=-Math.sin(y),Dt=-Math.cos(y);ve=Math.atan(-(ct.x*It+ct.z*Dt)/Lt)*.75*ft,it+=Math.atan(-(ct.x*dt+ct.z*wt)/Lt)*.75*ft}}else it=Gt(E/J,-1.2,1.2)*.75,ve=Gt(T/J,-1,1)*.07;V=ji(V,it,7,A),he=ji(he,ve,6,A),l.rotation.set(he,0,V),o.userData.bank=V,b.bank=V;let tt=L%1.4;t.navMat.color.setScalar(tt<.09||tt>.2&&tt<.27?2.2:.45),Ee>0&&(Ee=Math.max(0,Ee-A*5),t.hullMat.emissive.setRGB(Ee*1.6,Ee*.2,Ee*.12))}function N(A,U,J){if(J&&(i=J),!(A>0))return;A>.05&&(A=.05);let j=U||rt;if(L+=A,!b.alive){b.boosting=!1;return}b.invuln>0&&(b.invuln=Math.max(0,b.invuln-A));let te=b.pw;for(let H in te)H!=="nets"&&te[H]>0&&(te[H]=Math.max(0,te[H]-A));te.net<=0&&(te.nets=0),te.nano>0&&!i.netAuthority&&b.hull<b.maxHull&&(b.hull=Math.min(b.maxHull,b.hull+9*A)),Ae-=A,nt-=A,Ge-=A,je-=A,yt-=A,Nt-=A,b.jumpReady=Ae<=0?1:1-Ae/Pl,b.mode==="hover"?Je(A,j):ge(A,j),Xt(),b.alive&&(tn(A),b.alive&&(De-=A,De<=0&&b.shield<b.maxShield&&(b.shield=Math.min(b.maxShield,b.shield+c.shieldRegen*A)),He(A,j),We(A),b.speed=r.length(),b.throttle01=Gt(Z/c.boostSpeed,0,1)))}function $(){T=E=a=0,V=he=0,l.rotation.set(0,0,0),o.userData.bank=0,b.bank=0,nt=0,Ae=0,Ge=0,je=0,Vt=0,At=0,Ze=1,St=!1}function pe(A){let U=A==="hover"?"hover":"space";Te.set(0,0,-1).applyQuaternion(f),b.mode=U,U==="hover"&&(y=Math.atan2(-Te.x,-Te.z),w=0,M.set(0,y,0,"YXZ"),f.setFromEuler(M)),T=E=a=0,nt=0}function ae(A,U){if(A&&s.set(A.x,A.y,A.z),U&&(U.x||U.y||U.z)?Te.set(U.x,U.y,U.z).normalize():Te.set(0,0,-1).applyQuaternion(f),Z=c.cruise*.5,b.mode==="hover"){y=Math.atan2(-Te.x,-Te.z),w=0,M.set(0,y,0,"YXZ"),f.setFromEuler(M),r.set(-Math.sin(y)*Z,0,-Math.cos(y)*Z);let J=i.world;if(J&&J.heightAt){let j=J.heightAt(s.x,s.z);J.hazardLevel!=null&&Number.isFinite(J.hazardLevel)&&j<J.hazardLevel&&(j=J.hazardLevel),Number.isFinite(j)&&(s.y<j+Xr&&(s.y=j+Xr),b.altitude=s.y-j)}}else C.lookAt(W,Te,Math.abs(Te.y)>.99?Fe:re),f.setFromRotationMatrix(C),r.copy(Te).multiplyScalar(Z);$(),X(),b.aimTarget=null,b.invuln=M0,b.speed=Z,b.throttle01=Gt(Z/c.boostSpeed,0,1),Se.set(0,0,-1).applyQuaternion(f),b.aimPoint.copy(s).addScaledVector(Se,ls),o.updateMatrixWorld(!0)}function be(A){xe=!!A,o.visible=xe&&b.alive}function ce(){for(let A in m)delete m[A];for(let A in b.pw)b.pw[A]=0;an(),b.hull=b.maxHull,b.shield=b.maxShield,b.energy=1,b.missiles=b.maxMissiles,b.alive=!0,b.mode="space",b.boosting=!1,b.invuln=0,b.hazard=null,b.lastUpgrade=null,s.set(0,0,0),f.identity(),r.set(0,0,0),Z=0,y=0,w=0,O=!1,Q=0,Y=0,oe=0,De=0,yt=0,_e=0,Nt=0,at=0,ht=0,Ee=0,t.hullMat.emissive.setRGB(0,0,0),$(),X(),b.aimTarget=null,b.aimPoint.set(0,0,-ls),b.speed=0,b.throttle01=0,b.altitude=0,b.boundaryWarning=0,b.jumpReady=1,o.visible=xe,mn()}return ce(),b}var $t=Math.PI*2,fs=new Ci,us=new Ci,Wo=new Dn,ds=new zi,Ra=new ie,Aa=new ie,$i=new ie,qr=new et,Jt=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,o,l){return us.compose(Ra.set(t[0],t[1],t[2]),Wo.setFromEuler(ds.set(o[0],o[1],o[2])),Aa.setScalar(l||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(us):t.identity()}add(t,o={}){let l=t.index?t.toNonIndexed():t,s=o.s===void 0?1:o.s;typeof s=="number"?Aa.set(s,s,s):Aa.set(s[0],s[1],s[2]),o.q?Wo.copy(o.q):o.r?Wo.setFromEuler(ds.set(o.r[0],o.r[1],o.r[2])):Wo.identity(),o.p?Ra.set(o.p[0],o.p[1],o.p[2]):Ra.set(0,0,0),fs.compose(Ra,Wo,Aa),this.hasBase&&fs.premultiply(us),o.c&&o.c.isColor?qr.copy(o.c):qr.set(o.c===void 0?8947848:o.c);let f=l.attributes.position,r=f.count-f.count%3,c=o.j===void 0?.07:o.j,m=o.g||0;for(let i=0;i<r;i+=3){let T=1+(this.rng()-.5)*2*c;for(let E=0;E<3;E++)$i.fromBufferAttribute(f,i+E).applyMatrix4(fs),this.pos.push($i.x,$i.y,$i.z),this.col.push(qr.r*T,qr.g*T,qr.b*T),this.glow.push(m)}return l!==t&&l.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new lo;return t.setAttribute("position",new Xi(this.pos,3)),t.setAttribute("color",new Xi(this.col,3)),t.setAttribute("glow",new Xi(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},$e=(n,t,o)=>new Ui(n,t,o),Ut=(n,t,o,l=8,s=!1)=>new bn(n,t,o,l,1,s),Bn=(n,t=10,o=7)=>new qi(n,t,o),Wl=(n,t=0)=>new Mi(n,t),ti=(n,t,o=6,l=24,s=$t)=>new Nn(n,t,o,l,s),Pi=(n,t,o=6)=>new Oi(n,t,o);function ur(n,t=1,o={}){let l=Fi((n*9973^1540483477)>>>0),s=new Mi(1,t),f=s.attributes.position,r=l()*$t,c=l()*$t,m=l()*$t,i=l()*$t,T=o.sx||.85+l()*.4,E=o.sy||.68+l()*.36,a=o.sz||.85+l()*.4,y=o.amp===void 0?.2:o.amp,w=[],Z=o.cuts===void 0?3:o.cuts;for(let Q=0;Q<Z;Q++){let Y=l()*2-1,oe=l()*$t,Ae=Math.sqrt(1-Y*Y);w.push(Ae*Math.cos(oe),Y,Ae*Math.sin(oe),.55+l()*.3)}let O=0;for(let Q=0;Q<f.count;Q++){let Y=f.getX(Q),oe=f.getY(Q),Ae=f.getZ(Q),nt=1+y*Math.sin(Y*3.1+r)*Math.sin(oe*2.7+c)*Math.sin(Ae*3.3+m)+y*.4*Math.sin(Y*7.3+oe*5.1+Ae*6.2+i);Y*=nt,oe*=nt,Ae*=nt;for(let je=0;je<w.length;je+=4){let De=Y*w[je]+oe*w[je+1]+Ae*w[je+2]-w[je+3];De>0&&(Y-=w[je]*De*.9,oe-=w[je+1]*De*.9,Ae-=w[je+2]*De*.9)}Y*=T,oe*=E,Ae*=a,f.setXYZ(Q,Y,oe,Ae);let Ge=Math.sqrt(Y*Y+oe*oe+Ae*Ae);Ge>O&&(O=Ge)}return s.scale(1/O,1/O,1/O),s}function Xl(n={}){let t=new Gr({vertexColors:!0,flatShading:!0,roughness:n.roughness??.78,metalness:n.metalness??.15}),o=So("glow","float"),l=pa.x.mul(.23).add(pa.z.mul(.17)).add(pa.y.mul(.11)),s=Go(.6,ri(Yi.mul(n.blinkRate??3.2).add(l))),f=o.max(0).add(o.negate().max(0).mul(s));return t.emissiveNode=So("color","vec3").mul(f),t}function ql(n={}){let t=new Gr({vertexColors:!0,flatShading:!0,roughness:n.roughness??.94,metalness:n.metalness??.05});if(n.spin){let o=So("spin","vec4"),l=So("ctr","vec3"),s=Yi.mul(o.w),f=Ur(s),r=ri(s),c=rl.sub(l),m=o.xyz;t.positionNode=l.add(c.mul(f)).add(il(m,c).mul(r)).add(m.mul(co(m,c)).mul(f.oneMinus()))}return t}function Yl(n){let t=n.count,o=n.box,l=n.rng||Math.random,s=new Float32Array(t*4);for(let oe=0;oe<t*4;oe++)s[oe]=l();let f=Br(new xo(s,4)),r=un(new ie),c=un(new et(n.color)),m=un(n.opacity??1),i=n.flutter||0,T=f.w.mul($t),E=ua(f.xyz.add(r.div(o)).sub(es.div(o))).sub(.5).mul(o),a=fn(ri(Yi.mul(1.3).add(T)),ri(Yi.mul(.9).add(T.mul(1.7))).mul(.5),Ur(Yi.mul(1.1).add(T.mul(2.3)))).mul(i),y=new kr({transparent:!0,depthWrite:!1,blending:n.additive?In:Xa});y.positionNode=es.add(E).add(a),y.scaleNode=Sn(n.size).mul(f.w.mul(.8).add(.6));let w=Sn(1).sub(gi(.62,.98,E.length().div(o*.5))),Z=no().sub(.5).length().mul(2),O=Sn(1).sub(gi(.15,1,Z)),Q=c;n.twinkle&&(Q=c.mul(ri(Yi.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(n.twinkle).add(.3))),n.embers&&(Q=c.mul(Go(1-n.embers,f.y).mul(3.2).add(.35))),y.colorNode=Q,y.opacityNode=O.mul(w).mul(m),y.fog=!!n.fog;let Y=new Pr(y);return Y.count=t,Y.frustumCulled=!1,Y.renderOrder=5,{object:Y,uDrift:r,uColor:c,uOpacity:m,update(oe,Ae,nt,Ge){r.value.x+=Ae*oe,r.value.y+=nt*oe,r.value.z+=Ge*oe},dispose(){y.dispose()}}}var dr=0,pr=1,ps=2;function hs(n,t,o,l,s,f,r,c,m,i,T,E,a){let y={position:new ie,radius:0,type:n,r:c,ax:t,ay:o,az:l,bx:s,by:f,bz:r,nx:m,ny:i,nz:T,R:E||0,ref:a||null,active:!0,_hs:0};return n===pr?(y.position.set((t+s)/2,(o+f)/2,(l+r)/2),y.radius=Math.hypot(s-t,f-o,r-l)/2+c):(y.position.set(t,o,l),y.radius=n===ps?E+c:c),y}var hr=(n,t,o,l,s)=>hs(dr,n,t,o,n,t,o,l,0,1,0,0,s),H0=(n,t,o,l,s,f,r,c)=>hs(pr,n,t,o,l,s,f,r,0,1,0,0,c),ms=(n,t,o,l,s,f,r,c,m)=>hs(ps,n,t,o,n,t,o,c,l,s,f,r,m),Hn={x:0,y:0,z:0};function wa(n,t,o,l){if(n.type===dr){Hn.x=n.ax,Hn.y=n.ay,Hn.z=n.az;return}if(n.type===pr){let a=n.bx-n.ax,y=n.by-n.ay,w=n.bz-n.az,Z=a*a+y*y+w*w,O=Z>0?((t-n.ax)*a+(o-n.ay)*y+(l-n.az)*w)/Z:0;O=O<0?0:O>1?1:O,Hn.x=n.ax+a*O,Hn.y=n.ay+y*O,Hn.z=n.az+w*O;return}let s=t-n.ax,f=o-n.ay,r=l-n.az,c=s*n.nx+f*n.ny+r*n.nz,m=s-n.nx*c,i=f-n.ny*c,T=r-n.nz*c,E=Math.sqrt(m*m+i*i+T*T);E<1e-6&&(Math.abs(n.nx)<.9?(m=0,i=-n.nz,T=n.ny):(m=n.nz,i=0,T=-n.nx),E=Math.sqrt(m*m+i*i+T*T)),Hn.x=n.ax+m/E*n.R,Hn.y=n.ay+i/E*n.R,Hn.z=n.az+T/E*n.R}function Ca(n,t,o,l,s,f){wa(n,t,o,l);let r=t-Hn.x,c=o-Hn.y,m=l-Hn.z,i=r*r+c*c+m*m,T=n.r+s;if(i>=T*T)return 0;let E=Math.sqrt(i);return E>1e-6?f.set(r/E,c/E,m/E):f.set(0,1,0),T-E}function gs(n,t,o,l,s,f,r,c,m){let i=-1;if(n.type===dr)i=Kr(t,o,l,s,f,r,n.ax,n.ay,n.az,n.r);else if(n.type===pr)i=B0(t,o,l,s,f,r,n);else{let Q=Kr(t,o,l,s,f,r,n.ax,n.ay,n.az,n.R+n.r);if(Q<0||Q>c)return-1;for(let Y=0;Y<48&&Q<=c;Y++){let oe=t+s*Q,Ae=o+f*Q,nt=l+r*Q;wa(n,oe,Ae,nt);let Ge=Math.hypot(oe-Hn.x,Ae-Hn.y,nt-Hn.z)-n.r;if(Ge<.03){i=Q;break}Q+=Ge}}if(i<0||i>c)return-1;let T=t+s*i,E=o+f*i,a=l+r*i;wa(n,T,E,a);let y=T-Hn.x,w=E-Hn.y,Z=a-Hn.z,O=Math.sqrt(y*y+w*w+Z*Z);return O>1e-6?m.set(y/O,w/O,Z/O):m.set(-s,-f,-r),i}function Kr(n,t,o,l,s,f,r,c,m,i){let T=n-r,E=t-c,a=o-m,y=T*l+E*s+a*f,w=T*T+E*E+a*a-i*i;if(w<=0)return 0;let Z=y*y-w;return Z<0||y>0?-1:-y-Math.sqrt(Z)}function B0(n,t,o,l,s,f,r){let c=r.bx-r.ax,m=r.by-r.ay,i=r.bz-r.az,T=n-r.ax,E=t-r.ay,a=o-r.az,y=c*c+m*m+i*i,w=c*l+m*s+i*f,Z=c*T+m*E+i*a,O=l*T+s*E+f*a,Q=T*T+E*E+a*a,Y=r.r;if(wa(r,n,t,o),(n-Hn.x)**2+(t-Hn.y)**2+(o-Hn.z)**2<=Y*Y)return 0;let oe=y-w*w;if(oe>1e-9){let Ge=y*O-Z*w,je=y*Q-Z*Z-Y*Y*y,De=Ge*Ge-oe*je;if(De<0)return-1;let Vt=(-Ge-Math.sqrt(De))/oe,At=Z+Vt*w;if(At>0&&At<y)return Vt>=0?Vt:-1;let Nt=At<=0?r.ax:r.bx,at=At<=0?r.ay:r.by,Ze=At<=0?r.az:r.bz;return Kr(n,t,o,l,s,f,Nt,at,Ze,Y)}let Ae=Kr(n,t,o,l,s,f,r.ax,r.ay,r.az,Y),nt=Kr(n,t,o,l,s,f,r.bx,r.by,r.bz,Y);return Ae<0?nt:nt<0?Ae:Math.min(Ae,nt)}function Kl(n){let t=dl(n),o=[],l=[],s=new ie,f=new ie,r={t:-1,collider:null,normal:new ie};return{list:o,hit:r,add(c){return o.push(c),t.insert(c),c},collide(c,m,i,T,E,a){s.set(c,m,i),t.query(s,T,l);let y=0;for(let w=0;w<l.length;w++){let Z=l[w];if(!Z.active||Z===a)continue;let O=Ca(Z,c,m,i,T,f);O>y&&(y=O,E.copy(f),r.collider=Z)}return y},raycast(c,m,i,T,E,a,y){r.t=-1,r.collider=null;let w=1/0,Z=n;for(let O=0;O<y;O+=Z){let Q=Math.min(y,O+Z),Y=(O+Q)*.5;s.set(c+T*Y,m+E*Y,i+a*Y),t.query(s,(Q-O)*.5+.01,l);for(let oe=0;oe<l.length;oe++){let Ae=l[oe];if(!Ae.active)continue;let nt=gs(Ae,c,m,i,T,E,a,y,f);nt>=0&&nt<w&&(w=nt,r.t=nt,r.collider=Ae,r.normal.copy(f))}if(w<=Q)break}return r.t>=0},near(c,m,i,T){t.query(c,m,l);let E=T;for(let a=0;a<l.length;a++){let y=l[a];if(!y.active)continue;let w=m+y.radius;y.position.distanceToSquared(c)<w*w&&(i[E++]=y)}return E},overlaps(c,m,i,T){s.set(c,m,i),t.query(s,T,l);for(let E=0;E<l.length;E++){let a=l[E];if(a.active&&Ca(a,c,m,i,T,f)>0)return!0}return!1},clear(){t.clear(),o.length=0}}}var kn=(n,t,o,l)=>({t:dr,a:[n,t,o],r:l}),An=(n,t,o,l,s,f,r)=>({t:pr,a:[n,t,o],b:[l,s,f],r}),G0=(n,t,o,l,s,f,r,c)=>({t:ps,a:[n,t,o],n:[l,s,f],R:r,r:c}),ei=new ie,yo=new ie,ya=new ie,Q_=new Ci;function jl(n,t,o,l,s){for(let f=0;f<n.length;f++){let r=n[f];ei.set(r.a[0],r.a[1],r.a[2]).applyMatrix4(t);let c;r.t===dr?c=hr(ei.x,ei.y,ei.z,r.r*o,l):r.t===pr?(yo.set(r.b[0],r.b[1],r.b[2]).applyMatrix4(t),c=H0(ei.x,ei.y,ei.z,yo.x,yo.y,yo.z,r.r*o,l)):(ya.set(r.n[0],r.n[1],r.n[2]).transformDirection(t),c=ms(ei.x,ei.y,ei.z,ya.x,ya.y,ya.z,r.R*o,r.r*o,l)),s.push(c)}return s}var fr=11844808,uo=9081502,po=4870748,k0=1846362,Ao=16766106,Yr=8382207,ho=16725032,V0=4259696,wo=16742950;function Zl(n){let t=new Jt(n),o=new Jt(n);t.add(Ut(7,7,124,10),{c:uo});for(let s of[-30,-18,18,30])t.add(Ut(9,9,4,10),{p:[0,s,0],c:po});t.add(Bn(18,16,10),{c:fr}),t.add(ti(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Ao,g:2.4,j:0});for(let s of[-8.5,8.5])t.add(ti(16,.6,4,36),{p:[0,s,0],r:[Math.PI/2,0,0],c:Ao,g:2,j:0});t.add(Ut(13,13,16,12),{p:[0,46,0],c:fr}),t.add(ti(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Ao,g:2.2,j:0}),t.add(ti(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:Yr,g:1.8,j:0}),t.add(Pi(13,9,12),{p:[0,58.5,0],c:uo}),t.add(Ut(.6,.6,30,5),{p:[0,76,0],c:po}),t.add(Pi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:fr}),t.add(Bn(1.2,6,4),{p:[0,91.5,0],c:ho,g:-5,j:0}),t.add(Ut(10,11,20,10),{p:[0,-48,0],c:fr}),t.add(Pi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:uo}),t.add(ti(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Ao,g:2,j:0});for(let s of[-1,1])t.add($e(44,4,4),{p:[s*32,-40,0],c:uo}),t.add($e(7,9,9),{p:[s*56,-40,0],c:fr}),t.add($e(.6,5,5),{p:[s*59.8,-40,0],c:Yr,g:1.6,j:0}),t.add(Bn(.9,6,4),{p:[s*56,-34.6,0],c:s>0?V0:ho,g:-4,j:0});for(let s of[-1,1]){t.add($e(2.4,2.4,74),{p:[0,32,s*44],c:po});for(let f=0;f<3;f++){let r=s*(21+f*22);t.add($e(32,.5,19),{p:[0,32,r],c:k0,j:.15}),t.add($e(32.6,.7,.7),{p:[0,32,r-9.6],c:uo}),t.add($e(32.6,.7,.7),{p:[0,32,r+9.6],c:uo})}t.add(Bn(.8,6,4),{p:[0,33.5,s*81],c:Ao,g:-3.5,j:0})}for(let s=0;s<9;s++)t.add($e(.8,.8,.8),{p:[7.3,-27+s*6.6,0],c:s%2?Yr:Ao,g:-2.6,j:0});o.add(ti(62,5.6,8,72),{r:[Math.PI/2,0,0],c:fr}),o.add(ti(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Ao,g:2.3,j:0}),o.add(ti(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:Yr,g:1.5,j:0});for(let s=0;s<4;s++){let f=s*Math.PI/2;o.add(Ut(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:uo})}for(let s=0;s<12;s++){let f=s*$t/12+.26;o.add($e(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:s%3?uo:po}),o.add(Bn(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:s%2?ho:Yr,g:-3,j:0})}let l=[An(0,-66,0,0,62,0,10),kn(0,0,0,19),kn(0,47,0,14),kn(0,-50,0,12),An(-60,-40,0,60,-40,0,5),An(0,32,-78,0,32,-12,10),An(0,32,12,0,32,78,10),G0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:o.build(),colliders:l,radius:100}}function Ql(n){let t=new Jt(n),o=5922664,l=4541010,s=3027512,f=9054756,r=3814964,c=(E,a,y,w,Z,O)=>t.add(Ut(w,y,a-E,6),{p:[0,0,(E+a)/2],r:[Math.PI/2,0,0],s:[1,1,Z],c:O});c(-150,-95,5,15,.55,o),c(-95,-16,15,24,.58,o),t.add($e(6,6,120),{p:[0,12,-80],c:l}),t.add($e(46,2,40),{p:[0,-2,-45],c:l}),t.add($e(48,.8,4),{p:[0,-.6,-64],c:f});for(let E of[-118,-70,-38]){t.add($e(8,3,8),{p:[0,16,E],c:s}),t.add(Ut(3.6,4,3,8),{p:[0,19,E],c:l});for(let a of[-1,1])t.add(Ut(.6,.6,12,5),{p:[a*1.4,19.6,E-6],r:[Math.PI/2+(E===-70?.25:0),0,0],c:s})}for(let E=0;E<10;E++){let a=-140+n()*120,y=n()<.5?-1:1;t.add($e(2+n()*3,1.5+n()*2,2+n()*4),{p:[y*(6+(a+150)*.12),(n()-.3)*8,a],c:wo,g:2.6+n()*1.5,j:0})}for(let E=0;E<5;E++)t.add(ti(19-E*1.2,.7,4,10,Math.PI*(.9+n()*.4)),{p:[0,0,-14+E*2.2],r:[0,0,n()*2],s:[1,.62,1],c:r});t.add($e(10,6,6),{p:[3,-2,-13],c:wo,g:3.4,j:0}),t.add(Bn(1.1,6,4),{p:[0,8,-150],c:ho,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),c(0,108,24,26,.6,o),t.add($e(54,2.2,46),{p:[0,-3,50],c:l}),t.add($e(56,.9,4),{p:[0,-1.6,30],c:f}),t.add($e(13,22,18),{p:[0,22,66],c:l}),t.add($e(20,5,11),{p:[0,34,64],c:o}),t.add($e(18,1.1,.4),{p:[0,34.6,58.4],c:Ao,g:1.1,j:0}),t.add(Ut(.5,.5,14,5),{p:[4,43,66],c:s}),t.add(Bn(.9,6,4),{p:[4,50.5,66],c:ho,g:-4.5,j:0});for(let[E,a,y]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(Ut(8,7,14,10),{p:[E,a,113],r:[Math.PI/2,0,0],c:s}),t.add(Ut(5.6,5.6,.6,10),{p:[E,a,120.2],r:[Math.PI/2,0,0],c:y?5943551:1711136,g:y?1.4:0,j:0});for(let E=0;E<6;E++)t.add($e(2.5,2,3),{p:[(n()-.5)*40,6+n()*8,10+n()*90],c:wo,g:2.4+n(),j:0});for(let E=0;E<4;E++)t.add(ti(21-E*1.4,.8,4,10,Math.PI*(.8+n()*.5)),{p:[0,0,1+E*2],r:[0,0,1+n()*2],s:[1,.6,1],c:r});let m=t.baseMatrix(new Ci);t.clearBase();let i=[An(0,0,-146,0,0,-95,9),An(0,0,-95,0,0,-18,17),kn(0,14,-80,8)],T=[An(0,0,4,0,0,106,19),kn(0,24,66,13),kn(0,2,114,15)];return z0(T,m,i),{hull:t.build(),colliders:i,radius:160}}function z0(n,t,o){for(let l of n)ei.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t),l.t===dr?o.push(kn(ei.x,ei.y,ei.z,l.r)):(yo.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),o.push(An(ei.x,ei.y,ei.z,yo.x,yo.y,yo.z,l.r)))}function $l(n,t,o,l,s,f){let r=Math.floor(t()*6);n.setBase([o,l,s],[t()*$t,t()*$t,t()*$t],f);let c=[uo,po,5922664,6965818][Math.floor(t()*4)],m;switch(r){case 0:n.add($e(14,.9,8),{c}),n.add($e(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),m=7.5;break;case 1:n.add($e(1.4,1.4,24),{c:po}),n.add($e(1.4,1.4,24),{p:[4,0,0],c:po});for(let i=-2;i<=2;i++)n.add($e(4,.6,.6),{p:[2,0,i*5],r:[0,.6,0],c:po});m=12;break;case 2:n.add($e(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),n.add($e(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),m=7.5;break;case 3:n.add(ur(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),m=4.5;break;case 4:n.add(Ut(2.2,2.2,12,8),{c}),n.add(Ut(2.5,2.5,1,8),{p:[0,4,0],c:po}),m=6.5;break;default:n.add($e(8,5,8),{c}),n.add($e(3,2,3),{p:[1,2.8,1],c:wo,g:2.6,j:0}),m=6;break}return n.clearBase(),m*f}function Jl(n,t=45){let o=new Jt(n),l=new Jt(n),s=9214122,f=3818064,r=7334143;o.add(ti(t,3,10,80),{c:s}),o.add(ti(t+3.3,1,6,80),{c:f}),o.add(ti(t-2.7,.5,4,80),{c:r,g:2.6,j:0});for(let c=0;c<12;c++){let m=c*$t/12,i=Math.cos(m),T=Math.sin(m);o.add($e(7,9,10),{p:[i*t,T*t,0],r:[0,0,m],c:c%3===0?12897496:s}),o.add($e(.6,7.6,10.5),{p:[i*(t+3.6),T*(t+3.6),0],r:[0,0,m],c:r,g:2.3,j:0})}for(let c=0;c<4;c++){let m=c*$t/4+$t/8,i=Math.cos(m),T=Math.sin(m);o.add($e(16,4,4),{p:[i*(t+10),T*(t+10),0],r:[0,0,m],c:f}),o.add(Pi(3.2,7,6),{p:[i*(t+17),T*(t+17),0],r:[0,0,m-Math.PI/2],c:s}),o.add(Bn(1.6,8,6),{p:[i*(t+21),T*(t+21),0],c:r,g:4,j:0})}l.add(ti(t-5.5,.6,4,72),{c:r,g:3,j:0});for(let c=0;c<24;c++){let m=c*$t/24,i=Math.cos(m),T=Math.sin(m);l.add($e(2.2,.8,.8),{p:[i*(t-5.5),T*(t-5.5),0],r:[0,0,m],c:c%2?16777215:r,g:2.5,j:0})}return{frame:o.build(),inner:l.build(),R:t,innerR:t-3}}function $_(n){let t=new Jt(n),o=6287584;t.add(Ut(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(Ut(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(ti(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.6,j:0}),t.add(ti(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.2,j:0});for(let l=0;l<6;l++){let s=l*$t/6+$t/12,f=Math.cos(s),r=Math.sin(s);t.add($e(.6,.6,.6),{p:[f*7.9,1.25,r*7.9],c:o,g:-3,j:0}),t.add($e(1.6,.2,.5),{p:[f*5,1.32,r*5],r:[0,-s,0],c:o,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function W0(n,t){let o=new Jt(n),l=t.concrete;o.add($e(12,3.8,9),{p:[0,1.6,0],c:l}),o.add($e(13,.9,10),{p:[0,3.9,0],c:5591626}),o.add($e(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c:l}),o.add($e(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),o.add($e(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),o.add(Ut(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),o.add($e(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:ho,g:-3,j:0}),o.add(Ut(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let s=0;s<4;s++)o.add($e(1.6,.7,1),{p:[-6.6+s*1.5*(s%2?1:.6),.35,5.6+s%2*.3],r:[0,n()*.4,0],c:t.sandbags,j:.12});return{geometry:o.build(),colliders:[kn(-3,1.6,0,5.3),kn(3,1.6,0,5.3)]}}function X0(n){let t=new Jt(n),o=6179390;return t.add($e(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:o}),t.add($e(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:o}),t.add($e(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[kn(0,1.2,0,2)]}}function q0(n,t){let o=new Jt(n);for(let l=0;l<2;l++)for(let s=0;s<5-l;s++){let f=-3.4+s*1.7+l*.85,r=Math.abs(f)*Math.abs(f)*.06;o.add($e(1.65,.72,.95),{p:[f,.36+l*.7,r],r:[0,-f*.12+(n()-.5)*.15,(n()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:o.build(),colliders:[kn(-2.6,.7,.4,1.3),kn(0,.7,0,1.3),kn(2.6,.7,.4,1.3)]}}function Y0(n){let t=new Jt(n),o=4078132,l=2762532,s=5917242;t.add($e(4.2,1.6,7),{p:[0,1.4,0],c:o}),t.add($e(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:o});for(let f of[-1,1]){t.add($e(1.1,1.3,7.6),{p:[f*2.5,.7,0],c:l});for(let r=0;r<4;r++)t.add(Ut(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+r*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(Ut(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:s}),t.add(Ut(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c:l}),t.add($e(.8,.5,.8),{p:[-1,2.2,2.4],c:wo,g:1.6,j:0}),t.add($e(.5,.4,.6),{p:[1.4,2.1,-1.5],c:wo,g:1.2,j:0}),{geometry:t.build(),colliders:[kn(0,1.6,-1.8,2.8),kn(0,1.6,1.8,2.8)]}}function K0(n){let t=new Jt(n),o=6975094,l=4869718,s=2788040;t.add(Ut(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:o}),t.add(Pi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c:l}),t.add($e(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c:l}),t.add($e(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c:l}),t.add($e(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:o}),t.add($e(17,.6,1.2),{p:[0,2.8,-6],c:s}),t.add($e(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(ti(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+n()],s:[1,.64,1],c:3814964});return t.add($e(3,2,2.4),{p:[2.5,2.4,4],c:wo,g:2.6,j:0}),t.add($e(2,1.4,2),{p:[-3.5,1,20],c:wo,g:3,j:0}),t.add(Bn(.6,6,4),{p:[0,12,21],c:ho,g:-4,j:0}),{geometry:t.build(),colliders:[An(0,.5,-30,0,.5,-6,5.6),An(0,.5,-6,0,.5,23,7.5),An(-18,-1.2,8,8,-1.2,8,3.2)]}}function j0(n){let t=new Jt(n),o=7238264,l=4869716,s=34;for(let f=0;f<4;f++){let r=f*$t/4+$t/8,c=Math.cos(r),m=Math.sin(r);t.add(Ut(.22,.3,s,4),{p:[c*1.2,s/2,m*1.2],r:[m*.06,0,-c*.06],c:o})}for(let f=3;f<s-2;f+=4.5){let r=2.6-f*.035;t.add($e(r*1.9,.18,.18),{p:[0,f,r*.95*.72],c:l}),t.add($e(r*1.9,.18,.18),{p:[0,f,-r*.95*.72],c:l}),t.add($e(.18,.18,r*1.9),{p:[r*.95*.72,f,0],c:l}),t.add($e(.18,.18,r*1.9),{p:[-r*.95*.72,f,0],c:l})}return t.add(Pi(2.6,1.1,10),{p:[1.8,s*.72,0],r:[0,0,-1.9],c:13685976}),t.add(Pi(1.8,.8,10),{p:[-1.5,s*.55,.6],r:[.3,0,1.8],c:13685976}),t.add($e(2.2,1.6,2.2),{p:[0,1,0],c:l}),t.add(Ut(.12,.12,6,4),{p:[0,s+3,0],c:o}),t.add(Bn(.55,6,4),{p:[0,s+6.2,0],c:ho,g:-5,j:0}),t.add(Bn(.35,6,4),{p:[1.1,s*.5,1.1],c:ho,g:-3.5,j:0}),{geometry:t.build(),colliders:[An(0,0,0,0,s+5,0,1.9)]}}function Z0(n){let t=new Jt(n),o=14725152,l=1973790;t.add(Ut(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(Bn(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(Ut(2.26,2.26,.6,12,!0),{p:[0,2,0],c:o}),t.add(Ut(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c:l}),t.add(Ut(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:o}),t.add(Ut(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(Bn(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let s=0;s<4;s++){let f=s*$t/4+.4;t.add($e(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[An(0,1.9,0,0,4.6,0,2.4)]}}function Q0(n,t){let o=new Jt(n);return o.add(ur(Math.floor(n()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:o.build(),colliders:[kn(0,.35,0,.82)]}}function $0(n,t){let o=new Jt(n),l=0,s=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let r=2.6-f*.45,c=3.4+n()*1.4;o.add(ur(Math.floor(n()*1e6),0,{sy:1}),{p:[0,l+c/2,0],s:[r,c*.62,r],c:s[f],j:.08}),l+=c*.92}return o.add(ur(Math.floor(n()*1e6),0),{p:[.3,l+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:o.build(),colliders:[An(0,0,0,0,l,0,2.2),kn(.3,l+.8,0,3)]}}function J0(n,t){let o=new Jt(n),l=5929530,s=4876850;o.add(Ut(.55,.7,6.5,7),{p:[0,3.25,0],c:l}),o.add(Bn(.55,7,4),{p:[0,6.5,0],c:l});for(let[f,r,c]of[[1,2.6,2.4],[-1,3.6,1.8]])o.add(Ut(.36,.36,1.4,6),{p:[f*.9,r,0],r:[0,0,Math.PI/2],c:s}),o.add(Ut(.36,.4,c,6),{p:[f*1.55,r+c/2,0],c:s}),o.add(Bn(.28,6,4),{p:[f*1.55,r+c+.1,0],c:t.accent,g:1.6,j:0});return o.add(Bn(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:o.build(),colliders:[An(0,0,0,0,6.5,0,.9)]}}function ep(n){let t=new Jt(n),o=4+Math.floor(n()*3);for(let l=0;l<o;l++){let s=l*$t/o+n(),f=l===0?0:.25+n()*.35,r=l===0?11:5+n()*5,c=l===0?1.6:.8+n()*.6;t.add(Pi(c,r,5),{p:[Math.cos(s)*(l?1.4:0),r/2-.3,Math.sin(s)*(l?1.4:0)],r:[Math.sin(s)*f,n()*$t,-Math.cos(s)*f],c:n()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[An(0,0,0,0,9,0,1.6)]}}function tp(n){let t=new Jt(n);t.add(Ut(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let o=0;o<4;o++){let l=3.4-o*.7,s=3+o*2.4;t.add(Pi(l,3.6,7),{p:[0,s+1.8,0],r:[0,n(),0],c:2381898}),t.add(Pi(l*.82,1.3,7),{p:[0,s+3,0],r:[0,n(),0],c:15660280})}return{geometry:t.build(),colliders:[An(0,0,0,0,12,0,1.4)]}}function np(n){let t=new Jt(n),o=5+Math.floor(n()*4),l=0;for(let s=0;s<o;s++){let f=n()*$t,r=s===0?0:1.2+n()*1.6,c=3+n()*7;l=Math.max(l,c),t.add(Ut(.85,.9,c,6),{p:[Math.cos(f)*r,c/2,Math.sin(f)*r],c:n()<.5?2367518:3156520,j:.1})}return t.add($e(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,n()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[An(0,0,0,0,l,0,2.4)]}}function ip(n){let t=new Jt(n);t.add(Ut(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(Ut(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let o=0;o<5;o++){let l=n()*$t;t.add($e(.25,.2,2.4),{p:[Math.cos(l)*2.4,1.5,Math.sin(l)*2.4],r:[.6,-l,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[kn(0,1.2,0,3.2)]}}function op(n,t){let o=new Jt(n),l=5916214,s=t.foliage,f=4104288,r=t.accent,c=26;o.add(Ut(1.3,2.4,c,7,!0),{p:[0,c/2,0],c:l});for(let m=0;m<3;m++){let i=m*$t/3+n();o.add(Pi(1.1,6,5),{p:[Math.cos(i)*2.2,1.6,Math.sin(i)*2.2],r:[Math.sin(i)*1,0,-Math.cos(i)*1],c:l})}for(let m=0;m<3;m++){let i=m*$t/3+n(),T=Math.cos(i),E=Math.sin(i),a=c-6+m*2.5;o.add(Ut(.4,.6,7,5,!0),{p:[T*3,a,E*3],r:[E*.9,0,-T*.9],c:l}),o.add(Bn(5.5-m*.6,8,4),{p:[T*5.6,a+3,E*5.6],s:[1,.36,1],c:m%2?f:s,j:.1});for(let y=0;y<2;y++)o.add(Wl(.5,0),{p:[T*5.6+(n()-.5)*6,a+1.2,E*5.6+(n()-.5)*6],c:r,g:2.2,j:0})}return o.add(Bn(8,9,4),{p:[0,c+2,0],s:[1,.34,1],c:s,j:.1}),o.add(Bn(5,8,4),{p:[.8,c+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:o.build(),colliders:[An(0,0,0,0,c,0,2.6),kn(0,c+2.5,0,8.5)]}}function rp(n){let t=new Jt(n),o=7+Math.floor(n()*3);for(let l=0;l<o;l++){let s=l*$t/o+n()*.4,f=Math.cos(s),r=Math.sin(s),c=2.2+n()*1.2;t.add($e(.7,.08,c),{p:[f*c*.45,.6+n()*.3,r*c*.45],r:[.5,-s+Math.PI/2,0],c:n()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function ap(n,t){let o=new Jt(n),l=7;o.add(Ut(.7,1.1,l,7),{p:[0,l/2,0],c:14209216}),o.add(Bn(4.6,12,5,0),{p:[0,l,0],s:[1,.42,1],c:11553440,j:.1}),o.add(Ut(4.1,4.1,.25,12),{p:[0,l-.25,0],c:t.accent,g:1.4,j:0});for(let s=0;s<6;s++){let f=n()*$t,r=n()*3;o.add(Bn(.35,5,3),{p:[Math.cos(f)*r,l+1.75,Math.sin(f)*r],c:15786224})}return{geometry:o.build(),colliders:[An(0,0,0,0,l,0,1.2),kn(0,l+.5,0,4.4)]}}function sp(n){let t=new Jt(n),o=9071174,l=0,s=0,f=.12+n()*.18,r=6,c=2.4;for(let m=0;m<r;m++){let i=f*(1+m*.35);t.add(Ut(.36-m*.025,.42-m*.025,c,6,!0),{p:[l+Math.sin(i)*c/2,s+Math.cos(i)*c/2,0],r:[0,0,-i],c:m%2?o:8019004}),l+=Math.sin(i)*c,s+=Math.cos(i)*c}for(let m=0;m<8;m++){let i=m*$t/8+n()*.3;t.add($e(5.6,.1,1.1),{p:[l+Math.cos(i)*2.6,s-.6,Math.sin(i)*2.6],r:[0,-i,-.42],c:m%2?4102706:3046954})}for(let m=0;m<3;m++)t.add(Wl(.34,0),{p:[l+(n()-.5)*.8,s-.5,(n()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[An(0,0,0,l,s,0,.9)]}}function lp(n,t){let o=new Jt(n),l=4+Math.floor(n()*4),s=[11563263,7399679,14708944,10125567],f=0;for(let r=0;r<l;r++){let c=r*$t/l+n(),m=r===0?.05:.3+n()*.4,i=r===0?7+n()*3:2.5+n()*4,T=r===0?1.1:.5+n()*.4,E=Math.cos(c),a=Math.sin(c),y=s[Math.floor(n()*s.length)],w=a*m,Z=-E*m;Wo.setFromEuler(ds.set(w,0,Z)),$i.set(0,1,0).applyQuaternion(Wo);let O=E*(r?.9:0),Q=a*(r?.9:0);o.add(Ut(T,T*1.05,i,6),{p:[O+$i.x*i/2,$i.y*i/2-.2,Q+$i.z*i/2],r:[w,0,Z],c:y,g:.35,j:.12}),o.add(Pi(T,T*2.2,6),{p:[O+$i.x*(i+T*1.1),$i.y*(i+T*1.1)-.2,Q+$i.z*(i+T*1.1)],r:[w,0,Z],c:y,g:1.6,j:0}),f=Math.max(f,i)}return{geometry:o.build(),colliders:[An(0,0,0,0,f*.8,0,1.6)]}}function cp(n){let t=new Jt(n),o=40;t.add(Ut(3.2,3.8,o,6),{p:[0,o/2,0],c:9067224,g:.22,j:.1}),t.add(Pi(3.2,8,6),{p:[0,o+4,0],c:13148415,g:1.8,j:0});for(let l=0;l<3;l++){let s=l*$t/3+n(),f=Math.cos(s),r=Math.sin(s),c=10+n()*10;t.add(Ut(1.3,1.5,c,6),{p:[f*3.4,c/2-.5,r*3.4],r:[r*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[An(0,0,0,0,o+6,0,3.8)]}}var J_={bunker:{build:W0,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:X0,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:q0,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:Y0,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:K0,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:j0,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:Z0,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:Q0,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:$0,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:J0,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:ep,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:tp,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:np,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:ip,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:op,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:rp,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:ap,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:sp,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:lp,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:cp,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ci=Math.PI*2,_i=700,fp=1800,Xo=2500,ec=45,Pa=()=>typeof performance<"u"?performance.now():Date.now(),_s=null,jr=192,Da=96,_r=new ie(.28,.92,-.27).normalize();function up(){let n=new Uint8Array(jr*Da*4);for(let t=0;t<Da;t++){let o=(t+.5)/Da*Math.PI,l=Math.sin(o),s=-Math.cos(o);for(let f=0;f<jr;f++){let r=(f+.5)/jr*ci,c=-Math.cos(r)*l,m=Math.sin(r)*l,i=c*_r.x+s*_r.y+m*_r.z,T=Math.exp(-i*i*9),E=ha(c*2.1+3.7,s*2.1,m*2.1,4),a=ha(c*3.3+11,s*3.3+7,m*3.3,3),y=ha(c*5.5-4,s*5.5,m*5.5+9,2),w=(t*jr+f)*4;n[w]=Math.min(255,(ma(.44,.74,E)*(.45+.75*T)+T*.12)*255),n[w+1]=ma(.5,.74,a)*255,n[w+2]=ma(.5,.68,y)*T*255,n[w+3]=255}}return n}var mr=null;function dp(){if(!mr){let t=Fi(14580241),o=64;mr=new Uint8Array(o*o*4);for(let l=0;l<o*o;l++){let s=(t()*.7+t()*.3)*255;mr[l*4]=s,mr[l*4+1]=t()*255,mr[l*4+3]=255}}let n=new ir(mr,64,64,tr,er);return n.wrapS=n.wrapT=$o,n.magFilter=Jo,n.minFilter=Cr,n.generateMipmaps=!0,n.colorSpace=nr,n.needsUpdate=!0,n}var Es=n=>[n>>16&255,n>>8&255,n&255],qo=n=>n?n.map(([t,o])=>[t,Es(o)]):void 0,La=new ie,vs=new ie,xt=new ie,gr=new ie,lv=new Dn,tc=new Ci,Ia=new et,pp=new ie(0,0,1);function cv(n,t){t=t||{};let o=Pa(),l=bo[t.envId]?t.envId:"desert",s=bo[l],f=((t.seed|0)>>>0^Vr("space:"+(t.index||0)))>>>0,r=Fi(f),c=!!(n&&n.isPhone),m=t.starColor&&t.starColor.isColor?t.starColor.clone():new et(1,.92,.8),i=new Wi;i.name="world:space";let T=[],E=[],a=[],y=[],w=n&&n.camera&&n.camera.far?n.camera.far:3e4,Z=Math.max(7e3,Math.min(2e4,w*.66)),O=r()*ci,Q=P=>P.applyAxisAngle($s.DEFAULT_UP,O),Y=Q(new ie(0,-160,-1790).setLength(fp)),oe=Q(new ie(170,90,640)),Ae=Q(new ie(.88+(r()-.5)*.3,.36+(r()-.5)*.3,.22+(r()-.5)*.3).normalize()),nt=80+r()*40,Ge=Q(new ie(.85,.48+(r()-.5)*.3,.25).normalize().multiplyScalar(_i+560)).add(Y),je=new ie().subVectors(Y,oe).normalize(),De=new tl(m,3.1);De.position.copy(Ae).multiplyScalar(1e3),De.target.position.set(0,0,0);let Vt=m.clone().lerp(new et(6979839),.6),At=new et(2363930),Nt=new el(Vt,At,.42);i.add(De,De.target,Nt);let at=new Wi;at.name="sky";let Ze=new Wi;Ze.quaternion.setFromEuler(new zi(r()*ci,r()*ci,r()*ci)),at.add(Ze),i.add(at);{_s||(_s=up());let P=new ir(_s,jr,Da,tr,er);P.wrapS=$o,P.magFilter=P.minFilter=Jo,P.colorSpace=nr,P.needsUpdate=!0,a.push(P);let X=(()=>{let N={};return m.getHSL(N),N.h})(),fe=new et().setHSL((X+.55+r()*.15)%1,.75,.42),se=new et().setHSL((X+.85+r()*.2)%1,.65,.36),we=new Ki({side:Wa,depthWrite:!1,fog:!1}),Ue=ko(P,no());we.colorNode=fn(.0025,.003,.009).add(fn(fe.r,fe.g,fe.b).mul(Ue.r.mul(.34))).add(fn(se.r,se.g,se.b).mul(Ue.g.mul(.2))).mul(Sn(1).sub(Ue.b.mul(.7)));let He=new qi(Z,48,24),We=new Tn(He,we);We.renderOrder=20,We.frustumCulled=!1,We.name="nebula",Ze.add(We),T.push(He),E.push(we)}{let P=c?1300:2e3,X=Z*.9,fe=new Float32Array(P*4),se=new Float32Array(P*4);for(let $=0;$<P;){let pe=r()*2-1,ae=r()*ci,be=Math.sqrt(1-pe*pe),ce=be*Math.cos(ae),A=pe,U=be*Math.sin(ae),J=ce*_r.x+A*_r.y+U*_r.z;if(r()>.3+.7*Math.exp(-J*J*12))continue;let j=r()<.045,te=$*4;fe[te]=ce*X,fe[te+1]=A*X,fe[te+2]=U*X,fe[te+3]=X*.0034*(j?1.7+r()*.8:.55+r()*.9),Ia.setHSL(.55+r()*.17-(r()<.25?.5:0),.2+r()*.45,.8).multiplyScalar(j?3+r()*2:.35+r()*.9),se[te]=Ia.r,se[te+1]=Ia.g,se[te+2]=Ia.b,se[te+3]=r(),$++}let we=Br(new xo(fe,4)),Ue=Br(new xo(se,4)),He=new kr({transparent:!0,depthWrite:!1,blending:In,fog:!1});He.positionNode=we.xyz,He.scaleNode=we.w;let We=no().sub(.5).length().mul(2);He.colorNode=Ue.rgb.mul(ri(Yi.mul(2.2).add(Ue.a.mul(60))).mul(.15).add(.85)),He.opacityNode=Sn(1).sub(gi(0,1,We)).pow(2);let N=new Pr(He);N.count=P,N.frustumCulled=!1,N.renderOrder=15,N.name="stars",Ze.add(N),E.push(He)}{let P=new kr({transparent:!0,depthWrite:!1,blending:In,fog:!1}),X=no().sub(.5).mul(2),fe=X.length(),se=Sn(1).sub(gi(.035,.06,fe)),we=fa(fe.mul(-9)).mul(1.7).add(fa(fe.mul(-3.2)).mul(.32)),Ue=Bo(ri(Or(X.y,X.x).mul(3))).pow(28).mul(fa(fe.mul(-5))).mul(.55),He=m,We=m.clone().lerp(new et(1,1,1),.65);P.colorNode=fn(We.r,We.g,We.b).mul(se.mul(9)).add(fn(He.r,He.g,He.b).mul(we.add(Ue))),P.opacityNode=Sn(1);let N=new Pr(P);N.position.copy(Ae).multiplyScalar(Z*.8),N.scale.setScalar(Z*.5),N.frustumCulled=!1,N.renderOrder=16,N.name="sun",at.add(N),E.push(P)}let yt=s.planetLook,_e=un(Ae.clone()),ht=cl({scene:i,uSunDir:_e,isPhone:c}),Wt=f>>>5&1,F={key:"frontier-"+l+"-"+Wt+":planet",name:t.planetName||"PLANET",type:"rocky",paint:yt.paint,r:_i,seed:7+Wt*31+Vr(l)%40,tilt:.2+r()*.35,spin:.004,stops:qo(yt.stops),ocean:qo(yt.ocean),land:qo(yt.land),desert:yt.desert!==void 0?Es(yt.desert):void 0,sea:yt.sea,clouds:!!yt.clouds,atmo:yt.atmo,moons:[{r:nt,stops:qo(yt.moon)}]},V=ht.create(F,{x:1,y:0});V.group.position.copy(Y),ht.runBakes(c?320:400);let he=[],L=null,Ee=null;if(V.group.traverse(P=>{if(!P.isMesh)return;P.material&&P.material.map&&he.push(P.material.map);let X=P.geometry&&P.geometry.parameters?P.geometry.parameters.radius:0;Math.abs(X-_i)<.001&&P.material&&P.material.map?L=P:Math.abs(X-nt)<.001&&(Ee=P)}),Ee&&Ee.position.subVectors(Ge,Y),L){let P=dp();a.push(P);let X=new Gr({roughness:1,metalness:0}),fe=ko(L.material.map,no()),se=ko(P,no().mul(Nr(96,48))).r.mul(.6).add(ko(P,no().mul(Nr(331,165))).g.mul(.4));if(X.colorNode=fe.rgb.mul(se.mul(.42).add(.79)),yt.emissive){let we=yt.emissive;X.emissiveNode=fe.rgb.mul(fe.rgb).mul(fn(we[0],we[1],we[2]).mul(1.6))}L.material=X,E.push(X)}let xe=[];{let P=Fi((f^189562133)>>>0),X=Y.clone().normalize(),fe=[],se=Object.keys(bo).filter(Ue=>Ue!==l);for(let Ue=se.length-1;Ue>0;Ue--){let He=Math.floor(P()*(Ue+1)),We=se[Ue];se[Ue]=se[He],se[He]=We}let we=c?3:4;for(let Ue=0;Ue<we;Ue++){let He=null;for(let pe=0;pe<60&&!He;pe++){let ae=P()*ci,be=(P()-.5)*.9,ce=Math.sqrt(1-be*be),A=new ie(Math.cos(ae)*ce,be,Math.sin(ae)*ce);A.dot(X)>Math.cos(.75)||A.dot(Ae)>Math.cos(.45)||fe.some(U=>U.dot(A)>Math.cos(.6))||(He=A)}if(!He)continue;fe.push(He);let We,N;if(Ue===0){let pe=P(),ae=(be,ce,A)=>{let U=new et().setHSL((be%1+1)%1,ce,A);return[U.r*255,U.g*255,U.b*255]};We={key:"frontier-bg-gas-"+f%7,name:"GIANT",type:"gas",paint:"gas",r:900+P()*300,seed:P()*100,stops:[[0,ae(pe,.45,.3)],[.3,ae(pe+.04,.45,.55)],[.55,ae(pe+.08,.35,.82)],[.8,ae(pe-.03,.5,.45)],[1,ae(pe,.3,.85)]],turb:.1+P()*.08,freq:9+P()*6,detail:.45,tilt:.2+P()*.4,spin:.01,atmo:{c:ae(pe,.6,.7).map(be=>be/255),p:3,s:.9,k:1.025},ring:P()<.65?"saturn":"uranus",gap:60,ringColors:[ae(pe+.05,.25,.55),ae(pe+.08,.2,.85)]},N=8200+P()*1200}else{let pe=se[(Ue-1)%se.length],ae=bo[pe].planetLook;We={key:"frontier-bg-"+pe,name:bo[pe].name,type:"rocky",paint:ae.paint,r:380+P()*320,seed:11+Vr(pe)%50,tilt:P()*.5,spin:.012,stops:qo(ae.stops),ocean:qo(ae.ocean),land:qo(ae.land),desert:ae.desert!==void 0?Es(ae.desert):void 0,sea:ae.sea,clouds:!!ae.clouds&&!c,atmo:ae.atmo},N=4600+P()*2600}let $=ht.create(We,{x:1,y:0});$.group.position.copy(He).multiplyScalar(N),$.group.traverse(pe=>{pe.isMesh&&pe.material&&pe.material.map&&he.push(pe.material.map)}),xe.push($)}}let St={position:Y,radius:_i,name:t.planetName||F.name,envId:l},Se=hr(Y.x,Y.y,Y.z,_i,null),Pt=hr(Ge.x,Ge.y,Ge.z,nt*.98,null),ot=[Se,Pt],Me=Pa(),Qe=Kl(64),ct=[];{let P=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],X=r()<.6?3:2,fe=[0,1,r()<.5?2:3];for(let se=0;se<X;se++){let we=P[fe[se]];for(let Ue=0;Ue<20;Ue++){let He=Q(new ie(we[0]+(r()-.5)*300,we[1]+(r()-.5)*200,we[2]+(r()-.5)*300)),We=we[3]*(.85+r()*.3);if(He.length()+We*.5>Xo-200||He.distanceTo(oe)<We+260||He.distanceTo(Y)<_i+We+180)continue;xt.subVectors(Y,oe);let N=xt.length();xt.multiplyScalar(1/N);let $=Math.max(0,Math.min(N,gr.subVectors(He,oe).dot(xt)));if(gr.copy(oe).addScaledVector(xt,$).distanceTo(He)<We+200||ct.some(ae=>ae.center.distanceTo(He)<ae.radius+We+150))continue;let pe=new Dn().setFromEuler(new zi((r()-.5)*1.2,r()*ci,(r()-.5)*1.2));ct.push({center:He,radius:We,flat:.32+r()*.2,q:pe});break}}}let st=4,bt=2,qe=[],Et={desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[l]||[.07,.2];function G(P,X,fe,se,we){if(Qe.overlaps(P,X,fe,se*.95+4)||xt.set(P,X,fe).distanceTo(oe)<se+120)return!1;let Ue={kind:"asteroid",position:new ie(P,X,fe),r:se,size:se,hp:se*7,alive:!0,destructible:se<12,variant:we?st+Math.floor(r()*bt):Math.floor(r()*st),pool:null,idx:-1,color:new et,collider:null,q:new Dn().setFromEuler(new zi(r()*ci,r()*ci,r()*ci)),axis:new ie(r()-.5,r()-.5,r()-.5).normalize(),rate:(.06+r()*.32)*Math.min(1,14/se)*(r()<.5?-1:1)};return r()<.12?Ue.color.setHSL(Et[0]+(r()-.5)*.05,Et[1]+.15,.36+r()*.2):Ue.color.setHSL(.06+r()*.05,.06+r()*.16,.26+r()*.26),Ue.collider=Qe.add(hr(P,X,fe,se*.86,Ue)),qe.push(Ue),!0}{let P=c?72:96;for(let X of ct){let fe=2+(r()<.5?1:0);for(let se=0,we=0;se<fe&&we<40;we++)xt.set((r()-.5)*1.1,(r()-.5)*1.1*X.flat,(r()-.5)*1.1).multiplyScalar(X.radius).applyQuaternion(X.q).add(X.center),G(xt.x,xt.y,xt.z,60+r()*60,!0)&&se++;for(let se=0,we=0;se<P&&we<P*8;we++){let Ue=r()*2-1,He=r()*ci,We=Math.sqrt(1-Ue*Ue),N=Math.cbrt(r())*X.radius;xt.set(We*Math.cos(He)*N,Ue*N*X.flat,We*Math.sin(He)*N).applyQuaternion(X.q).add(X.center);let $=3+37*Math.pow(r(),2.3);G(xt.x,xt.y,xt.z,$,$>30)&&se++}}}let Ce=ql({spin:!0});E.push(Ce);let ye=[];for(let P=0;P<st+bt;P++){let X=qe.filter(N=>N.variant===P);if(!X.length){ye.push(null);continue}let fe=P>=st,se=new Jt(Fi(f^P*7919));se.add(ur(f%9973+P*131,fe?2:1,{amp:fe?.24:.2,cuts:fe?4:3}),{c:16777215,j:.14});let we=se.build(),Ue=new xo(new Float32Array(X.length*3),3),He=new xo(new Float32Array(X.length*4),4);we.setAttribute("ctr",Ue),we.setAttribute("spin",He);let We=new ai(we,Ce,X.length,{colors:!0,parent:i,name:"rocks"+P});for(let N of X)N.pool=We,N.idx=We.alloc(),We.setTransform(N.idx,N.position,N.q,N.r),We.setColor(N.idx,N.color),Ue.setXYZ(N.idx,N.position.x,N.position.y,N.position.z),He.setXYZW(N.idx,N.axis.x,N.axis.y,N.axis.z,N.rate);We.commit(),ye.push(We),y.push(We),T.push(we)}let Pe=Pa(),ke=Xl({roughness:.55,metalness:.42});E.push(ke);let Te=null,S=null,d="station",M={kind:"structure",destructible:!1,alive:!0};{let P=((t.index||0)+(f&1))%2===0;d=P?"station":"wreck";let X=null;for(let pe=0;pe<30&&!X;pe++){let ae=Q(new ie(650+(r()-.5)*400,220+(r()-.5)*200,-900+(r()-.5)*400));pe>15&&ae.set((r()-.5)*2600,(r()-.5)*800,(r()-.5)*2600),!(ae.length()>Xo-450||ae.distanceTo(Y)<_i+420||ae.distanceTo(oe)<450)&&(ct.some(be=>be.center.distanceTo(ae)<be.radius+330)||(X=ae))}Te=X||Q(new ie(650,220,-900));let fe=new Dn().setFromEuler(new zi((r()-.5)*.7,r()*ci,(r()-.5)*.7)),se=P?Zl(Fi(f^22439)):Ql(Fi(f^16068)),we=new Tn(se.hull,ke);we.position.copy(Te),we.quaternion.copy(fe),we.name=d,i.add(we),T.push(se.hull),se.ring&&(S=new Tn(se.ring,ke),S.position.copy(Te),S.quaternion.copy(fe),S.name="stationRing",i.add(S),T.push(se.ring)),tc.compose(Te,fe,xt.set(1,1,1));let Ue=[];jl(se.colliders,tc,1,M,Ue);for(let pe of Ue)Qe.add(pe);let He=new Jt(Fi(f^3563)),We=c?40:55;for(let pe=0,ae=0;pe<We&&ae<We*6;ae++){let be=r()*2-1,ce=r()*ci,A=Math.sqrt(1-be*be),U=95+Math.pow(r(),.8)*240;xt.set(A*Math.cos(ce)*U,be*U*.45,A*Math.sin(ce)*U).applyQuaternion(fe).add(Te);let J=.6+r()*.9;if(Qe.overlaps(xt.x,xt.y,xt.z,9*J+3))continue;let j=$l(He,r,xt.x,xt.y,xt.z,J);Qe.add(hr(xt.x,xt.y,xt.z,j*.75,M)),pe++}let N=He.build(),$=new Tn(N,ke);$.name="debris",$.frustumCulled=!1,i.add($),T.push(N)}let C=Jl(Fi(f^27262),ec),W=new Wi;W.name="jumpGate",W.visible=!1;let re;{let P=null,X=-1e9,fe=96,se=Math.PI*(3-Math.sqrt(5));for(let we=0;we<fe;we++){let Ue=1-(we+.5)/fe*2,He=Math.sqrt(1-Ue*Ue),We=we*se,N=xt.set(Math.cos(We)*He,Ue,Math.sin(We)*He).multiplyScalar(_i+560).add(Y),$=N.length();if($>Xo-400)continue;let pe=N.distanceTo(Te)>420&&N.distanceTo(Ge)>nt+320&&N.distanceTo(oe)>280;for(let be of ct)N.distanceTo(be.center)<be.radius+240&&(pe=!1);if(!pe)continue;let ae=-$+r()*150;ae>X&&(X=ae,P=N.clone())}re=P||Y.clone().addScaledVector(xt.subVectors(oe,Y).normalize(),_i+560)}W.position.copy(re);let Fe=new Tn(C.frame,ke),rt=new Tn(C.inner,ke);T.push(C.frame,C.inner);let lt=un(0),Ne;{let P=new la(C.innerR,64),X=new Ki({transparent:!0,depthWrite:!1,blending:In,side:di,fog:!1}),fe=no().sub(.5).mul(2),se=fe.length(),we=Or(fe.y,fe.x),Ue=ri(we.mul(5).add(se.mul(14)).sub(Yi.mul(3.2))).mul(.5).add(.5),He=ri(se.mul(26).sub(Yi.mul(5))).mul(.5).add(.5).pow(4),We=gi(.6,1,se),N=Sn(1).sub(gi(0,.35,se));X.colorNode=fn(.22,.9,1.35).mul(Ue.mul(.3).add(He.mul(.35)).add(We.mul(.9)).add(N.mul(.5)).mul(lt)),Ne=new Tn(P,X),Ne.renderOrder=8,T.push(P),E.push(X)}W.add(Fe,rt,Ne),i.add(W);let ze=Qe.add(ms(re.x,re.y,re.z,0,0,1,ec,3.4,M));ze.active=!1;let gt=new ie(0,0,1),b=Yl({count:c?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:r});i.add(b.object),E.push(b.object.material);let Ht=Pa();console.log("[frontier/world] space "+l+": sky+planet "+(Me-o).toFixed(1)+" ms, rocks "+(Pe-Me).toFixed(1)+" ms, total "+(Ht-o).toFixed(1)+" ms; "+qe.length+" asteroids in "+ct.length+" fields, "+d+", baking "+ht.baking);let Ft=!0,an=!1,mn=!1,yn=0,vi=!0,ni=0,Ln=!1,k=new ie,ge={planet:St},Je={};function vt(P,X){n&&n.events&&n.events.emit&&n.events.emit(P,X)}function ut(P){if(!P.alive)return;P.alive=!1,P.hp=0,P.collider.active=!1,P.pool.free(P.idx);let X=n&&n.fx;X&&(X.explosion&&X.explosion(P.position,Math.max(.6,P.r/4),16752736),X.debris&&X.debris(P.position,Math.round(6+P.r*1.2),P.color,Math.max(.6,P.r/6))),vt("obstacleDestroyed",{position:P.position.clone(),size:P.r,kind:"asteroid"})}let Xt={kind:"space",group:i,sunDir:Ae,envId:l,name:t.name||"SECTOR",planet:St,landmark:d,bounds:{center:new ie(0,0,0),radius:Xo},spawn:{position:oe,forward:je},hazardLevel:null,jumpGatePosition:null,asteroidFields:ct,update(P,X){let fe=X||n;fe&&fe.scene&&fe.scene.fog&&(fe.scene.fog=null);let se=fe&&fe.camera;se&&at.position.copy(se.position),V.update(P,se);for(let He=0;He<xe.length;He++)xe[He].update(P,se);ht.baking&&ht.runBakes(c?2.5:4),S&&S.rotateY(P*.045);let we=fe&&fe.player,Ue=we&&we.position;if(an){if(yn<1){yn=Math.min(1,yn+P/1.6);let He=yn*yn*(3-2*yn);W.scale.setScalar(.05+.95*He),lt.value=He}rt.rotation.z-=P*.9,Fe.rotation.z+=P*.08}if(Ue&&we.alive!==!1){let He=Ue.distanceTo(Y);if(Ft&&He<_i*1.06?(Ft=!1,vt("enterAtmosphere",ge)):!Ft&&He>_i*1.12&&(Ft=!0),an&&!mn){let We=xt.subVectors(Ue,re).dot(gt);if(Ln&&We>0!=ni>0){let N=ni/(ni-We||1e-6);gr.lerpVectors(k,Ue,N).sub(re),gr.addScaledVector(gt,-gr.dot(gt)),gr.length()<C.innerR+1&&(mn=!0,vt("jumpGate",Je))}ni=We,k.copy(Ue),Ln=!0}}for(let He=0;He<ye.length;He++)ye[He]&&ye[He].commit()},gravityAt(P,X){xt.subVectors(Y,P);let fe=xt.length(),se=_i*2.5;if(fe>=se||fe<1)return X.set(0,0,0);let we=1-(fe-_i)/(se-_i);return X.copy(xt).multiplyScalar(3*Math.min(1,we)*we/fe)},heightAt(){return-1/0},groundNormalAt(P,X,fe){return fe.set(0,1,0)},hazardAt(){return null},collideSphere(P,X,fe){let se=Qe.collide(P.x,P.y,P.z,X,fe);for(let we=0;we<ot.length;we++){let Ue=Ca(ot[we],P.x,P.y,P.z,X,La);Ue>se&&(se=Ue,fe.copy(La))}return se},raycast(P,X,fe,se){if(!(fe>0))return!1;let we=1/0,Ue=null;Qe.raycast(P.x,P.y,P.z,X.x,X.y,X.z,fe)&&(we=Qe.hit.t,Ue=Qe.hit.collider.ref,vs.copy(Qe.hit.normal));for(let He=0;He<ot.length;He++){let We=gs(ot[He],P.x,P.y,P.z,X.x,X.y,X.z,Math.min(fe,we),La);We>=0&&We<we&&(we=We,Ue=null,vs.copy(La))}return we===1/0?!1:(se&&(se.dist=we,se.point&&se.point.set(P.x+X.x*we,P.y+X.y*we,P.z+X.z*we),se.normal&&se.normal.copy(vs),se.ref=Ue&&Ue.destructible||Ue&&Ue.kind==="asteroid"?Ue:null),!0)},obstaclesNear(P,X,fe){let se=Qe.near(P,X,fe,0);for(let we=0;we<ot.length;we++){let Ue=ot[we],He=X+Ue.radius;Ue.position.distanceToSquared(P)<He*He&&(fe[se++]=Ue)}return fe.length>se&&(fe.length=se),se},hitObstacle(P,X,fe){!P||P.kind!=="asteroid"||!P.destructible||!P.alive||!(X>0)||(P.hp-=X,P.hp<=0&&ut(P))},spawnPoints(P,X,fe){fe=fe||[],X=Math.max(0,X|0);let se=Fi((f^Vr(P||"air")^Math.imul(++tn,2654435761))>>>0),we=(N,$)=>{(!fe[N]||!fe[N].isVector3)&&(fe[N]=new ie),fe[N].copy($)},Ue=n&&n.player,He=Ue&&Ue.position?Ue.position:oe,We=0;if(P==="crate"||P==="core"){let N=ct.map($=>({c:$.center,r:$.radius*.9,flat:$.flat,q:$.q})).concat([{c:Te,r:300,flat:.5,q:null}]);for(let $=0;$<X*80&&We<X;$++){let pe=N[Math.floor(se()*N.length)],ae=se()*2-1,be=se()*ci,ce=Math.sqrt(1-ae*ae),A=(.25+.75*Math.cbrt(se()))*pe.r;if(xt.set(ce*Math.cos(be)*A,ae*A*pe.flat,ce*Math.sin(be)*A),pe.q&&xt.applyQuaternion(pe.q),xt.add(pe.c),xt.length()>Xo-150||Qe.overlaps(xt.x,xt.y,xt.z,9))continue;let U=!0;for(let J=0;J<We;J++)if(fe[J].distanceTo(xt)<($<X*40?110:50)){U=!1;break}U&&we(We++,xt)}}for(let N=0;We<X&&N<X*120;N++){let $=se()*2-1,pe=se()*ci,ae=Math.sqrt(1-$*$),be=400+se()*800;if(xt.set(ae*Math.cos(pe),$*.6,ae*Math.sin(pe)).normalize().multiplyScalar(be).add(He),xt.length()>Xo-200&&xt.setLength(Xo-200-se()*300),xt.distanceTo(Y)<_i*1.15+80||xt.distanceTo(Ge)<nt+80||Qe.overlaps(xt.x,xt.y,xt.z,30))continue;let ce=!0,A=N<X*60?260:120;for(let U=0;U<We;U++)if(fe[U].distanceTo(xt)<A){ce=!1;break}ce&&we(We++,xt)}return fe.length=We,fe},activateJumpGate(){if(!an){an=!0,yn=0,Ln=!1,mn=!1;let P=n&&n.player;xt.copy(P&&P.position?P.position:oe).sub(re),xt.lengthSq()<1&&xt.set(0,0,1),gt.copy(xt.normalize()),W.quaternion.setFromUnitVectors(pp,gt),W.scale.setScalar(.05),W.visible=!0,ze.nx=gt.x,ze.ny=gt.y,ze.nz=gt.z,ze.active=!0,Xt.jumpGatePosition=re}return re},dispose(){if(vi){vi=!1,i.parent&&i.parent.remove(i),V.dispose();for(let P of xe)P.dispose();for(let P of he)P.dispose();for(let P of y)P.dispose();for(let P of T)P.dispose();for(let P of E)P.dispose();for(let P of a)P.dispose();Qe.clear()}},_debug:{rockRecs:qe,fields:ct,cols:Qe,gatePos:re,moonPos:Ge,moonR:nt,landmarkPos:Te,bodies:ht,body:V,timings:{sky:Me-o,rocks:Pe-Me,total:Ht-o}}},tn=0;return Xt}var hp=Math.PI/180,xs=1100,mp=120,gp=Math.cos(1.6*hp),_p=230,vp=3.4,nc=3.4,ic=4.5,oc=460,Ep=85,xp=2.2,rc=6,Sp=8,Ss=10,Ms=10,ac=new ie(0,0,1);function vr(n,t,o,l){let s=n.index?n.toNonIndexed():n;for(let c of Object.keys(s.attributes))c!=="position"&&s.deleteAttribute(c);let f=s.attributes.position.count,r=new Float32Array(f*3);for(let c=0;c<f;c++)r[c*3]=t,r[c*3+1]=o,r[c*3+2]=l;return s.setAttribute("color",new pi(r,3)),s}function Mp(){let n=new bn(1,1,1,10,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);let t=new bn(.32,.32,1,6,1,!0);return t.rotateX(Math.PI/2),t.translate(0,0,.5),Rn([vr(n,.35,.35,.35),vr(t,2.2,2.2,2.2)])}function Tp(){let n=[vr(new Nn(1,.07,4,20),1,1,1),vr(new Nn(.55,.05,4,16),.8,.8,.8)];for(let t=0;t<4;t++){let o=new Ui(2,.05,.05);o.rotateZ(t*Math.PI/4),n.push(vr(o,.75,.75,.75))}return Rn(n)}function bp(){let n=[],t=new Nn(1,.045,4,24),o=new Nn(1,.045,4,24);o.rotateX(Math.PI/2);let l=new Nn(1,.045,4,24);l.rotateY(Math.PI/2);let s=new Nn(1,.035,4,24);s.rotateY(Math.PI/4);let f=new Nn(1,.035,4,24);f.rotateY(-Math.PI/4);for(let r of[t,o,l,s,f])n.push(vr(r,1,1,1));return Rn(n)}function mv(n,t){t=t||{};let o=!!t.arena,l=n.scene,s=G=>(G.visible=!1,G.frustumCulled=!1,l.add(G),G),f=G=>new Ni({vertexColors:!0,color:G,transparent:!0,blending:In,depthWrite:!1,fog:!1,side:di}),r=Mp(),c=Tp(),m=bp(),i=[];for(let G=0;G<rc;G++)i.push({mesh:s(new Tn(r,f(G===0?new et(3.4,.7,1.4):new et(3.6,.45,.4)))),life:0});let T=f(new et(1.3,3.4,.8)),E=[];for(let G=0;G<Sp;G++)E.push({mesh:s(new Tn(c,T)),alive:!1,pos:new ie,dir:new ie,target:null,speed:0,life:0,visual:!1,spin:0});let a=f(new et(1,2.8,.6)),y=[];for(let G=0;G<Ss;G++)y.push(s(new Tn(m,a)));let w=new Ki({transparent:!0,blending:In,depthWrite:!1,fog:!1});{let G=Sn(1).sub(ar.dot(rr).abs().clamp(0,1));w.colorNode=fn(.22,.75,1.6).mul(G.pow(3.2).mul(.85).add(.012))}let Z=new qi(1,24,16),O=[];for(let G=0;G<Ms;G++)O.push(s(new Tn(Z,w)));let Q=new ie,Y=new ie,oe={dist:0,point:new ie,normal:new ie,ref:null},Ae=new et(3.4,.7,1.4),nt=new et(2,1.2,4),Ge=new et(1.3,3.4,.8),je=()=>typeof n.rng=="function"?n.rng():Math.random(),De=(G,Ce)=>{n.audio&&n.audio.play&&n.audio.play(G,Ce)};function Vt(G){let Ce=To[G],ye=n.player;if(!Ce||!ye||!ye.pw)return null;let Pe=ye.pw;switch(G){case"net":Pe.net=Ce.dur,Pe.nets=Math.min(6,(Pe.nets||0)+Ce.charges);break;case"infinity":Pe.infinity=Ce.dur,ye.energy=1;break;case"emp":o||L(ye.position,!0);break;case"nano":Pe.nano=Ce.dur;break;default:Pe[G]=Math.max(Pe[G]||0,Ce.dur)}return De("upgrade"),n.fx&&n.fx.shockwave&&n.fx.shockwave(ye.position,.7,At.set(Ce.glow[0],Ce.glow[1],Ce.glow[2])),Ce}let At=new et,Nt=!1,at=0,Ze=0,yt=0;function _e(G,Ce,ye,Pe,ke){let Te=G.mesh;Te.position.copy(Ce),Te.quaternion.setFromUnitVectors(ac,ye),Te.scale.set(ke,ke,Math.max(1,Pe)),Te.visible=!0}function ht(G,Ce,ye,Pe){if(!Ce)return;Nt=!0;let ke=n.enemies,Te=n.world,S=xs,d=null;Te&&Te.raycast&&Te.raycast(Ce,ye,xs,oe)&&(S=oe.dist,d=oe.ref);let M=ke&&ke.nearestInCone?ke.nearestInCone(Ce,ye,gp,S):null,C=mp*(Pe||1)*G;M&&M.alive!==!1?(S=Math.max(1,Ce.distanceTo(M.position)-(M.radius||2)*.5),ke.damage&&ke.damage(M,C,M.position,"player")):d&&Te.hitObstacle&&Te.hitObstacle(d,C,oe.point),_e(i[0],Ce,ye,S,.55+.12*Math.sin(n.time.now*60)),i[0].life=.05,yt-=G,yt<=0&&S<xs-1&&n.fx&&n.fx.sparks&&(yt=.06,Q.copy(Ce).addScaledVector(ye,S),n.fx.sparks(Q,Y.copy(ye).negate(),Ae,5)),at-=G,at<=0&&(at=.11,De("laser",{volume:.45,pitch:.55})),Ze-=G,Ze<=0&&t.onBeam&&(Ze=.1,t.onBeam(Ce,ye,S))}let Wt=1;function en(G,Ce,ye){let Pe=i[Wt];Wt=Wt+1>=rc?1:Wt+1,_e(Pe,G,Ce,ye,.6),Pe.life=.14}function F(G,Ce,ye,Pe,ke){let Te=null;for(let S of E)if(!S.alive){Te=S;break}Te&&(Te.alive=!0,Te.visual=!!ke,Te.pos.copy(G),Te.dir.copy(Ce).normalize(),Te.target=ye||null,Te.speed=_p+(Pe||0),Te.life=nc,Te.spin=je()*6,Te.mesh.visible=!0,ke||(De("missile",{pitch:1.5}),t.onNetShot&&t.onNetShot(G,Te.dir,ye&&ye.id?ye.id:0)))}function V(G){!G||G.alive===!1||(G.isRemote?t.onNetHit&&t.onNetHit(G):G.netT=Math.max(G.netT||0,G.type==="carrier"||G.type==="generator"?1.5:ic),n.fx&&n.fx.sparks&&n.fx.sparks(G.position,Y.set(0,1,0),Ge,16),De("lock",{pitch:.7}))}function he(G){let Ce=n.enemies,ye=Ce&&Ce.list?Ce.list:[];for(let Pe of E){if(!Pe.alive)continue;Pe.life-=G;let ke=Pe.target&&Pe.target.alive!==!1&&Pe.target.position?Pe.target:null;if(ke){Q.subVectors(ke.position,Pe.pos).normalize();let d=Math.acos(Gt(Q.dot(Pe.dir),-1,1));if(d>1e-4){let M=Math.min(1,vp*G/d);Pe.dir.lerp(Q,M).normalize()}}Pe.pos.addScaledVector(Pe.dir,Pe.speed*G);let Te=null;if(ke&&Pe.pos.distanceTo(ke.position)<(ke.radius||3)+3.5)Te=ke;else if(!Pe.visual)for(let d=0;d<ye.length;d++){let M=ye[d];if(M.alive!==!1&&Pe.pos.distanceToSquared(M.position)<((M.radius||3)+3)**2){Te=M;break}}if(Te||Pe.life<=0){Pe.alive=!1,Pe.mesh.visible=!1,Te&&!Pe.visual&&V(Te);continue}Pe.spin+=G*7;let S=.9+1.6*Gt(1-Pe.life/nc,0,1)*1.5;Pe.mesh.position.copy(Pe.pos),Pe.mesh.quaternion.setFromUnitVectors(ac,Pe.dir),Pe.mesh.rotateZ(Pe.spin),Pe.mesh.scale.setScalar(Math.min(3.2,S))}}function L(G,Ce){let ye=n.fx;if(ye&&(ye.shockwave&&(ye.shockwave(G,6,nt),ye.shockwave(G,3.2,nt)),ye.explosion&&ye.explosion(G,1.4,nt),ye.shake&&n.player&&n.player.position.distanceTo(G)<600&&ye.shake(.6)),De("explosionL",{pitch:.6}),!Ce||o)return;let Pe=n.enemies,ke=Pe&&Pe.list?Pe.list.slice():[];for(let Te of ke){if(!Te.alive)continue;let S=Te.position.distanceTo(G);S>oc||(Te.netT=Math.max(Te.netT||0,xp),Pe.damage&&Pe.damage(Te,Ep*(1-.5*S/oc)*(n.player.pw.damage>0?2:1),G,"player"))}}function Ee(){let G=n.time.now,Ce=n.player,ye=0,Pe=0,ke=(d,M)=>{if(ye>=Ss)return;let C=y[ye++];C.visible=!0,C.position.copy(d),C.rotation.set(G*.7,G*1.1,0),C.scale.setScalar(M*1.55)},Te=(d,M)=>{if(Pe>=Ms)return;let C=O[Pe++];C.visible=!0,C.position.copy(d),C.scale.setScalar(M*(1.75+.06*Math.sin(G*6)))};Ce&&Ce.alive!==!1&&Ce.pw&&(Ce.pw.aegis>0&&(Ce.pw.aegis>1.5||Math.sin(G*20)>0)&&Te(Ce.position,Ce.radius||2.6),Ce.pw.netted>0&&ke(Ce.position,Ce.radius||2.6));let S=n.enemies&&n.enemies.list?n.enemies.list:[];for(let d=0;d<S.length;d++){let M=S[d];M.alive!==!1&&((M.netT>0||M.flags&8)&&ke(M.position,M.radius||3),M.flags&4&&Te(M.position,M.radius||2.8))}for(let d=ye;d<Ss;d++)y[d].visible=!1;for(let d=Pe;d<Ms;d++)O[d].visible=!1}let xe=.5,St=null,Se=[];function Pt(G){let Ce=n.world,ye=n.pickups;if(o||!Ce||!ye||!Ce.spawnPoints||!n.player||n.player.alive===!1||(Ce!==St&&(St=Ce,xe=.6),xe-=G,xe>0))return;let Pe=0;for(let d=0;d<ye.list.length;d++)ye.list[d].kind==="power"&&Pe++;let ke=Ce.kind==="surface";if(Pe>=(ke?5:7)){xe=2;return}let S=ke||je()<.5?"crate":"air";if(Ce.spawnPoints(S,1,Se),Se.length){let d=Ta(je,Ce.envId,ke?"surface":"space");ye.spawn("power",Se[0],{power:d,life:90})}xe=Pe<3?.5:5+je()*4}function ot(G){!Nt&&i[0].life<=0&&(i[0].mesh.visible=!1),Nt=!1;for(let Ce of i)Ce.life>0&&(Ce.life-=G,Ce.life<=0&&(Ce.mesh.visible=!1));he(G),Ee(),Pt(G)}let Me=[],Qe=[],ct=[],st=[],bt={x:0,y:0,behind:!1};function qe(G,Ce,ye,Pe){Me.length=0,ct.length=0;let ke=n.player;if(ke&&ke.pw&&ke.alive!==!1){for(let d of Ma){let M=d.id==="net"?ke.pw.nets:ke.pw[d.id];if(!(M>0)||d.id==="emp")continue;let C=Qe[Me.length];C||(C={name:"",color:"",frac:0,text:""},Qe.push(C)),C.name=d.short,C.color=d.color,d.id==="net"?(C.text="\xD7"+M,C.frac=Gt(ke.pw.net/d.dur,0,1)):(C.text=M>=60?Math.floor(M/60)+":"+String(Math.floor(M%60)).padStart(2,"0"):Math.ceil(M)+"s",C.frac=Gt(M/d.dur,0,1)),Me.push(C)}if(ke.pw.netted>0){let d=Qe[Me.length];d||(d={name:"",color:"",frac:0,text:""},Qe.push(d)),d.name="NETTED",d.color="#ff6a6a",d.text=Math.ceil(ke.pw.netted)+"s",d.frac=Gt(ke.pw.netted/ic,0,1),Me.push(d)}let S=n.pickups?n.pickups.list:[];for(let d=0;d<S.length&&ct.length<10;d++){let M=S[d];if(M.kind!=="power"||M.claimT>0)continue;let C=M.position.distanceTo(ke.position);if(C>1600||(Ce(M.position,bt),bt.behind||bt.x<0||bt.x>ye||bt.y<0||bt.y>Pe))continue;let W=To[M.power];if(!W)continue;let re=st[ct.length];re||(re={x:0,y:0,color:"",label:"",dist:0},st.push(re)),re.x=bt.x,re.y=bt.y,re.color=W.color,re.label=W.short,re.dist=C,ct.push(re)}}G.powers=Me,G.items=ct;let Te=ke&&ke.weaponName||"";ke&&ke.pw&&(ke.pw.laser>0&&(Te="LASER BEAM"),ke.pw.nets>0?Te+=" \xB7 NETS \xD7"+ke.pw.nets:ke.pw.storm>0&&(Te+=" \xB7 MISSILE STORM")),G.weaponName=Te}function Et(){for(let G of i)G.life=0,G.mesh.visible=!1;for(let G of E)G.alive=!1,G.mesh.visible=!1;for(let G of y)G.visible=!1;for(let G of O)G.visible=!1;St=null}return{activate:Vt,laser:ht,remoteBeam:en,launchNet:F,emp:L,update:ot,hud:qe,clear:Et}}var En="#5fe3ff",xn="#ffd25a",xr="#ff4a5a",Zr="#ff9a3c",ea="#ff4fd8",Na="#6dff9a",Rp="#58b6ff",Ap="#a8dcff",Qr='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',dn=Math.PI*2,sc={space:1,surface:1,transition:1},yp={planet:0,pickup:1,gate:2,enemy:3,objective:4},wp=["rgba(95,227,255,0.55)",xn,En,xr,ea],Ts=[xr,ea,xn],lc=["upgrade0","upgrade1","upgrade2"],bs=["toggleTilt","toggleInvert","toggleAutoFire"],cc=["TILT STEERING","INVERT Y","AUTO-FIRE"],Cp=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],fc=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2"],Co=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause"],Jr={};for(let n=0;n<Co.length;n++)Jr[Co[n]]=["f:"+Co[n]+":0","f:"+Co[n]+":1"];var uc=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],Pp=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Lp=/HYPER|JUMP|WARP/i,Ip=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,Dp=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,Np={brake:!0,jump:!1},Rs={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},Er=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],hn=(n,t,o)=>n<t?t:n>o?o:n,dc=[];function Yo(n){return n=Math.round(n),n>=0&&n<5e3?dc[n]||(dc[n]=""+n):""+n}var pc=[],hc=[];function As(n){if(!(n>0))return"";if(n<995){let o=Math.round(n/10);return pc[o]||(pc[o]=o*10+" m")}let t=Math.min(9999,Math.round(n/100));return hc[t]||(hc[t]=(t/10).toFixed(1)+" km")}var $r=n=>Math.round(n||0).toLocaleString("en-US"),mc=new Map;function Ua(n,t){if(typeof n=="string")return n||t;let o;if(typeof n=="number")o=n&16777215;else if(n&&typeof n.r=="number")o=hn(Math.round(n.r*255),0,255)<<16|hn(Math.round(n.g*255),0,255)<<8|hn(Math.round(n.b*255),0,255);else return t;let l=mc.get(o);return l===void 0&&(l="#"+o.toString(16).padStart(6,"0"),mc.set(o,l)),l}function mo(n,t){let o=n.charAt(0)==="#"?n.slice(1):n;o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let l=parseInt(o,16);return o.length!==6||isNaN(l)?n:"rgba("+(l>>16&255)+","+(l>>8&255)+","+(l&255)+","+t+")"}function Li(n,t,o,l,s,f){f=Math.max(0,Math.min(f,l/2,s/2)),n.beginPath(),n.roundRect?n.roundRect(t,o,l,s,f):(n.moveTo(t+f,o),n.arcTo(t+l,o,t+l,o+s,f),n.arcTo(t+l,o+s,t,o+s,f),n.arcTo(t,o+s,t,o,f),n.arcTo(t,o,t+l,o,f),n.closePath())}var ta=44,ys=new Float32Array(ta),gc=new Float32Array(ta),_c=new Float32Array(ta);{let n=1234567,t=()=>(n=n*1103515245+12345&2147483647)/2147483647;for(let o=0;o<ta;o++)ys[o]=t()*dn,gc[o]=.7+t()*1.1,_c[o]=t()}function _v(n){let t=n.getContext("2d"),o=document.createElement("canvas");o.width=o.height=4;let l=o.getContext("2d"),s="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,r=1,c=1,m=1,i=1,T=0,E=0,a={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},y=new Map,w={};for(let e=0;e<fc.length;e++)w[fc[e]]=0;let Z={resize:ct,draw:wi,hit:ot,mode:"",W:1,H:1,pressed:w,focus:-1,screenAge:0,drawMs:0};function O(e,u,g,_,p,h,v){return{size:e,weight:u,color:g,spacing:_||0,outline:!!p,upper:!!h,font:"",cache:new Map,max:v||48}}let Q={title:O(50,900,"#ffffff",11),eyebrow:O(10.5,800,En,5,!1,!0),sub:O(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:O(12.5,800,xn,2.5),newBest:O(16,900,xn,4),h1:O(30,900,"#ffffff",8,!0,!0),h2:O(20,900,"#ffffff",6,!1,!0),h2red:O(20,900,"#ff5a6e",6,!1,!0),big:O(46,900,"#ffffff",1),label:O(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:O(9,800,En,3,!1,!0),obj:O(12.5,800,"#ffffff",.5,!1,!0),objS:O(10.5,800,"#ffffff",.3,!1,!0),hint:O(10.5,600,"rgba(225,240,255,0.9)",.3),notice:O(11,700,"#ffffff",.4),weapon:O(9,800,En,1.4,!1,!0),locked:O(8.5,900,xn,3,!0),tag:O(7.5,900,xn,1.5),alt:O(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:O(19,900,"#ffffff",1),steer:O(9,800,"rgba(200,240,255,0.85)",3,!0),trans:O(26,900,"#ffffff",9,!0,!0),transSub:O(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:O(8,700,"rgba(160,230,255,0.8)",1)},Y=[];for(let e in Q)Y.push(Q[e]);let oe={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},Ae=(e,u)=>e+" "+Math.round(u*i*10)/10+"px "+Qr;function nt(){oe.fps=Ae(800,15),oe.perf=Ae(600,9.5),oe.perfS=Ae(600,9),oe.score=Ae(800,16),oe.credits=Ae(700,11),oe.val=Ae(700,10),oe.num=Ae(800,15),oe.tiny=Ae(700,8.5),oe.btnNum=Ae(900,12.5);for(let e=0;e<Y.length;e++){let u=Y[e];u.font=Ae(u.weight,u.size),u.cache.clear()}}let Ge=e=>Math.round(e*m)/m;function je(e,u){let g=document.createElement("canvas");g.width=Math.max(1,Math.ceil(e*m)),g.height=Math.max(1,Math.ceil(u*m));let _=g.getContext("2d");return _.setTransform(m,0,0,m,0,0),{c:g,g:_,w:g.width/m,h:g.height/m,tw:0,pad:0,used:0}}function De(e,u,g,_,p,h){let v=y.get(e);return v===void 0&&(v=je(u,g),_(v.g,u,g,p,h),y.set(e,v)),v}function Vt(e,u){e.font=u.font,s&&(e.letterSpacing=(u.spacing*i).toFixed(2)+"px")}function At(e,u){let g=e.cache.get(u);if(g===void 0){let _=e.upper?u.toUpperCase():u;Vt(l,e);let p=s?e.spacing*i:0,h=Math.max(1,l.measureText(_).width-p),v=Math.ceil((e.outline?3:1.5)*i),R=Math.ceil(e.size*i*1.45)+v*2;g=je(h+v*2+p,R);let z=g.g;Vt(z,e),z.textBaseline="middle",z.textAlign="left",e.outline&&(z.lineJoin="round",z.lineWidth=3*i,z.strokeStyle="rgba(0,0,0,0.5)",z.strokeText(_,v,R/2)),z.fillStyle=e.color,z.fillText(_,v,R/2),g.tw=h,g.pad=v,e.cache.size>=e.max&&Nt(e.cache),e.cache.set(u,g)}return g.used=T,g}function Nt(e){for(let[u,g]of e)T-g.used>60&&e.delete(u);e.size>120&&e.clear()}function at(e,u,g,_,p,h){if(!u)return 0;let v=At(e,u);return t.globalAlpha=h,t.drawImage(v.c,Ge(g-v.pad-v.tw*p),Ge(_-v.h/2),v.w,v.h),v.tw}function Ze(e,u,g,_,p,h,v){if(!u)return 0;let R=At(e,u),z=R.tw>v?v/R.tw:1;return t.globalAlpha=h,t.drawImage(R.c,Ge(g-(R.pad+R.tw*p)*z),Ge(_-R.h/2),R.w*z,R.h),R.tw*z}let yt="",_e=null,ht=null,Wt="",en=-1;function F(){yt="",_e=null,ht=null,Wt="",en=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function V(e){e!==_e&&(t.fillStyle=e,_e=e)}function he(e){e!==ht&&(t.strokeStyle=e,ht=e)}function L(e){e!==en&&(t.lineWidth=e,en=e)}function Ee(e,u,g,_,p,h){_!==yt&&(t.font=_,yt=_),h!==Wt&&(t.textAlign=h,Wt=h),V(p),t.fillText(e,u,g)}let xe=[];for(let e=0;e<32;e++)xe.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let St=0;function Se(e,u,g,_,p){if(St>=xe.length)return;let h=xe[St++];h.id=e,h.x=u,h.y=g,h.w=_,h.h=p,h.cx=u+_/2,h.cy=g+p/2,h.r=0}function Pt(e,u,g,_){if(St>=xe.length)return;let p=xe[St++];p.id=e,p.cx=u,p.cy=g,p.r=_,p.x=u-_,p.y=g-_,p.w=p.h=2*_}function ot(e,u){let g=null,_=1e9,p=10*i,h=5*i;for(let v=St-1;v>=0;v--){let R=xe[v],z;if(R.r>0){let q=e-R.cx,Re=u-R.cy;z=Math.sqrt(q*q+Re*Re)/(R.r+p)}else z=Math.max(Math.abs(e-R.cx)/(R.w/2+h),Math.abs(u-R.cy)/(R.h/2+h));z<=1&&z<_&&(_=z,g=R.id)}return g}function Me(e,u,g){let _=u*Math.PI/180;e.x=a.fx+Math.cos(_)*g,e.y=a.fy+Math.sin(_)*g}function Qe(){let e=i;a.perfX=6*e,a.perfY=6*e,a.perfW=160*e,a.tb=38*e,a.tbY=10*e,a.pauseX=r-10*e-a.tb,a.muteX=a.pauseX-a.tb-7*e,a.camX=a.muteX-a.tb-7*e,a.scW=124*e,a.scH=a.tb,a.scR=a.camX-10*e,a.scX=a.scR-a.scW,a.scY=a.tbY;let u=a.perfX+a.perfW+10*e,g=a.scX-10*e;a.obW=Math.max(150*e,Math.min(310*e,g-u)),a.obH=66*e,a.obY=4*e;let _=r/2;_-a.obW/2<u&&(_=u+a.obW/2),_+a.obW/2>g&&(_=g-a.obW/2),a.obCx=_,a.obX=_-a.obW/2,a.obBarX=a.obX+a.obW*.12,a.obBarW=a.obW*.76,a.obBarY=42*e,a.fr=46*e,a.sr=30*e,a.fx=r-82*e,a.fy=c-78*e,Me(a.boost,180,92*e),Me(a.missile,228,92*e),Me(a.sit,276,92*e),Me(a.sit2,230,170*e),a.radR=46*e,a.wingW=150*e,a.wingH=58*e;let p=a.radR+8*e+a.wingW;a.dcx=Math.min(r/2,a.boost.x-a.sr-14*e-p),a.dashB=c-8*e,a.radCx=a.dcx,a.radCy=a.dashB-a.radR,a.lwX=a.dcx-p,a.rwX=a.dcx+a.radR+8*e,a.wY=a.dashB-a.wingH,a.segGap=2*e,a.segH=7*e,a.segW=(a.wingW-24*e-9*a.segGap)/10,a.dmgR=Math.min(r,c)*.31,a.arrL=r*.4,a.arrR=hn(a.missile.x-a.sr-18*e-r/2,r*.2,r*.4),a.arrU=hn(c/2-a.obY-a.obH-10*e,c*.2,c*.4),a.arrD=hn(a.radCy-a.radR-12*e-c/2,c*.15,c*.4),a.noteX=a.perfX,a.noteW=250*e,a.noteH=20*e,a.warnY=a.obY+a.obH+15*e,a.ghostX=Math.max(96*e,r*.15),a.ghostY=c-112*e,a.wide=r/c>=1.5,a.wide?(a.mCardW=Math.min(360*e,r*.42),a.mCardX=r-16*e-a.mCardW,a.mCardH=300*e,a.mCardY=Math.max(a.tbY+a.tb+8*e,(c-a.mCardH)/2+12*e),a.mCardY+a.mCardH>c-8*e&&(a.mCardH=c-8*e-a.mCardY),a.mLX=a.mCardX/2+4*e,a.mY=Math.max(96*e,c*.27)):(a.mLX=r/2,a.mY=Math.max(92*e,c*.16)),a.mStartW=240*e,a.mStartH=52*e,a.mStartY=a.mY+116*e,a.upY0=26*e,a.upCardY=90*e,a.obGrad=t.createLinearGradient(a.obBarX,0,a.obBarX+a.obBarW,0),a.obGrad.addColorStop(0,ea),a.obGrad.addColorStop(1,En),a.noteGrad=t.createLinearGradient(a.noteX,0,a.noteX+a.noteW,0),a.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),a.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),a.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let h=Math.min(r,c),v=Math.hypot(r,c);a.vig=t.createRadialGradient(r/2,c/2,h*.32,r/2,c/2,v*.58),a.vig.addColorStop(0,"rgba(255,30,50,0)"),a.vig.addColorStop(1,"rgba(255,30,50,0.7)"),a.trGrad=[];let R=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let z=0;z<3;z++){let q=t.createRadialGradient(r/2,c/2,0,r/2,c/2,v*.6);q.addColorStop(0,R[z]+"0.42)"),q.addColorStop(.5,R[z]+"0.14)"),q.addColorStop(1,R[z]+"0)"),a.trGrad.push(q)}a.menuGrad=t.createLinearGradient(0,0,0,c),a.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),a.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),a.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function ct(e,u,g){let _=Math.max(1,e),p=Math.max(1,u),h=Math.min(g||1,f?1.5:2);if(!(_===r&&p===c&&h===m&&E>0)){r=_,c=p,m=h,n.width=Math.round(r*m),n.height=Math.round(c*m),i=hn(Math.min(c/393,r/800),.7,1.7),Z.W=r,Z.H=c,E++,y.clear(),It.clear(),J=null,it=-1,ve=-1;for(let v=0;v<3;v++)Bt[v].gen=-1;nt(),Qe(),st()}}function st(){De(uc[3],a.perfW,72*i,Ce),De("obj",a.obW,a.obH,ye),De("score",a.scW,a.scH,Pe),De("wingL",a.wingW,a.wingH,re),De("wingR",a.wingW,a.wingH,Fe),De("radar",2*a.radR+4*i,2*a.radR+4*i,C),De("ret",48*i,48*i,rt),De("glowG",96*i,96*i,M,xn),De("glowC",96*i,96*i,M,En);for(let u=0;u<2;u++){for(let g=7;g<Co.length;g++)De(Jr[Co[g]][u],a.tb,a.tb,Te,Co[g],u);for(let g=0;g<7;g++){let _=Co[g],p=2*(g<2?a.fr:a.sr)+16*i;De(Jr[_][u],p,p,d,_,u)}}let e=Math.min(70,c*.16);it=ve=e,De("stickB",2*e+8*i,2*e+8*i,lt,e),De("stickG",2*e+8*i,2*e+8*i,lt,e),De("stickK",e*.84+6*i,e*.84+6*i,Ne,e),At(Q.locked,"LOCKED"),At(Q.tag,"LOCK"),At(Q.alt,"ALT"),At(Q.steer,"DRAG TO STEER")}function bt(e,u,g,_,p,h,v,R){let z=e.createLinearGradient(0,g,0,g+p);if(z.addColorStop(0,R?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),z.addColorStop(1,R?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Li(e,u,g,_,p,h),e.fillStyle=z,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(u+h,g+1.5),e.lineTo(u+_-h,g+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),v){let q=Math.min(12*i,_*.25,p*.45),Re=.75;e.strokeStyle=v,e.lineWidth=1.6*i,e.lineCap="round",e.beginPath(),e.moveTo(u+Re,g+h+q),e.lineTo(u+Re,g+h),e.arcTo(u+Re,g+Re,u+h,g+Re,h-Re),e.lineTo(u+h+q,g+Re),e.moveTo(u+_-Re,g+p-h-q),e.lineTo(u+_-Re,g+p-h),e.arcTo(u+_-Re,g+p-Re,u+_-h,g+p-Re,h-Re),e.lineTo(u+_-h-q,g+p-Re),e.stroke()}}function qe(e,u,g,_,p,h,v,R,z){e.font=h+" "+p*i+"px "+Qr;let q=s&&z?z*i:0;s&&(e.letterSpacing=q+"px"),e.fillStyle=v,e.textAlign=R,e.textBaseline="middle",e.fillText(u,g+(R==="center"?q/2:R==="right"?q:0),_),s&&(e.letterSpacing="0px")}function Et(e,u,g,_,p){e.font=_+" "+g*i+"px "+Qr;let h=s&&p?p*i:0;s&&(e.letterSpacing=h+"px");let v=e.measureText(u).width-h;return s&&(e.letterSpacing="0px"),v}function G(e,u,g,_){e.beginPath(),e.moveTo(u,g-_),e.lineTo(u+_,g),e.lineTo(u,g+_),e.lineTo(u-_,g),e.closePath()}function Ce(e,u,g){Li(e,0,0,u,g,8*i),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*i,2*i,g-18*i)}function ye(e,u,g){bt(e,.5,.5,u-1,g-1,11*i,"rgba(95,227,255,0.55)"),Li(e,u*.12,a.obBarY,u*.76,4*i,2*i),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function Pe(e,u,g){bt(e,.5,.5,u-1,g-1,10*i,null),qe(e,"SCORE",9*i,13*i,8,800,"rgba(255,255,255,0.55)","left",1.6);let _=Et(e,"CREDITS",8,800,1.6);qe(e,"CREDITS",9*i,28*i,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=xn,G(e,9*i+_+7*i,28*i,3*i),e.fill()}function ke(e,u,g,_,p,h){if(e.save(),e.translate(g,_),e.scale(p,p),e.strokeStyle=h,e.fillStyle=h,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),u==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,dn),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,dn),e.fill();else if(u==="up2"||u==="down2"){let v=u==="up2"?1:-1;e.lineWidth=2.6;for(let R=0;R<2;R++){let z=(R*7-3.5)*v;e.moveTo(-7,z+4*v),e.lineTo(0,z-3*v),e.lineTo(7,z+4*v)}e.stroke()}else u==="rocket"?(e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill()):u==="jump"?(e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke()):u==="cam"?(Li(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,dn),e.stroke(),e.fillRect(-4,-9.5,8,3.5)):u==="pause"?(e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17)):(u==="mute"||u==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),u==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function Te(e,u,g,_,p){Li(e,.5,.5,u-1,g-1,11*i),e.fillStyle=p?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=p?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),ke(e,_==="muted"?"muted":_,u/2,g/2,i*.95,p?"#ffffff":"rgba(235,248,255,0.9)")}let S={fire:{col:En,ic:"cross",label:"FIRE"},fireA:{col:En,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:xn,ic:"up2",label:"BOOST",track:!0},missile:{col:Zr,ic:"rocket",label:"",track:!0},missileE:{col:Zr,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:Ap,ic:"down2",label:"BRAKE"},jump:{col:Na,ic:"jump",label:"JUMP"}};function d(e,u,g,_,p){let h=S[_],v=u/2,R=g/2,z=_==="fire"||_==="fireA",q=z?a.fr:a.sr,Re=h.col;h.dim&&(e.globalAlpha=.5);let Be=e.createRadialGradient(v,R-q*.35,q*.1,v,R,q);if(Be.addColorStop(0,p?mo(Re,.5):"rgba(34,54,84,0.6)"),Be.addColorStop(1,p?mo(Re,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(v,R,q,0,dn),e.fillStyle=Be,e.fill(),e.lineWidth=(p?2.4:1.7)*i,e.strokeStyle=mo(Re,p?1:.75),e.beginPath(),e.arc(v,R,q-e.lineWidth/2,0,dn),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,q-5*i,0,dn),e.stroke(),h.track&&(e.lineWidth=3*i,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,q+4.5*i,0,dn),e.stroke()),z){e.strokeStyle=mo(Re,.6),e.lineWidth=2*i,e.beginPath();for(let Xe=0;Xe<4;Xe++){let Mt=Xe*Math.PI/2+Math.PI/4;e.moveTo(v+Math.cos(Mt)*(q-1*i),R+Math.sin(Mt)*(q-1*i)),e.lineTo(v+Math.cos(Mt)*(q-6*i),R+Math.sin(Mt)*(q-6*i))}e.stroke()}let Ke=p?"#ffffff":mo(Re===En?"#e8fbff":Re,.95);z?(ke(e,h.ic,v,R-6*i,i*1.2,Ke),qe(e,h.label,v,R+22*i,10,900,p?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),h.tag&&qe(e,h.tag,v,R-31*i,7.5,900,xn,"center",1.5)):h.label?(ke(e,h.ic,v,R-5*i,i*.95,Ke),qe(e,h.label,v,R+15*i,7.5,900,p?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):ke(e,h.ic,v,R-6*i,i*.85,Ke),e.globalAlpha=1}function M(e,u,g,_){let p=u/2,h=e.createRadialGradient(p,p,0,p,p,p);h.addColorStop(0,mo(_,.5)),h.addColorStop(.5,mo(_,.18)),h.addColorStop(1,mo(_,0)),e.fillStyle=h,e.fillRect(0,0,u,g)}function C(e,u,g){let _=u/2,p=g/2,h=a.radR,v=e.createRadialGradient(_,p,0,_,p,h);v.addColorStop(0,"rgba(10,30,50,0.72)"),v.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(_,p,h,0,dn),e.fillStyle=v,e.fill(),e.beginPath(),e.moveTo(_,p),e.arc(_,p,h-2*i,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(_,p,h*.5,0,dn),e.stroke(),e.beginPath(),e.moveTo(_-h+3*i,p),e.lineTo(_+h-3*i,p),e.moveTo(_,p-h+3*i),e.lineTo(_,p+h-3*i),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*i,e.beginPath(),e.arc(_,p,h-.75*i,0,dn),e.stroke(),e.lineWidth=1.2*i,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let R=0;R<12;R++){let z=R*dn/12,q=R%3===0?6:3;e.moveTo(_+Math.cos(z)*(h-1.5*i),p+Math.sin(z)*(h-1.5*i)),e.lineTo(_+Math.cos(z)*(h-q*i),p+Math.sin(z)*(h-q*i))}e.stroke(),e.fillStyle=En,e.beginPath(),e.moveTo(_,p-6*i),e.lineTo(_+4.5*i,p+4.5*i),e.lineTo(_,p+2*i),e.lineTo(_-4.5*i,p+4.5*i),e.closePath(),e.fill()}function W(e,u,g){e.fillStyle="rgba(255,255,255,0.1)";for(let _=0;_<10;_++)e.fillRect(u+_*(a.segW+a.segGap),g,a.segW,a.segH)}function re(e,u,g){bt(e,.5,.5,u-1,g-1,10*i,"rgba(95,227,255,0.5)"),qe(e,"SHIELD",12*i,11*i,8,800,"rgba(170,215,255,0.75)","left",1.6),qe(e,"HULL",12*i,33*i,8,800,"rgba(190,255,205,0.7)","left",1.6),W(e,12*i,17*i),W(e,12*i,39*i)}function Fe(e,u,g){bt(e,.5,.5,u-1,g-1,10*i,"rgba(95,227,255,0.5)"),qe(e,"SPD",12*i,13*i,8,800,"rgba(255,255,255,0.55)","left",1.6),qe(e,"m/s",69*i,14*i,8,700,"rgba(255,255,255,0.45)","left",.5),qe(e,"BOOST",12*i,30*i,8,800,"rgba(255,225,150,0.7)","left",1.6),Li(e,50*i,27*i,u-62*i,6*i,3*i),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function rt(e,u,g){let _=u/2,p=g/2,h=10*i;for(let v=0;v<2;v++)e.lineCap="round",e.strokeStyle=v?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(v?1.5:3.5)*i,e.beginPath(),e.arc(_,p,h,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(_,p,h,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(_-h-9*i,p),e.lineTo(_-h-3*i,p),e.moveTo(_+h+3*i,p),e.lineTo(_+h+9*i,p),e.moveTo(_,p+h+3*i),e.lineTo(_,p+h+7*i),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(_,p,1.4*i,0,dn),e.fill()}function lt(e,u,g,_){let p=u/2,h=g/2,v=e.createRadialGradient(p,h,_*.2,p,h,_);v.addColorStop(0,"rgba(95,227,255,0.03)"),v.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(p,h,_,0,dn),e.fillStyle=v,e.fill(),e.lineWidth=1.6*i,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let R=0;R<4;R++){let z=R*Math.PI/2,q=Math.cos(z),Re=Math.sin(z),Be=_-9*i;e.beginPath(),e.moveTo(p+q*(Be+4*i),h+Re*(Be+4*i)),e.lineTo(p+q*Be-Re*4*i,h+Re*Be+q*4*i),e.lineTo(p+q*Be+Re*4*i,h+Re*Be-q*4*i),e.closePath(),e.fill()}}function Ne(e,u,g,_){let p=u/2,h=g/2,v=_*.42,R=e.createRadialGradient(p,h-v*.4,v*.1,p,h,v);R.addColorStop(0,"rgba(200,250,255,0.75)"),R.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(p,h,v,0,dn),e.fillStyle=R,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function ze(e,u,g,_,p,h){let v=Math.min(g/2,14*i);if(p>0){let R=e.createLinearGradient(0,0,u,g);R.addColorStop(0,h?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),R.addColorStop(1,h?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Li(e,1,1,u-2,g-2,v),e.fillStyle=R,e.fill(),e.strokeStyle=h?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*i,e.stroke(),e.save(),Li(e,1,1,u-2,g-2,v),e.clip();let z=e.createLinearGradient(0,0,0,g*.55);z.addColorStop(0,"rgba(255,255,255,0.18)"),z.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=z,e.fillRect(0,0,u,g*.55),e.restore()}else Li(e,1,1,u-2,g-2,v),e.fillStyle=h?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();p===2?qe(e,_,u/2,g/2+1,19,900,"#ffffff","center",6):p===1?qe(e,_,u/2,g/2+1,16,900,"#ffffff","center",4):qe(e,_,u/2,g/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function gt(e,u,g,_){let p=42*i,h=22*i;Li(e,u,g,p,h,h/2),e.fillStyle=_?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*i,e.strokeStyle=_?En:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(_?u+p-h/2:u+h/2,g+h/2,h/2-3.5*i,0,dn),e.fillStyle=_?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),qe(e,_?"ON":"OFF",u-8*i,g+h/2,9,900,_?En:"rgba(255,255,255,0.4)","right",1.5)}function b(e){return 36*i+e*42*i}function Ht(e,u,g,_){bt(e,.5,.5,u-1,g-1,16*i,"rgba(95,227,255,0.6)",!0),qe(e,"PILOT SETTINGS",18*i,20*i,9.5,800,En,"left",4);for(let v=0;v<3;v++){let R=b(v),z=!!(_&1<<v);v&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*i,R-3*i,u-32*i,1)),qe(e,cc[v],18*i,R+12*i,12,800,"#ffffff","left",1.5),qe(e,Cp[v],18*i,R+27*i,9,600,"rgba(220,235,255,0.55)","left",.2),gt(e,u-18*i-42*i,R+9*i,z)}let p=b(3)+6*i;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*i,p-8*i,u-32*i,1),qe(e,"CONTROLS",18*i,p+6*i,9.5,800,En,"left",4);let h=112*i;for(let v=0;v<Er.length;v++){let R=p+24*i+v*15*i;if(R>g-8*i)break;Er[v][0]&&qe(e,Er[v][0],18*i,R,8.5,900,"rgba(160,235,255,0.95)","left",1.2),qe(e,Er[v][1],Er[v][0]==="KEYS"||!Er[v][0]?54*i:h,R,9,600,"rgba(230,240,255,0.78)","left",.2)}}function Ft(e,u,g){let _=u/2;e.save(),e.translate(_,g*.5),e.scale(1,g*.5/(u*.5));let p=e.createRadialGradient(0,0,0,0,0,u*.5);p.addColorStop(0,"rgba(95,227,255,0.16)"),p.addColorStop(.6,"rgba(95,227,255,0.06)"),p.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=p,e.fillRect(-u*.5,-u*.5,u,u),e.restore(),qe(e,"ORBIT DASH",_,12*i,10.5,800,En,"center",6);let h=Et(e,"ORBIT DASH",10.5,800,6)/2+12*i;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(_-h-40*i,12*i,40*i,1),e.fillRect(_+h,12*i,40*i,1),qe(e,"FRONTIER",_,48*i,50,900,"#ffffff","center",11),qe(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",_,84*i,10,700,"rgba(230,242,255,0.75)","center",2.6)}function an(e,u,g,_,p){let h=p?"#ff5a6e":xn;Li(e,1,1,u-2,g-2,g/2),e.fillStyle=p?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*i,e.strokeStyle=mo(h,.85),e.stroke();let v=14*i,R=g/2;e.fillStyle=h,e.beginPath(),e.moveTo(v,R-6*i),e.lineTo(v+7*i,R+6*i),e.lineTo(v-7*i,R+6*i),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(v-.9*i,R-2.5*i,1.8*i,4.6*i),e.fillRect(v-.9*i,R+3*i,1.8*i,1.6*i),qe(e,_,26*i,g/2+.5,11.5,900,h,"left",2.5)}function mn(e,u,g,_,p){let h=u/2;if(p){qe(e,p,h,11*i,11,800,En,"center",6);let z=Et(e,p,11,800,6)/2+14*i,q=e.createLinearGradient(h-z-70*i,0,h-z,0);q.addColorStop(0,"rgba(95,227,255,0)"),q.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=q,e.fillRect(h-z-70*i,11*i,70*i,1.2*i);let Re=e.createLinearGradient(h+z,0,h+z+70*i,0);Re.addColorStop(0,"rgba(95,227,255,0.8)"),Re.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=Re,e.fillRect(h+z,11*i,70*i,1.2*i)}e.font="900 "+30*i+"px "+Qr;let v=s?8*i:0;s&&(e.letterSpacing=v+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*i,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(_,h+v/2,38*i),e.fillStyle="#ffffff",e.fillText(_,h+v/2,38*i),s&&(e.letterSpacing="0px");let R=e.createLinearGradient(h-80*i,0,h+80*i,0);R.addColorStop(0,"rgba(95,227,255,0)"),R.addColorStop(.5,"rgba(95,227,255,0.9)"),R.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=R,e.fillRect(h-80*i,58*i,160*i,2*i)}function yn(e,u,g,_){bt(e,.5,.5,u-1,g-1,10*i,null,!0),qe(e,_,u/2,12*i,8,800,"rgba(255,255,255,0.55)","center",2)}function vi(e,u,g,_,p,h){switch(e.save(),e.translate(g,_),e.scale(p,p),e.strokeStyle=h,e.fillStyle=h,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),u){case"rapid":for(let v=-1;v<=1;v++)e.moveTo(v*6-2.5,9),e.lineTo(v*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,dn),e.arc(4.5,-11,2.2,0,dn),e.fill();break;case"spread":for(let v=-1;v<=1;v++)e.moveTo(0,10),e.lineTo(v*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,dn),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,dn),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),ke(e,"rocket",g,_,p*1.05,h);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),u==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let v=0;v<6;v++){let R=v*Math.PI/3+Math.PI/6;v?e.lineTo(Math.cos(R)*11,Math.sin(R)*11):e.moveTo(Math.cos(R)*11,Math.sin(R)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let v=0;v<3;v++){let R=8-v*7;e.moveTo(-8,R+3),e.lineTo(0,R-4),e.lineTo(8,R+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function ni(e,u,g,_){_.length=0;let p=String(u||"").split(/\s+/),h="";for(let v=0;v<p.length;v++){let R=h?h+" "+p[v]:p[v];h&&e.measureText(R).width>g?(_.push(h),h=p[v]):h=R}return h&&_.push(h),_}let Ln=[];function k(e,u,g,_){let p=Ua(_.color,En),h=14*i;bt(e,.5,.5,u-1,g-1,h,null,!0),e.save(),Li(e,.5,.5,u-1,g-1,h),e.clip();let v=e.createLinearGradient(0,0,0,g*.62);v.addColorStop(0,p),v.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=v,e.fillRect(0,0,u,g*.62),e.globalAlpha=1,e.fillStyle=p,e.fillRect(0,0,u,4*i),e.restore(),e.globalAlpha=.5,e.strokeStyle=p,e.lineWidth=1.2*i,Li(e,.5,.5,u-1,g-1,h),e.stroke(),e.globalAlpha=1;let R=u/2,z=46*i,q=23*i;e.beginPath(),e.arc(R,z,q,0,dn),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*i,e.strokeStyle=p,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*i,e.beginPath(),e.arc(R,z,q+5*i,0,dn),e.stroke(),e.globalAlpha=1,vi(e,String(_.id||""),R,z,i*1.05,p);let Re=String(_.name||_.id||"").toUpperCase(),Be=16.5;for(;Be>10&&Et(e,Re,Be,900,1.2)>u-22*i;)Be-=.5;qe(e,Re,u/2,88*i,Be,900,"#ffffff","center",1.2),e.font="500 "+11.5*i+"px "+Qr,s&&(e.letterSpacing="0px");let Ke=ni(e,_.desc,u-30*i,Ln);for(let Yt=0;Yt<Ke.length&&Yt<4;Yt++)qe(e,Ke[Yt],u/2,110*i+Yt*15*i,11.5,500,"rgba(230,240,255,0.82)","center",0);let Xe=_.level|0,Mt=_.maxLevel|0,kt=Xe>0?"LEVEL "+Xe+"  \u2192  "+(Xe+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*i,g-52*i,u-36*i,1),qe(e,kt,u/2,g-37*i,9.5,900,p,"center",2),Mt>0&&Mt<=10){let Yt=14*i,_n=4*i,sn=Mt*Yt+(Mt-1)*_n;for(let Kt=0;Kt<Mt;Kt++){let Yn=u/2-sn/2+Kt*(Yt+_n);e.globalAlpha=Kt<Xe?1:Kt===Xe?.9:.25,e.fillStyle=Kt<Xe?p:Kt===Xe?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect(Yn,g-24*i,Yt,4*i)}e.globalAlpha=1}else qe(e,"TAP TO INSTALL",u/2,g-20*i,8,800,"rgba(255,255,255,0.42)","center",2)}let ge=-1,Je="",vt=null,ut=null,Xt="",tn="",P=0,X=NaN,fe="0",se=NaN,we="0",Ue=NaN,He="",We=NaN,N=null,$=null,pe=null,ae="",be=NaN,ce="",A=null,U="",J=null,j=null,te=null,H=null,I=0,it=-1,ve=-1,tt="",dt=0,wt=-1e9,Zt=NaN,pt="",ft=NaN,Lt="",It=new Map,Dt={},Bt=[];for(let e=0;e<3;e++)Bt.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function _t(e,u,g,_){t.globalAlpha=_,t.drawImage(e.c,Ge(u),Ge(g),e.w,e.h)}function nn(e){let u=e.perfLines,g=u?Math.min(u.length,6):0,_=De(uc[g],a.perfW,(36+g*12)*i,Ce);_t(_,a.perfX,a.perfY,1);let p=e.fps|0;p!==ge&&(ge=p,Je=p+" FPS");let h=a.perfX+9*i;Ee(Je,h,a.perfY+13*i,oe.fps,p>=55?Na:p>=40?xn:xr,"left"),(e.backend!==vt||e.quality!==ut||P<=0)&&(vt=e.backend,ut=e.quality,P=30,tn=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+Z.drawMs.toFixed(2)+" ms"),P--,Ee(tn,h,a.perfY+27*i,oe.perf,"rgba(255,255,255,0.62)","left");for(let v=0;v<g;v++)Ee(u[v],h,a.perfY+(40+v*12)*i,oe.perfS,"rgba(200,230,255,0.78)","left");return a.perfY+(36+g*12)*i}function gn(e,u){_t(De("obj",a.obW,a.obH,ye),a.obX,a.obY,1),(e.sector!==We||e.sectorName!==N||e.envName!==$||e.mode!==pe)&&(We=e.sector,N=e.sectorName,$=e.envName,pe=e.mode,ae="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),Ze(Q.sector,ae,a.obCx,a.obY+13*i,.5,1,a.obW-20*i);let g=e.objective,_=g&&g.text?g.text:"";if(_){let p=a.obW-36*i,h=At(Q.obj,_).tw>p?Q.objS:Q.obj,v=Math.min(At(h,_).tw,p),R=a.obCx-(v+13*i)/2,z=a.obY+28*i;t.globalAlpha=1,V(ea),t.beginPath(),t.moveTo(R+4*i,z-4.5*i),t.lineTo(R+8.5*i,z),t.lineTo(R+4*i,z+4.5*i),t.lineTo(R-.5*i,z),t.closePath(),t.fill(),Ze(h,_,R+13*i,z,0,1,p);let q=hn(g.progress||0,0,1);q>0&&(V(a.obGrad),t.fillRect(a.obBarX,a.obY+a.obBarY,a.obBarW*q,4*i))}if(e.hint){let p=.78+.22*Math.sin(u*3),h=At(Q.hint,e.hint),v=Math.min(h.tw,a.obW-30*i),R=a.obCx-(v+10*i)/2,z=a.obY+56*i;t.globalAlpha=p,L(1.8*i),he(En),t.beginPath(),t.moveTo(R,z-3.5*i),t.lineTo(R+3.5*i,z),t.lineTo(R,z+3.5*i),t.stroke(),Ze(Q.hint,e.hint,R+10*i,z,0,p,a.obW-30*i)}_t(De("score",a.scW,a.scH,Pe),a.scX,a.scY,1),e.score!==X&&(X=e.score,fe=$r(e.score)),e.credits!==se&&(se=e.credits,we=$r(e.credits)),t.globalAlpha=1,Ee(fe,a.scR-9*i,a.scY+13.5*i,oe.score,"#ffffff","right"),Ee(we,a.scR-9*i,a.scY+28*i,oe.credits,xn,"right")}function wn(e,u,g){let _=w[e]>0?1:0;_t(De(Jr[g][_],a.tb,a.tb,Te,g,_),u,a.tbY,1),Se(e,u,a.tbY,a.tb,a.tb)}function Vn(e,u,g,_,p,h){let v=h?1:0,R=2*p+16*i,z=De(Jr[u][v],R,R,d,u,v);_t(z,g-z.w/2,_-z.h/2,1),Pt(e,g,_,p)}function Gi(e,u,g,_,p){let h=De(e===xn?"glowG":e===xr?"glowR":"glowC",96*i,96*i,M,e);t.globalAlpha=p,t.drawImage(h.c,u-_/2,g-_/2,_,_)}function Gn(e,u){let g=e.showControls||Np,_=e.settings||Rs;w.fire>0&&Gi(En,a.fx,a.fy,a.fr*3,.8),Vn("fire",_.autoFire?"fireA":"fire",a.fx,a.fy,a.fr,w.fire>0);let p=hn(e.energy||0,0,1),h=e.boosting!==void 0?!!e.boosting:w.boost>0&&p>.02,v=a.boost.x,R=a.boost.y;h&&Gi(xn,v,R,a.sr*3.4,.6+.4*Math.sin(u*14)),Vn("boost","boost",v,R,a.sr,h||w.boost>0),p>.005&&(t.globalAlpha=.95,L(3*i),he(p<.2?"#ff7a4a":xn),t.beginPath(),t.arc(v,R,a.sr+4.5*i,-Math.PI/2,-Math.PI/2+dn*p),t.stroke());let z=e.missiles|0,q=e.lock,Re=q?hn(q.progress||0,0,1):0,Be=Re>=1&&z>0,Ke=a.missile.x,Xe=a.missile.y;Be&&Gi(xn,Ke,Xe,a.sr*3.4,.55+.35*Math.sin(u*10)),Vn("missile",z>0?"missile":"missileE",Ke,Xe,a.sr,w.missile>0),Re>0&&z>0&&(t.globalAlpha=Be?1:.9,L(3*i),he(xn),t.beginPath(),t.arc(Ke,Xe,a.sr+4.5*i,-Math.PI/2,-Math.PI/2+dn*Re),t.stroke()),t.globalAlpha=1,Ee(Yo(z),Ke,Xe+13*i,oe.btnNum,z>0?"#ffffff":"rgba(255,255,255,0.4)","center"),Be&&at(Q.tag,"LOCK",Ke,Xe-a.sr-11*i,.5,1),g.brake&&g.jump?(Vn("brake","brake",a.sit.x,a.sit.y,a.sr,w.brake>0),Vn("jump","jump",a.sit2.x,a.sit2.y,a.sr,w.jump>0)):g.jump?Vn("jump","jump",a.sit.x,a.sit.y,a.sr,w.jump>0):g.brake&&Vn("brake","brake",a.sit.x,a.sit.y,a.sr,w.brake>0)}function Ji(e,u,g,_,p){if(g>0){t.globalAlpha=p,V(_),t.beginPath();for(let h=0;h<10;h++){let v=h/10;if(g<=v)break;t.rect(e+h*(a.segW+a.segGap),u,Math.min(1,(g-v)*10)*a.segW,a.segH)}t.fill()}}function go(e,u){let g=De("wingL",a.wingW,a.wingH,re),_=De("wingR",a.wingW,a.wingH,Fe);_t(g,a.lwX,a.wY,1),_t(_,a.rwX,a.wY,1);let p=e.maxShield>0?hn((e.shield||0)/e.maxShield,0,1):0,h=e.maxHull>0?hn((e.hull||0)/e.maxHull,0,1):0;Ji(a.lwX+12*i,a.wY+17*i,p,Rp,1);let v=h<=.28;Ji(a.lwX+12*i,a.wY+39*i,h,h>.55?Na:v?xr:xn,v?.55+.45*Math.sin(u*9):1),t.globalAlpha=1;let R=a.lwX+a.wingW-12*i;Ee(Yo(Math.ceil(e.shield||0)),R,a.wY+11*i,oe.val,p>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),Ee(Yo(Math.ceil(e.hull||0)),R,a.wY+33*i,oe.val,v?"#ff8a96":"#e4ffe9","right");let z=a.rwX,q=a.wY;if(Ee(Yo(e.speed||0),z+66*i,q+13.5*i,oe.num,"#ffffff","right"),e.altitude!=null){at(Q.alt,"ALT",z+94*i,q+13*i,0,1),t.globalAlpha=1,Ee(Yo(Math.max(0,e.altitude)),z+a.wingW-12*i,q+13.5*i,oe.val,"#ffffff","right");let Mt=e.exitAltitude||420,kt=hn(e.altitude/Mt,0,1);V("rgba(255,255,255,0.12)"),t.fillRect(z+94*i,q+20*i,a.wingW-106*i,2*i),V(kt>=1?Na:En),t.fillRect(z+94*i,q+20*i,(a.wingW-106*i)*kt,2*i)}let Re=hn(e.energy||0,0,1);if(Re>0){let Mt=e.boosting!==void 0?!!e.boosting:w.boost>0&&Re>.02;t.globalAlpha=1,V(Mt?"#fff0b8":Re<.2?"#ff7a4a":xn),t.fillRect(z+50*i,q+27*i,(a.wingW-62*i)*Re,6*i)}let Be=e.maxMissiles|0,Ke=e.missiles|0,Xe=0;if(Be>0&&Be<=10){let Mt=4*i,kt=2.5*i,Yt=z+a.wingW-12*i;Xe=Be*Mt+(Be-1)*kt;let _n=Yt-Xe,sn=q+41.5*i;t.globalAlpha=1,V("rgba(255,255,255,0.15)"),t.beginPath();for(let Kt=Ke;Kt<Be;Kt++)t.rect(_n+Kt*(Mt+kt),sn,Mt,9*i);if(t.fill(),Ke>0){V(Zr),t.beginPath();for(let Kt=0;Kt<Ke&&Kt<Be;Kt++)t.rect(_n+Kt*(Mt+kt),sn,Mt,9*i);t.fill()}}else Be>0&&(t.globalAlpha=1,Ee(Yo(Ke),z+a.wingW-12*i,q+46*i,oe.val,Zr,"right"),Xe=20*i);e.weaponName&&Ze(Q.weapon,e.weaponName,z+12*i,q+46*i,0,1,a.wingW-30*i-Xe),_o(e)}function _o(e){let u=a.radR,g=a.radCx,_=a.radCy,p=De("radar",2*u+4*i,2*u+4*i,C);_t(p,g-p.w/2,_-p.h/2,1);let h=e.radar,v=h&&h.blips,R=v?v.length:0;if(R){let z=u-6*i,q=1.6*i,Re=2.2*i,Be=4*i;for(let Ke=0;Ke<5;Ke++){let Xe=!1;t.beginPath();for(let Mt=0;Mt<R;Mt++){let kt=v[Mt],Yt=yp[kt.kind];if(Yt===void 0&&(Yt=1),Yt!==Ke)continue;let _n=kt.x||0,sn=kt.y||0,Kt=_n*_n+sn*sn;if(Kt>1){let Ar=1/Math.sqrt(Kt);_n*=Ar,sn*=Ar}let Yn=g+_n*z,xi=_-sn*z;Ke===0?(t.moveTo(Yn+5*i,xi),t.arc(Yn,xi,5*i,0,dn)):Ke===1?t.rect(Yn-q,xi-q,2*q,2*q):Ke===2?(t.moveTo(Yn+3.5*i,xi),t.arc(Yn,xi,3.5*i,0,dn)):Ke===3?t.rect(Yn-Re,xi-Re,2*Re,2*Re):(t.moveTo(Yn,xi-Be),t.lineTo(Yn+Be,xi),t.lineTo(Yn,xi+Be),t.lineTo(Yn-Be,xi),t.closePath()),Xe=!0}Xe&&(t.globalAlpha=1,Ke===2?(L(1.6*i),he(En),t.stroke()):(V(wp[Ke]),t.fill()))}}h&&h.range!==be&&(be=h.range,ce=As(h.range)),ce&&at(Q.tiny,ce,g,_+u-11*i,.5,.85)}function oo(e){return hn((e.size||10)+4*i,10*i,120*i)}function Po(e){let u=e.targets,g=u?u.length:0;if(!g)return;for(let p=0;p<3;p++){let h=!1;t.beginPath();for(let v=0;v<g;v++){let R=u[v];if(!R.onScreen)continue;let z=R.locked?2:R.isObjective?1:0;if(z!==p)continue;let q=oo(R),Re=Math.max(4*i,q*.36),Be=R.x-q,Ke=R.x+q,Xe=R.y-q,Mt=R.y+q;if(t.moveTo(Be,Xe+Re),t.lineTo(Be,Xe),t.lineTo(Be+Re,Xe),t.moveTo(Ke-Re,Xe),t.lineTo(Ke,Xe),t.lineTo(Ke,Xe+Re),t.moveTo(Ke,Mt-Re),t.lineTo(Ke,Mt),t.lineTo(Ke-Re,Mt),t.moveTo(Be+Re,Mt),t.lineTo(Be,Mt),t.lineTo(Be,Mt-Re),z===1){let kt=Xe-8*i;t.moveTo(R.x,kt-4*i),t.lineTo(R.x+4*i,kt),t.lineTo(R.x,kt+4*i),t.lineTo(R.x-4*i,kt),t.closePath()}h=!0}h&&(t.globalAlpha=1,L(3.6*i),he("rgba(0,0,0,0.38)"),t.stroke(),L((p===2?2.2:1.6)*i),he(Ts[p]),t.stroke(),p===1&&(V(ea),t.fill()))}let _=0;for(let p=0;p<g;p++){let h=u[p];if(!h.onScreen)continue;let v=oo(h),R=h.locked?2:h.isObjective?1:0,z=h.y+v+5*i,q=h.hpFrac;if(q>=0&&q<.999){let Re=Math.max(20*i,v*1.3),Be=h.x-Re/2;t.globalAlpha=.9,V("rgba(0,0,0,0.55)"),t.fillRect(Be-1,z-1,Re+2,3.5*i+2),V(R===0?"#ff6a78":Ts[R]),t.fillRect(Be,z,Re*q,3.5*i),z+=5*i}h.dist>0&&_<eo&&(v>11*i||R>0)&&(Lo[_]=h.x,Io[_]=z+6*i,vo[_]=As(h.dist),_++)}Sr(_)}let eo=16,Lo=new Float32Array(eo),Io=new Float32Array(eo),vo=[];for(let e=0;e<eo;e++)vo.push("");function Sr(e){if(!e)return;let u=11*i,g=5.1*i,_=7*i;t.globalAlpha=1,t.beginPath();for(let p=0;p<e;p++){let h=vo[p].length*g+_,v=Lo[p]-h/2,R=Io[p]-u/2;t.roundRect?t.roundRect(v,R,h,u,u/2):t.rect(v,R,h,u)}V("rgba(4,8,18,0.55)"),t.fill();for(let p=0;p<e;p++)Ee(vo[p],Lo[p],Io[p]+.5,oe.tiny,"rgba(255,240,250,0.95)","center")}function Ko(e){let u=e.targets,g=u?u.length:0;if(!g)return;let _=r/2,p=c/2,h=10*i,v=4*i,R=6.5*i;for(let q=0;q<3;q++){let Re=!1;t.beginPath();for(let Be=0;Be<g;Be++){let Ke=u[Be];if(Ke.onScreen||(Ke.locked?2:Ke.isObjective?1:0)!==q)continue;let Mt=Ke.angle||0,kt=Math.cos(Mt),Yt=Math.sin(Mt),_n=Mr(kt,Yt),sn=_+kt*_n,Kt=p+Yt*_n;t.moveTo(sn+kt*h,Kt+Yt*h),t.lineTo(sn-kt*v-Yt*R,Kt-Yt*v+kt*R),t.lineTo(sn-kt*1*i,Kt-Yt*1*i),t.lineTo(sn-kt*v+Yt*R,Kt-Yt*v-kt*R),t.closePath(),Re=!0}Re&&(t.globalAlpha=.95,L(3*i),he("rgba(0,0,0,0.4)"),t.stroke(),V(Ts[q]),t.fill())}let z=0;for(let q=0;q<g&&z<eo;q++){let Re=u[q];if(Re.onScreen||!(Re.isObjective||Re.locked)||!(Re.dist>0))continue;let Be=Re.angle||0,Ke=Math.cos(Be),Xe=Math.sin(Be),Mt=Mr(Ke,Xe)-18*i;Lo[z]=_+Ke*Mt,Io[z]=p+Xe*Mt,vo[z]=As(Re.dist),z++}Sr(z)}function Mr(e,u){let g=e>=0?a.arrR:a.arrL,_=u>=0?a.arrD:a.arrU;return 1/Math.sqrt(e*e/(g*g)+u*u/(_*_))}function jo(e,u,g,_){let p=Math.cos(_)*g,h=Math.sin(_)*g;t.beginPath(),t.moveTo(e+h,u-p),t.lineTo(e+p,u+h),t.lineTo(e-h,u+p),t.lineTo(e-p,u-h),t.closePath()}function ia(e,u){let g=e.lock;if(!g)return;let _=hn(g.progress||0,0,1),p=_>=1,h=g.x,v=g.y,R=p?(15+1.6*Math.sin(u*12))*i:(42-25*_)*i,z=p?0:(1-_)*2.6;jo(h,v,R,z),t.globalAlpha=p?1:.5+.5*_,L(4.2*i),he("rgba(0,0,0,0.35)"),t.stroke(),L((p?2.4:1.7)*i),he(xn),t.stroke(),p?(jo(h,v,R*.42,0),t.globalAlpha=.45,V(xn),t.fill(),at(Q.locked,"LOCKED",h,v-R-9*i,.5,1)):(t.globalAlpha=.85,L(2.2*i),he(xn),t.beginPath(),t.arc(h,v,R+6*i,-Math.PI/2,-Math.PI/2+dn*_),t.stroke())}function Tr(e){let u=e.damageDirs,g=u?u.length:0;if(!g)return;let _=r/2,p=c/2,h=a.dmgR;t.lineCap="butt";for(let v=0;v<g;v++){let R=u[v],z=hn(R.alpha||0,0,1);if(z<=.01)continue;let q=(R.angle||0)-Math.PI/2;t.beginPath(),t.arc(_,p,h,q-.34,q+.34),t.globalAlpha=z*.22,L(9*i),he(xr),t.stroke(),t.globalAlpha=z*.95,L(2.6*i),he("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(_,p,h,q-.15,q+.15),L(5*i),t.stroke(),t.beginPath(),t.arc(_,p,h-5.5*i,q-.1,q+.1),t.globalAlpha=z*.9,L(1.4*i),he("#ffd6dc"),t.stroke()}t.lineCap="round"}function br(e,u){let g=e.maxHull>0?(e.hull||0)/e.maxHull:1,_=0;g>0&&g<.3&&(_=.2+.6*(.3-g)+.14*Math.sin(u*6));let p=e.damageDirs;if(p)for(let h=0;h<p.length;h++){let v=p[h].alpha||0,R=v*v*.45;R>_&&(_=R)}_>.01&&(t.globalAlpha=hn(_,0,1),V(a.vig),t.fillRect(0,0,r,c))}function Rr(e,u){let g=e.joystick;if(g&&g.radius>0){let q=g.radius;Math.abs(q-it)>.5&&(it=q,y.delete("stickB"),y.delete("stickK"));let Re=De("stickB",2*q+8*i,2*q+8*i,lt,q),Be=De("stickK",q*.84+6*i,q*.84+6*i,Ne,q);_t(Re,g.ox-Re.w/2,g.oy-Re.h/2,.95);let Ke=g.x-g.ox,Xe=g.y-g.oy,Mt=Math.sqrt(Ke*Ke+Xe*Xe);if(Mt>q&&(Ke*=q/Mt,Xe*=q/Mt),Mt>3){let kt=Math.atan2(Xe,Ke);t.globalAlpha=Math.min(1,Mt/q)*.9,L(3*i),he(En),t.beginPath(),t.arc(g.ox,g.oy,q,kt-.45,kt+.45),t.stroke()}_t(Be,g.ox+Ke-Be.w/2,g.oy+Xe-Be.h/2,1);return}let _=e.settings||Rs,p=(e.t||0)-wt;if(_.tilt||p>8||e.mode==="transition")return;let h=p<6.5?1:(8-p)/1.5,v=Math.min(70,c*.16);Math.abs(v-ve)>.5&&(ve=v,y.delete("stickG"));let R=De("stickG",2*v+8*i,2*v+8*i,lt,v),z=.3+.12*Math.sin(u*4);_t(R,a.ghostX-R.w/2,a.ghostY-R.h/2,z*h),at(Q.steer,"DRAG TO STEER",a.ghostX,a.ghostY+v+14*i,.5,.85*h)}function qn(e,u){let g=e.notices,_=g?Math.min(g.length,5):0,p=u;for(let h=0;h<_;h++){let v=g[h],R=hn(v.alpha==null?1:v.alpha,0,1);R<=.01||!v.text||(t.globalAlpha=R,V(a.noteGrad),t.fillRect(a.noteX,p,a.noteW,a.noteH),V(Ua(v.color,En)),t.fillRect(a.noteX,p,3*i,a.noteH),Ze(Q.notice,v.text,a.noteX+11*i,p+a.noteH/2,0,R,a.noteW-24*i),p+=a.noteH+4*i)}}function ro(e){let u=It.get(e);if(u===void 0){let g=Dp.test(e),_=Et(l,e.toUpperCase(),11.5,900,2.5);u=je(_+40*i,24*i),an(u.g,_+40*i,24*i,e.toUpperCase(),g),It.size>=24&&It.clear(),It.set(e,u)}return u}function ao(e,u){let g=e.warnings,_=e.banner,p=g?Math.min(g.length,_&&_.alpha>.01&&_.text?1:3):0;if(!p)return;let h=.62+.38*Math.sin(u*7);for(let v=0;v<p;v++){if(!g[v])continue;let R=ro(g[v]);_t(R,r/2-R.w/2,a.warnY+v*27*i-R.h/2,h)}}function so(e){let u=e.banner;if(!u||!(u.alpha>.01)||!u.text)return;if(u.text!==J||(u.sub||"")!==j||!te){J=u.text,j=u.sub||"";let _=String(J).toUpperCase(),p=String(j).toUpperCase(),h=Math.min(r-20*i,Math.max(Et(l,_,30,900,8)+40*i,Et(l,p,11,800,6)+200*i));te=je(h,64*i),mn(te.g,h,64*i,_,p)}let g=e.warnings&&e.warnings.length?a.warnY+14*i:a.warnY-8*i;_t(te,r/2-te.w/2,g,hn(u.alpha,0,1))}function fi(e){let u=De("ret",48*i,48*i,rt),g=e.aim&&e.aim.x>0?e.aim.x:r/2,_=e.aim&&e.aim.y>0?e.aim.y:c/2;_t(u,g-u.w/2,_-u.h/2,1)}function Do(e){let u=e.transition,g=hn(u.alpha||0,0,1),_=e.t||0;if(!(g<=.003)){if(u.text!==H&&(H=u.text,I=H?Lp.test(H)?1:Ip.test(H)?2:0:0),t.globalAlpha=g*.9,V("#02040b"),t.fillRect(0,0,r,c),t.globalAlpha=g,V(a.trGrad[I]),t.fillRect(0,0,r,c),I===1){let p=r/2,h=c/2,v=Math.sqrt(p*p+h*h);t.beginPath();for(let R=0;R<ta;R++){let z=(_*gc[R]*.8+_c[R])%1,q=v*(.06+z*z*1.05),Re=q+v*(.04+z*.32),Be=Math.cos(ys[R]),Ke=Math.sin(ys[R]);t.moveTo(p+Be*q,h+Ke*q),t.lineTo(p+Be*Re,h+Ke*Re)}t.globalAlpha=g*.75,L(1.6*i),he("rgba(200,245,255,0.9)"),t.stroke()}if(u.text){let p=c*.46;at(Q.trans,u.text,r/2,p,.5,g);let h=220*i*(.35+.65*g);t.globalAlpha=g*.85,V(I===2?Zr:En),t.fillRect(r/2-h/2,p+22*i,h,2*i);let v=I===2?e.envName:I===0?e.sectorName:"";v&&at(Q.transSub,v,r/2,p+38*i,.5,g*.9)}}}function Ri(e,u,g,_,p,h,v,R,z){let q=Dt[e];q||(q=Dt[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(q.label!==h||q.w!==_||q.h!==p||q.kind!==v||q.gen!==E)&&(q.label=h,q.w=_,q.h=p,q.kind=v,q.gen=E,q.s0=q.s1=null);let Re=w[e]>0,Be=Re?q.s1:q.s0;Be||(Be=je(_,p),ze(Be.g,_,p,h,v,Re),Re?q.s1=Be:q.s0=Be),_t(Be,u,g,R),z&&Se(e,u,g,_,p)}function No(e){let u=e.settings||Rs;t.globalAlpha=1,V(a.menuGrad),t.fillRect(0,0,r,c);let g=a.mLX,_=De("title",440*i,100*i,Ft);if(_t(_,g-_.w/2,a.mY-12*i,1),e.best>0&&(e.best!==Ue&&(Ue=e.best,He="BEST  "+$r(e.best)),at(Q.best,He,g,a.mY+94*i,.5,1)),Ri("start",g-a.mStartW/2,a.mStartY,a.mStartW,a.mStartH,"START",2,1,!0),a.wide){let p=(u.tilt?1:0)|(u.invertY?2:0)|(u.autoFire?4:0);_t(De(Pp[p],a.mCardW,a.mCardH,Ht,p),a.mCardX,a.mCardY,1);for(let h=0;h<3;h++){let v=a.mCardY+b(h)-2*i,R=a.mCardX+8*i,z=a.mCardW-16*i,q=40*i;w[bs[h]]>0&&(t.globalAlpha=1,V("rgba(95,227,255,0.16)"),t.fillRect(R,v,z,q)),Se(bs[h],R,v,z,q)}}else{let p=Math.min(260*i,r-40*i),h=34*i;for(let v=0;v<3;v++){let R=v===0?u.tilt:v===1?u.invertY:u.autoFire;Ri(bs[v],r/2-p/2,a.mStartY+a.mStartH+14*i+v*(h+8*i),p,h,cc[v]+(R?":  ON":":  OFF"),0,1,!0)}}Ri("home",12*i,c-48*i,108*i,36*i,"\u25C0 MENU",0,1,!0),wn("mute",r-10*i-a.tb,e.muted?"muted":"mute")}function Uo(e){t.globalAlpha=.66,V("#02040a"),t.fillRect(0,0,r,c),at(Q.h1,"PAUSED",r/2,c*.27,.5,1),e.sector!==A&&(A=e.sector,U="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),at(Q.sub,U,r/2,c*.27+30*i,.5,1);let u=230*i,g=c*.27+56*i;Ri("resume",r/2-u/2,g,u,50*i,"RESUME",1,1,!0),Ri("home",r/2-u/2,g+62*i,u,40*i,"\u25C0 MENU",0,1,!0),wn("mute",r-10*i-a.tb,e.muted?"muted":"mute")}function Oo(e){let u=e.over||e,g=e.t||0,_=Z.screenAge,p=hn(_/.5,0,1),h=1-(1-p)*(1-p)*(1-p),v=(1-h)*16*i;t.globalAlpha=.64*h,V("#02030a"),t.fillRect(0,0,r,c);let R=Math.max(42*i,c*.14);at(Q.h2red,"SHIP DESTROYED",r/2,R+v,.5,h),u.score!==Zt&&(Zt=u.score,pt=$r(u.score)),at(Q.big,pt,r/2,R+44*i+v,.5,h),u.newBest?at(Q.newBest,"NEW BEST!",r/2,R+82*i+v,.5,h*(.65+.35*Math.sin(g*6))):(u.best!==ft&&(ft=u.best,Lt="BEST  "+$r(u.best)),at(Q.best,Lt,r/2,R+82*i+v,.5,h*.95));let z=104*i,q=48*i,Re=10*i,Be=R+102*i+v,Ke=Fo;for(let Kt=0;Kt<3;Kt++){let Yn=r/2-(3*z+2*Re)/2+Kt*(z+Re);_t(De(Ke[Kt],z,q,yn,Ke[Kt]),Yn,Be,h);let xi=Kt===0?u.sector||e.sector||1:Kt===1?u.kills!=null?u.kills:e.kills||0:e.credits||0;at(Q.tileV,Yo(xi),Yn+z/2,Be+31*i,.5,h)}let Xe=180*i,Mt=48*i,kt=14*i,Yt=Math.min(c-Mt-14*i,Be+q+22*i),_n=_>.7,sn=h*(_n?1:.55);Ri("retry",r/2-Xe-kt/2,Yt,Xe,Mt,"RETRY",1,sn,_n),Ri("home",r/2+kt/2,Yt,Xe,Mt,"\u25C0 MENU",0,sn,_n)}let Fo=["SECTOR","KILLS","CREDITS"];function ii(e){let u=Z.screenAge,g=hn(u/.3,0,1);t.globalAlpha=.6*g,V("#02040c"),t.fillRect(0,0,r,c),at(Q.eyebrow,"HYPERSPACE JUMP COMPLETE",r/2,a.upY0,.5,g),at(Q.h2,"CHOOSE AN UPGRADE",r/2,a.upY0+24*i,.5,g);let _=e.upgrade&&e.upgrade.offers,p=_?Math.min(3,_.length):0;if(!p)return;let h=16*i,v=Math.min(232*i,(r-40*i-h*(p-1))/p),R=Math.min(214*i,c-a.upCardY-34*i),z=p*v+(p-1)*h,q=r/2-z/2,Re=u>.55;for(let Be=0;Be<p;Be++){let Ke=_[Be],Xe=Bt[Be];(Xe.id!==Ke.id||Xe.name!==Ke.name||Xe.desc!==Ke.desc||Xe.color!==Ke.color||Xe.level!==(Ke.level|0)||Xe.maxLevel!==(Ke.maxLevel|0)||Xe.w!==v||Xe.h!==R||Xe.gen!==E)&&(Xe.id=Ke.id,Xe.name=Ke.name,Xe.desc=Ke.desc,Xe.color=Ke.color,Xe.level=Ke.level|0,Xe.maxLevel=Ke.maxLevel|0,Xe.w=v,Xe.h=R,Xe.gen=E,Xe.s=je(v,R),k(Xe.s.g,v,R,Ke));let Mt=hn((u-.06-Be*.08)/.35,0,1),kt=1-(1-Mt)*(1-Mt)*(1-Mt),Yt=q+Be*(v+h),_n=a.upCardY+(1-kt)*22*i,sn=w[lc[Be]]>0||Z.focus===Be;sn&&Gi(xn,Yt+v/2,_n+R/2,R*1.5,.35*kt),_t(Xe.s,Yt,_n,kt),sn&&(t.globalAlpha=kt,L(2.2*i),he("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(Yt-2*i,_n-2*i,v+4*i,R+4*i,16*i):t.rect(Yt-2*i,_n-2*i,v+4*i,R+4*i),t.stroke()),Re&&Se(lc[Be],Yt,_n,v,R)}at(Q.label,"TAP A CARD TO INSTALL",r/2,Math.min(c-12*i,a.upCardY+R+18*i),.5,Re?.85:.4)}let Zo=new Map;function Ai(e){let u=Zo.get(e);return u||(u=O(8.5,900,e,1.3,!0,!0),Zo.set(e,u)),u}function Ii(e){let u=e.powers,g=u?Math.min(u.length,4):0;if(!g)return;let _=128*i,p=20*i,h=r-10*i-_,v=a.tbY+a.tb+8*i;for(let R=0;R<g;R++){let z=u[R],q=Ua(z.color,En);t.globalAlpha=.72,V("rgba(4,10,22,0.78)"),t.fillRect(h,v,_,p),t.globalAlpha=.35,V(q),t.fillRect(h,v,_*hn(z.frac,0,1),p),t.globalAlpha=1,V(q),t.fillRect(h,v,3*i,p),Ze(Ai(q),z.name,h+9*i,v+p/2,0,1,_-52*i),at(Q.notice,z.text,h+_-6*i,v+p/2,1,1),v+=p+4*i}}function Di(e){let u=e.items,g=u?u.length:0;for(let _=0;_<g;_++){let p=u[_],h=Ua(p.color,xn),v=(p.dist<300?9:7)*i;t.globalAlpha=.9,L(1.8*i),he(h),t.beginPath(),t.moveTo(p.x,p.y-v),t.lineTo(p.x+v,p.y),t.lineTo(p.x,p.y+v),t.lineTo(p.x-v,p.y),t.closePath(),t.stroke(),p.dist<900&&at(Ai(h),p.label,p.x,p.y-v-8*i,.5,hn(1.4-p.dist/900,.35,1))}}function Ei(e,u){br(e,u),Di(e),Po(e),ia(e,u),fi(e),Tr(e),Rr(e,u),go(e,u),Ko(e),Gn(e,u),wn("cam",a.camX,"cam"),wn("mute",a.muteX,e.muted?"muted":"mute"),wn("pause",a.pauseX,"pause"),gn(e,u),Ii(e),ao(e,u),so(e)}function yi(e){let u=e.t||0,g=e.mode||"menu";if(g!==tt){let _=tt;tt=g,dt=u,sc[g]&&(_===""||_==="menu"||_==="over")&&(wt=u),g==="upgrade"&&(Z.focus=-1)}Z.mode=tt,Z.screenAge=u-dt}function wi(e){let u=performance.now();T++,yi(e),St=0,t.setTransform(m,0,0,m,0,0),t.clearRect(0,0,r,c),F();let g=e.t||0,_=tt;_==="menu"?No(e):_==="paused"?(Ei(e,g),St=0,Uo(e)):_==="over"?Oo(e):_==="upgrade"?ii(e):Ei(e,g),e.transition&&Do(e);let p=nn(e);sc[_]&&qn(e,p+8*i),t.globalAlpha=1;let h=performance.now()-u;Z.drawMs=Z.drawMs?Z.drawMs*.95+h*.05:h}return Z}var Up={fire:1,boost:1,brake:1},Op={missile:1,jump:1,cam:1,pause:1},Fp={space:1,surface:1,transition:1},vc=["upgrade0","upgrade1","upgrade2"],Hp={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},Bp={invertY:!1,tilt:!1,autoFire:!1},Gp=600,kp=.08,Vp=.35,zp=.15,Wp=.35,Xp=.06,qp=.3,Yp=7,Kp=12,jp=Math.PI/180,na=(n,t,o)=>n<t?t:n>o?o:n;function ws(n,t,o){if(n<=t)return 0;let l=Math.min(1,(n-t)/(1-t));return(1-o)*l+o*l*l*l}var Ec=()=>(typeof performance<"u"?performance.now():Date.now())||1;function Ev(n,t,o){let l={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},s=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,r=typeof document<"u"?document:null,c=typeof navigator<"u"?navigator:null,m=[];for(let k=0;k<12;k++)m.push({pid:-1,id:"",kind:0,sx:0,sy:0});let i={fire:0,boost:0,brake:0},T={missile:0,jump:0,cam:0,pause:0},E=[],a={ox:0,oy:0,x:0,y:0,radius:60},y=-1,w=Object.create(null),Z={fire:!1,boost:!1,brake:!1},O=0,Q=0,Y=!1,oe=0,Ae=0,nt=0,Ge=new Uint8Array(20),je={fire:!1,boost:!1,brake:!1},De=!1,Vt=!1,At=0,Nt=0,at=0,Ze=4.9,yt=!1,_e=!1,ht=0,Wt=0,en=()=>n.settings||Bp,F=()=>t&&t.mode||"",V=()=>t&&t.W||(f?f.innerWidth:800),he=()=>t&&t.H||(f?f.innerHeight:400),L=k=>!(t&&t.screenAge<k);function Ee(k,ge){if(s&&s[k]!==void 0){let Je=s[k]+ge;s[k]=Je>0?Je:0}}function xe(k){T[k]=Ec()}function St(k,ge){let Je=T[k];return Je?(T[k]=0,ge-Je<Gp):!1}function Se(k){for(let ge=0;ge<E.length;ge++)if(E[ge]===k)return;E.length<16&&E.push(k)}function Pt(k){t&&(t.focus=k)}function ot(k){let ge=t&&t.focus>=0?t.focus:-1;Pt(ge<0?k>0?0:2:na(ge+k,0,2))}function Me(){let k=t&&t.focus>=0?t.focus:-1;k<0?Pt(1):Se(vc[k])}function Qe(){let k=F();k==="menu"?Se("start"):k==="over"?L(.7)&&Se("retry"):k==="paused"?Se("resume"):k==="upgrade"&&L(.55)&&Me()}function ct(){if(o&&o.getBoundingClientRect){let k=o.getBoundingClientRect();ht=k.left||0,Wt=k.top||0}}function st(k){try{o.setPointerCapture&&o.setPointerCapture(k.pointerId)}catch{}}function bt(k){if(k.cancelable&&k.preventDefault(),k.pointerType==="mouse"&&k.button!==0)return;ct(),ze();let ge=k.clientX-ht,Je=k.clientY-Wt,vt=t&&t.hit?t.hit(ge,Je):null;if(vt){let ut=null;for(let Xt=0;Xt<m.length;Xt++)if(m[Xt].pid===-1){ut=m[Xt];break}if(!ut)return;ut.pid=k.pointerId,ut.id=vt,ut.sx=ge,ut.sy=Je,Up[vt]?(ut.kind=1,i[vt]++):Op[vt]?(ut.kind=2,xe(vt)):ut.kind=3,Ee(vt,1),st(k);return}y<0&&Fp[F()]&&ge<V()*.45&&(y=k.pointerId,a.radius=Math.min(70,he()*.16),a.ox=a.x=ge,a.oy=a.y=Je,st(k))}function qe(k){if(k.pointerId!==y)return;let ge=k.clientX-ht,Je=k.clientY-Wt;a.x=ge,a.y=Je;let vt=ge-a.ox,ut=Je-a.oy,Xt=Math.sqrt(vt*vt+ut*ut),tn=a.radius*1.15;if(Xt>tn){let P=(Xt-tn)/Xt;a.ox+=vt*P,a.oy+=ut*P}}function Et(k,ge){let Je=k.pointerId;if(Je===y){y=-1;return}for(let vt=0;vt<m.length;vt++){let ut=m[vt];if(ut.pid===Je){if(Ee(ut.id,-1),ut.kind===1)i[ut.id]=Math.max(0,i[ut.id]-1);else if(ut.kind===3&&ge){let Xt=k.clientX-ht,tn=k.clientY-Wt,P=Xt-ut.sx,X=tn-ut.sy;(t&&t.hit&&t.hit(Xt,tn)===ut.id||P*P+X*X<400)&&Se(ut.id)}ut.pid=-1,ut.id="",ut.kind=0}}}let G=k=>Et(k,!0),Ce=k=>Et(k,!1);function ye(k,ge){Z[k]!==ge&&(Z[k]=ge,Ee(k,ge?1:-1))}function Pe(){ye("fire",!!w.Space),ye("boost",!!(w.ShiftLeft||w.ShiftRight)),ye("brake",!!w.KeyX)}function ke(k){if(k.ctrlKey||k.metaKey||k.altKey)return;let ge=k.code;Hp[ge]&&k.cancelable&&k.preventDefault();let Je=!w[ge]&&!k.repeat;if(w[ge]=!0,Je){let vt=F();switch(ge){case"KeyE":xe("missile"),Ee("missile",1);break;case"KeyQ":xe("jump"),Ee("jump",1);break;case"KeyC":xe("cam"),Ee("cam",1);break;case"KeyP":case"Escape":xe("pause");break;case"Enter":case"NumpadEnter":Qe();break;case"KeyM":Se("mute");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":vt==="upgrade"&&L(.55)&&Se(vc[ge.charCodeAt(ge.length-1)-49]);break;case"ArrowLeft":case"KeyA":vt==="upgrade"&&ot(-1);break;case"ArrowRight":case"KeyD":vt==="upgrade"&&ot(1);break}}Pe()}function Te(k){let ge=k.code;w[ge]&&(w[ge]=!1,ge==="KeyE"?Ee("missile",-1):ge==="KeyQ"?Ee("jump",-1):ge==="KeyC"&&Ee("cam",-1),Pe())}function S(k,ge,Je){if(ge===0){let Xt=Kp*Je;return Math.abs(k)<=Xt?0:k-(k>0?Xt:-Xt)}k*ge<0&&(k=0);let vt=Yp*Je,ut=ge-k;return Math.abs(ut)<=vt?ge:k+(ut>0?vt:-vt)}function d(){if(!c||!c.getGamepads)return!1;let k=c.getGamepads();if(k){for(let ge=0;ge<k.length;ge++)if(k[ge]&&k[ge].connected!==!1)return!0}return!1}let M=(k,ge)=>{let Je=k[ge];return!!Je&&(Je.pressed||Je.value>.5)};function C(k,ge){je[k]!==ge&&(je[k]=ge,Ee(k,ge?1:-1))}let W=["jump","missile","","cam","","missile","","","","pause"];function re(k){let ge=F();if(ge==="menu"||ge==="over"||ge==="paused"||ge==="upgrade"){k===0||k===9?ge==="paused"&&k===9?xe("pause"):Qe():ge==="upgrade"&&(k===14||k===15)&&ot(k===14?-1:1);return}let Je=W[k];Je&&(xe(Je),Ee(Je,1))}function Fe(k){let ge=k<W.length?W[k]:"";ge&&s&&s[ge]>0&&Ee(ge,-1)}function rt(){if(oe=0,Ae=0,!Y||!c||!c.getGamepads)return;let k=c.getGamepads(),ge=null;if(k){for(let X=0;X<k.length;X++)if(k[X]&&k[X].connected!==!1){ge=k[X];break}}if(!ge){C("fire",!1),C("boost",!1),C("brake",!1);return}let Je=ge.buttons||[],vt=ge.axes||[],ut=vt.length>0?vt[0]:0,Xt=vt.length>1?vt[1]:0;M(Je,14)?ut=-1:M(Je,15)&&(ut=1),M(Je,12)?Xt=-1:M(Je,13)&&(Xt=1);let tn=Math.sqrt(ut*ut+Xt*Xt);if(tn>0){let X=ws(Math.min(1,tn),zp,Wp)/tn;oe=ut*X,Ae=-Xt*X}let P=Math.min(Je.length,Ge.length);for(let X=0;X<P;X++){let fe=M(Je,X)?1:0,se=Ge[X];Ge[X]=fe,fe&&!se?re(X):!fe&&se&&Fe(X)}F()==="upgrade"&&Math.abs(ut)>.6&&Math.abs(nt)<=.6&&ot(ut>0?1:-1),nt=ut,C("fire",M(Je,7)),C("boost",M(Je,4)),C("brake",M(Je,2)||M(Je,6))}function lt(k){let ge=k.accelerationIncludingGravity;if(!ge||ge.x==null)return;let Je=typeof screen<"u"?screen.orientation:null,vt=(Je&&Je.angle||f&&f.orientation||0)*jp,ut=Math.cos(vt),Xt=Math.sin(vt),tn=ge.x*ut-ge.y*Xt,P=ge.z||0;Vt?(At+=(tn-At)*.35,Nt+=(P-Nt)*.35):(At=tn,Nt=P,Vt=!0),yt&&(yt=!1,at=na(At,-3,3),Ze=Nt)}function Ne(k){k===De||!f||(De=k,k?f.addEventListener("devicemotion",lt):(f.removeEventListener("devicemotion",lt),Vt=!1))}function ze(){if(_e||!en().tilt)return;let k=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;k&&typeof k.requestPermission=="function"&&(_e=!0,k.requestPermission().catch(()=>{}))}function gt(){Vt?(at=na(At,-3,3),Ze=Nt):yt=!0}function b(){for(let k=0;k<m.length;k++){let ge=m[k];ge.pid=-1,ge.id="",ge.kind=0}i.fire=i.boost=i.brake=0,y=-1;for(let k in w)w[k]=!1;if(Z.fire=Z.boost=Z.brake=!1,je.fire=je.boost=je.brake=!1,O=Q=0,s)for(let k in s)s[k]=0}function Ht(){b(),T.missile=T.jump=T.cam=T.pause=0,E.length=0,l.taps.length=0,l.steerX=l.steerY=0,l.fire=l.boost=l.brake=l.missile=l.jump=l.cam=l.pause=!1}function Ft(){let k=Ec(),ge=en();Ne(!!ge.tilt),rt();let Je=0,vt=0,ut=n.time&&n.time.dt>0?Math.min(n.time.dt,.1):1/60,Xt=(w.ArrowRight||w.KeyD?1:0)-(w.ArrowLeft||w.KeyA?1:0),tn=(w.ArrowUp||w.KeyW?1:0)-(w.ArrowDown||w.KeyS?1:0);if(O=S(O,Xt,ut),Q=S(Q,tn,ut),y>=0){let X=a.radius>0?a.radius:60,fe=(a.x-a.ox)/X,se=-(a.y-a.oy)/X,we=Math.sqrt(fe*fe+se*se);if(we>1e-6){let Ue=ws(Math.min(1,we),kp,Vp)/we;Je=fe*Ue,vt=se*Ue}}else if(O!==0||Q!==0)Je=O,vt=Q;else if(oe!==0||Ae!==0)Je=oe,vt=Ae;else if(ge.tilt&&Vt){let X=-(At-at)/4.1202,fe=-(Nt-Ze)/(9.81*.35),se=Math.sqrt(X*X+fe*fe);if(se>1e-6){let we=ws(Math.min(1,se),Xp,qp)/se;Je=X*we,vt=fe*we}}ge.invertY&&(vt=-vt),l.steerX=na(Je,-1,1),l.steerY=na(vt,-1,1),l.fire=i.fire>0||Z.fire||je.fire,l.boost=i.boost>0||Z.boost||je.boost,l.brake=i.brake>0||Z.brake||je.brake,l.missile=St("missile",k),l.jump=St("jump",k),l.cam=St("cam",k),l.pause=St("pause",k);let P=l.taps;P.length=0;for(let X=0;X<E.length;X++)P.push(E[X]);return E.length=0,l}let an=()=>b(),mn=()=>{r&&r.hidden&&b()},yn=()=>{Y=!0},vi=()=>{Y=d()},ni=k=>{k.cancelable&&k.preventDefault()};o&&(o.style&&(o.style.touchAction="none"),o.addEventListener("pointerdown",bt,{passive:!1}),o.addEventListener("pointermove",qe),o.addEventListener("pointerup",G),o.addEventListener("pointercancel",Ce),o.addEventListener("contextmenu",ni)),f&&(f.addEventListener("keydown",ke),f.addEventListener("keyup",Te),f.addEventListener("blur",an),f.addEventListener("resize",ct),f.addEventListener("gamepadconnected",yn),f.addEventListener("gamepaddisconnected",vi)),r&&r.addEventListener("visibilitychange",mn),Y=d(),ct();function Ln(){Ne(!1),o&&(o.removeEventListener("pointerdown",bt),o.removeEventListener("pointermove",qe),o.removeEventListener("pointerup",G),o.removeEventListener("pointercancel",Ce),o.removeEventListener("contextmenu",ni)),f&&(f.removeEventListener("keydown",ke),f.removeEventListener("keyup",Te),f.removeEventListener("blur",an),f.removeEventListener("resize",ct),f.removeEventListener("gamepadconnected",yn),f.removeEventListener("gamepaddisconnected",vi)),r&&r.removeEventListener("visibilitychange",mn)}return{read:Ft,calibrateTilt:gt,reset:Ht,dispose:Ln,get joystick(){return y>=0?a:null}}}function Mv(n,t){let o=n.camera,l=new ie,s=new ie,f=new ie,r=new ie,c=new ie,m=new ie(0,1,0),i=new Dn,T=!0,E=66,a=0,y=!1,w=1;function Z(O){O!==y&&(y=O,t&&(O?o.add(t.group):o.remove(t.group)),n.player&&n.player.setVisible&&n.player.setVisible(!O))}return{snap(){T=!0},setAspect(O){w=O},get cockpit(){return y},update(O,Q){let Y=n.player;if(!Y)return;Y.forward(r),Y.up(c);let oe=n.settings.cameraMode==="cockpit"&&Q!=="menu"&&Q!=="over"&&Y.alive!==!1;if(Z(oe),Q==="menu")a+=O*.1,o.position.set(Y.position.x+Math.cos(a)*15,Y.position.y+4+Math.sin(a*.7)*2,Y.position.z+Math.sin(a)*15),o.up.set(0,1,0),o.lookAt(Y.position.x-r.x*6,Y.position.y+1,Y.position.z-r.z*6);else if(y)l.set(0,.62,-.9).applyQuaternion(Y.quaternion),o.position.copy(Y.position).add(l),o.quaternion.copy(Y.quaternion),Y.object&&Y.object.userData&&Y.object.userData.bank&&o.rotateZ(Y.object.userData.bank*.6);else{let Ge=Y.mode==="hover",je=(Ge?14:12.5)+(Y.boosting?4:0)+Gt((Y.speed||0)/150,0,1)*2;if(s.set(0,Ge?4.4:3.4,je).applyQuaternion(Y.quaternion),Ge&&(s.y=Math.max(s.y,3.6)),T?l.copy(s):l.lerp(s,1-Math.exp(-O*(Ge?6:7))),o.position.copy(Y.position).add(l),Ge&&n.world&&n.world.heightAt){let De=n.world.heightAt(o.position.x,o.position.z)+2.5;o.position.y<De&&(o.position.y=De)}Ge?m.set(0,1,0):(m.lerp(c,T?1:1-Math.exp(-O*3)),m.lengthSq()<1e-6&&m.set(0,1,0),m.normalize()),f.copy(Y.position).addScaledVector(r,24).addScaledVector(c,1.8),o.up.copy(m),o.lookAt(f)}let Ae=(y?74:66)+(Y.boosting?9:0)+Gt(((Y.speed||70)-70)/80,-.5,1)*4;w<1&&(Ae=Math.min(100,Ae/Math.max(.55,w)*.75)),E=T?Ae:ji(E,Ae,4,O),Math.abs(o.fov-E)>.05&&(o.fov=E,o.updateProjectionMatrix());let nt=n.fx;nt&&nt.shakeOffset&&(o.position.add(nt.shakeOffset),nt.shakeRoll&&o.rotateZ(nt.shakeRoll)),T=!1}}}export{Fi as a,Zp as b,ul as c,Vr as d,Qp as e,Gt as f,ji as g,ts as h,fl as i,ns as j,$p as k,ga as l,th as m,ai as n,ah as o,Rn as p,P_ as q,Tl as r,Rl as s,To as t,B_ as u,k_ as v,bo as w,Y_ as x,Xl as y,Yl as z,Kl as A,jl as B,$_ as C,J_ as D,cv as E,mv as F,_v as G,Ev as H,Mv as I};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

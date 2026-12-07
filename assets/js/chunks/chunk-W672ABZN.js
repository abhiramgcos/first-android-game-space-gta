import{a as $s}from"./chunk-NQWY7KWC.js";import{a as ar,b as Zs,c as Po,d as Lo,k as oa,l as aa,p as Qs}from"./chunk-RJEHNKV5.js";import{Ad as Ni,Ao as ta,Ba as Yr,Bo as Ks,Cd as ks,Dd as Ui,Dm as _r,Do as na,El as wo,Fd as st,Go as ia,Hc as Gs,He as Zi,Ho as Qi,Ii as cn,Je as $o,Ke as Un,Le as wi,Md as Ti,Mr as $r,Nk as za,Ok as Dr,Qa as Kr,Sk as or,Tk as qs,Uk as yo,Vd as Fi,Wo as ra,Xd as ir,Xl as Co,Xn as Ys,Xo as js,Y as Fs,Z as Os,_ as Hs,aa as Ua,ac as jr,af as Qr,ba as Fa,be as xo,bi as Rn,bl as di,ca as Oa,cf as So,cg as zs,ck as Jo,cp as Bi,da as Ha,df as Oi,ea as Ba,ee as ji,ef as Mo,fa as Ga,fe as zn,ff as Va,fi as bo,fl as pi,ga as ka,ie as Zr,j as Ns,jd as Ki,jf as rr,jg as Ws,ji as pn,kd as yn,ke as gr,ko as Wa,l as Us,la as Bs,ld as re,le as Vs,lf as Hi,lk as ea,md as Yt,mk as ri,n as Da,ni as Xs,o as Si,oa as Xr,ok as Ro,q as Na,qf as ui,r as Vn,tf as To,wa as qr,wk as Ao,xp as Nr,yk as Ir,za as Eo,zd as Mi}from"./chunk-3T2ISKYB.js";function Gi(i){let t=i>>>0;return function(){t=t+1831565813|0;let l=Math.imul(t^t>>>15,1|t);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}var Tp=(i,t,r)=>t+Math.floor(i()*(r-t+1));function el(i,t){let r=0;for(let s=0;s<t.length;s++)r+=t[s][1];let l=i()*r;for(let s=0;s<t.length;s++)if(l-=t[s][1],l<=0)return t[s][0];return t[t.length-1][0]}function sa(i){let t=2166136261;for(let r=0;r<i.length;r++)t^=i.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function bp(){let i=new Map,t=0,r=[];function l(s,f){if(t>0){r.push(s,f);return}let a=i.get(s);if(!a)return;let c=a.indexOf(f);c>=0&&a.splice(c,1)}return{on(s,f){let a=i.get(s);return a||(a=[],i.set(s,a)),a.push(f),()=>l(s,f)},off:l,emit(s,f){let a=i.get(s);if(!(!a||a.length===0)){t++;try{for(let c=0;c<a.length;c++)a[c](f)}finally{if(t--,t===0&&r.length){for(let c=0;c<r.length;c+=2)l(r[c],r[c+1]);r.length=0}}}},clear(){i.clear()}}}var Kt=(i,t,r)=>i<t?t:i>r?r:i;var ki=(i,t,r,l)=>i+(t-i)*(1-Math.exp(-r*l)),Xa=(i,t,r)=>{let l=Kt((r-i)/(t-i),0,1);return l*l*(3-2*l)},Js=Math.PI*2;function qa(i){return i=(i+Math.PI)%Js,i<0&&(i+=Js),i-Math.PI}function Rp(i,t){let r=i.length-1,l=i[t];return t!==r&&(i[t]=i[r]),i.length=r,l}function la(i,t,r,l,s){let f=t.x-i.x,a=t.y-i.y,c=t.z-i.z,m=r.x*r.x+r.y*r.y+r.z*r.z-l*l,n=2*(f*r.x+a*r.y+c*r.z),S=f*f+a*a+c*c,_=-1;if(Math.abs(m)<1e-6)Math.abs(n)>1e-6&&(_=-S/n);else{let o=n*n-4*m*S;if(o>=0){let y=Math.sqrt(o),w=(-n-y)/(2*m),K=(-n+y)/(2*m);_=Math.min(w,K),_<0&&(_=Math.max(w,K))}}return _<0?(s.x=t.x,s.y=t.y,s.z=t.z,-1):(s.x=t.x+r.x*_,s.y=t.y+r.y*_,s.z=t.z+r.z*_,_)}function Ur(i,t,r){let l=t.x-i.x,s=t.y-i.y,f=t.z-i.z,a=r.x-i.x,c=r.y-i.y,m=r.z-i.z,n=l*l+s*s+f*f,S=n>0?(a*l+c*s+m*f)/n:0;S=S<0?0:S>1?1:S;let _=i.x+l*S-r.x,o=i.y+s*S-r.y,y=i.z+f*S-r.z;return _*_+o*o+y*y}function tl(i){let t=new Map,r=1/i,l=0,s=(f,a,c)=>f*73856093^a*19349663^c*83492791|0;return{insert(f){let a=f.radius,c=f.position,m=Math.floor((c.x-a)*r),n=Math.floor((c.x+a)*r),S=Math.floor((c.y-a)*r),_=Math.floor((c.y+a)*r),o=Math.floor((c.z-a)*r),y=Math.floor((c.z+a)*r);for(let w=m;w<=n;w++)for(let K=S;K<=_;K++)for(let U=o;U<=y;U++){let j=s(w,K,U),W=t.get(j);W||(W=[],t.set(j,W)),W.push(f)}f._hs=0},query(f,a,c){l++,c.length=0;let m=Math.floor((f.x-a)*r),n=Math.floor((f.x+a)*r),S=Math.floor((f.y-a)*r),_=Math.floor((f.y+a)*r),o=Math.floor((f.z-a)*r),y=Math.floor((f.z+a)*r);for(let w=m;w<=n;w++)for(let K=S;K<=_;K++)for(let U=o;U<=y;U++){let j=t.get(s(w,K,U));if(j)for(let W=0;W<j.length;W++){let ne=j[W];ne._hs!==l&&(ne._hs=l,c.push(ne))}}return c.length},remove(f){for(let a of t.values()){let c=a.indexOf(f);c>=0&&a.splice(c,1)}},clear(){t.clear()}}}var nl=.9,il=40,Tc=22,ca=(i,t,r)=>i<t?t:i>r?r:i;function wp(i){let t=Qs(),r=null,l=!1,s=null,f=null,a=null,c=null,m=null,n=null,S=new Float64Array(il);function _(M,x){let b=r.createGain();return b.gain.value=M,x&&b.connect(x),b}function o(M,x,b,D){let B=r.createBiquadFilter();return B.type=M,B.frequency.value=x,B.Q.value=b||.7,D&&B.connect(D),B}function y(M,x,b,D,B,ce,we){let Ze=r.createOscillator();return Ze.type=M,Ze.frequency.setValueAtTime(x,D),b!==x&&Ze.frequency.exponentialRampToValueAtTime(Math.max(1,b),D+(we||B)),Ze.connect(ce),Ze.start(D),Ze.stop(D+B+.03),Ze}function w(M,x,b,D,B){let ce=r.createBufferSource();return ce.buffer=M,ce.loop=!0,B&&B!==1&&(ce.playbackRate.value=B),ce.connect(D),ce.start(x,Math.random()*(M.duration-.05)),ce.stop(x+b+.03),ce}function K(M,x,b,D,B){let ce=M.gain;return ce.setValueAtTime(1e-4,x),ce.exponentialRampToValueAtTime(Math.max(2e-4,D),x+b),ce.exponentialRampToValueAtTime(1e-4,x+B),M}function U(M,x,b,D,B){return K(_(1e-4,B),M,x,b,D)}function j(M,x,b){let D=U(M,.003,.16,.13,o("lowpass",5200,.8,b));return y("square",1650*x,260*x,M,.13,D,.11),y("sine",900*x,170*x,M,.12,U(M,.003,.13,.12,b),.1),w(m,M,.03,U(M,.001,.07,.03,o("highpass",3200,.7,b))),.14}function W(M,x,b){let D=o("lowpass",2600*x,4,b);D.frequency.setValueAtTime(2600*x,M),D.frequency.exponentialRampToValueAtTime(500*x,M+.18);let B=U(M,.004,.16,.19,D);return y("sawtooth",620*x,125*x,M,.19,B,.17),y("sawtooth",640*x,131*x,M,.19,B,.17),.2}function ne(M,x,b){let D=o("bandpass",300*x,1.2,b);return D.frequency.setValueAtTime(300*x,M),D.frequency.exponentialRampToValueAtTime(2600*x,M+.22),D.frequency.exponentialRampToValueAtTime(800*x,M+.7),w(m,M,.72,U(M,.04,.42,.72,D)),y("sawtooth",95*x,50*x,M,.55,U(M,.01,.12,.55,o("lowpass",320,.8,b))),.75}function ve(M,x,b){return y("square",1900*x,1900*x,M,.035,U(M,.002,.07,.035,o("highpass",800,.7,b))),.04}function et(M,x,b){return y("square",880*x,880*x,M,.09,U(M,.003,.1,.09,o("lowpass",3500,.7,b))),y("square",1320*x,1320*x,M+.11,.12,U(M+.11,.003,.1,.12,o("lowpass",3800,.7,b))),.25}function Ue(M,x,b){let D=o("lowpass",3200*x,.7,b);return D.frequency.setValueAtTime(3200*x,M),D.frequency.exponentialRampToValueAtTime(260*x,M+.55),w(m,M,.7,U(M,.004,.5,.7,D)),y("sine",140*x,42*x,M,.32,U(M,.004,.5,.32,b),.25),w(m,M,.16,U(M,.002,.12,.16,o("highpass",2e3,.7,b))),.72}function Ke(M,x,b){y("sine",85*x,26*x,M,1.25,U(M,.006,.75,1.25,b),.9);let D=o("lowpass",1400*x,.8,b);D.frequency.setValueAtTime(1400*x,M),D.frequency.exponentialRampToValueAtTime(85*x,M+1.7),w(n,M,2.6,U(M,.008,.8,2.6,D)),w(m,M,.28,U(M,.002,.26,.28,o("highpass",1500,.7,b)));let B=o("lowpass",2200*x,.7,b);return B.frequency.setValueAtTime(2200*x,M),B.frequency.exponentialRampToValueAtTime(180*x,M+.9),w(m,M,.9,U(M,.005,.3,.9,B)),2.65}function Ce(M,x,b){return y("square",240*x,90*x,M,.11,U(M,.002,.16,.11,o("lowpass",2400,.7,b)),.1),w(m,M,.07,U(M,.001,.24,.07,o("bandpass",2500*x,2,b))),y("triangle",1250*x,760*x,M,.13,U(M,.002,.06,.13,b)),.14}function Gt(M,x,b){let D=U(M,.004,.09,.42,b);return y("sine",1046*x,1046*x,M,.42,D),y("sine",1571*x,1571*x,M,.42,D),y("sine",2353*x,2353*x,M,.38,U(M,.004,.06,.38,b)),y("sine",720*x,340*x,M,.3,U(M,.003,.09,.3,b)),w(m,M,.22,U(M,.003,.09,.22,o("bandpass",6200,3,b))),.45}function xt(M,x,b){let D=[784,1175,1568];for(let B=0;B<3;B++){let ce=M+B*.06;y("triangle",D[B]*x,D[B]*x,ce,.13,U(ce,.004,.14,.13,b))}return .27}function Ot(M,x,b){let D=[523.3,659.3,784,1046.5,1318.5];for(let B=0;B<5;B++){let ce=M+B*.07,we=B===4?.6:.32;y("triangle",D[B]*x,D[B]*x,ce,we,U(ce,.005,.12,we,b)),y("sine",D[B]*2*x,D[B]*2*x,ce,we*.8,U(ce,.005,.04,we*.8,b))}return .95}function lt(M,x,b){let D=o("lowpass",400,2,b);D.frequency.setValueAtTime(400,M),D.frequency.exponentialRampToValueAtTime(4200,M+.45),y("sawtooth",120*x,980*x,M,.6,U(M,.01,.18,.6,D),.45);let B=o("bandpass",500,1.4,b);return B.frequency.setValueAtTime(500*x,M),B.frequency.exponentialRampToValueAtTime(3200*x,M+.45),w(m,M,.6,U(M,.02,.17,.6,B)),.62}function je(M,x,b){return y("sine",220*x,520*x,M,.22,U(M,.005,.17,.22,b),.15),w(m,M,.16,U(M,.004,.2,.16,o("lowpass",1200*x,.7,b))),.24}function St(M,x,b,D){let B=D>.6?D:2.4,ce=B*.8,we=o("lowpass",300,6,b);we.frequency.setValueAtTime(300,M),we.frequency.exponentialRampToValueAtTime(6e3,M+ce);let Ze=_(1e-4,we);Ze.gain.setValueAtTime(1e-4,M),Ze.gain.exponentialRampToValueAtTime(.16,M+ce),Ze.gain.exponentialRampToValueAtTime(1e-4,M+B),y("sawtooth",70*x,1100*x,M,B,Ze,ce),y("sawtooth",70.7*x,1112*x,M,B,Ze,ce);let Je=o("bandpass",400,2,b);Je.frequency.setValueAtTime(400*x,M),Je.frequency.exponentialRampToValueAtTime(5e3*x,M+ce);let Se=_(1e-4,Je);Se.gain.setValueAtTime(1e-4,M),Se.gain.exponentialRampToValueAtTime(.24,M+ce),Se.gain.exponentialRampToValueAtTime(1e-4,M+B),w(m,M,B,Se);let Ie=M+ce*.98,Et=o("lowpass",8e3,.7,b);return Et.frequency.setValueAtTime(8e3,Ie),Et.frequency.exponentialRampToValueAtTime(200,Ie+.9),w(m,Ie,.95,U(Ie,.02,.5,.95,Et)),y("sine",120*x,30*x,Ie,.85,U(Ie,.01,.6,.85,b),.8),ce+1}function he(M,x,b,D){let B=D>.4?D:1.9,ce=B*.5,we=_(1,b),Ze=r.createOscillator();Ze.type="sine",Ze.frequency.value=9;let Je=_(.28,we.gain);Ze.connect(Je),Ze.start(M),Ze.stop(M+B+.05);let Se=o("lowpass",250*x,1,we);Se.frequency.setValueAtTime(250*x,M),Se.frequency.exponentialRampToValueAtTime(1600*x,M+ce),Se.frequency.exponentialRampToValueAtTime(300*x,M+B);let Ie=_(1e-4,Se);Ie.gain.setValueAtTime(1e-4,M),Ie.gain.exponentialRampToValueAtTime(.6,M+ce),Ie.gain.exponentialRampToValueAtTime(1e-4,M+B),w(n,M,B,Ie);let Et=o("bandpass",900*x,.7,we),R=_(1e-4,Et);R.gain.setValueAtTime(1e-4,M),R.gain.exponentialRampToValueAtTime(.16,M+ce),R.gain.exponentialRampToValueAtTime(1e-4,M+B),w(m,M,B,R);let Dt=_(1e-4,b);return Dt.gain.setValueAtTime(1e-4,M),Dt.gain.exponentialRampToValueAtTime(.12,M+ce),Dt.gain.exponentialRampToValueAtTime(1e-4,M+B),y("sine",50*x,50*x,M,B,Dt),B+.05}function gt(M,x,b){let D=o("lowpass",3e3,.7,b);return y("square",880*x,880*x,M,.12,U(M,.005,.11,.12,D)),y("square",660*x,660*x,M+.18,.14,U(M+.18,.005,.11,.14,D)),.35}function X(M,x,b){return y("triangle",1400*x,700*x,M,.03,U(M,.001,.13,.03,b)),.035}let ue={laser:{fn:j,gap:.045,max:6,pri:0},enemyLaser:{fn:W,gap:.08,max:5,pri:0},missile:{fn:ne,gap:.12,max:3,pri:1},lock:{fn:ve,gap:.09,max:2,pri:0},locked:{fn:et,gap:.3,max:1,pri:1},explosionS:{fn:Ue,gap:.06,max:5,pri:1},explosionL:{fn:Ke,gap:.15,max:3,pri:2},hit:{fn:Ce,gap:.05,max:4,pri:0},shieldHit:{fn:Gt,gap:.08,max:2,pri:1},pickup:{fn:xt,gap:.06,max:3,pri:1},upgrade:{fn:Ot,gap:.3,max:1,pri:2},jumpPad:{fn:lt,gap:.3,max:1,pri:2},jump:{fn:je,gap:.15,max:2,pri:1},warp:{fn:St,gap:1,max:1,pri:2},reentry:{fn:he,gap:1,max:1,pri:2},alarm:{fn:gt,gap:.6,max:1,pri:2},click:{fn:X,gap:.03,max:2,pri:2}};for(let M in ue)ue[M].last=-1e9,ue[M].ends=new Float64Array(ue[M].max);function De(M){let x=0;for(let b=0;b<il;b++)S[b]>M&&x++;return x}function Ee(M,x){let b=0;for(let D=1;D<M.length;D++)M[D]<M[b]&&(b=D);M[b]=x}function ye(M,x){let b=ue[M];if(!b||!l||t.muted||r.state!=="running")return!1;let D=r.currentTime;if(D-b.last<b.gap)return!1;let B=0;for(let Se=0;Se<b.ends.length;Se++)b.ends[Se]>D&&B++;if(B>=b.max||De(D)>=Tc+b.pri*4)return!1;let ce=1,we=1,Ze=0,Je=0;if(x&&(typeof x.volume=="number"&&(ce=ca(x.volume,0,2)),x.pitch>0&&(we=ca(x.pitch,.25,4)),typeof x.pan=="number"&&x.pan===x.pan&&(Ze=ca(x.pan,-1,1)),x.duration>0&&(Je=Math.min(x.duration,8))),ce<.01)return!1;b.last=D;try{let Se=_(ce,f);if(Ze!==0&&r.createStereoPanner){let Et=r.createStereoPanner();Et.pan.value=Ze,Et.connect(Se),Se=Et}let Ie=b.fn(D+.005,we,Se,Je);return Ee(b.ends,D+Ie),Ee(S,D+Ie),!0}catch{return!1}}let C=null,He={on:!1,th:0,boost:!1,set:!1},qe={on:!1,th:-1,boost:!1,t:-1};function Mt(){let M=r.currentTime,x=_(0,a),b=o("lowpass",300,2.5,x),D=r.createOscillator();D.type="sawtooth",D.frequency.value=45;let B=r.createOscillator();B.type="sawtooth",B.frequency.value=45.6,D.connect(b),B.connect(b);let ce=r.createOscillator();ce.type="sine",ce.frequency.value=22.5,ce.connect(_(.7,x));let we=r.createOscillator();we.type="sine",we.frequency.value=6.3;let Ze=_(1.2,null);we.connect(Ze),Ze.connect(D.frequency),Ze.connect(B.frequency);let Je=_(0,x),Se=o("bandpass",900,.9,Je),Ie=r.createBufferSource();Ie.buffer=m,Ie.loop=!0,Ie.connect(Se);let Et=_(0,x),R=o("bandpass",1800,1.5,Et),Dt=r.createOscillator();Dt.type="square",Dt.frequency.value=180,Dt.connect(R);let Ut=_(0,x),ln=o("highpass",400,.7,o("lowpass",3e3,.7,Ut)),nn=r.createBufferSource();nn.buffer=m,nn.loop=!0,nn.playbackRate.value=.8,nn.connect(ln);for(let qn of[D,B,ce,we,Dt])qn.start(M);Ie.start(M,.3),nn.start(M,1.1),C={out:x,lp:b,o1:D,o2:B,sub:ce,hissG:Je,hissF:Se,bG:Et,bo:Dt,rG:Ut}}function Le(M,x,b){let D=ca(+x||0,0,1),B=!!b;if(He.on=!!M,He.th=D,He.boost=B,He.set=!0,!l)return;C||Mt();let ce=r.currentTime;if(qe.on===He.on&&qe.boost===B&&Math.abs(qe.th-D)<.03&&ce-qe.t<.5)return;qe.on=He.on,qe.boost=B,qe.th=D,qe.t=ce;let we=.12;if(!M){C.out.gain.setTargetAtTime(0,ce,.15),C.bG.gain.setTargetAtTime(0,ce,.1),C.rG.gain.setTargetAtTime(0,ce,.1);return}let Ze=42+50*D+(B?16:0);C.o1.frequency.setTargetAtTime(Ze,ce,we),C.o2.frequency.setTargetAtTime(Ze*1.007+.6,ce,we),C.sub.frequency.setTargetAtTime(Ze*.5,ce,we),C.lp.frequency.setTargetAtTime(220+900*D+(B?1400:0),ce,we),C.out.gain.setTargetAtTime(.085+.05*D+(B?.02:0),ce,.2),C.hissG.gain.setTargetAtTime(.012+.035*D+(B?.02:0),ce,we),C.hissF.frequency.setTargetAtTime(700+1600*D,ce,we),C.bo.frequency.setTargetAtTime(Ze*4,ce,we),C.bG.gain.setTargetAtTime(B?.03:0,ce,.08),C.rG.gain.setTargetAtTime(B?.05:0,ce,.08)}let Oe={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},Wt=null,vt=null,ht=!1;function Tt(M){let x=r.currentTime,b={id:M,out:_(0,c),srcs:[]},D=b.out,B=Se=>(b.srcs.push(Se),Se),ce=(Se,Ie,Et)=>{let R=r.createBufferSource();return R.buffer=Se,R.loop=!0,Ie&&(R.playbackRate.value=Ie),R.connect(Et),R.start(x,Math.random()*(Se.duration-.1)),B(R)},we=(Se,Ie,Et,R)=>{let Dt=r.createOscillator();Dt.type=R||"sine",Dt.frequency.value=Se;let Ut=_(Ie,null);return Dt.connect(Ut),Ut.connect(Et),Dt.start(x),B(Dt)},Ze=(Se,Ie,Et)=>{let R=r.createOscillator();R.type="sine",R.frequency.value=Se;let Dt=_(Ie,Et);return R.connect(Dt),R.start(x),B(R),Dt},Je=.5;switch(M){case"desert":{let Se=_(.5,D);we(.09,.3,Se.gain);let Ie=o("bandpass",520,.8,Se);we(.13,260,Ie.frequency),ce(m,.7,o("lowpass",1400,.7,Ie)),ce(n,1,o("lowpass",250,.7,_(.25,D))),Je=.55;break}case"ice":{let Se=o("bandpass",680,10,_(1.3,D));we(.21,300,Se.frequency);let Ie=o("bandpass",1150,14,_(1,D));we(.16,380,Ie.frequency),ce(m,1,Se),ce(m,.9,Ie),ce(m,.6,o("lowpass",380,.7,_(.3,D))),Je=.5;break}case"lava":{let Se=_(.9,D);we(.33,.35,Se.gain),ce(n,1,o("lowpass",120,.9,Se)),Ze(38,.06,D);let Ie=_(.03,D);we(6.5,.03,Ie.gain,"square"),ce(m,1,o("bandpass",1800,1.5,Ie)),Je=.6;break}case"jungle":{let Se=_(.6,D);we(.27,.4,Se.gain);let Ie=_(.12,Se);we(24,.12,Ie.gain,"square"),ce(m,1,o("bandpass",4700,7,Ie));let Et=_(.5,D);we(.19,.35,Et.gain);let R=_(.1,Et);we(31,.1,R.gain,"square"),ce(m,.95,o("bandpass",3300,9,R)),Ze(110,.03,D),Ze(164.8,.02,D),ce(n,1,o("lowpass",500,.7,_(.25,D))),Je=.5;break}case"ocean":{let Se=_(.55,D);we(.11,.45,Se.gain);let Ie=o("lowpass",650,.7,Se);we(.11,250,Ie.frequency),ce(m,1,Ie);let Et=_(.06,D);we(.11,.05,Et.gain),ce(m,1.1,o("highpass",2500,.7,Et)),ce(n,1,o("lowpass",200,.7,_(.4,D))),Je=.6;break}case"crystal":{let Se=[1318.5,1760,2637,3520];for(let Et=0;Et<4;Et++){let R=Ze(Se[Et],.012,D);we(.3+Et*.19,.012,R.gain)}let Ie=_(.05,D);we(.23,.04,Ie.gain),ce(m,1,o("bandpass",6500,3,Ie)),Ze(220,.02,D),Je=.55;break}default:{let Se=_(.5,D);we(.07,.2,Se.gain),ce(n,1,o("lowpass",180,.7,Se));let Ie=Ze(55,.05,D);we(.05,.02,Ie.gain),Ze(82.5,.025,D),Je=.45}}return D.gain.setValueAtTime(0,x),D.gain.linearRampToValueAtTime(Je,x+1.5),b}function nt(M){let x=r.currentTime,b=M.out.gain;b.cancelAndHoldAtTime?b.cancelAndHoldAtTime(x):b.cancelScheduledValues(x),b.setTargetAtTime(0,x,.35);for(let B=0;B<M.srcs.length;B++)try{M.srcs[B].stop(x+2)}catch{}let D=M.out;M.srcs.length&&(M.srcs[0].onended=()=>{try{D.disconnect()}catch{}})}function Rt(M){let x=M&&Oe[M]?M:M?"desert":"space";vt=x,ht=!0,l&&(Wt&&Wt.id===x||(Wt&&nt(Wt),Wt=Tt(x)))}function $e(M,x){let b=Math.max(1,Math.floor(r.sampleRate*M)),D=r.createBuffer(1,b,r.sampleRate),B=D.getChannelData(0);if(x==="brown"){let we=0,Ze=0;for(let Se=0;Se<b;Se++){we=(we+.02*(Math.random()*2-1))/1.02,B[Se]=we;let Ie=we<0?-we:we;Ie>Ze&&(Ze=Ie)}let Je=Ze>0?.9/Ze:1;for(let Se=0;Se<b;Se++)B[Se]*=Je}else for(let we=0;we<b;we++)B[we]=Math.random()*2-1;let ce=Math.min(b>>3,Math.floor(r.sampleRate*.02));for(let we=0;we<ce;we++){let Ze=we/ce;B[b-ce+we]=B[b-ce+we]*(1-Ze)+B[we]*Ze}return D}function At(){s=_(t.muted?0:nl,r.destination);let M=s;if(r.createDynamicsCompressor){let x=r.createDynamicsCompressor();x.threshold.value=-2,x.knee.value=0,x.ratio.value=20,x.attack.value=.002,x.release.value=.12,x.connect(s);let b=r.createDynamicsCompressor();b.threshold.value=-16,b.knee.value=10,b.ratio.value=3.5,b.attack.value=.004,b.release.value=.25,b.connect(x),M=b}f=_(.8,M),a=_(1,M),c=_(.5,M),m=$e(2,"white"),n=$e(3,"brown"),l=!0}let tt=!1;function Jt(){if(tt||typeof window>"u"||!window.addEventListener)return;tt=!0;let M=()=>{r&&r.state==="suspended"&&!Xt&&r.resume(),(!r||r.state==="running")&&(tt=!1,window.removeEventListener("pointerdown",M,!0),window.removeEventListener("touchend",M,!0),window.removeEventListener("keydown",M,!0))};window.addEventListener("pointerdown",M,!0),window.addEventListener("touchend",M,!0),window.addEventListener("keydown",M,!0)}let Xt=!1;function sn(){if(Xt=!1,t.init(),!l){if(r=t.ctx,!r)return;try{At()}catch{l=!1,r=null;return}}r.state!=="running"&&Jt(),ht&&Rt(vt==="space"?null:vt),He.set&&(qe.t=-1,Le(He.on,He.th,He.boost))}function jt(){let M=t.toggleMute();return s&&s.gain.setTargetAtTime(M?0:nl,r.currentTime,.02),M}function bt(){Xt=!0,t.suspend()}return{init:sn,play:ye,engine:Le,ambience:Rt,toggleMute:jt,suspend:bt,get muted(){return t.muted},get ready(){return l},get context(){return r},get voices(){return l?De(r.currentTime):0},names:Object.keys(ue)}}var rl=new Mi,fa=new re,bc=new yn,ua=new Mi().makeScale(0,0,0),oi=class{constructor(t,r,l,s={}){this.capacity=l,this.mesh=new Vs(t,r,l),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Gs),this.free_=new Int32Array(l),this.freeCount=l;for(let f=0;f<l;f++)this.free_[f]=l-1-f,this.mesh.setMatrixAt(f,ua);if(this.live=0,s.colors){let f=new st(1,1,1);for(let a=0;a<l;a++)this.mesh.setColorAt(a,f)}this.dirtyM=!0,this.dirtyC=!!s.colors,s.parent&&s.parent.add(this.mesh),s.name&&(this.mesh.name=s.name)}alloc(){return this.freeCount===0?-1:(this.live++,this.free_[--this.freeCount])}free(t){t<0||(this.mesh.setMatrixAt(t,ua),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0)}setTransform(t,r,l,s){typeof s=="number"?fa.set(s,s,s):s?fa.set(s.x,s.y,s.z):fa.set(1,1,1),rl.compose(r,l||bc.identity(),fa),this.mesh.setMatrixAt(t,rl),this.dirtyM=!0}setMatrix(t,r){this.mesh.setMatrixAt(t,r),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,ua),this.dirtyM=!0}setColor(t,r){this.mesh.setColorAt(t,r),this.dirtyC=!0}commit(){this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,ua),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var rn=768,Wn=256,gn=160,wn=48,ol=72,Rc=180,pa=Math.PI*2,Io=795548221;function ai(){Io=Io+1831565813|0;let i=Math.imul(Io^Io>>>15,1|Io);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}var _t=(i,t)=>i+(t-i)*ai(),Hn=0,Bn=0,Gn=0;function vi(){let i=ai()*2-1,t=ai()*pa,r=Math.sqrt(1-i*i);Hn=r*Math.cos(t),Bn=r*Math.sin(t),Gn=i}function ll(i,t){let r=new Float32Array(t*3);for(let l=0;l<t;l++){let s=l/(t-1),f=0;for(;f<i.length-2&&i[f+1][0]<s;)f++;let a=i[f],c=i[f+1],m=Math.min(1,Math.max(0,(s-a[0])/(c[0]-a[0])));for(let n=1;n<=3;n++)r[l*3+n-1]=a[n]+(c[n]-a[n])*m}return r}var Ka=64,Ac=ll([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],Ka),yc=ll([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],Ka);function wc(){let i=new Oi(1,1),t=i.getAttribute("position"),r=new Map,l=[],s=[];for(let a=0;a<t.count;a++){let c=t.getX(a),m=t.getY(a),n=t.getZ(a),S=Math.round(c*1e4)+","+Math.round(m*1e4)+","+Math.round(n*1e4),_=r.get(S);_===void 0&&(_=l.length/3,r.set(S,_),l.push(c,m,n)),s.push(_)}i.dispose();let f=new ir;return f.setAttribute("position",new Fi(l,3)),f.setAttribute("normal",new Fi(l.slice(),3)),f.setIndex(s),f}function Cc(){let i=new Oi(1,0),t=i.getAttribute("position");for(let r=0;r<t.count;r++){let l=t.getX(r),s=t.getY(r),f=t.getZ(r),a=Math.sin(l*12.9898+s*78.233+f*37.719)*43758.5453,c=.62+.5*(a-Math.floor(a));t.setXYZ(r,l*c,s*c*.62,f*c)}return i.deleteAttribute("uv"),i.computeVertexNormals(),i}function Pc(){let t=[.3,.84,.95,1],r=[0,.35,1,0],l=[],s=[],f=[];for(let c=0;c<t.length;c++)for(let m=0;m<48;m++){let n=m/48*pa;l.push(Math.cos(n)*t[c],Math.sin(n)*t[c],0),s.push(r[c],r[c],r[c])}for(let c=0;c<t.length-1;c++)for(let m=0;m<48;m++){let n=c*48+m,S=c*48+(m+1)%48,_=n+48,o=S+48;f.push(n,S,o,n,o,_)}let a=new ir;return a.setAttribute("position",new Fi(l,3)),a.setAttribute("color",new Fi(s,3)),a.setIndex(f),a}function Lc(i){let t=new Uint8Array(i*i*4),r=Math.sqrt(3),l=3;for(let f=0;f<i;f++)for(let a=0;a<i;a++){let c=(a+.5)/i*r,m=(f+.5)/i*l,n=1e9,S=1e9;for(let y=-1;y<=3;y++)for(let w=-1;w<=2;w++){let K=w*r+(y&1?r/2:0),U=y*1.5,j=c-K,W=m-U,ne=j*j+W*W;ne<n?(S=n,n=ne):ne<S&&(S=ne)}let _=Math.max(0,1-(Math.sqrt(S)-Math.sqrt(n))/.26),o=(f*i+a)*4;t[o]=t[o+1]=t[o+2]=Math.round(255*_*_),t[o+3]=255}let s=new Zr(t,i,i,Kr,Yr);return s.colorSpace=jr,s.wrapS=s.wrapT=Xr,s.magFilter=qr,s.minFilter=Eo,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Ic(){let i=new rr(1,40,12,0,pa,0,Math.PI*.5);i.rotateX(-Math.PI/2);let t=i.getAttribute("position"),r=i.getIndex(),l=t.count,s=ol+Rc,f=l+s*4,a=new Float32Array(f*3),c=new Float32Array(f*4),m=new Float32Array(f*4);a.set(t.array.subarray(0,l*3));let n=[];for(let _=0;_<r.count;_++)n.push(r.getX(_));for(let _=0;_<s;_++){let o=_>=ol,y=ai()*pa,w=o?2+26*Math.sqrt(ai()):2.6+7*ai(),K=ai(),U=.6+.8*ai(),j=ai();for(let ne=0;ne<4;ne++){let ve=l+_*4+ne;a[ve*3+2]=-1,c[ve*4]=y,c[ve*4+1]=w,c[ve*4+2]=K,c[ve*4+3]=U,m[ve*4]=ne===0||ne===3?-1:1,m[ve*4+1]=ne>=2?1:0,m[ve*4+2]=o?2:1,m[ve*4+3]=j}let W=l+_*4;n.push(W,W+1,W+2,W,W+2,W+3)}i.dispose();let S=new ir;return S.setAttribute("position",new Ti(a,3)),S.setAttribute("aA",new Ti(c,4)),S.setAttribute("aB",new Ti(m,4)),S.setIndex(n),S}function al(i,t,r,l,s,f,a,c,m,n){let S=0,_=1,o=0;(a>.9||a<-.9)&&(S=1,_=0);let y=_*c-o*a,w=o*f-S*c,K=S*a-_*f,U=1/Math.sqrt(y*y+w*w+K*K);y*=U,w*=U,K*=U;let j=a*K-c*w,W=c*y-f*K,ne=f*w-a*y;i[t]=y*m,i[t+1]=w*m,i[t+2]=K*m,i[t+3]=0,i[t+4]=j*m,i[t+5]=W*m,i[t+6]=ne*m,i[t+7]=0,i[t+8]=f*n,i[t+9]=a*n,i[t+10]=c*n,i[t+11]=0,i[t+12]=r,i[t+13]=l,i[t+14]=s,i[t+15]=1}function Ya(i,t,r,l,s,f){i[t]=f,i[t+1]=0,i[t+2]=0,i[t+3]=0,i[t+4]=0,i[t+5]=f,i[t+6]=0,i[t+7]=0,i[t+8]=0,i[t+9]=0,i[t+10]=f,i[t+11]=0,i[t+12]=r,i[t+13]=l,i[t+14]=s,i[t+15]=1}function sl(i,t,r){i.clearUpdateRanges(),i.addUpdateRange(0,Math.max(1,t)*r)}var hn=new re,Ei=new yn,da=new st;function Dp(i){let t=i.scene,r=i.camera,l=i.isPhone?.75:1,s=new Ui;s.name="fx",t.add(s);let f=wc(),a=new ar({transparent:!0,depthWrite:!1,blending:Vn,fog:!1});a.colorNode=pn(yo(Ir(or(ra,ia)),1.7));let c=new oi(f,a,rn,{colors:!0,parent:s,name:"fx-glow"});c.mesh.renderOrder=6;let m=new ar({transparent:!0,depthWrite:!1});{let v=Ir(or(ra,ia)),P=pi(0,.9,v),ee=$r.r.mul(js.y.mul(.28).add(.86)),ie=pn(1,.42,.12).mul($r.r.mul(4));m.fragmentNode=Xs(di(pn(ee),ie,$r.b),$r.g.mul(P))}let n=new oi(f,m,Wn,{colors:!0,parent:s,name:"fx-smoke"});n.mesh.renderOrder=5;let S=new Zs({flatShading:!0});S.emissiveNode=za($r.sub(1),pn(0)).mul(1.5);let _=new oi(Cc(),S,gn,{colors:!0,parent:s,name:"fx-debris"}),o=new ar({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Vn,side:Si,fog:!1}),y=new oi(Pc(),o,wn,{colors:!0,parent:s,name:"fx-rings"});y.mesh.renderOrder=7;let w=cn(0),K=cn(0),U=cn(new re(0,0,-1)),j=cn(new re(1,0,0)),W=cn(new re(0,1,0)),ne=cn(new st(.45,1.5,3.2)),ve=new ar({transparent:!0,depthWrite:!1,blending:Vn,side:Si,fog:!1}),et=Lc(128);{let v=ta,P=or(v,U),ee=pi(.2,1,P),ie=Rn(1).sub(pi(0,.17,Ir(Rn(1).sub(P).sub(K)))),Me=bo(or(v,j).mul(5/Math.sqrt(3)),or(v,W).mul(5/3)),N=Nr(et,Me).r,oe=yo(Rn(1).sub(Ir(or(ra,ia))),2.5),te=ee.mul(ee).mul(N.mul(1.8).add(.28)).add(ie.mul(N.mul(.9).add(.55))).add(oe.mul(.32));ve.colorNode=pn(ne).mul(te.mul(w))}let Ue=new zn(new rr(1,32,18),ve);Ue.name="fx-shield",Ue.visible=!1,Ue.frustumCulled=!1,Ue.renderOrder=8,s.add(Ue);let Ke=cn(0),Ce=cn(0),Gt=cn(0),xt=cn(0),Ot=cn(1),lt=cn(0),je=cn(0),St=cn(3),he=cn(2),gt=cn(.05),X=cn(.05),ue=cn(Math.max(3,(r.near||.3)*8)),De=cn(new st(1.5,1.75,2.3)),Ee=new ar({transparent:!0,depthWrite:!1,blending:Vn,side:Si,fog:!1});{let v=_r("aA","vec4"),P=_r("aB","vec4"),ee=Dr(.5,P.z),ie=Dr(1.5,P.z),Me=di(Ke,Ce,ie),N=ea(v.z.add(di(lt,je,ie).mul(v.w))),oe=di(di(Rn(-60),Rn(-420),ie),di(Rn(3),Rn(10),ie),N),te=di(St,he,ie).mul(v.w.mul(.5).add(.5)),le=di(gt,X,ie).mul(Dr(.002,Me)).mul(P.x),q=Ro(v.x),Te=ri(v.x),be=pn(q.mul(v.y).sub(Te.mul(le)),Te.mul(v.y).add(q.mul(le)),oe.sub(P.y.mul(te)));Ee.positionNode=di(ta.mul(ue),be,ee);let Fe=wo(N,"vFxProg"),V=Rn(1).sub(P.y),wt=pi(0,.22,Fe).mul(Rn(1).sub(pi(.9,1,Fe))),Bt=di(pn(2.4,.85,.24),pn(3,2.2,1.2),P.w).mul(Ke),on=di(pn(.5,.95,3),pn(2.4,2.7,3.2),P.w).mul(Ce.mul(1.3)),xn=di(Bt,on,ie).mul(V.mul(V)).mul(Rn(1).sub(P.x.mul(P.x))).mul(wt),pt=ta,at=pt.z.negate(),Nt=Rn(1).sub(at),tn=Ao(pt.y,pt.x.add(1e-4)),bn=ri(tn.mul(7).add(xt.mul(2.3))).mul(ri(tn.mul(12).sub(xt.mul(3.4)).add(Nt.mul(5)))).mul(.5).add(.5),Kn=ri(Nt.mul(20).sub(xt.mul(14)).add(tn.mul(3))).mul(.5).add(.5),jn=wo(bn,"vFxTong"),Zn=wo(Kn,"vFxFlow"),Qn=wo(za(at,0),"vFxCos"),an=pi(.35,1.3,Ys.sub(.5).mul(2).length()),fi=di(pn(1,.3,.06),pn(1.8,1.15,.55),jn).mul(an.mul(jn.mul(Zn).mul(1.3).add(.4))).add(pn(.8,.42,.16).mul(yo(Qn,6).mul(.3))).mul(Ke.mul(Ot)),$n=pn(.4,.7,1.5).mul(yo(Qn,14).mul(Ce.mul(Ce).mul(1.8).add(.1)).add(an.mul(.25))).mul(Ce),Wr=fi.add($n).add(pn(De).mul(Gt));Ee.colorNode=di(Wr,xn,ee)}let ye=new zn(Ic(),Ee);ye.name="fx-veil",ye.frustumCulled=!1,ye.visible=!1,ye.renderOrder=20,r.add(ye);let C=v=>new Float32Array(v),He=c.mesh.instanceMatrix.array,qe=c.mesh.instanceColor.array,Mt=new Int32Array(rn),Le=0,Oe=0,Wt=C(rn),vt=C(rn),ht=C(rn),Tt=C(rn),nt=C(rn),Rt=C(rn),$e=C(rn),At=C(rn),tt=C(rn),Jt=C(rn),Xt=C(rn),sn=C(rn),jt=C(rn),bt=C(rn),M=C(rn),x=C(rn),b=C(rn),D=C(rn),B=C(rn),ce=C(rn),we=C(rn),Ze=C(rn),Je=C(rn),Se=new Uint8Array(rn),Ie=new Uint8Array(rn),Et=new Uint8Array(rn),R=n.mesh.instanceMatrix.array,Dt=n.mesh.instanceColor.array,Ut=new Int32Array(Wn),ln=0,nn=0,qn=C(Wn),ti=C(Wn),li=C(Wn),Dn=C(Wn),F=C(Wn),fe=C(Wn),Ve=C(Wn),ut=C(Wn),it=C(Wn),kt=C(Wn),I=C(Wn),$=C(Wn),Y=C(Wn),se=C(Wn),me=C(Wn),Ne=C(Wn),We=_.mesh.instanceMatrix.array,Qe=_.mesh.instanceColor.array,Re=new Int32Array(gn),Z=0,Q=0,Ae=C(gn),xe=C(gn),Pe=C(gn),ae=C(gn),A=C(gn),O=C(gn),J=C(gn),z=C(gn),de=C(gn),H=C(gn),L=C(gn),Ye=C(gn),ge=C(gn),Xe=C(gn),mt=C(gn),yt=C(gn),Zt=C(gn),ot=C(gn),rt=C(gn),Ct=C(gn),Pt=C(gn),Lt=C(gn),Ft=C(gn),ct=y.mesh.instanceMatrix.array,en=y.mesh.instanceColor.array,mn=new Int32Array(wn),Mn=0,On=0,Li=C(wn),Nn=C(wn),Xi=C(wn),dr=C(wn),pr=C(wn),Ji=C(wn),Tr=C(wn),qi=C(wn),br=C(wn),Rr=C(wn),hr=C(wn),uo=C(wn),kr=C(wn),po=C(wn),Vr=C(wn),Yo=C(wn),ho=C(wn),mo=C(wn),go=C(wn),kn=0,er=0,tr=0,nr=0,ci=!1,Ar=0,xi=0,yr=0,wr=0,Cr=0,Pr=-1,ni=0,zr=!1,Ai=0,yi=0,e=0,u=1,d=1,g=1,p=!1,h={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function E(){let v=r.matrixWorld.elements;Ar=v[12],xi=v[13],yr=v[14],wr=-v[8],Cr=-v[9],Pr=-v[10];let P=Math.sqrt(wr*wr+Cr*Cr+Pr*Pr)||1;wr/=P,Cr/=P,Pr/=P}function T(v,P){E();let ee=v.x-Ar,ie=v.y-xi,Me=v.z-yr;ni=Math.sqrt(ee*ee+ie*ie+Me*Me),zr=ee*wr+ie*Cr+Me*Pr<-P}let G=(v,P,ee)=>v<=P?1:v>=ee?.25:1-.75*(v-P)/(ee-P);function k(v,P){Ai=yi=e=0;let ee=i.player;if(ee&&ee.position&&ee.velocity&&ee.alive!==!1){let Me=v.x-ee.position.x,N=v.y-ee.position.y,oe=v.z-ee.position.z,te=(ee.radius||2.6)*2.5+P;if(Me*Me+N*N+oe*oe<te*te)return Ai=ee.velocity.x,yi=ee.velocity.y,e=ee.velocity.z,!0}let ie=i.enemies&&i.enemies.list;if(ie)for(let Me=0;Me<ie.length;Me++){let N=ie[Me];if(!N||!N.position||!N.velocity)continue;let oe=v.x-N.position.x,te=v.y-N.position.y,le=v.z-N.position.z,q=(N.radius||3)*1.6+P;if(oe*oe+te*te+le*le<q*q)return Ai=N.velocity.x,yi=N.velocity.y,e=N.velocity.z,!0}return!1}function pe(v){if(p=!1,v==null||(typeof v=="number"?(da.setHex(v),v=da):typeof v=="string"&&(da.set(v),v=da),typeof v.r!="number"))return;let P=Math.max(v.r,v.g,v.b);P>0&&(u=v.r/P,d=v.g/P,g=v.b/P,p=!0)}function _e(v,P,ee,ie,Me,N){let oe=c.alloc();return oe<0?-1:(Mt[Le++]=oe,oe>=Oe&&(Oe=oe+1,c.mesh.count=Oe),c.mesh.visible=!0,Wt[oe]=v,vt[oe]=P,ht[oe]=ee,Tt[oe]=0,nt[oe]=0,Rt[oe]=0,$e[oe]=0,At[oe]=0,tt[oe]=0,Jt[oe]=0,Xt[oe]=ie,sn[oe]=Me,jt[oe]=N,bt[oe]=0,M[oe]=0,x[oe]=1,b[oe]=1,D[oe]=1,B[oe]=0,Je[oe]=0,Se[oe]=0,Ie[oe]=0,Et[oe]=1,oe)}function Be(v,P,ee,ie,Me,N,oe){let te=n.alloc();if(te<0){if(!oe||ln===0)return-1;let le=0,q=-1;for(let Te=0;Te<ln;Te++){let be=Ut[Te],Fe=Ve[be]/ut[be];Fe>le&&(le=Fe,q=Te)}if(q<0)return-1;te=Ut[q],n.hide(te)}else Ut[ln++]=te,te>=nn&&(nn=te+1,n.mesh.count=nn);return n.mesh.visible=!0,qn[te]=v,ti[te]=P,li[te]=ee,Dn[te]=0,F[te]=0,fe[te]=0,Ve[te]=0,ut[te]=ie,it[te]=Me,kt[te]=N,I[te]=.6,$[te]=0,Y[te]=.14,se[te]=.26,me[te]=.55,Ne[te]=0,te}function Ge(v,P,ee,ie,Me){let N=_.alloc();return N<0?-1:(Re[Z++]=N,N>=Q&&(Q=N+1,_.mesh.count=Q),_.mesh.visible=!0,Ae[N]=v,xe[N]=P,Pe[N]=ee,ae[N]=0,A[N]=0,O[N]=0,J[N]=0,z[N]=0,de[N]=0,H[N]=1,L[N]=0,Ye[N]=0,ge[N]=0,Xe[N]=0,mt[N]=ie,yt[N]=Me,Zt[N]=1,ot[N]=1,rt[N]=1,Ct[N]=.32,Pt[N]=.33,Lt[N]=.36,Ft[N]=0,N)}function dt(v,P,ee,ie,Me,N,oe,te,le){let q=y.alloc();if(q<0)return-1;mn[Mn++]=q,q>=On&&(On=q+1,y.mesh.count=On),y.mesh.visible=!0,Li[q]=v,Nn[q]=P,Xi[q]=ee,kr[q]=0,po[q]=ie,Vr[q]=Me,Yo[q]=N,ho[q]=2.4,mo[q]=1.6,go[q]=1;let Te=0,be=1,Fe=0;(te>.9||te<-.9)&&(Te=1,be=0);let V=be*le-Fe*te,wt=Fe*oe-Te*le,Bt=Te*te-be*oe,on=1/Math.sqrt(V*V+wt*wt+Bt*Bt);return V*=on,wt*=on,Bt*=on,dr[q]=V,pr[q]=wt,Ji[q]=Bt,Tr[q]=te*Bt-le*wt,qi[q]=le*V-oe*Bt,br[q]=oe*wt-te*V,Rr[q]=oe,hr[q]=te,uo[q]=le,q}function Ht(v,P,ee,ie,Me,N,oe,te,le){let q,Te,be,Fe=i.world;if(ci&&Fe&&Fe.heightAt&&P-Fe.heightAt(v,ee)<ie*.6+3)q=0,Te=1,be=0;else{q=Ar-v,Te=xi-P,be=yr-ee;let wt=Math.sqrt(q*q+Te*Te+be*be)||1;vi(),q=q/wt+Hn*.55,Te=Te/wt+Bn*.55,be=be/wt+Gn*.55;let Bt=Math.sqrt(q*q+Te*Te+be*be)||1;q/=Bt,Te/=Bt,be/=Bt}let V=dt(v,P,ee,Me,ie*.25,ie,q,Te,be);V<0||(ho[V]=N,mo[V]=oe,go[V]=te,kr[V]=-(le||0))}function zt(v,P,ee){if(!v||(P=P>0?Math.min(P,40):1,T(v,0),ni>7e3))return;let ie=Math.sqrt(P),Me=3.2*Math.pow(P,.85),N=G(ni,220+30*P,2400)*l,oe=.85+.15*ie;pe(ee),k(v,Me);let te=Ai*.4,le=yi*.4,q=e*.4,Te=v.x,be=v.y,Fe=v.z,V=_e(Te,be,Fe,.14+.025*P,Me*.9,Me*1.6);V>=0&&(Ie[V]=1,Et[V]=2,Tt[V]=te,nt[V]=le,Rt[V]=q,p?(x[V]=3.2+1.8*u,b[V]=3.2+1.8*d,D[V]=3.2+1.8*g):(x[V]=5,b[V]=4.5,D[V]=3.6)),V=_e(Te,be,Fe,.38*oe,Me*.35,Me*.75),V>=0&&(Se[V]=1,x[V]=1,Ie[V]=1,Tt[V]=te,nt[V]=le,Rt[V]=q,bt[V]=2,M[V]=-.12);let wt=Math.max(3,Math.round((5+3*ie)*Math.max(.5,N)));for(let pt=0;pt<wt;pt++){vi();let at=Me*.28*ai(),Nt=Me*_t(1.1,2.6);if(V=_e(Te+Hn*at,be+Bn*at,Fe+Gn*at,_t(.5,.95)*oe,Me*_t(.22,.4),Me*_t(.55,.95)),V<0)break;Se[V]=1,x[V]=_t(.45,.7),Ie[V]=1,bt[V]=3.5,M[V]=-.15,Tt[V]=Hn*Nt+te,nt[V]=Bn*Nt+le,Rt[V]=Gn*Nt+q,Jt[V]=-_t(0,.05*ie)}if(p)for(let pt=0;pt<3;pt++){vi();let at=Me*_t(1.5,3);if(V=_e(Te,be,Fe,_t(.3,.5)*oe,Me*.3,Me*_t(.7,1)),V<0)break;x[V]=u*2.6,b[V]=d*2.6,D[V]=g*2.6,Ie[V]=1,Et[V]=2,bt[V]=4,Tt[V]=Hn*at+te,nt[V]=Bn*at+le,Rt[V]=Gn*at+q}let Bt=Math.round((10+6*ie)*N);for(let pt=0;pt<Bt;pt++){vi();let at=Me*_t(3,9)*_t(.6,1.2);if(V=_e(Te,be,Fe,_t(.5,1.3)*oe,_t(.1,.22)*(.7+.3*ie),.06),V<0)break;Se[V]=2,x[V]=_t(.7,1.2),bt[V]=1.2,M[V]=.55,B[V]=.03,Tt[V]=Hn*at+te,nt[V]=Bn*at+le+(ci?at*.25:0),Rt[V]=Gn*at+q}let on=Math.round((3+2*ie)*N*(ci?1:.6));for(let pt=0;pt<on;pt++){vi();let at=Me*.45*ai(),Nt=Be(Te+Hn*at,be+Bn*at,Fe+Gn*at,_t(1.8,3.2)*oe*(ci?1:.6),Me*.35,Me*_t(1.1,1.6),!0);if(Nt<0)break;let tn=Me*_t(.3,.8);Dn[Nt]=Hn*tn+te*.6,F[Nt]=Bn*tn+le*.6,fe[Nt]=Gn*tn+q*.6,Ve[Nt]=-_t(.08,.28),I[Nt]=1.2,$[Nt]=ci?1.4:0,Y[Nt]=.1,se[Nt]=_t(.18,.28),me[Nt]=ci?.72:.42,Ne[Nt]=1}let xn=P>=4?Math.floor(P/2.5):0;for(let pt=0;pt<xn;pt++){vi();let at=Me*_t(.4,1.1),Nt=Te+Hn*at,tn=be+Bn*at,bn=Fe+Gn*at,Kn=_t(.12,.9),jn=Me*_t(.35,.55);V=_e(Nt,tn,bn,.12,jn*.9,jn*1.5),V>=0&&(Jt[V]=-Kn,Ie[V]=1,Et[V]=2,x[V]=5.5,b[V]=4.8,D[V]=3.8);for(let Zn=0;Zn<3;Zn++){vi();let Qn=jn*_t(1.2,2.4);if(V=_e(Nt,tn,bn,_t(.45,.8),jn*.3,jn*_t(.6,1)),V<0)break;Se[V]=1,x[V]=_t(.55,.8),Ie[V]=1,bt[V]=3.5,M[V]=-.15,Jt[V]=-Kn,Tt[V]=Hn*Qn,nt[V]=Bn*Qn,Rt[V]=Gn*Qn}for(let Zn=0;Zn<Math.round(5*N);Zn++){vi();let Qn=jn*_t(4,9);if(V=_e(Nt,tn,bn,_t(.5,1.1),_t(.12,.25),.06),V<0)break;Se[V]=2,x[V]=_t(.7,1.1),bt[V]=1.2,M[V]=.55,B[V]=.03,Jt[V]=-Kn,Tt[V]=Hn*Qn,nt[V]=Bn*Qn,Rt[V]=Gn*Qn}}if(P>=2){let pt=p?2.2:0;Ht(Te,be,Fe,Me*3.2,.5+.04*P,p?u*pt+.6:2.4,p?d*pt+.5:1.6,p?g*pt+.4:1,.02)}if(vo.autoShake){let pt=.2*ie/(1+ni/(25+12*P)*(ni/(25+12*P)));pt>.03&&Es(Math.min(.4,pt))}}function dn(v,P,ee,ie){if(!v||(T(v,20),ni>650||zr&&ni>25))return;let Me=Math.max(1,Math.round((ie>0?ie:8)*G(ni,60,650)*l)),N=4,oe=2.8,te=1.3;pe(ee),p&&(N=u*3.6+.4,oe=d*3.6+.4,te=g*3.6+.4),k(v,2);let le=0,q=0,Te=0,be=!1;if(P&&(P.x||P.y||P.z)){let V=Math.sqrt(P.x*P.x+P.y*P.y+P.z*P.z);le=P.x/V,q=P.y/V,Te=P.z/V,be=!0}for(let V=0;V<Me;V++){vi();let wt=Hn,Bt=Bn,on=Gn;if(be){wt=le+Hn*.8,Bt=q+Bn*.8,on=Te+Gn*.8;let at=Math.sqrt(wt*wt+Bt*Bt+on*on)||1;wt/=at,Bt/=at,on/=at}let xn=_t(35,110),pt=_e(v.x,v.y,v.z,_t(.12,.32),_t(.07,.14),.04);if(pt<0)break;Tt[pt]=wt*xn,nt[pt]=Bt*xn,Rt[pt]=on*xn,$e[pt]=Ai,At[pt]=yi,tt[pt]=e,bt[pt]=2.5,M[pt]=.5,B[pt]=.032,x[pt]=N,b[pt]=oe,D[pt]=te}let Fe=_e(v.x,v.y,v.z,.08,_t(.5,.8),1.3);Fe>=0&&(x[Fe]=N*.7+.9,b[Fe]=oe*.7+.9,D[Fe]=te*.7+.9,Et[Fe]=2,$e[Fe]=Ai,At[Fe]=yi,tt[Fe]=e)}function Tn(v,P,ee,ie){if(!v||(T(v,30),ni>550||zr&&ni>30))return;pe(ee),p||(u=.4,d=.9,g=1),ie?(Ai=ie.x,yi=ie.y,e=ie.z):k(v,3);let Me=0,N=0,oe=-1;if(P&&(P.x||P.y||P.z)){let le=Math.sqrt(P.x*P.x+P.y*P.y+P.z*P.z);Me=P.x/le,N=P.y/le,oe=P.z/le}let te=_e(v.x+Me*.9,v.y+N*.9,v.z+oe*.9,.065,.42,.3);te>=0&&(x[te]=u*2.6+.7,b[te]=d*2.6+.7,D[te]=g*2.6+.7,ce[te]=Me,we[te]=N,Ze[te]=oe,Je[te]=3.2,$e[te]=Ai,At[te]=yi,tt[te]=e),te=_e(v.x,v.y,v.z,.05,.55,.25),te>=0&&(x[te]=u*1.5+1.6,b[te]=d*1.5+1.6,D[te]=g*1.5+1.6,Et[te]=2,$e[te]=Ai,At[te]=yi,tt[te]=e)}function qt(v,P){if(!v||(P=P>0?Math.min(P,30):1,T(v,0),ni>1600))return;let ee=P<1.5?1:2,ie=.8+.2*Math.sqrt(P);for(let Me=0;Me<ee;Me++){vi();let N=.3*P*ai(),oe=Be(v.x+Hn*N,v.y+Bn*N,v.z+Gn*N,_t(1.6,2.6)*ie,.5*P,_t(1.6,2.2)*P,!0);if(oe<0)return;let te=.6*P;Dn[oe]=Hn*te,F[oe]=Bn*te,fe[oe]=Gn*te,$[oe]=ci?1.6:0,I[oe]=.8,Y[oe]=_t(.12,.17),se[oe]=_t(.22,.3),me[oe]=ci?.6:.4}}function Yn(v,P,ee,ie){if(!v||(T(v,0),ni>950))return;let Me=Math.round((P>0?Math.min(P,60):6)*G(ni,150,950)*l),N=ie>0?ie:1,oe=.32,te=.33,le=.36;ee!=null&&(pe(ee),p&&(oe=.18+u*.42,te=.18+d*.42,le=.18+g*.42)),k(v,4);for(let q=0;q<Me;q++){vi();let Te=Ge(v.x,v.y,v.z,ci?_t(2.4,4):_t(3,5),_t(.25,.75)*N);if(Te<0)break;let be=_t(10,34)*(.8+.2*N);ae[Te]=Hn*be+Ai*.5,A[Te]=Bn*be+yi*.5+(ci?_t(6,14):0),O[Te]=Gn*be+e*.5,vi();let Fe=_t(2,10);L[Te]=Hn*Fe,Ye[Te]=Bn*Fe,ge[Te]=Gn*Fe,vi();let V=ai()*Math.PI,wt=Math.sin(V);J[Te]=Hn*wt,z[Te]=Bn*wt,de[Te]=Gn*wt,H[Te]=Math.cos(V),Zt[Te]=_t(.7,1.4),ot[Te]=_t(.6,1.3),rt[Te]=_t(.7,1.5);let Bt=_t(.75,1.15);Ct[Te]=oe*Bt,Pt[Te]=te*Bt,Lt[Te]=le*Bt,Ft[Te]=_t(.6,1)}}function gi(v,P,ee){if(!v||(P=P>0?Math.min(P,40):1,T(v,0),ni>5e3))return;let ie=3.2*Math.pow(P,.85);pe(ee);let Me=p?u*2.6+.3:2.4,N=p?d*2.6+.3:1.6,oe=p?g*2.6+.3:1;Ht(v.x,v.y,v.z,ie*3.4,.45+.05*P,Me,N,oe,0);let te=_e(v.x,v.y,v.z,.12,ie*.6,ie*1.1);te>=0&&(x[te]=Me*.8,b[te]=N*.8,D[te]=oe*.8,Et[te]=2,Ie[te]=1)}let Yi=0,ms=.45,gs=new re;function sc(v,P){let ee=i.player,ie=ee&&ee.position?ee.position:v;if(!ie)return;v&&(v.x!==ie.x||v.y!==ie.y||v.z!==ie.z)?hn.set(v.x-ie.x,v.y-ie.y,v.z-ie.z):P?hn.set(-P.x,-P.y,-P.z):hn.set(0,0,-1),hn.lengthSq()<1e-8&&hn.set(0,0,-1),ee&&ee.quaternion&&hn.applyQuaternion(Ei.copy(ee.quaternion).invert());let Me=ee&&ee.radius||2.6;hn.x/=Me*1.3,hn.y/=Me*.85,hn.z/=Me*1.6,hn.normalize(),U.value.copy(hn),Math.abs(hn.y)<.9?j.value.set(0,1,0).cross(hn).normalize():j.value.set(1,0,0).cross(hn).normalize(),W.value.copy(hn).cross(j.value),Yi=ms,gs.set(ie.x,ie.y,ie.z),Ue.visible=!0,_s(),v&&dn(v,P||null,6284287,5)}function _s(){let v=i.player,P=v&&v.radius||2.6;v&&v.position?Ue.position.copy(v.position):Ue.position.copy(gs),v&&v.quaternion&&Ue.quaternion.copy(v.quaternion),Ue.scale.set(P*1.3,P*.85,P*1.6);let ee=Yi/ms;w.value=ee*ee*1.15,K.value=(1-ee)*1.7}let vs=new WeakMap;function lc(v,P){let ee=vs.get(v);if(ee)return ee;let ie=v.position.clone();for(let Te=v.parent;Te&&Te!==P;Te=Te.parent)ie.multiply(Te.scale).applyQuaternion(Te.quaternion).add(Te.position);(!v.geometry||!v.geometry.boundingSphere)&&v.geometry&&v.geometry.computeBoundingSphere&&v.geometry.computeBoundingSphere();let Me=v.geometry&&v.geometry.boundingSphere?v.geometry.boundingSphere.radius:.5,N=.5,oe=1.4,te=2,le=v.material,q=v.geometry&&v.geometry.getAttribute?v.geometry.getAttribute("color"):null;if(le&&le.vertexColors&&q){let Te=-1;for(let be=0;be<q.count;be++){let Fe=q.getX(be),V=q.getY(be),wt=q.getZ(be),Bt=Fe+V+wt;Bt>Te&&(Te=Bt,N=Fe,oe=V,te=wt)}}else le&&le.color&&(N=le.color.r,oe=le.color.g,te=le.color.b);return ee={local:ie,sx:v.scale.x,sy:v.scale.y,sz:v.scale.z,size:Math.max(.15,Me*Math.max(v.scale.x,v.scale.y)),r:N,g:oe,b:te,ph:ai()*100,acc:ai()},vs.set(v,ee),ee}function cc(v,P){if(!v||!v.userData)return;let ee=v.userData.engines;if(!ee)return;let ie=P>0?Math.min(P,2):0,Me=i.time&&i.time.dt||1/60,N=ee.length!==void 0?ee.length:1,oe=ie>.05&&v.visible!==!1&&c.live<rn*.7,te=0;if(oe){let q=v.position,Te=q.x-Ar,be=q.y-xi,Fe=q.z-yr,V=Te*Te+be*be+Fe*Fe;V>700*700?oe=!1:te=(8+14*ie)*(V>62500?.35:1)*l}let le=!v.parent||v.parent===t||v.parent.isScene;for(let q=0;q<N;q++){let Te=ee.length!==void 0?ee[q]:ee;if(!Te||!Te.scale)continue;let be=lc(Te,v),Fe=1+.07*Math.sin(kn*41+be.ph)+.05*Math.sin(kn*67.3+be.ph*1.7),V=(.7+.35*ie)*Fe,wt=(.55+1.1*ie)*Fe;if(Te.scale.set(be.sx*V,be.sy*V,be.sz*wt),!!oe)for(be.acc+=Me*te;be.acc>=1;){be.acc-=1,le?hn.copy(be.local).multiply(v.scale).applyQuaternion(v.quaternion).add(v.position):hn.copy(be.local).applyMatrix4(v.matrixWorld),Ei.copy(v.quaternion);let Bt=2*(Ei.x*Ei.z+Ei.w*Ei.y),on=2*(Ei.y*Ei.z-Ei.w*Ei.x),xn=1-2*(Ei.x*Ei.x+Ei.y*Ei.y);vi();let pt=be.size*.3,at=_e(hn.x+Hn*pt,hn.y+Bn*pt,hn.z+Gn*pt,_t(.25,.4),be.size*_t(.6,.9),be.size*.12);if(at<0){be.acc=0;break}let Nt=4+8*ie;Tt[at]=Bt*Nt,nt[at]=on*Nt,Rt[at]=xn*Nt,bt[at]=2;let tn=.32*Math.min(1,ie);x[at]=be.r*tn,b[at]=be.g*tn,D[at]=be.b*tn}}}let Ra=0,Ii=0,Ko=0,_i=0,Di=0,jo=0;function fc(v){Ra=v>0?Math.min(1,v):0}function uc(v){let P=v>0?Math.min(1,v):0;P>=.97&&Ko<.97?Di=Math.max(Di,1):P===0&&jo>.8&&(Di=Math.max(Di,.55)),P===0?jo=0:jo=Math.max(jo,P),Ko=P}function dc(v,P){v?(pe(v),p&&De.value.setRGB(u*2,d*2,g*2)):De.value.setRGB(1.5,1.75,2.3),Di=Math.max(Di,P>0?P:1)}let Lr=0,Zo=new re,_o=new re;function Es(v){v>0&&(Lr=Math.min(1,Lr+v))}function pc(v,P){if(P&&P!==i&&(i=P),!(v>0))return;v>.1&&(v=.1),kn+=v,E();let ee=i.world;er=tr=nr=0,ee&&ee.gravityAt&&(hn.set(Ar,xi,yr),ee.gravityAt(hn,hn),er=hn.x||0,tr=hn.y||0,nr=hn.z||0),ci=er*er+tr*tr+nr*nr>.25,hc(v),mc(v),gc(v,ee),_c(v),vc(v),Ec(v),xc(v),h.glow=Le,h.smoke=ln,h.debris=Z,h.rings=Mn,h.shield=Ue.visible,h.veil=ye.visible}function hc(v){let P=er*v,ee=tr*v,ie=nr*v,Me=He,N=qe,oe=0;for(let te=Le-1;te>=0;te--){let le=Mt[te],q=Jt[le]+v;if(Jt[le]=q,q<0){le>=oe&&(oe=le+1);continue}let Te=Xt[le];if(q>=Te){c.free(le),Mt[te]=Mt[--Le];continue}le>=oe&&(oe=le+1);let be=q/Te,Fe=Tt[le],V=nt[le],wt=Rt[le],Bt=bt[le];if(Bt!==0){let an=1/(1+Bt*v);Fe*=an,V*=an,wt*=an}let on=M[le];on!==0&&(Fe+=P*on,V+=ee*on,wt+=ie*on),Tt[le]=Fe,nt[le]=V,Rt[le]=wt;let xn=Wt[le]+=(Fe+$e[le])*v,pt=vt[le]+=(V+At[le])*v,at=ht[le]+=(wt+tt[le])*v,Nt=be;if(Ie[le]===1){let an=1-be;Nt=1-an*an*an}let bn=sn[le]+(jt[le]-sn[le])*Nt,Kn=le*3,jn=Se[le];if(jn===0){let an=1-be,fi=Et[le],$n=fi===1?an:fi===2?an*an:an*an*an;N[Kn]=x[le]*$n,N[Kn+1]=b[le]*$n,N[Kn+2]=D[le]*$n}else{let an=jn===1?Ac:yc,fi=(be*(Ka-1)|0)*3,$n=x[le];N[Kn]=an[fi]*$n,N[Kn+1]=an[fi+1]*$n,N[Kn+2]=an[fi+2]*$n}let Zn=le*16,Qn=B[le];if(Qn!==0){let an=Fe*Fe+V*V+wt*wt;if(an>1e-6){let fi=Math.sqrt(an),$n=1/fi;al(Me,Zn,xn,pt,at,Fe*$n,V*$n,wt*$n,bn,bn+fi*Qn)}else Ya(Me,Zn,xn,pt,at,bn)}else Je[le]!==0?al(Me,Zn,xn,pt,at,ce[le],we[le],Ze[le],bn,bn*Je[le]):Ya(Me,Zn,xn,pt,at,bn)}Oe=oe,mr(c,Le,oe)}function mc(v){let P=R,ee=Dt,ie=0;for(let Me=ln-1;Me>=0;Me--){let N=Ut[Me],oe=Ve[N]+v;if(Ve[N]=oe,oe<0){N>=ie&&(ie=N+1);continue}let te=ut[N];if(oe>=te){n.free(N),Ut[Me]=Ut[--ln];continue}N>=ie&&(ie=N+1);let le=oe/te,q=1/(1+I[N]*v),Te=Dn[N]*q,be=F[N]*q,Fe=fe[N]*q,V=$[N];if(V!==0){let tn=.25*V*v;Te-=er*tn,be-=tr*tn,Fe-=nr*tn}Dn[N]=Te,F[N]=be,fe[N]=Fe;let wt=qn[N]+=Te*v,Bt=ti[N]+=be*v,on=li[N]+=Fe*v,xn=1-le,pt=1-xn*xn;Ya(P,N*16,wt,Bt,on,it[N]+(kt[N]-it[N])*pt);let at=N*3,Nt=Ne[N]*(le<.22?1-le/.22:0);ee[at]=Y[N]+(se[N]-Y[N])*le,ee[at+1]=me[N]*(le<.1?le*10:1)*xn*Math.sqrt(xn),ee[at+2]=Nt*Nt}nn=ie,mr(n,ln,ie)}function gc(v,P){let ee=We,ie=Qe,Me=ci&&P&&P.heightAt,N=P&&P.hazardLevel!==null&&P.hazardLevel!==void 0?P.hazardLevel:-1/0,oe=1/(1+(ci?.5:.15)*v),te=0;for(let le=Z-1;le>=0;le--){let q=Re[le],Te=Xe[q]+v;Xe[q]=Te;let be=mt[q];if(Te>=be){_.free(q),Re[le]=Re[--Z];continue}let Fe=(ae[q]+er*v)*oe,V=(A[q]+tr*v)*oe,wt=(O[q]+nr*v)*oe,Bt=Ae[q]+Fe*v,on=xe[q]+V*v,xn=Pe[q]+wt*v,pt=yt[q];if(Me){let Ds=P.heightAt(Bt,xn)+pt*.4;on<Ds&&(on=Ds,V<0&&(V=-V*.35),Fe*=.6,wt*=.6,L[q]*=.7,Ye[q]*=.7,ge[q]*=.7)}if(on<N){_.free(q),Re[le]=Re[--Z];continue}q>=te&&(te=q+1),ae[q]=Fe,A[q]=V,O[q]=wt,Ae[q]=Bt,xe[q]=on,Pe[q]=xn;let at=J[q],Nt=z[q],tn=de[q],bn=H[q],Kn=L[q]*.5*v,jn=Ye[q]*.5*v,Zn=ge[q]*.5*v,Qn=at+Kn*bn+jn*tn-Zn*Nt,an=Nt+jn*bn+Zn*at-Kn*tn,fi=tn+Zn*bn+Kn*Nt-jn*at,$n=bn-Kn*at-jn*Nt-Zn*tn,Wr=1/Math.sqrt(Qn*Qn+an*an+fi*fi+$n*$n);at=Qn*Wr,Nt=an*Wr,tn=fi*Wr,bn=$n*Wr,J[q]=at,z[q]=Nt,de[q]=tn,H[q]=bn;let Ss=Te/be,Mc=Ss>.75?(1-Ss)*4:1,Aa=pt*Mc,ya=Aa*Zt[q],wa=Aa*ot[q],Ca=Aa*rt[q],Ms=at+at,Pa=Nt+Nt,Qo=tn+tn,Ts=at*Ms,bs=at*Pa,Rs=at*Qo,As=Nt*Pa,ys=Nt*Qo,ws=tn*Qo,Cs=bn*Ms,Ps=bn*Pa,Ls=bn*Qo,ii=q*16;ee[ii]=(1-(As+ws))*ya,ee[ii+1]=(bs+Ls)*ya,ee[ii+2]=(Rs-Ps)*ya,ee[ii+3]=0,ee[ii+4]=(bs-Ls)*wa,ee[ii+5]=(1-(Ts+ws))*wa,ee[ii+6]=(ys+Cs)*wa,ee[ii+7]=0,ee[ii+8]=(Rs+Ps)*Ca,ee[ii+9]=(ys-Cs)*Ca,ee[ii+10]=(1-(Ts+As))*Ca,ee[ii+11]=0,ee[ii+12]=Bt,ee[ii+13]=on,ee[ii+14]=xn,ee[ii+15]=1;let Is=Te<1.1?1-Te/1.1:0,La=Ft[q]*Is*Is,Ia=q*3;ie[Ia]=Ct[q]+La*3.2,ie[Ia+1]=Pt[q]+La*1.15,ie[Ia+2]=Lt[q]+La*.3}Q=te,mr(_,Z,te)}function _c(v){let P=ct,ee=en,ie=0;for(let Me=Mn-1;Me>=0;Me--){let N=mn[Me],oe=kr[N]+v;if(kr[N]=oe,oe<0){N>=ie&&(ie=N+1);continue}let te=po[N];if(oe>=te){y.free(N),mn[Me]=mn[--Mn];continue}N>=ie&&(ie=N+1);let le=oe/te,q=1-le,Te=1-q*q*q,be=Vr[N]+(Yo[N]-Vr[N])*Te,Fe=N*16;P[Fe]=dr[N]*be,P[Fe+1]=pr[N]*be,P[Fe+2]=Ji[N]*be,P[Fe+3]=0,P[Fe+4]=Tr[N]*be,P[Fe+5]=qi[N]*be,P[Fe+6]=br[N]*be,P[Fe+7]=0,P[Fe+8]=Rr[N]*be,P[Fe+9]=hr[N]*be,P[Fe+10]=uo[N]*be,P[Fe+11]=0,P[Fe+12]=Li[N],P[Fe+13]=Nn[N],P[Fe+14]=Xi[N],P[Fe+15]=1;let V=q*q,wt=N*3;ee[wt]=ho[N]*V,ee[wt+1]=mo[N]*V,ee[wt+2]=go[N]*V}On=ie,mr(y,Mn,ie)}function mr(v,P,ee){let ie=v.mesh;ie.count=Math.max(1,ee),ie.visible=P>0,P>0&&(v.dirtyM=!0,v.dirtyC=!0),v.dirtyM&&sl(ie.instanceMatrix,ee,16),v.dirtyC&&sl(ie.instanceColor,ee,3),v.commit()}function vc(v){if(Yi<=0){Ue.visible=!1;return}if(Yi-=v,Yi<=0){Yi=0,Ue.visible=!1,w.value=0;return}_s()}function Ec(v){let P=1-Math.exp(-v*10);Ii+=(Ra-Ii)*P,Ii<.002&&Ra===0&&(Ii=0),_i+=(Ko-_i)*P,_i<.002&&Ko===0&&(_i=0),Di*=Math.exp(-v*3.2),Di<.004&&(Di=0);let ee=Ii>0||_i>0||Di>0;if(ye.visible=ee,!ee){lt.value=0,je.value=0;return}xt.value=kn,Ke.value=Ii,Ce.value=_i,Gt.value=Di,Ot.value=.82+.12*Math.sin(kn*37)*Math.sin(kn*23.7)+.1*ai(),lt.value+=v*(70+150*Ii)/63,je.value+=v*(30+1900*_i*_i)/430,St.value=3+9*Ii,gt.value=.05+.05*Ii,he.value=1.5+110*_i*_i,X.value=.035+.1*_i}function xc(v){Lr=Math.max(0,Lr-v*1.25);let P=Math.max(Ii*.34,_i*_i*.26),ee=Math.max(Lr,P),ie=ee*ee;if(ie<=0){Zo.set(0,0,0),_o.set(0,0,0),vo.shakeRoll=0;return}let Me=Math.sin(kn*23.1+.3)*.6+Math.sin(kn*37.7+1.9)*.4,N=Math.sin(kn*26.3+4.1)*.6+Math.sin(kn*41.9+.7)*.4,oe=Math.sin(kn*21.7+2.6)*.6+Math.sin(kn*33.1+5.3)*.4,te=Math.sin(kn*19.3+3.3)*.6+Math.sin(kn*29.9+1.1)*.4,le=Math.sin(kn*24.9+5.9)*.6+Math.sin(kn*35.3+2.2)*.4;Zo.set(Me*.7*ie,N*.7*ie,oe*.7*ie),_o.set(te*.035*ie,le*.035*ie,Me*.07*ie),vo.shakeRoll=_o.z}function xs(){for(let v=0;v<Le;v++)c.free(Mt[v]);for(let v=0;v<ln;v++)n.free(Ut[v]);for(let v=0;v<Z;v++)_.free(Re[v]);for(let v=0;v<Mn;v++)y.free(mn[v]);Le=ln=Z=Mn=0,Oe=nn=Q=On=0,mr(c,0,0),mr(n,0,0),mr(_,0,0),mr(y,0,0),Yi=0,Ue.visible=!1,w.value=0,Lr=0,Zo.set(0,0,0),_o.set(0,0,0),vo.shakeRoll=0,h.glow=h.smoke=h.debris=h.rings=0,h.shield=!1}function Sc(){xs(),c.dispose(),n.dispose(),_.dispose(),y.dispose(),s.remove(Ue),r.remove(ye),t.remove(s),Ue.geometry.dispose(),ye.geometry.dispose(),f.dispose(),a.dispose(),m.dispose(),S.dispose(),o.dispose(),ve.dispose(),Ee.dispose(),et.dispose()}let vo={explosion:zt,sparks:dn,muzzle:Tn,smoke:qt,debris:Yn,shockwave:gi,shieldHit:sc,engineGlow:cc,reentry:fc,hyperspace:uc,flash:dc,shake:Es,shakeOffset:Zo,shakeRoll:0,shakeRot:_o,update:pc,clear:xs,dispose:Sc,autoShake:!0,counts:h,get live(){return Le+ln+Z+Mn},get trauma(){return Lr},get reentryLevel(){return Ii},get hyperspaceLevel(){return _i},_meshes:[c.mesh,n.mesh,_.mesh,y.mesh,Ue,ye]};return vo}var Dc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nc=`#ifdef USE_ALPHAHASH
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
#endif`,Uc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bc=`#ifdef USE_AOMAP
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
#endif`,Gc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kc=`#ifdef USE_BATCHING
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
#endif`,Vc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qc=`#ifdef USE_IRIDESCENCE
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
#endif`,Yc=`#ifdef USE_BUMPMAP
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
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,Lf=`uniform sampler2D dfgLUT;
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
}`,If=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nu=`#ifdef USE_NORMALMAP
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
#endif`,iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ru=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,au=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vu=`float getShadowMask() {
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
}`,Eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xu=`#ifdef USE_SKINNING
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
#endif`,Su=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mu=`#ifdef USE_SKINNING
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
#endif`,Tu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ru=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Au=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yu=`#ifdef USE_TRANSMISSION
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
#endif`,wu=`#ifdef USE_TRANSMISSION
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nu=`uniform sampler2D t2D;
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fu=`uniform float backgroundBlurriness;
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`#include <common>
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
}`,Gu=`#if DEPTH_PACKING == 3200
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
}`,ku=`#define DISTANCE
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
}`,Vu=`#define DISTANCE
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
}`,zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`uniform float scale;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,Ku=`uniform vec3 diffuse;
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
}`,ju=`#define LAMBERT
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
}`,Zu=`#define LAMBERT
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
}`,Qu=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,Ju=`#define NORMAL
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
}`,ed=`#define NORMAL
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
}`,td=`#define PHONG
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
}`,nd=`#define PHONG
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
}`,id=`#define STANDARD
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
}`,rd=`#define STANDARD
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
}`,od=`#define TOON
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
}`,ad=`#define TOON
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
}`,sd=`uniform float size;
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
}`,ld=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,fd=`uniform vec3 color;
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
}`,ud=`uniform float rotation;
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
}`,dd=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Dc,alphahash_pars_fragment:Nc,alphamap_fragment:Uc,alphamap_pars_fragment:Fc,alphatest_fragment:Oc,alphatest_pars_fragment:Hc,aomap_fragment:Bc,aomap_pars_fragment:Gc,batching_pars_vertex:kc,batching_vertex:Vc,begin_vertex:zc,beginnormal_vertex:Wc,bsdfs:Xc,iridescence_fragment:qc,bumpmap_pars_fragment:Yc,clipping_planes_fragment:Kc,clipping_planes_pars_fragment:jc,clipping_planes_pars_vertex:Zc,clipping_planes_vertex:Qc,color_fragment:$c,color_pars_fragment:Jc,color_pars_vertex:ef,color_vertex:tf,common:nf,defaultnormal_vertex:rf,displacementmap_pars_vertex:of,displacementmap_vertex:af,emissivemap_fragment:sf,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:ff,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:pf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Rf,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:_f,fog_fragment:vf,fog_pars_fragment:Ef,gradientmap_pars_fragment:xf,lightmap_pars_fragment:Sf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:Tf,lights_pars_begin:bf,lights_toon_fragment:Af,lights_toon_pars_fragment:yf,lights_phong_fragment:wf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Pf,lights_physical_pars_fragment:Lf,lights_fragment_begin:If,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Bf,map_fragment:Gf,map_pars_fragment:kf,map_particle_fragment:Vf,map_particle_pars_fragment:zf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:Kf,morphtarget_pars_vertex:jf,morphtarget_vertex:Zf,normal_fragment_begin:Qf,normal_fragment_maps:$f,normal_pars_fragment:Jf,normal_pars_vertex:eu,normal_vertex:tu,normalmap_pars_fragment:nu,clearcoat_normal_fragment_begin:iu,clearcoat_normal_fragment_maps:ru,clearcoat_pars_fragment:ou,iridescence_pars_fragment:au,opaque_fragment:su,packing:lu,premultiplied_alpha_fragment:cu,project_vertex:fu,dithering_fragment:uu,dithering_pars_fragment:du,roughnessmap_fragment:pu,roughnessmap_pars_fragment:hu,shadowmap_pars_fragment:mu,shadowmap_pars_vertex:gu,shadowmap_vertex:_u,shadowmask_pars_fragment:vu,skinbase_vertex:Eu,skinning_pars_vertex:xu,skinning_vertex:Su,skinnormal_vertex:Mu,specularmap_fragment:Tu,specularmap_pars_fragment:bu,tonemapping_fragment:Ru,tonemapping_pars_fragment:Au,transmission_fragment:yu,transmission_pars_fragment:wu,uv_pars_fragment:Cu,uv_pars_vertex:Pu,uv_vertex:Lu,worldpos_vertex:Iu,background_vert:Du,background_frag:Nu,backgroundCube_vert:Uu,backgroundCube_frag:Fu,cube_vert:Ou,cube_frag:Hu,depth_vert:Bu,depth_frag:Gu,distance_vert:ku,distance_frag:Vu,equirect_vert:zu,equirect_frag:Wu,linedashed_vert:Xu,linedashed_frag:qu,meshbasic_vert:Yu,meshbasic_frag:Ku,meshlambert_vert:ju,meshlambert_frag:Zu,meshmatcap_vert:Qu,meshmatcap_frag:$u,meshnormal_vert:Ju,meshnormal_frag:ed,meshphong_vert:td,meshphong_frag:nd,meshphysical_vert:id,meshphysical_frag:rd,meshtoon_vert:od,meshtoon_frag:ad,points_vert:sd,points_frag:ld,shadow_vert:cd,shadow_frag:fd,sprite_vert:ud,sprite_frag:dd},ke={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ki(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ki(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},cl={basic:{uniforms:ui([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ui([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ui([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ui([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ui([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new st(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ui([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ui([ke.points,ke.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ui([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ui([ke.common,ke.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ui([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ui([ke.sprite,ke.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:ui([ke.common,ke.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:ui([ke.lights,ke.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};cl.physical={uniforms:ui([cl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ki(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ki},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ki},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var pd=new Yt;pd.set(-1,0,0,0,1,0,0,0,1);var Fg={[Ua]:"LINEAR_TONE_MAPPING",[Fa]:"REINHARD_TONE_MAPPING",[Oa]:"CINEON_TONE_MAPPING",[Ha]:"ACES_FILMIC_TONE_MAPPING",[Ga]:"AGX_TONE_MAPPING",[ka]:"NEUTRAL_TONE_MAPPING",[Ba]:"CUSTOM_TONE_MAPPING"};var Og=new Float32Array(16),Hg=new Float32Array(9),Bg=new Float32Array(4);var Gg={[Ua]:"Linear",[Fa]:"Reinhard",[Oa]:"Cineon",[Ha]:"ACESFilmic",[Ga]:"AgX",[ka]:"Neutral",[Ba]:"Custom"};var kg={[Ns]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};var Vg={[Bs]:"ENVMAP_MODE_REFRACTION"};var zg={[Fs]:"ENVMAP_BLENDING_MULTIPLY",[Os]:"ENVMAP_BLENDING_MIX",[Hs]:"ENVMAP_BLENDING_ADD"};var hd=new Yt;hd.set(-1,0,0,0,1,0,0,0,1);var Wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Xn(i,t=!1){let r=i[0].index!==null,l=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),f={},a={},c=i[0].morphTargetsRelative,m=new ir;m.morphTargetsRelative=c;let n=0;for(let S=0;S<i.length;++S){let _=i[S],o=0,y=0;if(r!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let w in _.attributes){if(!l.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;f[w]===void 0&&(f[w]=[]),f[w].push(_.attributes[w]),o++}if(o!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let w in _.morphAttributes){if(!s.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[w].length!==i[0].morphAttributes[w].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+'. All geometries must have the same number of morph targets for the "'+w+'" morph attribute.'),null;a[w]===void 0&&(a[w]=[]),a[w].push(_.morphAttributes[w]),y++}if(y!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+". Make sure all geometries have the same number of morph attributes."),null;if(t){let w;if(r)w=_.index.count;else if(_.attributes.position!==void 0)w=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+S+". The geometry must have either an index or a position attribute"),null;m.addGroup(n,w,S),n+=w}}if(r){let S=0,_=[];for(let o=0;o<i.length;++o){let y=i[o].index;for(let w=0;w<y.count;++w)_.push(y.getX(w)+S);S+=i[o].attributes.position.count}m.setIndex(_)}for(let S in f){let _=fl(f[S]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+S+" attribute."),null;m.setAttribute(S,_)}for(let S in a){let _=a[S][0].length;if(_!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[S]=[];for(let o=0;o<_;++o){let y=[];for(let K=0;K<a[S].length;++K)y.push(a[S][K][o]);let w=fl(y);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+S+" morphAttribute."),null;m.morphAttributes[S].push(w)}}}return m}function fl(i){let t,r,l,s=-1,f=0;for(let n=0;n<i.length;++n){let S=i[n];if(t===void 0&&(t=S.array.constructor),t!==S.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=S.itemSize),r!==S.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(l===void 0&&(l=S.normalized),l!==S.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=S.gpuType),s!==S.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=S.count*r}let a=new t(f),c=new Ti(a,r,l),m=0;for(let n=0;n<i.length;++n){let S=i[n];if(S.isInterleavedBufferAttribute){let _=m/r;for(let o=0,y=S.count;o<y;o++)for(let w=0;w<r;w++){let K=S.getComponent(o,w);c.setComponent(o+_,w,K)}}else a.set(S.array,m);m+=S.count*r}return s!==void 0&&(c.gpuType=s),c}var Cn=300,Pn=40,ja=64,md=14,gd=2.4,_d=.12,vd=.25,Ed=Math.cos(40*Math.PI/180),xd=.065,Sd=1400*1400,Md=1.6,Td=1.7,bd=.5;function Vi(i,t,r,l){let s=i.index?i.toNonIndexed():i;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,a=new Float32Array(f*3);for(let c=0;c<f;c++)a[c*3]=t,a[c*3+1]=r,a[c*3+2]=l;return s.setAttribute("color",new Ti(a,3)),s}function ul(i,t,r,l){let s=i.attributes.position,f=i.attributes.color;for(let a=0;a<s.count;a++){let c=Math.pow(1-Kt((s.getZ(a)-t)/(r-t),0,1),l);f.setXYZ(a,f.getX(a)*c,f.getY(a)*c,f.getZ(a)*c)}return i}var sr=(i,t)=>new Ki(i,t);function Rd(){let i=new Mo([sr(0,-.5),sr(.075,-.3),sr(.11,.25),sr(.06,.44),sr(0,.5)],6);i.rotateX(Math.PI/2);let t=new Mo([sr(0,-.62),sr(.22,-.2),sr(.3,.2),sr(0,.64)],6);return t.rotateX(Math.PI/2),Xn([Vi(i,1.45,1.45,1.45),Vi(t,.3,.3,.3)])}function Ad(){let i=[],t=new Un(.15,.15,1.5,8);t.rotateX(Math.PI/2),i.push(Vi(t,.86,.88,.92));let r=new wi(.15,.46,8);r.rotateX(-Math.PI/2),r.translate(0,0,-.98),i.push(Vi(r,.95,.35,.12));let l=new Un(.162,.162,.16,8);l.rotateX(Math.PI/2),l.translate(0,0,-.4),i.push(Vi(l,.95,.35,.12));let s=new Zi(.62,.035,.34);s.translate(0,0,.58);let f=new Zi(.035,.62,.34);f.translate(0,0,.58),i.push(Vi(s,.4,.42,.46),Vi(f,.4,.42,.46));let a=new Un(.15,.11,.14,8);return a.rotateX(Math.PI/2),a.translate(0,0,.82),i.push(Vi(a,.2,.2,.22)),Xn(i)}function yd(){let i=new wi(.34,1,8,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new wi(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let r=new Oi(.3,0);return r.translate(0,0,.04),Xn([ul(Vi(i,.55,.55,.55),0,1,1.4),ul(Vi(t,1.3,1.3,1.3),0,.7,1.1),Vi(r,1.1,1.1,1.1)])}function i_(i){let t=i.scene,r={vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,fog:!1},l=new oi(Rd(),new ji(r),Cn,{colors:!0,parent:t,name:"bolts"}),s=new oi(Ad(),new To({vertexColors:!0,metalness:.35,roughness:.45}),Pn,{colors:!0,parent:t,name:"missiles"}),f=new ji(Object.assign({side:Si},r)),a=new oi(yd(),f,Pn,{colors:!0,parent:t,name:"missileTails"}),c=new Float64Array(Cn*3),m=new Float64Array(Cn*3),n=new Float64Array(Cn*3),S=new Float64Array(Cn*3),_=new Float64Array(Cn*4),o=new Float64Array(Cn),y=new Float64Array(Cn),w=new Float64Array(Cn),K=new Float64Array(Cn),U=new Float64Array(Cn),j=new Float64Array(Cn),W=new Float64Array(Cn),ne=new Float64Array(Cn),ve=new Uint8Array(Cn),et=new Uint8Array(Cn),Ue=new Uint8Array(Cn),Ke=new Int32Array(Cn),Ce=0,Gt=new Array(Cn).fill(null),xt=new Array(Cn).fill(null),Ot=new Int32Array(Cn),lt=0,je=new Float64Array(Pn*3),St=new Float64Array(Pn*3),he=new Float64Array(Pn*3),gt=new Float64Array(Pn),X=new Float64Array(Pn),ue=new Float64Array(Pn),De=new Float64Array(Pn),Ee=new Float64Array(Pn),ye=new Float64Array(Pn),C=new Float64Array(Pn),He=new Float64Array(Pn),qe=new Float64Array(Pn),Mt=new Float64Array(Pn),Le=new Int32Array(Pn),Oe=new Uint8Array(Pn),Wt=new Uint8Array(Pn),vt=new Array(Pn).fill(null),ht=new Array(Pn).fill(null),Tt=new Int32Array(Pn),nt=0,Rt=0,$e=new re,At=new re,tt=new re,Jt=new re,Xt=new re,sn=new re,jt=new re,bt=new re,M=new yn,x={x:0,y:0,z:0},b={x:0,y:0,z:0},D={x:0,y:0,z:0},B={dist:0,point:new re,normal:new re,ref:null},ce=new re,we=new re(0,0,1),Ze=new re(0,0,-1),Je=new Array(ja).fill(null),Se=new Float64Array(ja),Ie={},Et=new st(.35,2.4,3.2),R=new st(3.4,.55,.45),Dt=[new st(.7,2.3,3),new st(1.7,1.6,3.6),new st(3,1,.45)],Ut=new st(3.2,1.6,.6),ln=new st(3.3,.8,.4),nn=new st(3.1,1.9,.85),qn=new st(3.4,.65,.35),ti=new st(1,1,1),li=new st(1,.55,.5),Dn=0,F=0,fe=0;function Ve(Z,Q,Ae,xe){let Pe=Q.x-Z.x,ae=Q.y-Z.y,A=Q.z-Z.z,O=Math.sqrt(Pe*Pe+ae*ae+A*A);if(O<1e-9)return 0;let J=Ae.x-Z.x,z=Ae.y-Z.y,de=Ae.z-Z.z,H=(J*Pe+z*ae+de*A)/O,L=J*J+z*z+de*de-xe*xe;if(L<=0)return 0;let Ye=H*H-L,ge=Ye>0?H-Math.sqrt(Ye):H;return ge<0?0:ge>O?O:ge}function ut(Z,Q,Ae,xe,Pe,ae,A,O){let J=Z*xe+Q*Pe+Ae*ae,z=Math.cos(A);if(J>=z)return O.set(xe,Pe,ae);let de=xe-Z*J,H=Pe-Q*J,L=ae-Ae*J,Ye=Math.sqrt(de*de+H*H+L*L);Ye<1e-6&&(Math.abs(Q)<.9?(de=-Ae,H=0,L=Z):(de=0,H=Ae,L=-Q),Ye=Math.sqrt(de*de+H*H+L*L)||1);let ge=Math.sin(A);return O.set(Z*z+de/Ye*ge,Q*z+H/Ye*ge,Ae*z+L/Ye*ge)}function it(Z){let Q=Z*3,Ae=Z*4,xe=Math.min(U[Z],j[Z]*y[Z]+.9),Pe=.5*xe/(j[Z]||1);$e.set(c[Q]-S[Q]*Pe,c[Q+1]-S[Q+1]*Pe,c[Q+2]-S[Q+2]*Pe),M.set(_[Ae],_[Ae+1],_[Ae+2],_[Ae+3]),Jt.set(K[Z],K[Z],xe),l.setTransform(Z,$e,M,Jt)}function kt(Z,Q,Ae,xe){tt.set(Q,Ae,xe),M.setFromUnitVectors(we,tt);let Pe=Z*4;_[Pe]=M.x,_[Pe+1]=M.y,_[Pe+2]=M.z,_[Pe+3]=M.w}function I(Z){let Q=Ot[Z];if(l.free(Q),Gt[Q]=null,xt[Q]=null,ve[Q]===0&&W[Q]>0){for(let Ae=0;Ae<Ce;Ae++)if(Ke[Ae]===Q){Ke[Ae]=Ke[--Ce];break}}Ue[Q]=0,W[Q]=0,Ot[Z]=Ot[--lt]}function $(Z){let Q=Z*3;tt.set(he[Q],he[Q+1],he[Q+2]),M.setFromUnitVectors(Ze,tt),$e.set(je[Q],je[Q+1],je[Q+2]),s.setTransform(Z,$e,M,1);let Ae=.85+.3*Math.abs(Math.sin(ye[Z]*61+Z*1.7)),xe=(1.6+1.6*Kt(gt[Z]/300,0,1))*Ae;$e.set(je[Q]-he[Q]*.9,je[Q+1]-he[Q+1]*.9,je[Q+2]-he[Q+2]*.9),Jt.set(1,1,xe),a.setTransform(Le[Z],$e,M,Jt)}function Y(Z){let Q=Tt[Z];s.free(Q),a.free(Le[Q]),vt[Q]=null,ht[Q]=null,Tt[Z]=Tt[--nt]}function se(Z,Q,Ae,xe){if(!Q||!Ae)return-1;xe=xe||Ie;let Pe=Z==="player",ae=l.alloc();if(ae<0){let L=-1,Ye=1/0;for(let ge=0;ge<lt;ge++){let Xe=Ot[ge];o[Xe]<Ye&&(Ye=o[Xe],L=Xe)}if(L<0)return-1;if(ae=L,ve[ae]===0&&W[ae]>0){for(let ge=0;ge<Ce;ge++)if(Ke[ge]===ae){Ke[ge]=Ke[--Ce];break}}}else Ot[lt++]=ae;let A=Ae.x,O=Ae.y,J=Ae.z,z=Math.sqrt(A*A+O*O+J*J);z<1e-9?(A=0,O=0,J=-1):(A/=z,O/=z,J/=z);let de=xe.speed>0?xe.speed:Pe?450:280,H=ae*3;return c[H]=m[H]=n[H]=Q.x,c[H+1]=m[H+1]=n[H+1]=Q.y,c[H+2]=m[H+2]=n[H+2]=Q.z,S[H]=A*de,S[H+1]=O*de,S[H+2]=J*de,j[ae]=de,o[ae]=xe.life>0?xe.life:Pe?1.7:2.6,y[ae]=0,ne[ae]=0,w[ae]=xe.damage!=null?xe.damage:Pe?10:8,K[ae]=xe.size>0?xe.size:1,U[ae]=Kt(de*.011,1.4,6.5)*(.7+.3*K[ae]),W[ae]=xe.homing>0?Math.min(1,xe.homing):0,xt[ae]=W[ae]>0&&xe.target?xe.target:null,Gt[ae]=Z||null,ve[ae]=Pe?1:0,et[ae]=Pe?K[ae]>1.2?1:0:2,Ue[ae]=0,!Pe&&W[ae]>0&&(Ke[Ce++]=ae),l.setColor(ae,xe.color||(Pe?Et:R)),ae>=l.mesh.count&&(l.mesh.count=ae+1),kt(ae,A,O,J),it(ae),ae}function me(Z,Q,Ae,xe,Pe){if(!Q||!Ae)return-1;Pe=Pe||Ie;let ae=s.alloc();if(ae<0)return-1;let A=a.alloc();if(A<0)return s.free(ae),-1;let O=Z==="player",J=Ae.x,z=Ae.y,de=Ae.z,H=Math.sqrt(J*J+z*z+de*de);H<1e-9?(J=0,z=0,de=-1):(J/=H,z/=H,de/=H);let L=ae*3;return je[L]=St[L]=Q.x,je[L+1]=St[L+1]=Q.y,je[L+2]=St[L+2]=Q.z,he[L]=J,he[L+1]=z,he[L+2]=de,gt[ae]=Pe.speed>0?Pe.speed:O?120:90,X[ae]=Pe.maxSpeed>0?Pe.maxSpeed:O?330:230,ue[ae]=Pe.accel>0?Pe.accel:280,De[ae]=Pe.turnRate>0?Pe.turnRate:O?3.3:1.9,Ee[ae]=Pe.life>0?Pe.life:O?4.5:6,C[ae]=Pe.damage!=null?Pe.damage:O?60:22,He[ae]=Pe.splash>0?Pe.splash:O?16:10,ye[ae]=0,qe[ae]=0,Mt[ae]=0,vt[ae]=Z||null,ht[ae]=xe&&xe.position?xe:null,Wt[ae]=ht[ae]?1:0,Oe[ae]=O?1:0,Le[ae]=A,s.setColor(ae,O?ti:li),a.setColor(A,Pe.color||(O?nn:qn)),Tt[nt++]=ae,ae>=s.mesh.count&&(s.mesh.count=ae+1),A>=a.mesh.count&&(a.mesh.count=A+1),$(ae),i.audio&&i.audio.play("missile"),ae}function Ne(Z,Q,Ae,xe,Pe,ae,A){let O=A.world,J=A.fx,z=A.enemies,de=A.player,H=C[Z],L=He[Z],Ye=Oe[Z]===1;if(bt.set(Q,Ae,xe),J&&J.explosion&&J.explosion(bt,Ye?1.15:1,Ye?Ut:ln),F<=0&&A.audio&&(A.audio.play("explosionS"),F=.05),Ye){ae!=null&&O&&O.hitObstacle&&O.hitObstacle(ae,H,bt);let ge=z&&z.list,Xe=0;if(ge)for(let mt=0;mt<ge.length&&Xe<ja;mt++){let yt=ge[mt];if(!yt||yt.alive===!1||!yt.position)continue;if(yt===Pe){Je[Xe]=yt,Se[Xe++]=H;continue}let Zt=yt.position.x-Q,ot=yt.position.y-Ae,rt=yt.position.z-xe,Ct=Math.sqrt(Zt*Zt+ot*ot+rt*rt)-(yt.radius||2);Ct<L&&(Je[Xe]=yt,Se[Xe++]=H*.6*(1-Math.max(0,Ct)/L))}for(let mt=0;mt<Xe;mt++)z.damage&&z.damage(Je[mt],Se[mt],bt,"player"),Je[mt]=null}else if(de&&de.alive!==!1&&de.position&&de.damage)if(Pe===de)de.damage(H,bt,vt[Z]);else{let ge=de.position.x-Q,Xe=de.position.y-Ae,mt=de.position.z-xe,yt=Math.sqrt(ge*ge+Xe*Xe+mt*mt)-(de.radius||2.6);yt<L&&de.damage(H*.6*(1-Math.max(0,yt)/L),bt,vt[Z])}}function We(Z,Q){if(Q=Q||i,!(Z>0))return;fe++,Dn-=Z,F-=Z;let Ae=Q.world,xe=Q.player,Pe=Q.enemies,ae=Q.fx,A=Pe&&Pe.list,O=!!(Ae&&Ae.raycast),J=!!(xe&&xe.alive!==!1&&xe.position),z=Q.camera?Q.camera.position:null;for(let de=0;de<lt;){let H=Ot[de],L=H*3;if(Ue[H]){I(de);continue}if(o[H]-=Z,y[H]+=Z,W[H]>0){let ot=xt[H];if(ot&&ot.alive!==!1&&ot.position){let rt=j[H],Ct=S[L]/rt,Pt=S[L+1]/rt,Lt=S[L+2]/rt,Ft=ot.position.x-c[L],ct=ot.position.y-c[L+1],en=ot.position.z-c[L+2],mn=Math.sqrt(Ft*Ft+ct*ct+en*en);mn>.001&&(Ft/=mn,ct/=mn,en/=mn,Ct*Ft+Pt*ct+Lt*en<.2?xt[H]=null:(ut(Ct,Pt,Lt,Ft,ct,en,W[H]*gd*Z,tt),S[L]=tt.x*rt,S[L+1]=tt.y*rt,S[L+2]=tt.z*rt,kt(H,tt.x,tt.y,tt.z)))}else xt[H]=null}m[L]=c[L],m[L+1]=c[L+1],m[L+2]=c[L+2],c[L]+=S[L]*Z,c[L+1]+=S[L+1]*Z,c[L+2]+=S[L+2]*Z,ne[H]+=j[H]*Z,x.x=m[L],x.y=m[L+1],x.z=m[L+2],b.x=c[L],b.y=c[L+1],b.z=c[L+2];let Ye=.35*K[H],ge=0,Xe=1/0,mt=null,yt=-1;if(ve[H]===1){if(A)for(let ot=0;ot<A.length;ot++){let rt=A[ot];if(!rt||rt.alive===!1||!rt.position)continue;let Ct=(rt.radius||2)+Ye;if(Ur(x,b,rt.position)<=Ct*Ct){let Pt=Ve(x,b,rt.position,Ct);Pt<Xe&&(Xe=Pt,mt=rt,ge=1)}}for(let ot=0;ot<nt;ot++){let rt=Tt[ot];if(Oe[rt]===1)continue;D.x=je[rt*3],D.y=je[rt*3+1],D.z=je[rt*3+2];let Ct=Td+Ye;if(Ur(x,b,D)<=Ct*Ct){let Pt=Ve(x,b,D,Ct);Pt<Xe&&(Xe=Pt,yt=rt,mt=null,ge=4)}}for(let ot=0;ot<Ce;ot++){let rt=Ke[ot];if(Ue[rt])continue;D.x=c[rt*3],D.y=c[rt*3+1],D.z=c[rt*3+2];let Ct=K[rt]*bd+Ye;if(Ur(x,b,D)<=Ct*Ct){let Pt=Ve(x,b,D,Ct);Pt<Xe&&(Xe=Pt,yt=rt,mt=null,ge=5)}}}else if(J){let ot=(xe.radius||2.6)+Ye;Ur(x,b,xe.position)<=ot*ot&&(Xe=Ve(x,b,xe.position,ot),ge=2)}let Zt=o[H]<=0;if(O&&(ge!==0||Zt||ne[H]>=md)){let ot=n[L],rt=n[L+1],Ct=n[L+2],Pt=b.x-ot,Lt=b.y-rt,Ft=b.z-Ct,ct=Math.sqrt(Pt*Pt+Lt*Lt+Ft*Ft);if(ct>1e-6&&(At.set(ot,rt,Ct),tt.set(Pt/ct,Lt/ct,Ft/ct),B.ref=null,Ae.raycast(At,tt,ct,B))){let en=!0;if(ge!==0){let mn=j[H]*Z||1,Mn=x.x+(b.x-x.x)*Xe/mn-ot,On=x.y+(b.y-x.y)*Xe/mn-rt,Li=x.z+(b.z-x.z)*Xe/mn-Ct;en=B.dist*B.dist<Mn*Mn+On*On+Li*Li}en&&(ge=3)}n[L]=b.x,n[L+1]=b.y,n[L+2]=b.z,ne[H]=0}if(ge!==0){let ot=Dt[et[H]];if(ge===3)ve[H]===1&&B.ref!=null&&Ae.hitObstacle&&Ae.hitObstacle(B.ref,w[H],B.point),ae&&ae.sparks&&ae.sparks(B.point,B.normal,ot,4);else{let rt=Math.sqrt((b.x-x.x)**2+(b.y-x.y)**2+(b.z-x.z)**2)||1,Ct=Xe/rt;if(sn.set(x.x+(b.x-x.x)*Ct,x.y+(b.y-x.y)*Ct,x.z+(b.z-x.z)*Ct),ge===1)Xt.subVectors(sn,mt.position),Xt.lengthSq()<1e-8&&Xt.set(-S[L],-S[L+1],-S[L+2]),Xt.normalize(),Pe.damage&&Pe.damage(mt,w[H],sn,"player"),ae&&ae.sparks&&ae.sparks(sn,Xt,ot,5),Dn<=0&&Q.audio&&(Q.audio.play("hit"),Dn=.06);else if(ge===2){let Pt=Gt[H];Pt&&Pt.position?At.copy(Pt.position):At.set(b.x-S[L]*.5,b.y-S[L+1]*.5,b.z-S[L+2]*.5),xe.damage&&xe.damage(w[H],At,Pt)}else if(ge===5)Ue[yt]=1,l.hide(yt),bt.set(c[yt*3],c[yt*3+1],c[yt*3+2]),ae&&ae.sparks&&ae.sparks(bt,null,Dt[2],10),Dn<=0&&Q.audio&&(Q.audio.play("hit"),Dn=.06);else if(ge===4){for(let Pt=0;Pt<nt;Pt++)if(Tt[Pt]===yt){ae&&ae.explosion&&(bt.set(je[yt*3],je[yt*3+1],je[yt*3+2]),ae.explosion(bt,.6,ln)),F<=0&&Q.audio&&(Q.audio.play("explosionS"),F=.05),Y(Pt);break}}}I(de);continue}if(Zt){I(de);continue}it(H),de++}Rt=0;for(let de=0;de<nt;){let H=Tt[de],L=H*3,Ye=Oe[H]===1;ye[H]+=Z,Ee[H]-=Z;let ge=ht[H];if(ge&&(ge.alive===!1||!ge.position)&&(ge=ht[H]=null),!ge&&Wt[H]&&(Mt[H]-=Z,Mt[H]<=0)){if(Mt[H]=vd,Ye){if(Pe&&Pe.nearestInCone){At.set(je[L],je[L+1],je[L+2]),tt.set(he[L],he[L+1],he[L+2]);let Lt=Pe.nearestInCone(At,tt,Ed,900);ge=Lt&&Lt.alive!==!1?Lt:null}}else J&&(ge=xe);ht[H]=ge}if(ge&&!Ye&&ge===xe&&Rt++,ge&&ye[H]>_d){At.set(je[L],je[L+1],je[L+2]),la(At,ge.position,ge.velocity||ce,Math.max(60,gt[H]),jt);let Lt=jt.x-At.x,Ft=jt.y-At.y,ct=jt.z-At.z,en=Math.sqrt(Lt*Lt+Ft*Ft+ct*ct);if(en>.001){Lt/=en,Ft/=en,ct/=en,ut(he[L],he[L+1],he[L+2],Lt,Ft,ct,De[H]*Z,tt);let mn=Math.sqrt(tt.x*tt.x+tt.y*tt.y+tt.z*tt.z)||1;he[L]=tt.x/mn,he[L+1]=tt.y/mn,he[L+2]=tt.z/mn}}gt[H]=Math.min(X[H],gt[H]+ue[H]*Z);let Xe=gt[H]*Z;St[L]=je[L],St[L+1]=je[L+1],St[L+2]=je[L+2],je[L]+=he[L]*Xe,je[L+1]+=he[L+1]*Xe,je[L+2]+=he[L+2]*Xe,x.x=St[L],x.y=St[L+1],x.z=St[L+2],b.x=je[L],b.y=je[L+1],b.z=je[L+2];let mt=!1,yt=null,Zt=1/0,ot=null;if(Ye){if(A)for(let Lt=0;Lt<A.length;Lt++){let Ft=A[Lt];if(!Ft||Ft.alive===!1||!Ft.position)continue;let ct=(Ft.radius||2)+Md;if(Ur(x,b,Ft.position)<=ct*ct){let en=Ve(x,b,Ft.position,ct);en<Zt&&(Zt=en,yt=Ft,mt=!0)}}}else if(J){let Lt=(xe.radius||2.6)+1.2;Ur(x,b,xe.position)<=Lt*Lt&&(Zt=Ve(x,b,xe.position,Lt),yt=xe,mt=!0)}let rt=0,Ct=0,Pt=0;if(mt){let Lt=Xe>1e-9?Zt/Xe:0;rt=x.x+(b.x-x.x)*Lt,Ct=x.y+(b.y-x.y)*Lt,Pt=x.z+(b.z-x.z)*Lt}if(O&&Xe>1e-6&&(At.set(x.x,x.y,x.z),tt.set(he[L],he[L+1],he[L+2]),B.ref=null,Ae.raycast(At,tt,Xe+.6,B)&&(!mt||B.dist<Zt)&&(mt=!0,yt=null,ot=B.ref,rt=B.point.x,Ct=B.point.y,Pt=B.point.z)),!mt&&Ee[H]<=0&&(mt=!0,rt=b.x,Ct=b.y,Pt=b.z),mt){Ne(H,rt,Ct,Pt,yt,ot,Q),Y(de);continue}if(qe[H]-=Z,qe[H]<=0&&(qe[H]=xd,ae&&ae.smoke)){let Lt=!0;if(z){let Ft=z.x-b.x,ct=z.y-b.y,en=z.z-b.z;Lt=Ft*Ft+ct*ct+en*en<Sd}Lt&&($e.set(b.x-he[L]*1.3,b.y-he[L+1]*1.3,b.z-he[L+2]*1.3),ae.smoke($e,.55))}$(H),de++}Qe(),l.commit(),s.commit(),a.commit()}function Qe(){let Z=-1,Q=-1,Ae=-1;for(let xe=0;xe<lt;xe++)Ot[xe]>Z&&(Z=Ot[xe]);for(let xe=0;xe<nt;xe++){let Pe=Tt[xe];Pe>Q&&(Q=Pe),Le[Pe]>Ae&&(Ae=Le[Pe])}l.mesh.count=Z+1,s.mesh.count=Q+1,a.mesh.count=Ae+1}function Re(){for(let Z=0;Z<lt;Z++){let Q=Ot[Z];Gt[Q]=null,xt[Q]=null}for(let Z=0;Z<nt;Z++){let Q=Tt[Z];vt[Q]=null,ht[Q]=null}lt=0,nt=0,Ce=0,Rt=0,Ue.fill(0),W.fill(0),l.clear(),s.clear(),a.clear(),Qe(),l.commit(),s.commit(),a.commit()}return Qe(),{fireBolt:se,fireMissile:me,update:We,clear:Re,get count(){return lt+nt},get boltCount(){return lt},get missileCount(){return nt},get incoming(){return Rt},meshes:[l.mesh,s.mesh,a.mesh],dispose(){l.dispose(),s.dispose(),a.dispose()}}}var dl=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],Jr={};for(let i of dl)Jr[i.id]=i;var wd=["","I","II","III","IV","V","VI","VII","VIII"];function pl(i,t){let r=Jr[i];return r?t>1?r.name+" "+(wd[t]||t):r.name:String(i).toUpperCase()}function hl(i,t,r=3){let l=typeof i=="function"?i:Math.random,s=t||{},f=[];for(let c of dl){let m=s[c.id]|0;m>=c.maxLevel||f.push([c.id,c.weight*(m===0?1:1-.12*m)])}let a=[];for(;a.length<r&&f.length;){let c=0;for(let S=0;S<f.length;S++)c+=f[S][1];let m=l()*c,n=f.length-1;for(let S=0;S<f.length;S++)if(m-=f[S][1],m<=0){n=S;break}a.push(f[n][0]),f.splice(n,1)}return a}var Ci=["repair","shield","missiles","energy","credits","core","upgrade"],Do={repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0}},Cd=160,ml=5,Pd=30,Ld=4,Za=2.2,Id=32;function fn(i,t,r,l){let s=i.index?i.toNonIndexed():i;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,a=new Float32Array(f*3);for(let c=0;c<f;c++)a[c*3]=t,a[c*3+1]=r,a[c*3+2]=l;return s.setAttribute("color",new Ti(a,3)),s}var $i=(i,t,r,l)=>(i.translate(t,r,l),i),zi=(i,t,r)=>new Zi(i,t,r);function Dd(i){let t=new Qr;t.moveTo(i[0],i[1]);for(let r=2;r<i.length;r+=2)t.lineTo(i[r],i[r+1]);return t.closePath(),t}function Qa(i,t,r){let l=new So(i,{depth:t,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:1,curveSegments:6});return l.translate(0,0,-t/2),l}function Nd(){return Xn([fn(zi(1.7,.52,.5),.45,2.6,.7),fn(zi(.52,1.7,.5),.45,2.6,.7),fn(new Hi(1.18,.075,5,20),.8,1.6,.9)])}function Ud(){let i=new Qr;i.moveTo(0,1.05),i.quadraticCurveTo(.55,.98,.88,.78),i.lineTo(.8,0),i.quadraticCurveTo(.62,-.68,0,-1.08),i.quadraticCurveTo(-.62,-.68,-.8,0),i.lineTo(-.88,.78),i.quadraticCurveTo(-.55,.98,0,1.05);let t=new Qr;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),Xn([fn(Qa(i,.28,.06),.3,.8,2.4),fn(Qa(t,.5,.03),.9,1.9,3.8)])}function Fd(){let i=[];for(let r=0;r<3;r++){let l=r*Math.PI*2/3,s=Math.cos(l)*.34,f=Math.sin(l)*.34;i.push(fn($i(new Un(.18,.18,1.3,8),s,-.1,f),1,.95,.9)),i.push(fn($i(new wi(.18,.42,8),s,.76,f),3,1.25,.28)),i.push(fn($i(zi(.5,.26,.04),s,-.68,f),.5,.45,.4))}let t=new Hi(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),i.push(fn(t,2.6,1.1,.22)),Xn(i)}function Od(){let i=Dd([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return Xn([fn(Qa(i,.3,.05),.5,2.4,3.2),fn(new Hi(1.2,.06,4,20),.25,.9,1.2)])}function Hd(){let i=new Un(.85,.85,.2,14);i.rotateX(Math.PI/2);let t=new Va(.4,0);return t.scale(1,1,.5),Xn([fn(i,1.9,1.45,.25),fn(new Hi(.85,.075,4,18),3,2.4,.5),fn(t,3.2,2.6,.8)])}function Bd(){let i=new Va(.8,0);i.scale(1,1.45,1);let t=new Hi(1.2,.06,4,22);t.rotateX(Math.PI/2);let r=new Hi(1.05,.05,4,20);return r.rotateX(Math.PI/2+.9),r.rotateY(.6),Xn([fn(i,3.2,.6,2.8),fn(t,2.2,.8,2.2),fn(r,1.6,.5,1.8)])}function Gd(){let i=[fn(zi(1.42,1.42,1.42),.32,.22,.06)],t=.76,r=.17,l=1.68;for(let s of[-t,t])for(let f of[-t,t])i.push(fn($i(zi(l,r,r),0,s,f),2.8,1.9,.35)),i.push(fn($i(zi(r,l,r),s,0,f),2.8,1.9,.35)),i.push(fn($i(zi(r,r,l),s,f,0),2.8,1.9,.35));for(let s of[-1,1])i.push(fn($i(zi(.7,.18,.06),0,0,s*.73),3.2,2.6,1),fn($i(zi(.18,.7,.06),0,0,s*.73),3.2,2.6,1)),i.push(fn($i(zi(.06,.18,.7),s*.73,0,0),3.2,2.6,1),fn($i(zi(.06,.7,.18),s*.73,0,0),3.2,2.6,1));return Xn(i)}function kd(){let i=(l,s)=>{let f=l.attributes.position,a=l.attributes.color;for(let c=0;c<f.count;c++){let m=s*Math.pow(1-Kt(f.getY(c),0,1),1.6);a.setXYZ(c,m,m,m)}return l},t=new Un(1,1,1,10,1,!0);t.translate(0,.5,0);let r=new Un(.32,.32,1,6,1,!0);return r.translate(0,.5,0),Xn([i(fn(t,1,1,1),.55),i(fn(r,1,1,1),1.4)])}var Vd={repair:Nd,shield:Ud,missiles:Fd,energy:Od,credits:Hd,core:Bd,upgrade:Gd};function f_(i){let t=i.scene,r=new ji({vertexColors:!0}),l={};for(let X of Ci)l[X]=new oi(Vd[X](),r,Do[X].cap,{colors:!0,parent:t,name:"pickup_"+X});let s=new ji({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,fog:!1,side:Si}),f=new oi(kd(),s,Id,{colors:!0,parent:t,name:"pickupBeacons"}),a={},c={};for(let X of Ci){let ue=Do[X].glow;a[X]=new st(ue[0],ue[1],ue[2]),c[X]=new st(ue[0]*.2,ue[1]*.2,ue[2]*.2)}let m=[],n=[];for(let X=0;X<Cd;X++)n.push({kind:"",position:new re,velocity:new re,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0});let S=new re,_=new re,o=new yn,y=new Ni,w=new st,K=new re(0,1,0),U=new re(0,0,0),j=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3]],W=[];for(let X=0;X<4;X++)W.push({kind:"",position:new re,label:"",color:"",credits:0,score:0});let ne=0,ve=0,et=()=>typeof i.rng=="function"?i.rng():Math.random();function Ue(X,ue,De){if(!X||X.kind!=="surface"||!X.heightAt)return-1/0;let Ee=X.heightAt(ue,De);if(!Number.isFinite(Ee))return-1/0;let ye=X.hazardLevel;return ye!=null&&Number.isFinite(ye)&&Ee<ye&&(Ee=ye),Ee}function Ke(X){let ue=m[X];l[ue.kind].free(ue.slot),ue.beacon>=0&&f.free(ue.beacon),ue.slot=-1,ue.beacon=-1,ue.kind="";let De=m.length-1;X!==De&&(m[X]=m[De]),m.length=De,n.push(ue)}function Ce(X){let ue=-1,De=1/0;for(let Ee=0;Ee<m.length;Ee++){let ye=m[Ee];if(X&&ye.kind!==X)continue;let C=(ye.life===1/0?1e6:ye.life)+(ye.kind==="core"?1e7:0);C<De&&(De=C,ue=Ee)}return ue}function Gt(X,ue,De){let Ee=l[X];if(!Ee||!ue)return null;let ye=Ee.alloc();if(ye<0){let qe=Ce(X);if(qe<0||(Ke(qe),ye=Ee.alloc(),ye<0))return null}if(!n.length){let qe=Ce(null);qe>=0&&Ke(qe)}let C=n.pop();if(!C)return Ee.free(ye),null;C.kind=X,C.slot=ye,C.position.set(ue.x,ue.y,ue.z),De&&De.velocity?C.velocity.copy(De.velocity):C.velocity.set(0,0,0),C.life=De&&De.life>0?De.life:1/0,C.age=0,C.phase=et()*Math.PI*2,C.pull=0,C.attracted=!1,C.settled=!1,C.beacon=Do[X].beacon?f.alloc():-1,C.beacon>=0&&(f.setColor(C.beacon,c[X]),C.beacon>=f.mesh.count&&(f.mesh.count=C.beacon+1)),ye>=Ee.mesh.count&&(Ee.mesh.count=ye+1);let He=Ue(i.world,C.position.x,C.position.z);return C.ground=He,Number.isFinite(He)&&C.position.y<He+Za&&(C.position.y=He+Za),m.push(C),Ot(C,i.player),C}function xt(X){if(!X)return null;let ue=i.player,De=1,Ee=1,ye=1,C=1;ue&&(De=ue.maxHull?ue.hull/ue.maxHull:1,Ee=ue.maxShield?ue.shield/ue.maxShield:1,ye=ue.maxMissiles?ue.missiles/ue.maxMissiles:1,C=ue.energy!=null?ue.energy:1),j[0][1]=46,j[1][1]=12*(C<.4?1.6:1),j[2][1]=11*(ye<.35?2:1),j[3][1]=11*(Ee<.4?1.6:1),j[4][1]=9*(1+2*(1-Kt(De,0,1))),j[5][1]=3;let He=el(et,j),qe=Gt(He,X,null);if(!qe)return null;qe.life=Pd;let Mt=et()*Math.PI*2,Le=3+et()*6;return qe.velocity.set(Math.cos(Mt)*Le,Number.isFinite(qe.ground)?9+et()*5:(et()-.5)*Le,Math.sin(Mt)*Le),qe}function Ot(X,ue){let Ee=Do[X.kind].size;if(X.age<.35){let qe=X.age/.35;Ee*=.2+.8*(1+2.2*(qe-1)**3+1.2*(qe-1)**2)}X.life<Ld&&Math.sin(X.life*16)<-.2&&(Ee=1e-4);let ye=ve*(X.kind==="credits"?2.8:X.kind==="core"?.9:1.5)+X.phase,C=X.kind==="credits"?0:.22*Math.sin(ve*1.3+X.phase);y.set(C,ye,0),o.setFromEuler(y),S.copy(X.position),X.attracted||(S.y+=Math.sin(ve*2.4+X.phase)*.35),l[X.kind].setTransform(X.slot,S,o,Ee);let He=(.82+.25*Math.sin(ve*4+X.phase))*(X.attracted?1.4:1);if(l[X.kind].setColor(X.slot,w.setRGB(He,He,He)),X.beacon>=0){let qe=2.2;if(ue&&ue.position){let Le=ue.position.x-X.position.x,Oe=ue.position.z-X.position.z;qe=.35+1.85*Kt((Math.sqrt(Le*Le+Oe*Oe)-15)/60,0,1)}let Mt=Number.isFinite(X.ground)?X.ground:X.position.y-40;S.set(X.position.x,Mt,X.position.z),_.set(qe,Number.isFinite(X.ground)?220:120,qe),f.setTransform(X.beacon,S,null,Ee>.001?_:U)}}function lt(X,ue){let De=ue.player,Ee=De&&De.applyPickup?De.applyPickup(X.kind):null,ye="",C=Do[X.kind].color,He=0;switch(X.kind){case"repair":ye=Ee>0?"+"+Math.round(Ee)+" HULL":"HULL REPAIRED";break;case"shield":ye="SHIELDS RECHARGED";break;case"missiles":ye=Ee>0?"+"+Math.round(Ee)+" MISSILES":"MISSILES FULL";break;case"energy":ye="ENERGY RESTORED";break;case"credits":He=Math.round((20+8*(ue.difficulty||0))/5)*5,ye="+"+He+" CREDITS";break;case"core":ye="DATA CORE SECURED";break;case"upgrade":{let Le=typeof Ee=="string"?Jr[Ee]:null;Le?(ye=pl(Le.id,De.upgrades&&De.upgrades[Le.id]||1).toUpperCase(),C=Le.color):ye="SYSTEMS RESTORED";break}}ue.audio&&ue.audio.play(X.kind==="upgrade"||X.kind==="core"?"upgrade":"pickup");let qe=ue.fx;qe&&(qe.sparks&&qe.sparks(X.position,K,a[X.kind],X.kind==="credits"?8:14),(X.kind==="upgrade"||X.kind==="core")&&qe.shockwave&&qe.shockwave(X.position,.8,a[X.kind]));let Mt=W[ne=ne+1&3];Mt.kind=X.kind,Mt.position.copy(X.position),Mt.label=ye,Mt.color=C,Mt.credits=He,Mt.score=X.kind==="core"?100:X.kind==="upgrade"?50:20,ue.events&&ue.events.emit("pickupCollected",Mt)}function je(X,ue){if(ue=ue||i,!(X>0))return;ve+=X;let De=ue.player,Ee=ue.world,ye=!!(De&&De.alive!==!1&&De.position),C=ye?De.stats&&De.stats.magnetRadius||30:0,He=C*C,qe=ml*ml,Mt=Math.exp(-1.6*X);for(let Le=m.length-1;Le>=0;Le--){let Oe=m[Le];if(Oe.age+=X,Oe.life!==1/0&&(Oe.life-=X,Oe.life<=0)){Ke(Le);continue}let Wt=0,vt=0,ht=0,Tt=1/0;if(ye){if(Wt=De.position.x-Oe.position.x,vt=De.position.y-Oe.position.y,ht=De.position.z-Oe.position.z,Tt=Wt*Wt+vt*vt+ht*ht,Tt<qe){lt(Oe,ue),Ke(Le);continue}!Oe.attracted&&Tt<He&&(Oe.attracted=!0,Oe.pull=25)}if(Oe.attracted&&ye){let nt=Math.sqrt(Tt);Oe.pull=Math.min(Oe.pull+170*X,(De.speed||0)+95);let Rt=Math.min(nt,Oe.pull*X);Oe.position.x+=Wt/nt*Rt,Oe.position.y+=vt/nt*Rt,Oe.position.z+=ht/nt*Rt;let $e=De.position.x-Oe.position.x,At=De.position.y-Oe.position.y,tt=De.position.z-Oe.position.z;if($e*$e+At*At+tt*tt<qe){lt(Oe,ue),Ke(Le);continue}}else if(!Oe.settled){Oe.position.addScaledVector(Oe.velocity,X),Oe.velocity.multiplyScalar(Mt);let nt=Ue(Ee,Oe.position.x,Oe.position.z);if(Oe.ground=nt,Number.isFinite(nt)){let Rt=nt+Za;Oe.position.y>Rt+.02?Oe.velocity.y-=28*X:(Oe.position.y=Rt,Oe.velocity.y<0&&(Oe.velocity.y=0),Oe.velocity.lengthSq()<.05&&(Oe.settled=!0))}else Oe.velocity.lengthSq()<4e-4&&(Oe.settled=!0)}Ot(Oe,ye?De:null)}he();for(let Le=0;Le<Ci.length;Le++)l[Ci[Le]].commit();f.commit()}let St={};function he(){let X=-1;for(let ue=0;ue<Ci.length;ue++)St[Ci[ue]]=-1;for(let ue=0;ue<m.length;ue++){let De=m[ue];De.slot>St[De.kind]&&(St[De.kind]=De.slot),De.beacon>X&&(X=De.beacon)}for(let ue=0;ue<Ci.length;ue++)l[Ci[ue]].mesh.count=St[Ci[ue]]+1;f.mesh.count=X+1}function gt(){for(;m.length;)Ke(m.length-1);for(let X of Ci)l[X].clear(),l[X].commit();f.clear(),f.commit(),he()}return he(),{spawn:Gt,drop:xt,update:je,clear:gt,list:m,meshes:Ci.map(X=>l[X].mesh).concat([f.mesh]),dispose(){for(let X of Ci)l[X].dispose();f.dispose()}}}var d_=["desert","ice","lava","jungle","ocean","crystal"],No={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:.002380952380952381,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:.0025,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:.0025,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:.002631578947368421,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:.002777777777777778,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:.002380952380952381,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var eo=Math.PI/180,si={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},zd=.13,Wd=.6,Xd=.3,qd=6,Yd=2.4,gl=1.9,Uo=4,Kd=1.7,jd=.7,_l=40,Zd=10,vl=9,Qd=3,$d=.1,Jd=3.2,e0=2,t0=24,El=1.1,n0=75,xl=27,i0=.45,r0=.05,o0=.2,a0=1,s0=.4,l0=900,Sl=700,Ml=900,c0=1050,Tl=.6,f0=Math.cos(4*eo),bl=Math.cos(6*eo),Rl=Math.cos(18*eo),u0=Math.cos(25*eo),d0=Math.cos(9*eo),$a=320,Al=5*eo,p0=.3,yl=new re(-2,-.08,-1.95),wl=new re(2,-.08,-1.95),Cl=new re(0,-.42,-3.05),h0=new re(-1.3,-.55,-.5),m0=new re(1.3,-.55,-.5),Pl=new st(.35,2.4,3.2),g0=new st(1.1,1.7,4.4),Ja=new st(.37,.89,1),Ll=new st(3,1.5,.5),_0=new st(1.6,2.2,2.6),v0=new st(2.4,2.6,3.2),E0=new st(.6,.65,.75);function Or(i,t,r,l){let s=i.index?i.toNonIndexed():i;for(let c of Object.keys(s.attributes))c!=="position"&&c!=="normal"&&s.deleteAttribute(c);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,a=new Float32Array(f*3);for(let c=0;c<f;c++)a[c*3]=t,a[c*3+1]=r,a[c*3+2]=l;return s.setAttribute("color",new Ti(a,3)),s}function Il(i,t,r,l){let s=i.attributes.position,f=i.attributes.color;for(let a=0;a<s.count;a++){let c=Math.pow(1-Kt((s.getZ(a)-t)/(r-t),0,1),l);f.setXYZ(a,f.getX(a)*c,f.getY(a)*c,f.getZ(a)*c)}return i}var An=(i,t,r,l)=>(i.translate(t,r,l),i),vr=i=>(i.rotateX(Math.PI/2),i),Pi=(i,t,r)=>new Zi(i,t,r);function Dl(i){let t=new Qr;t.moveTo(i[0],i[1]);for(let r=2;r<i.length;r+=2)t.lineTo(i[r],i[r+1]);return t.closePath(),t}function x0(i,t,r,l,s,f,a,c){let m=new re(i,t,r),n=new re(l,s,f),S=new re().subVectors(n,m),_=Pi(a,c,S.length());return _.applyQuaternion(new yn().setFromUnitVectors(new re(0,0,1),S.normalize())),An(_,(i+l)/2,(t+s)/2,(r+f)/2)}function S0(){let i=[],t=[],r=[],l=(he,gt)=>i.push(Or(he,gt[0],gt[1],gt[2])),s=(he,gt)=>t.push(Or(he,gt[0],gt[1],gt[2])),f=[.8,.82,.88],a=[.6,.63,.7],c=[.2,.22,.26],m=[.14,.15,.18],n=[.12,.52,.7],S=[.95,.42,.12],_=[.85,.86,.9],o=[.35,2,2.8],y=[.3,1.5,2.1],w=[1.2,2.6,3.2],K=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],U=new Mo(K.map(he=>new Ki(he[0],he[1])),10);U.rotateX(-Math.PI/2),U.scale(1,.72,1),l(U,f),l(An(Pi(.34,.26,2.3),0,.5,1.15),a),l(An(Pi(.5,.16,.8),0,-.4,-1.1),c),l(An(vr(new Un(.06,.06,.8,6)),0,-.42,-2.6),m),l(An(Pi(.05,.4,.05),0,.82,1.7),c);for(let he of[-1,1]){let gt=new So(Dl([he*.55,-.5,he*3.75,1.25,he*3.95,1.95,he*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});gt.rotateX(Math.PI/2),gt.translate(0,-.06,0),l(gt,a),l(An(Pi(.9,.04,.42),he*3.2,0,1.62),n),s(x0(he*.62,0,-.53,he*3.74,0,1.2,.07,.05),o),l(An(vr(new Un(.46,.5,2.7,12)),he*.98,-.1,1.6),a),l(An(vr(new Un(.53,.53,.2,12)),he*.98,-.1,.22),c),l(An(vr(new Un(.41,.47,.42,12)),he*.98,-.1,3.13),c),s(An(new Hi(.42,.045,5,14),he*.98,-.1,3.35),o),l(An(vr(new Un(.17,.2,1.4,8)),he*2,-.08,.35),c),l(An(vr(new Un(.06,.07,1.5,6)),he*2,-.08,-1.05),m),s(An(vr(new Un(.085,.085,.12,6)),he*2,-.08,-1.82),w);let X=new So(Dl([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});X.translate(0,0,-.04),X.rotateY(-Math.PI/2),X.rotateZ(-he*.3),X.translate(he*.98,.3,1.45),l(X,n),s(An(Pi(.07,.05,.42),he*1.32,1.42,2.72),o);let ue=Pi(.95,.05,.42);ue.rotateY(he*.35),ue.translate(he*.62,-.02,-1.7),l(ue,a),l(An(Pi(.08,.22,.7),he*1.3,-.28,-.1),c),l(An(vr(new Un(.11,.11,1.3,8)),he*1.3,-.5,-.2),_);let De=new wi(.11,.3,8);De.rotateX(-Math.PI/2),De.translate(he*1.3,-.5,-1),l(De,S),l(An(Pi(.16,.12,.85),he*3.88,-.12,1.6),c),r.push(Or(An(new Oi(.13,0),he*3.9,-.06,1.15),he<0?3:.3,he<0?.25:3,he<0?.2:.55)),s(An(Pi(.04,.05,2.2),he*.78,.02,.2),y),s(An(Pi(.035,.035,2),he*.54,.36,-.95),y)}s(An(Pi(.06,.035,1.9),0,.64,1.15),y),r.push(Or(An(new Oi(.1,0),0,.7,2.3),2.6,2.6,2.6));let j=new To({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),W=new To({color:729650,metalness:.9,roughness:.1,emissive:new st(.03,.2,.3)}),ne=new ji({vertexColors:!0}),ve=new ji({vertexColors:!0}),et=new ji({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,side:Si,fog:!1}),Ue=new rr(.5,14,7,0,Math.PI*2,0,Math.PI/2);Ue.scale(1.12,.95,2.5),Ue.translate(0,.33,-.95);let Ke=new wi(.38,1,12,1,!0);Ke.rotateX(Math.PI/2),Ke.translate(0,0,.5);let Ce=new wi(.2,.7,10,1,!0);Ce.rotateX(Math.PI/2),Ce.translate(0,0,.35);let Gt=new $o(.37,14),xt=Xn([Il(Or(Ke,.45,1.8,2.8),0,1,1.3),Il(Or(Ce,1.6,2.5,3.2),0,.7,1),Or(Gt,1.1,2,2.8)]),Ot=new Ui,lt=[new zn(Xn(i),j),new zn(Ue,W),new zn(Xn(t),ne),new zn(Xn(r),ve)];for(let he of lt)Ot.add(he);let je=[];for(let he of[-1,1]){let gt=new zn(xt,et);gt.position.set(he*.98,-.1,3.35),gt.renderOrder=2,Ot.add(gt),je.push(gt)}let St=0;return Ot.traverse(he=>{he.isMesh&&(St+=(he.geometry.index?he.geometry.index.count:he.geometry.attributes.position.count)/3)}),{group:Ot,engines:je,hullMat:j,engineMat:et,navMat:ve,tris:St}}function v_(i){let t=S0(),r=new Ui;r.name="player";let l=new Ui;l.name="player-visual",l.add(t.group),r.add(l),r.userData.engines=t.engines,r.userData.visual=l,r.userData.bank=0,r.userData.triangles=t.tris,i.scene&&i.scene.add(r);let s=r.position,f=r.quaternion,a=new re,c={},m={},n=i,S=0,_=0,o=0,y=0,w=0,K=0,U=!1,j=0,W=0,ne=0,ve=0,et=0,Ue=0,Ke=0,Ce=0,Gt=0,xt=0,Ot=0,lt=0,je=1,St=0,he=0,gt=0,X=0,ue=0,De=0,Ee=0,ye=0,C=0,He=0,qe=!0,Mt=!1,Le=new re,Oe=new re,Wt=new re,vt=new re,ht=new re,Tt=new re,nt=new re,Rt=new re,$e=new re,At=new re,tt=new re,Jt=new re,Xt=new re,sn=new re,jt=new re,bt=new re,M=new yn,x=new yn,b=new Ni,D=new Mi,B=new re,ce=new re(0,1,0),we=new re(0,0,1),Ze={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},Je={speed:450,damage:10,life:1.7,color:Pl,size:1,homing:0,target:null},Se={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},Ie=[];for(let A=0;A<8;A++)Ie.push({amount:0,dir:new re,shieldOnly:!1,source:null});let Et=0,R={object:r,position:s,velocity:a,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new re,stats:c,upgrades:m,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,forward(A){return(A||new re).set(0,0,-1).applyQuaternion(f)},up(A){return(A||new re).set(0,1,0).applyQuaternion(f)},right(A){return(A||new re).set(1,0,0).applyQuaternion(f)},update:Z,setMode:Ae,placeAt:xe,damage:li,applyPickup:ti,applyUpgrade:qn,setVisible:Pe,reset:ae};function Dt(A){let O=n.audio;O&&O.play&&O.play(A)}let Ut=A=>m[A]|0;function ln(){let A=Ut("engine"),O=Ut("plasma"),J=Ut("regen"),z=Ut("missiles");c.cruise=si.cruise*(1+.07*A),c.boostSpeed=si.boostSpeed*(1+.08*A),c.brakeSpeed=si.brakeSpeed,c.turnRate=si.turnRate*(1+.06*A),c.boostDrain=si.boostDrain*(1-.15*A),c.fireRate=si.fireRate*(1+.2*Ut("rapid")),c.plasma=O,c.damage=si.damage*(1+.15*Ut("power"))*(1+.35*O),c.boltSpeed=si.boltSpeed,c.boltSize=1+.3*O,c.boltLife=si.boltLife,c.spread=Ut("spread"),c.twin=Ut("twin"),c.homing=.15*Ut("homing"),c.maxHull=si.maxHull+25*Ut("hull"),c.maxShield=si.maxShield+25*Ut("shield"),c.shieldRegen=si.shieldRegen*(1+.4*J),c.shieldRegenDelay=si.shieldRegenDelay-.6*J,c.maxMissiles=si.maxMissiles+2*z,c.missileDamage=si.missileDamage*(1+.25*z),c.magnetRadius=si.magnetRadius+25*Ut("magnet"),c.armor=.1*Ut("armor"),R.maxHull=c.maxHull,R.maxShield=c.maxShield,R.maxMissiles=c.maxMissiles}function nn(){let A=Ut("twin"),O=Ut("plasma")>0?"PLASMA":"BLASTER";A>=2?O="TRI "+O:A===1&&(O="TWIN "+O),Ut("spread")>0&&(O+=" + SPREAD"),Ut("homing")>0&&(O="SEEKER "+O),R.weaponName=O}function qn(A){let O=Jr[A];if(!O)return!1;let J=m[A]|0;if(J>=O.maxLevel)return!1;m[A]=J+1;let z=R.maxHull,de=R.maxShield,H=R.maxMissiles;return ln(),R.hull=Math.min(R.maxHull,R.hull+(R.maxHull-z)+(A==="hull"?25:0)),R.shield=A==="shield"?R.maxShield:Math.min(R.maxShield,R.shield+(R.maxShield-de)),R.missiles=A==="missiles"?R.maxMissiles:Math.min(R.maxMissiles,R.missiles+(R.maxMissiles-H)),R.lastUpgrade=A,nn(),!0}function ti(A){switch(A){case"repair":{let O=Math.max(0,Math.min(R.maxHull-R.hull,Math.max(30,R.maxHull*.35)));return R.hull+=O,O}case"shield":{let O=Math.max(0,R.maxShield-R.shield);return R.shield=R.maxShield,Ce=0,O}case"missiles":{let O=Math.max(0,Math.min(R.maxMissiles-R.missiles,4));return R.missiles+=O,O}case"energy":return R.energy=1,U=!1,1;case"upgrade":{let O=hl(n.rng,m,1);return O.length&&qn(O[0])?O[0]:(R.hull=R.maxHull,R.shield=R.maxShield,R.missiles=R.maxMissiles,null)}default:return 0}}function li(A,O,J){if(!R.alive||!(A>0))return 0;let z=J==="hazard";if(!z&&R.invuln>0)return 0;A*=1-(c.armor||0),O&&typeof O.x=="number"?Xt.set(O.x-s.x,O.y-s.y,O.z-s.z):J&&J.position?Xt.subVectors(J.position,s):z?Xt.set(0,-1,0):Xt.set(0,0,-1).applyQuaternion(f),Xt.lengthSq()<1e-8&&Xt.set(0,0,-1).applyQuaternion(f),Xt.normalize();let de=Math.min(Math.max(0,R.shield),A);R.shield-=de;let H=A-de;R.hull-=H,Ce=c.shieldRegenDelay;let L=H<=1e-6;z||(R.invuln=L?r0:o0);let Ye=n.fx;sn.copy(s).addScaledVector(Xt,R.radius*1.15),Ye&&(de>0&&Ye.shieldHit&&Ye.shieldHit(sn,Xt),H>0&&Ye.sparks&&Ye.sparks(sn,Xt,Ll,10)),H>0&&(He=1),(!z||Ot<=0)&&(Dt(L?"shieldHit":"hit"),z&&(Ot=.8));let ge=Ie[Et=Et+1&7];return ge.amount=A,ge.dir.copy(Xt),ge.shieldOnly=L,ge.source=J||null,n.events&&n.events.emit("playerHit",ge),R.hull<=0?Dn():R.hull<R.maxHull*.25&&St<=0&&(Dt("alarm"),St=5),A}function Dn(){if(!R.alive)return;R.alive=!1,R.hull=0,R.boosting=!1,Y(),R.aimTarget=null;let A=n.fx;A&&(A.explosion&&A.explosion(s,3.2,v0),A.debris&&A.debris(s,26,E0),A.shockwave&&A.shockwave(s,2.4,Ja)),Dt("explosionL"),r.visible=!1,n.events&&n.events.emit("playerDied",{position:s.clone()})}function F(A,O,J){let z=c;R.boosting=!!O.boost&&!U&&R.energy>0,R.boosting?(R.energy-=z.boostDrain*A,R.energy<=0&&(R.energy=0,U=!0),j=0):(j+=A,j>Wd&&(R.energy=Math.min(1,R.energy+zd*A)),U&&R.energy>=Xd&&(U=!1));let de=(R.boosting?z.boostSpeed:O.brake?z.brakeSpeed:z.cruise)*J;K=ki(K,de,de>K?R.boosting?2.2:1.3:2.6,A)}function fe(A,O){let J=c;F(A,O,1),Le.set(0,0,-1).applyQuaternion(f),Oe.set(0,1,0).applyQuaternion(f),Wt.set(1,0,0).applyQuaternion(f);let z=J.turnRate*(R.boosting?.82:O.brake?1.2:1),de=Kt(O.steerY||0,-1,1)*z,H=-Kt(O.steerX||0,-1,1)*z;R.boundaryWarning=0;let L=n.world;if(L&&L.bounds&&L.bounds.radius>0){let yt=L.bounds.center||B,Zt=L.bounds.radius;ht.subVectors(yt,s);let ot=ht.length();if(R.boundaryWarning=Xa(Zt*.9,Zt,ot),ot>Zt){let rt=Kt((ot-Zt)/180,.15,1);ht.multiplyScalar(1/ot);let Ct=ht.dot(Wt),Pt=ht.dot(Oe),Lt=ht.dot(Le),Ft=Math.atan2(-Ct,Lt),ct=Math.atan2(Pt,Math.sqrt(Ct*Ct+Lt*Lt));H=H*(1-.75*rt)+Kt(Ft*1.6,-1,1)*z*rt,de=de*(1-.75*rt)+Kt(ct*1.6,-1,1)*z*rt}}S=ki(S,de,10,A),_=ki(_,H,10,A);let Ye=Math.sqrt(Math.max(0,1-Le.y*Le.y)),ge=Math.atan2(Wt.y,Oe.y);o=ki(o,Kt(-Yd*ge,-gl,gl)*Ye,6,A),b.set(S*A,_*A,o*A,"YXZ"),f.multiply(M.setFromEuler(b)).normalize(),Le.set(0,0,-1).applyQuaternion(f);let Xe=1-Math.exp(-qd*A);a.x+=(Le.x*K-a.x)*Xe,a.y+=(Le.y*K-a.y)*Xe,a.z+=(Le.z*K-a.z)*Xe,s.addScaledVector(a,A);let mt=L&&L.planet;R.altitude=mt&&mt.position?Math.max(0,s.distanceTo(mt.position)-(mt.radius||0)):0}function Ve(A,O){let J=c,z=n.world;F(A,O,je);let de=J.turnRate*(R.boosting?.85:1),H=-Kt(O.steerX||0,-1,1)*de;if(R.boundaryWarning=0,z&&z.bounds&&z.bounds.radius>0){let Nn=z.bounds.center||B,Xi=z.bounds.radius,dr=Nn.x-s.x,pr=Nn.z-s.z,Ji=Math.sqrt(dr*dr+pr*pr);if(R.boundaryWarning=Xa(Xi*.9,Xi,Ji),Ji>Xi){let Tr=Kt((Ji-Xi)/120,.15,1),qi=qa(Math.atan2(-dr,-pr)-y);H=H*(1-.75*Tr)+Kt(qi*1.6,-1,1)*de*Tr}}_=ki(_,H,9,A),y=qa(y+_*A),w=ki(w,Kt(O.steerY||0,-1,1)*jd,4.5,A),S=0,o=0,b.set(w,y,0,"YXZ"),f.setFromEuler(b);let L=-1/0,Ye=-1/0;z&&z.heightAt&&(L=z.heightAt(s.x,s.z),Ye=z.heightAt(s.x+a.x*.25,s.z+a.z*.25),Number.isFinite(L)||(L=-1/0),Number.isFinite(Ye)||(Ye=L));let ge=Math.max(L,Ye),Xe=Number.isFinite(L)&&Number.isFinite(Ye)?Kt((Ye-L)/.25,-80,80):0,mt=!1;Mt=!1;let yt=z?z.hazardLevel:null;if(yt!=null&&Number.isFinite(yt)&&ge<yt&&(Mt=!0,ge=yt,Xe=0,z.hazardAt)){jt.set(s.x,yt-.5,s.z);let Nn=z.hazardAt(jt);mt=!!(Nn&&Nn.damagePerSec>0)}let Zt=mt?Kd:Uo,ot=s.y-ge,rt=Math.cos(w),Ct=-Math.sin(y)*rt,Pt=-Math.cos(y)*rt,Lt=1-Math.exp(-Jd*ut(z)*A);if(a.x+=(Ct*K-a.x)*Lt,a.z+=(Pt*K-a.z)*Lt,O.jump&&ve<=0){a.y=Math.max(a.y,0)+t0,ve=El,et=.35,Dt("jump");let Nn=n.fx;Nn&&Nn.shockwave&&Number.isFinite(ge)&&ot<12&&(vt.set(s.x,ge+.3,s.z),Nn.shockwave(vt,.45,Ja))}let Ft=-9;z&&z.gravityAt&&(z.gravityAt(s,$e),Ft=$e.y),Ft*=e0;let ct=Ft,en=a.y,mn=en-Xe,Mn=K*Math.sin(w),On=w>.06;if(On&&(ct-=Ft*Math.min(1,w/.3),Mn>en&&(ct+=(Mn-en)*Qd)),et>0||On||ot>Zt+9||mn>4&&ot>Zt+.8)w<-.06&&en>Mn&&(ct+=(Mn-en)*2.2),ot<Zt+3&&mn<0&&(ct+=_l*Math.max(0,Zt-ot)-vl*1.2*mn);else{ct-=Ft;let Nn=Zt-ot;ct+=(Nn>0?_l:Zd)*Nn-vl*mn}if(ct-=en*$d,a.y+=ct*A,s.addScaledVector(a,A),Number.isFinite(ge)){let Nn=ge+(mt?-.4:.9);s.y<Nn&&(s.y=Nn,a.y<Xe&&(a.y=Math.max(0,Xe)))}R.altitude=Number.isFinite(ge)?s.y-ge:0,gt-=A,Mt&&!mt&&R.altitude<Zt+2.5&&K>35&&gt<=0&&n.fx&&n.fx.sparks&&(gt=.06,vt.set(s.x,ge+.15,s.z),n.fx.sparks(vt,ce,_0,3))}function ut(A){if(!A)return 1;if(typeof A.traction=="number")return A.traction;let O=A.envId&&No[A.envId];return O&&typeof O.traction=="number"?O.traction:1}function it(A){if(!R.alive||R.mode!=="hover"||Ue>0||!A)return;let O=A.strength>0?A.strength:1,J=O<6?O*n0:O,z=0,de=1,H=0,L=A.dir;if(L&&(L.x||L.y||L.z)){let ge=Math.sqrt(L.x*L.x+L.y*L.y+L.z*L.z);z=L.x/ge,de=L.y/ge,H=L.z/ge}a.y<0&&(a.y=0),a.x+=z*J,a.y+=de*J,a.z+=H*J,et=1.2,Ue=.6,Dt("jumpPad");let Ye=n.fx;Ye&&Ye.shockwave&&Ye.shockwave(A.position||s,1.2,Ja)}i.events&&i.events.on&&i.events.on("jumpPad",it);function kt(){let A=n.world;if(!(!A||!A.collideSphere))for(let O=0;O<3;O++){let J=A.collideSphere(s,R.radius,nt);if(!(J>0))break;nt.lengthSq()<1e-8&&(a.lengthSq()>1e-6?nt.copy(a).negate():nt.set(0,1,0)),nt.normalize(),s.addScaledVector(nt,Math.min(J,20)+.02);let z=a.dot(nt);if(z>=0)continue;let de=-z;if(!(R.mode==="hover"&&nt.y>.62)&&de>xl){if(a.addScaledVector(nt,-z*(1+i0)),K*=.55,R.mode==="space"?(Wt.set(1,0,0).applyQuaternion(f),Oe.set(0,1,0).applyQuaternion(f),_-=nt.dot(Wt)*2.6,S+=nt.dot(Oe)*2.6):_-=(nt.x*Math.cos(y)-nt.z*Math.sin(y))*2.6,Ke<=0&&(Ke=.4,Rt.copy(s).addScaledVector(nt,-R.radius),R.damage((de-xl)*.55+3,Rt,"collision"),n.fx&&n.fx.sparks&&n.fx.sparks(Rt,nt,Ll,16),!R.alive))return}else a.addScaledVector(nt,-z)}}function I(A){je=1,R.hazard=null;let O=n.world;if(!O||!O.hazardAt){Gt=0;return}jt.copy(s),R.mode==="hover"&&(jt.y-=R.radius*.85);let J=O.hazardAt(jt);if(!J){Gt=0,xt=0;return}R.hazard=J.type||"hazard",(J.slow>0||J.type==="water")&&(je=1-Kt(J.slow>0?J.slow:.45,0,.9));let z=J.damagePerSec||0;if(z>0){if(Gt+=z*A,xt-=A,xt<=0){xt=s0;let de=Gt;Gt=0,R.damage(de,null,"hazard")}lt-=A,lt<=0&&n.fx&&n.fx.smoke&&(lt=.15,n.fx.smoke(s,.9))}}function $(A,O,J){let z=A.radius||0,de=A.position.x-s.x,H=A.position.y-s.y,L=A.position.z-s.z,Ye=de*de+H*H+L*L,ge=J+z;if(Ye>ge*ge)return!1;let Xe=de*Le.x+H*Le.y+L*Le.z;if(Xe<=0)return!1;let mt=Xe*Math.sqrt(Math.max(0,1-O*O))/O+z*.75;return Ye-Xe*Xe<=mt*mt}function Y(){R.lockTarget=null,R.locked=!1,R.lockProgress=0,De=0}function se(A,O){he-=A;let J=R.lockTarget;J&&(J.alive===!1||!J.position||!$(J,R.locked?u0:Rl,R.locked?c0:Ml))&&(J=null),!J&&O&&(J=O.nearestInCone(s,Le,Rl,Ml),J&&(J.alive===!1||!J.position)&&(J=null)),J!==R.lockTarget&&(R.lockTarget=J,R.locked=!1,De=0,J&&he<=0&&(Dt("lock"),he=.3)),J&&!R.locked&&(De+=A,De>=Tl&&(R.locked=!0,Dt("locked"))),R.lockProgress=J?R.locked?1:De/Tl:0}function me(A,O,J){tt.copy(J).applyQuaternion(x).add(s),ht.subVectors(At,tt),ht.lengthSq()<1e-6&&ht.copy(Le),ht.normalize(),A.fireBolt("player",tt,ht,Je),O&&O.muzzle&&O.muzzle(tt,ht,Je.color,a)}function Ne(A,O,J){let z=c,de=n.fx;if(x.copy(f).multiply(l.quaternion),Je.speed=J,Je.life=z.boltLife,Je.size=z.boltSize,Je.homing=z.homing,Je.target=z.homing>0?O||(R.locked?R.lockTarget:null):null,Je.color=z.plasma>0?g0:Pl,Je.damage=z.damage*(z.twin>=2?.75:z.twin===1?.8:1),z.twin>=1?(me(A,de,yl),me(A,de,wl),z.twin>=2&&me(A,de,Cl)):(X^=1,me(A,de,X?wl:yl)),z.spread>0){Je.damage=z.damage*.55,Je.life=z.boltLife*.65,Je.size=z.boltSize*.85,Je.homing=0,Je.target=null,tt.copy(Cl).applyQuaternion(x).add(s),ht.subVectors(At,tt).normalize(),Jt.set(0,1,0).applyQuaternion(x);for(let H=1;H<=z.spread;H++)vt.copy(ht).applyAxisAngle(Jt,H*Al),A.fireBolt("player",tt,vt,Je),vt.copy(ht).applyAxisAngle(Jt,-H*Al),A.fireBolt("player",tt,vt,Je)}W+=1/z.fireRate,Dt("laser")}function We(A){if(ne=p0,R.missiles<=0||!A||!A.fireMissile){Dt("click");return}x.copy(f).multiply(l.quaternion),ue^=1,tt.copy(ue?m0:h0).applyQuaternion(x).add(s);let O=R.locked&&R.lockTarget&&R.lockTarget.alive!==!1?R.lockTarget:null;Se.speed=Math.max(60,K)+45,Se.damage=c.missileDamage,A.fireMissile("player",tt,Le,O,Se),R.missiles--}function Qe(A,O){W-=A,ne-=A,W<-A&&(W=-A),Le.set(0,0,-1).applyQuaternion(f);let J=n.enemies,z=n.weapons,de=!!(J&&J.nearestInCone);se(A,de?J:null);let H=de?J.nearestInCone(s,Le,f0,l0):null;H&&(H.alive===!1||!H.position)&&(H=null);let L=c.boltSpeed+Math.max(0,a.dot(Le)),Ye=!1;if(H){la(s,H.position,H.velocity||B,L,At),ht.subVectors(At,s);let Xe=ht.length();Ye=Xe>1&&ht.dot(Le)>=Xe*d0}Ye||(H=null,At.copy(s).addScaledVector(Le,$a)),R.aimTarget=H,R.aimPoint.copy(At);let ge=!!O.fire;if(!ge&&de&&W<=0&&n.settings&&n.settings.autoFire){let Xe=H&&$(H,bl,Sl)?H:J.nearestInCone(s,Le,bl,Sl);ge=!!(Xe&&Xe.alive!==!1)}ge&&W<=0&&z&&z.fireBolt&&Ne(z,H,L),O.missile&&ne<=0&&We(z)}function Re(A){let O=c,J=O.turnRate||1,z=Kt(K/O.boostSpeed,0,1),de=.93+.07*Math.sin(C*53)*Math.sin(C*37),H=(.55+z*.7+(R.boosting?.55:0))*de;R.boosting?t.engineMat.color.setRGB(H*1.3,H*1.1,H*.95):t.engineMat.color.setRGB(H,H,H);let L=n.fx;if(L&&L.engineGlow)L.engineGlow(r,.35+z*.75+(R.boosting?.6:0));else{let mt=(.5+z*1.1+(R.boosting?.9:0))*de;t.engines[0].scale.set(1,1,mt),t.engines[1].scale.set(1,1,mt)}let Ye,ge=0;if(R.mode==="hover"){let mt=Math.cos(y),yt=-Math.sin(y),Zt=a.x*mt+a.z*yt;Ye=Kt(_/J,-1.2,1.2)*.62-Kt(Zt/45,-.3,.3);let ot=n.world;if(ot&&ot.groundNormalAt&&!Mt&&R.altitude<Uo+7){ot.groundNormalAt(s.x,s.z,Tt);let rt=1-Kt((R.altitude-Uo)/7,0,1),Ct=Math.max(.25,Tt.y),Pt=-Math.sin(y),Lt=-Math.cos(y);ge=Math.atan(-(Tt.x*Pt+Tt.z*Lt)/Ct)*.75*rt,Ye+=Math.atan(-(Tt.x*mt+Tt.z*yt)/Ct)*.75*rt}}else Ye=Kt(_/J,-1.2,1.2)*.75,ge=Kt(S/J,-1,1)*.07;Ee=ki(Ee,Ye,7,A),ye=ki(ye,ge,6,A),l.rotation.set(ye,0,Ee),r.userData.bank=Ee,R.bank=Ee;let Xe=C%1.4;t.navMat.color.setScalar(Xe<.09||Xe>.2&&Xe<.27?2.2:.45),He>0&&(He=Math.max(0,He-A*5),t.hullMat.emissive.setRGB(He*1.6,He*.2,He*.12))}function Z(A,O,J){if(J&&(n=J),!(A>0))return;A>.05&&(A=.05);let z=O||Ze;if(C+=A,!R.alive){R.boosting=!1;return}R.invuln>0&&(R.invuln=Math.max(0,R.invuln-A)),ve-=A,et-=A,Ue-=A,Ke-=A,St-=A,Ot-=A,R.jumpReady=ve<=0?1:1-ve/El,R.mode==="hover"?Ve(A,z):fe(A,z),kt(),R.alive&&(I(A),R.alive&&(Ce-=A,Ce<=0&&R.shield<R.maxShield&&(R.shield=Math.min(R.maxShield,R.shield+c.shieldRegen*A)),Qe(A,z),Re(A),R.speed=a.length(),R.throttle01=Kt(K/c.boostSpeed,0,1)))}function Q(){S=_=o=0,Ee=ye=0,l.rotation.set(0,0,0),r.userData.bank=0,R.bank=0,et=0,ve=0,Ue=0,Ke=0,Gt=0,xt=0,je=1,Mt=!1}function Ae(A){let O=A==="hover"?"hover":"space";bt.set(0,0,-1).applyQuaternion(f),R.mode=O,O==="hover"&&(y=Math.atan2(-bt.x,-bt.z),w=0,b.set(0,y,0,"YXZ"),f.setFromEuler(b)),S=_=o=0,et=0}function xe(A,O){if(A&&s.set(A.x,A.y,A.z),O&&(O.x||O.y||O.z)?bt.set(O.x,O.y,O.z).normalize():bt.set(0,0,-1).applyQuaternion(f),K=c.cruise*.5,R.mode==="hover"){y=Math.atan2(-bt.x,-bt.z),w=0,b.set(0,y,0,"YXZ"),f.setFromEuler(b),a.set(-Math.sin(y)*K,0,-Math.cos(y)*K);let J=n.world;if(J&&J.heightAt){let z=J.heightAt(s.x,s.z);J.hazardLevel!=null&&Number.isFinite(J.hazardLevel)&&z<J.hazardLevel&&(z=J.hazardLevel),Number.isFinite(z)&&(s.y<z+Uo&&(s.y=z+Uo),R.altitude=s.y-z)}}else D.lookAt(B,bt,Math.abs(bt.y)>.99?we:ce),f.setFromRotationMatrix(D),a.copy(bt).multiplyScalar(K);Q(),Y(),R.aimTarget=null,R.invuln=a0,R.speed=K,R.throttle01=Kt(K/c.boostSpeed,0,1),Le.set(0,0,-1).applyQuaternion(f),R.aimPoint.copy(s).addScaledVector(Le,$a),r.updateMatrixWorld(!0)}function Pe(A){qe=!!A,r.visible=qe&&R.alive}function ae(){for(let A in m)delete m[A];ln(),R.hull=R.maxHull,R.shield=R.maxShield,R.energy=1,R.missiles=R.maxMissiles,R.alive=!0,R.mode="space",R.boosting=!1,R.invuln=0,R.hazard=null,R.lastUpgrade=null,s.set(0,0,0),f.identity(),a.set(0,0,0),K=0,y=0,w=0,U=!1,j=0,W=0,ne=0,Ce=0,St=0,he=0,Ot=0,lt=0,gt=0,He=0,t.hullMat.emissive.setRGB(0,0,0),Q(),Y(),R.aimTarget=null,R.aimPoint.set(0,0,-$a),R.speed=0,R.throttle01=0,R.altitude=0,R.boundaryWarning=0,R.jumpReady=1,r.visible=qe,nn()}return ae(),R}var Qt=Math.PI*2,es=new Mi,ts=new Mi,Hr=new yn,ns=new Ni,ha=new re,ma=new re,Wi=new re,Fo=new st,$t=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,r,l){return ts.compose(ha.set(t[0],t[1],t[2]),Hr.setFromEuler(ns.set(r[0],r[1],r[2])),ma.setScalar(l||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(ts):t.identity()}add(t,r={}){let l=t.index?t.toNonIndexed():t,s=r.s===void 0?1:r.s;typeof s=="number"?ma.set(s,s,s):ma.set(s[0],s[1],s[2]),r.q?Hr.copy(r.q):r.r?Hr.setFromEuler(ns.set(r.r[0],r.r[1],r.r[2])):Hr.identity(),r.p?ha.set(r.p[0],r.p[1],r.p[2]):ha.set(0,0,0),es.compose(ha,Hr,ma),this.hasBase&&es.premultiply(ts),r.c&&r.c.isColor?Fo.copy(r.c):Fo.set(r.c===void 0?8947848:r.c);let f=l.attributes.position,a=f.count-f.count%3,c=r.j===void 0?.07:r.j,m=r.g||0;for(let n=0;n<a;n+=3){let S=1+(this.rng()-.5)*2*c;for(let _=0;_<3;_++)Wi.fromBufferAttribute(f,n+_).applyMatrix4(es),this.pos.push(Wi.x,Wi.y,Wi.z),this.col.push(Fo.r*S,Fo.g*S,Fo.b*S),this.glow.push(m)}return l!==t&&l.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new ir;return t.setAttribute("position",new Fi(this.pos,3)),t.setAttribute("color",new Fi(this.col,3)),t.setAttribute("glow",new Fi(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},ze=(i,t,r)=>new Zi(i,t,r),It=(i,t,r,l=8,s=!1)=>new Un(i,t,r,l,1,s),In=(i,t=10,r=7)=>new rr(i,t,r),Nl=(i,t=0)=>new Oi(i,t),ei=(i,t,r=6,l=24,s=Qt)=>new Hi(i,t,r,l,s),bi=(i,t,r=6)=>new wi(i,t,r);function no(i,t=1,r={}){let l=Gi((i*9973^1540483477)>>>0),s=new Oi(1,t),f=s.attributes.position,a=l()*Qt,c=l()*Qt,m=l()*Qt,n=l()*Qt,S=r.sx||.85+l()*.4,_=r.sy||.68+l()*.36,o=r.sz||.85+l()*.4,y=r.amp===void 0?.2:r.amp,w=[],K=r.cuts===void 0?3:r.cuts;for(let j=0;j<K;j++){let W=l()*2-1,ne=l()*Qt,ve=Math.sqrt(1-W*W);w.push(ve*Math.cos(ne),W,ve*Math.sin(ne),.55+l()*.3)}let U=0;for(let j=0;j<f.count;j++){let W=f.getX(j),ne=f.getY(j),ve=f.getZ(j),et=1+y*Math.sin(W*3.1+a)*Math.sin(ne*2.7+c)*Math.sin(ve*3.3+m)+y*.4*Math.sin(W*7.3+ne*5.1+ve*6.2+n);W*=et,ne*=et,ve*=et;for(let Ke=0;Ke<w.length;Ke+=4){let Ce=W*w[Ke]+ne*w[Ke+1]+ve*w[Ke+2]-w[Ke+3];Ce>0&&(W-=w[Ke]*Ce*.9,ne-=w[Ke+1]*Ce*.9,ve-=w[Ke+2]*Ce*.9)}W*=S,ne*=_,ve*=o,f.setXYZ(j,W,ne,ve);let Ue=Math.sqrt(W*W+ne*ne+ve*ve);Ue>U&&(U=Ue)}return s.scale(1/U,1/U,1/U),s}function Ul(i={}){let t=new Po({vertexColors:!0,flatShading:!0,roughness:i.roughness??.78,metalness:i.metalness??.15}),r=_r("glow","float"),l=na.x.mul(.23).add(na.z.mul(.17)).add(na.y.mul(.11)),s=Dr(.6,ri(Bi.mul(i.blinkRate??3.2).add(l))),f=r.max(0).add(r.negate().max(0).mul(s));return t.emissiveNode=_r("color","vec3").mul(f),t}function Fl(i={}){let t=new Po({vertexColors:!0,flatShading:!0,roughness:i.roughness??.94,metalness:i.metalness??.05});if(i.spin){let r=_r("spin","vec4"),l=_r("ctr","vec3"),s=Bi.mul(r.w),f=Ro(s),a=ri(s),c=Ks.sub(l),m=r.xyz;t.positionNode=l.add(c.mul(f)).add(qs(m,c).mul(a)).add(m.mul(or(m,c)).mul(f.oneMinus()))}return t}function Ol(i){let t=i.count,r=i.box,l=i.rng||Math.random,s=new Float32Array(t*4);for(let ne=0;ne<t*4;ne++)s[ne]=l();let f=Co(new gr(s,4)),a=cn(new re),c=cn(new st(i.color)),m=cn(i.opacity??1),n=i.flutter||0,S=f.w.mul(Qt),_=ea(f.xyz.add(a.div(r)).sub(Wa.div(r))).sub(.5).mul(r),o=pn(ri(Bi.mul(1.3).add(S)),ri(Bi.mul(.9).add(S.mul(1.7))).mul(.5),Ro(Bi.mul(1.1).add(S.mul(2.3)))).mul(n),y=new Lo({transparent:!0,depthWrite:!1,blending:i.additive?Vn:Na});y.positionNode=Wa.add(_).add(o),y.scaleNode=Rn(i.size).mul(f.w.mul(.8).add(.6));let w=Rn(1).sub(pi(.62,.98,_.length().div(r*.5))),K=Qi().sub(.5).length().mul(2),U=Rn(1).sub(pi(.15,1,K)),j=c;i.twinkle&&(j=c.mul(ri(Bi.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(i.twinkle).add(.3))),i.embers&&(j=c.mul(Dr(1-i.embers,f.y).mul(3.2).add(.35))),y.colorNode=j,y.opacityNode=U.mul(w).mul(m),y.fog=!!i.fog;let W=new xo(y);return W.count=t,W.frustumCulled=!1,W.renderOrder=5,{object:W,uDrift:a,uColor:c,uOpacity:m,update(ne,ve,et,Ue){a.value.x+=ve*ne,a.value.y+=et*ne,a.value.z+=Ue*ne},dispose(){y.dispose()}}}var io=0,ro=1,is=2;function rs(i,t,r,l,s,f,a,c,m,n,S,_,o){let y={position:new re,radius:0,type:i,r:c,ax:t,ay:r,az:l,bx:s,by:f,bz:a,nx:m,ny:n,nz:S,R:_||0,ref:o||null,active:!0,_hs:0};return i===ro?(y.position.set((t+s)/2,(r+f)/2,(l+a)/2),y.radius=Math.hypot(s-t,f-r,a-l)/2+c):(y.position.set(t,r,l),y.radius=i===is?_+c:c),y}var oo=(i,t,r,l,s)=>rs(io,i,t,r,i,t,r,l,0,1,0,0,s),M0=(i,t,r,l,s,f,a,c)=>rs(ro,i,t,r,l,s,f,a,0,1,0,0,c),os=(i,t,r,l,s,f,a,c,m)=>rs(is,i,t,r,i,t,r,c,l,s,f,a,m),Ln={x:0,y:0,z:0};function _a(i,t,r,l){if(i.type===io){Ln.x=i.ax,Ln.y=i.ay,Ln.z=i.az;return}if(i.type===ro){let o=i.bx-i.ax,y=i.by-i.ay,w=i.bz-i.az,K=o*o+y*y+w*w,U=K>0?((t-i.ax)*o+(r-i.ay)*y+(l-i.az)*w)/K:0;U=U<0?0:U>1?1:U,Ln.x=i.ax+o*U,Ln.y=i.ay+y*U,Ln.z=i.az+w*U;return}let s=t-i.ax,f=r-i.ay,a=l-i.az,c=s*i.nx+f*i.ny+a*i.nz,m=s-i.nx*c,n=f-i.ny*c,S=a-i.nz*c,_=Math.sqrt(m*m+n*n+S*S);_<1e-6&&(Math.abs(i.nx)<.9?(m=0,n=-i.nz,S=i.ny):(m=i.nz,n=0,S=-i.nx),_=Math.sqrt(m*m+n*n+S*S)),Ln.x=i.ax+m/_*i.R,Ln.y=i.ay+n/_*i.R,Ln.z=i.az+S/_*i.R}function va(i,t,r,l,s,f){_a(i,t,r,l);let a=t-Ln.x,c=r-Ln.y,m=l-Ln.z,n=a*a+c*c+m*m,S=i.r+s;if(n>=S*S)return 0;let _=Math.sqrt(n);return _>1e-6?f.set(a/_,c/_,m/_):f.set(0,1,0),S-_}function as(i,t,r,l,s,f,a,c,m){let n=-1;if(i.type===io)n=Ho(t,r,l,s,f,a,i.ax,i.ay,i.az,i.r);else if(i.type===ro)n=T0(t,r,l,s,f,a,i);else{let j=Ho(t,r,l,s,f,a,i.ax,i.ay,i.az,i.R+i.r);if(j<0||j>c)return-1;for(let W=0;W<48&&j<=c;W++){let ne=t+s*j,ve=r+f*j,et=l+a*j;_a(i,ne,ve,et);let Ue=Math.hypot(ne-Ln.x,ve-Ln.y,et-Ln.z)-i.r;if(Ue<.03){n=j;break}j+=Ue}}if(n<0||n>c)return-1;let S=t+s*n,_=r+f*n,o=l+a*n;_a(i,S,_,o);let y=S-Ln.x,w=_-Ln.y,K=o-Ln.z,U=Math.sqrt(y*y+w*w+K*K);return U>1e-6?m.set(y/U,w/U,K/U):m.set(-s,-f,-a),n}function Ho(i,t,r,l,s,f,a,c,m,n){let S=i-a,_=t-c,o=r-m,y=S*l+_*s+o*f,w=S*S+_*_+o*o-n*n;if(w<=0)return 0;let K=y*y-w;return K<0||y>0?-1:-y-Math.sqrt(K)}function T0(i,t,r,l,s,f,a){let c=a.bx-a.ax,m=a.by-a.ay,n=a.bz-a.az,S=i-a.ax,_=t-a.ay,o=r-a.az,y=c*c+m*m+n*n,w=c*l+m*s+n*f,K=c*S+m*_+n*o,U=l*S+s*_+f*o,j=S*S+_*_+o*o,W=a.r;if(_a(a,i,t,r),(i-Ln.x)**2+(t-Ln.y)**2+(r-Ln.z)**2<=W*W)return 0;let ne=y-w*w;if(ne>1e-9){let Ue=y*U-K*w,Ke=y*j-K*K-W*W*y,Ce=Ue*Ue-ne*Ke;if(Ce<0)return-1;let Gt=(-Ue-Math.sqrt(Ce))/ne,xt=K+Gt*w;if(xt>0&&xt<y)return Gt>=0?Gt:-1;let Ot=xt<=0?a.ax:a.bx,lt=xt<=0?a.ay:a.by,je=xt<=0?a.az:a.bz;return Ho(i,t,r,l,s,f,Ot,lt,je,W)}let ve=Ho(i,t,r,l,s,f,a.ax,a.ay,a.az,W),et=Ho(i,t,r,l,s,f,a.bx,a.by,a.bz,W);return ve<0?et:et<0?ve:Math.min(ve,et)}function Hl(i){let t=tl(i),r=[],l=[],s=new re,f=new re,a={t:-1,collider:null,normal:new re};return{list:r,hit:a,add(c){return r.push(c),t.insert(c),c},collide(c,m,n,S,_,o){s.set(c,m,n),t.query(s,S,l);let y=0;for(let w=0;w<l.length;w++){let K=l[w];if(!K.active||K===o)continue;let U=va(K,c,m,n,S,f);U>y&&(y=U,_.copy(f),a.collider=K)}return y},raycast(c,m,n,S,_,o,y){a.t=-1,a.collider=null;let w=1/0,K=i;for(let U=0;U<y;U+=K){let j=Math.min(y,U+K),W=(U+j)*.5;s.set(c+S*W,m+_*W,n+o*W),t.query(s,(j-U)*.5+.01,l);for(let ne=0;ne<l.length;ne++){let ve=l[ne];if(!ve.active)continue;let et=as(ve,c,m,n,S,_,o,y,f);et>=0&&et<w&&(w=et,a.t=et,a.collider=ve,a.normal.copy(f))}if(w<=j)break}return a.t>=0},near(c,m,n,S){t.query(c,m,l);let _=S;for(let o=0;o<l.length;o++){let y=l[o];if(!y.active)continue;let w=m+y.radius;y.position.distanceToSquared(c)<w*w&&(n[_++]=y)}return _},overlaps(c,m,n,S){s.set(c,m,n),t.query(s,S,l);for(let _=0;_<l.length;_++){let o=l[_];if(o.active&&va(o,c,m,n,S,f)>0)return!0}return!1},clear(){t.clear(),r.length=0}}}var Fn=(i,t,r,l)=>({t:io,a:[i,t,r],r:l}),Sn=(i,t,r,l,s,f,a)=>({t:ro,a:[i,t,r],b:[l,s,f],r:a}),b0=(i,t,r,l,s,f,a,c)=>({t:is,a:[i,t,r],n:[l,s,f],R:a,r:c}),Jn=new re,xr=new re,ga=new re,M_=new Mi;function Bl(i,t,r,l,s){for(let f=0;f<i.length;f++){let a=i[f];Jn.set(a.a[0],a.a[1],a.a[2]).applyMatrix4(t);let c;a.t===io?c=oo(Jn.x,Jn.y,Jn.z,a.r*r,l):a.t===ro?(xr.set(a.b[0],a.b[1],a.b[2]).applyMatrix4(t),c=M0(Jn.x,Jn.y,Jn.z,xr.x,xr.y,xr.z,a.r*r,l)):(ga.set(a.n[0],a.n[1],a.n[2]).transformDirection(t),c=os(Jn.x,Jn.y,Jn.z,ga.x,ga.y,ga.z,a.R*r,a.r*r,l)),s.push(c)}return s}var to=11844808,lr=9081502,cr=4870748,R0=1846362,Er=16766106,Oo=8382207,fr=16725032,A0=4259696,Sr=16742950;function Gl(i){let t=new $t(i),r=new $t(i);t.add(It(7,7,124,10),{c:lr});for(let s of[-30,-18,18,30])t.add(It(9,9,4,10),{p:[0,s,0],c:cr});t.add(In(18,16,10),{c:to}),t.add(ei(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Er,g:2.4,j:0});for(let s of[-8.5,8.5])t.add(ei(16,.6,4,36),{p:[0,s,0],r:[Math.PI/2,0,0],c:Er,g:2,j:0});t.add(It(13,13,16,12),{p:[0,46,0],c:to}),t.add(ei(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Er,g:2.2,j:0}),t.add(ei(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:Oo,g:1.8,j:0}),t.add(bi(13,9,12),{p:[0,58.5,0],c:lr}),t.add(It(.6,.6,30,5),{p:[0,76,0],c:cr}),t.add(bi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:to}),t.add(In(1.2,6,4),{p:[0,91.5,0],c:fr,g:-5,j:0}),t.add(It(10,11,20,10),{p:[0,-48,0],c:to}),t.add(bi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:lr}),t.add(ei(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Er,g:2,j:0});for(let s of[-1,1])t.add(ze(44,4,4),{p:[s*32,-40,0],c:lr}),t.add(ze(7,9,9),{p:[s*56,-40,0],c:to}),t.add(ze(.6,5,5),{p:[s*59.8,-40,0],c:Oo,g:1.6,j:0}),t.add(In(.9,6,4),{p:[s*56,-34.6,0],c:s>0?A0:fr,g:-4,j:0});for(let s of[-1,1]){t.add(ze(2.4,2.4,74),{p:[0,32,s*44],c:cr});for(let f=0;f<3;f++){let a=s*(21+f*22);t.add(ze(32,.5,19),{p:[0,32,a],c:R0,j:.15}),t.add(ze(32.6,.7,.7),{p:[0,32,a-9.6],c:lr}),t.add(ze(32.6,.7,.7),{p:[0,32,a+9.6],c:lr})}t.add(In(.8,6,4),{p:[0,33.5,s*81],c:Er,g:-3.5,j:0})}for(let s=0;s<9;s++)t.add(ze(.8,.8,.8),{p:[7.3,-27+s*6.6,0],c:s%2?Oo:Er,g:-2.6,j:0});r.add(ei(62,5.6,8,72),{r:[Math.PI/2,0,0],c:to}),r.add(ei(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Er,g:2.3,j:0}),r.add(ei(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:Oo,g:1.5,j:0});for(let s=0;s<4;s++){let f=s*Math.PI/2;r.add(It(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:lr})}for(let s=0;s<12;s++){let f=s*Qt/12+.26;r.add(ze(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:s%3?lr:cr}),r.add(In(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:s%2?fr:Oo,g:-3,j:0})}let l=[Sn(0,-66,0,0,62,0,10),Fn(0,0,0,19),Fn(0,47,0,14),Fn(0,-50,0,12),Sn(-60,-40,0,60,-40,0,5),Sn(0,32,-78,0,32,-12,10),Sn(0,32,12,0,32,78,10),b0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:r.build(),colliders:l,radius:100}}function kl(i){let t=new $t(i),r=5922664,l=4541010,s=3027512,f=9054756,a=3814964,c=(_,o,y,w,K,U)=>t.add(It(w,y,o-_,6),{p:[0,0,(_+o)/2],r:[Math.PI/2,0,0],s:[1,1,K],c:U});c(-150,-95,5,15,.55,r),c(-95,-16,15,24,.58,r),t.add(ze(6,6,120),{p:[0,12,-80],c:l}),t.add(ze(46,2,40),{p:[0,-2,-45],c:l}),t.add(ze(48,.8,4),{p:[0,-.6,-64],c:f});for(let _ of[-118,-70,-38]){t.add(ze(8,3,8),{p:[0,16,_],c:s}),t.add(It(3.6,4,3,8),{p:[0,19,_],c:l});for(let o of[-1,1])t.add(It(.6,.6,12,5),{p:[o*1.4,19.6,_-6],r:[Math.PI/2+(_===-70?.25:0),0,0],c:s})}for(let _=0;_<10;_++){let o=-140+i()*120,y=i()<.5?-1:1;t.add(ze(2+i()*3,1.5+i()*2,2+i()*4),{p:[y*(6+(o+150)*.12),(i()-.3)*8,o],c:Sr,g:2.6+i()*1.5,j:0})}for(let _=0;_<5;_++)t.add(ei(19-_*1.2,.7,4,10,Math.PI*(.9+i()*.4)),{p:[0,0,-14+_*2.2],r:[0,0,i()*2],s:[1,.62,1],c:a});t.add(ze(10,6,6),{p:[3,-2,-13],c:Sr,g:3.4,j:0}),t.add(In(1.1,6,4),{p:[0,8,-150],c:fr,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),c(0,108,24,26,.6,r),t.add(ze(54,2.2,46),{p:[0,-3,50],c:l}),t.add(ze(56,.9,4),{p:[0,-1.6,30],c:f}),t.add(ze(13,22,18),{p:[0,22,66],c:l}),t.add(ze(20,5,11),{p:[0,34,64],c:r}),t.add(ze(18,1.1,.4),{p:[0,34.6,58.4],c:Er,g:1.1,j:0}),t.add(It(.5,.5,14,5),{p:[4,43,66],c:s}),t.add(In(.9,6,4),{p:[4,50.5,66],c:fr,g:-4.5,j:0});for(let[_,o,y]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(It(8,7,14,10),{p:[_,o,113],r:[Math.PI/2,0,0],c:s}),t.add(It(5.6,5.6,.6,10),{p:[_,o,120.2],r:[Math.PI/2,0,0],c:y?5943551:1711136,g:y?1.4:0,j:0});for(let _=0;_<6;_++)t.add(ze(2.5,2,3),{p:[(i()-.5)*40,6+i()*8,10+i()*90],c:Sr,g:2.4+i(),j:0});for(let _=0;_<4;_++)t.add(ei(21-_*1.4,.8,4,10,Math.PI*(.8+i()*.5)),{p:[0,0,1+_*2],r:[0,0,1+i()*2],s:[1,.6,1],c:a});let m=t.baseMatrix(new Mi);t.clearBase();let n=[Sn(0,0,-146,0,0,-95,9),Sn(0,0,-95,0,0,-18,17),Fn(0,14,-80,8)],S=[Sn(0,0,4,0,0,106,19),Fn(0,24,66,13),Fn(0,2,114,15)];return y0(S,m,n),{hull:t.build(),colliders:n,radius:160}}function y0(i,t,r){for(let l of i)Jn.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t),l.t===io?r.push(Fn(Jn.x,Jn.y,Jn.z,l.r)):(xr.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),r.push(Sn(Jn.x,Jn.y,Jn.z,xr.x,xr.y,xr.z,l.r)))}function Vl(i,t,r,l,s,f){let a=Math.floor(t()*6);i.setBase([r,l,s],[t()*Qt,t()*Qt,t()*Qt],f);let c=[lr,cr,5922664,6965818][Math.floor(t()*4)],m;switch(a){case 0:i.add(ze(14,.9,8),{c}),i.add(ze(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),m=7.5;break;case 1:i.add(ze(1.4,1.4,24),{c:cr}),i.add(ze(1.4,1.4,24),{p:[4,0,0],c:cr});for(let n=-2;n<=2;n++)i.add(ze(4,.6,.6),{p:[2,0,n*5],r:[0,.6,0],c:cr});m=12;break;case 2:i.add(ze(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),i.add(ze(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),m=7.5;break;case 3:i.add(no(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),m=4.5;break;case 4:i.add(It(2.2,2.2,12,8),{c}),i.add(It(2.5,2.5,1,8),{p:[0,4,0],c:cr}),m=6.5;break;default:i.add(ze(8,5,8),{c}),i.add(ze(3,2,3),{p:[1,2.8,1],c:Sr,g:2.6,j:0}),m=6;break}return i.clearBase(),m*f}function zl(i,t=45){let r=new $t(i),l=new $t(i),s=9214122,f=3818064,a=7334143;r.add(ei(t,3,10,80),{c:s}),r.add(ei(t+3.3,1,6,80),{c:f}),r.add(ei(t-2.7,.5,4,80),{c:a,g:2.6,j:0});for(let c=0;c<12;c++){let m=c*Qt/12,n=Math.cos(m),S=Math.sin(m);r.add(ze(7,9,10),{p:[n*t,S*t,0],r:[0,0,m],c:c%3===0?12897496:s}),r.add(ze(.6,7.6,10.5),{p:[n*(t+3.6),S*(t+3.6),0],r:[0,0,m],c:a,g:2.3,j:0})}for(let c=0;c<4;c++){let m=c*Qt/4+Qt/8,n=Math.cos(m),S=Math.sin(m);r.add(ze(16,4,4),{p:[n*(t+10),S*(t+10),0],r:[0,0,m],c:f}),r.add(bi(3.2,7,6),{p:[n*(t+17),S*(t+17),0],r:[0,0,m-Math.PI/2],c:s}),r.add(In(1.6,8,6),{p:[n*(t+21),S*(t+21),0],c:a,g:4,j:0})}l.add(ei(t-5.5,.6,4,72),{c:a,g:3,j:0});for(let c=0;c<24;c++){let m=c*Qt/24,n=Math.cos(m),S=Math.sin(m);l.add(ze(2.2,.8,.8),{p:[n*(t-5.5),S*(t-5.5),0],r:[0,0,m],c:c%2?16777215:a,g:2.5,j:0})}return{frame:r.build(),inner:l.build(),R:t,innerR:t-3}}function T_(i){let t=new $t(i),r=6287584;t.add(It(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(It(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(ei(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:r,g:2.6,j:0}),t.add(ei(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:r,g:2.2,j:0});for(let l=0;l<6;l++){let s=l*Qt/6+Qt/12,f=Math.cos(s),a=Math.sin(s);t.add(ze(.6,.6,.6),{p:[f*7.9,1.25,a*7.9],c:r,g:-3,j:0}),t.add(ze(1.6,.2,.5),{p:[f*5,1.32,a*5],r:[0,-s,0],c:r,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function w0(i,t){let r=new $t(i),l=t.concrete;r.add(ze(12,3.8,9),{p:[0,1.6,0],c:l}),r.add(ze(13,.9,10),{p:[0,3.9,0],c:5591626}),r.add(ze(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c:l}),r.add(ze(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),r.add(ze(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),r.add(It(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),r.add(ze(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:fr,g:-3,j:0}),r.add(It(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let s=0;s<4;s++)r.add(ze(1.6,.7,1),{p:[-6.6+s*1.5*(s%2?1:.6),.35,5.6+s%2*.3],r:[0,i()*.4,0],c:t.sandbags,j:.12});return{geometry:r.build(),colliders:[Fn(-3,1.6,0,5.3),Fn(3,1.6,0,5.3)]}}function C0(i){let t=new $t(i),r=6179390;return t.add(ze(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:r}),t.add(ze(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:r}),t.add(ze(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[Fn(0,1.2,0,2)]}}function P0(i,t){let r=new $t(i);for(let l=0;l<2;l++)for(let s=0;s<5-l;s++){let f=-3.4+s*1.7+l*.85,a=Math.abs(f)*Math.abs(f)*.06;r.add(ze(1.65,.72,.95),{p:[f,.36+l*.7,a],r:[0,-f*.12+(i()-.5)*.15,(i()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:r.build(),colliders:[Fn(-2.6,.7,.4,1.3),Fn(0,.7,0,1.3),Fn(2.6,.7,.4,1.3)]}}function L0(i){let t=new $t(i),r=4078132,l=2762532,s=5917242;t.add(ze(4.2,1.6,7),{p:[0,1.4,0],c:r}),t.add(ze(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:r});for(let f of[-1,1]){t.add(ze(1.1,1.3,7.6),{p:[f*2.5,.7,0],c:l});for(let a=0;a<4;a++)t.add(It(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+a*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(It(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:s}),t.add(It(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c:l}),t.add(ze(.8,.5,.8),{p:[-1,2.2,2.4],c:Sr,g:1.6,j:0}),t.add(ze(.5,.4,.6),{p:[1.4,2.1,-1.5],c:Sr,g:1.2,j:0}),{geometry:t.build(),colliders:[Fn(0,1.6,-1.8,2.8),Fn(0,1.6,1.8,2.8)]}}function I0(i){let t=new $t(i),r=6975094,l=4869718,s=2788040;t.add(It(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:r}),t.add(bi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c:l}),t.add(ze(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c:l}),t.add(ze(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c:l}),t.add(ze(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:r}),t.add(ze(17,.6,1.2),{p:[0,2.8,-6],c:s}),t.add(ze(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(ei(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+i()],s:[1,.64,1],c:3814964});return t.add(ze(3,2,2.4),{p:[2.5,2.4,4],c:Sr,g:2.6,j:0}),t.add(ze(2,1.4,2),{p:[-3.5,1,20],c:Sr,g:3,j:0}),t.add(In(.6,6,4),{p:[0,12,21],c:fr,g:-4,j:0}),{geometry:t.build(),colliders:[Sn(0,.5,-30,0,.5,-6,5.6),Sn(0,.5,-6,0,.5,23,7.5),Sn(-18,-1.2,8,8,-1.2,8,3.2)]}}function D0(i){let t=new $t(i),r=7238264,l=4869716,s=34;for(let f=0;f<4;f++){let a=f*Qt/4+Qt/8,c=Math.cos(a),m=Math.sin(a);t.add(It(.22,.3,s,4),{p:[c*1.2,s/2,m*1.2],r:[m*.06,0,-c*.06],c:r})}for(let f=3;f<s-2;f+=4.5){let a=2.6-f*.035;t.add(ze(a*1.9,.18,.18),{p:[0,f,a*.95*.72],c:l}),t.add(ze(a*1.9,.18,.18),{p:[0,f,-a*.95*.72],c:l}),t.add(ze(.18,.18,a*1.9),{p:[a*.95*.72,f,0],c:l}),t.add(ze(.18,.18,a*1.9),{p:[-a*.95*.72,f,0],c:l})}return t.add(bi(2.6,1.1,10),{p:[1.8,s*.72,0],r:[0,0,-1.9],c:13685976}),t.add(bi(1.8,.8,10),{p:[-1.5,s*.55,.6],r:[.3,0,1.8],c:13685976}),t.add(ze(2.2,1.6,2.2),{p:[0,1,0],c:l}),t.add(It(.12,.12,6,4),{p:[0,s+3,0],c:r}),t.add(In(.55,6,4),{p:[0,s+6.2,0],c:fr,g:-5,j:0}),t.add(In(.35,6,4),{p:[1.1,s*.5,1.1],c:fr,g:-3.5,j:0}),{geometry:t.build(),colliders:[Sn(0,0,0,0,s+5,0,1.9)]}}function N0(i){let t=new $t(i),r=14725152,l=1973790;t.add(It(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(In(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(It(2.26,2.26,.6,12,!0),{p:[0,2,0],c:r}),t.add(It(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c:l}),t.add(It(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:r}),t.add(It(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(In(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let s=0;s<4;s++){let f=s*Qt/4+.4;t.add(ze(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[Sn(0,1.9,0,0,4.6,0,2.4)]}}function U0(i,t){let r=new $t(i);return r.add(no(Math.floor(i()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:r.build(),colliders:[Fn(0,.35,0,.82)]}}function F0(i,t){let r=new $t(i),l=0,s=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let a=2.6-f*.45,c=3.4+i()*1.4;r.add(no(Math.floor(i()*1e6),0,{sy:1}),{p:[0,l+c/2,0],s:[a,c*.62,a],c:s[f],j:.08}),l+=c*.92}return r.add(no(Math.floor(i()*1e6),0),{p:[.3,l+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:r.build(),colliders:[Sn(0,0,0,0,l,0,2.2),Fn(.3,l+.8,0,3)]}}function O0(i,t){let r=new $t(i),l=5929530,s=4876850;r.add(It(.55,.7,6.5,7),{p:[0,3.25,0],c:l}),r.add(In(.55,7,4),{p:[0,6.5,0],c:l});for(let[f,a,c]of[[1,2.6,2.4],[-1,3.6,1.8]])r.add(It(.36,.36,1.4,6),{p:[f*.9,a,0],r:[0,0,Math.PI/2],c:s}),r.add(It(.36,.4,c,6),{p:[f*1.55,a+c/2,0],c:s}),r.add(In(.28,6,4),{p:[f*1.55,a+c+.1,0],c:t.accent,g:1.6,j:0});return r.add(In(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:r.build(),colliders:[Sn(0,0,0,0,6.5,0,.9)]}}function H0(i){let t=new $t(i),r=4+Math.floor(i()*3);for(let l=0;l<r;l++){let s=l*Qt/r+i(),f=l===0?0:.25+i()*.35,a=l===0?11:5+i()*5,c=l===0?1.6:.8+i()*.6;t.add(bi(c,a,5),{p:[Math.cos(s)*(l?1.4:0),a/2-.3,Math.sin(s)*(l?1.4:0)],r:[Math.sin(s)*f,i()*Qt,-Math.cos(s)*f],c:i()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[Sn(0,0,0,0,9,0,1.6)]}}function B0(i){let t=new $t(i);t.add(It(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let r=0;r<4;r++){let l=3.4-r*.7,s=3+r*2.4;t.add(bi(l,3.6,7),{p:[0,s+1.8,0],r:[0,i(),0],c:2381898}),t.add(bi(l*.82,1.3,7),{p:[0,s+3,0],r:[0,i(),0],c:15660280})}return{geometry:t.build(),colliders:[Sn(0,0,0,0,12,0,1.4)]}}function G0(i){let t=new $t(i),r=5+Math.floor(i()*4),l=0;for(let s=0;s<r;s++){let f=i()*Qt,a=s===0?0:1.2+i()*1.6,c=3+i()*7;l=Math.max(l,c),t.add(It(.85,.9,c,6),{p:[Math.cos(f)*a,c/2,Math.sin(f)*a],c:i()<.5?2367518:3156520,j:.1})}return t.add(ze(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,i()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[Sn(0,0,0,0,l,0,2.4)]}}function k0(i){let t=new $t(i);t.add(It(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(It(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let r=0;r<5;r++){let l=i()*Qt;t.add(ze(.25,.2,2.4),{p:[Math.cos(l)*2.4,1.5,Math.sin(l)*2.4],r:[.6,-l,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[Fn(0,1.2,0,3.2)]}}function V0(i,t){let r=new $t(i),l=5916214,s=t.foliage,f=4104288,a=t.accent,c=26;r.add(It(1.3,2.4,c,7,!0),{p:[0,c/2,0],c:l});for(let m=0;m<3;m++){let n=m*Qt/3+i();r.add(bi(1.1,6,5),{p:[Math.cos(n)*2.2,1.6,Math.sin(n)*2.2],r:[Math.sin(n)*1,0,-Math.cos(n)*1],c:l})}for(let m=0;m<3;m++){let n=m*Qt/3+i(),S=Math.cos(n),_=Math.sin(n),o=c-6+m*2.5;r.add(It(.4,.6,7,5,!0),{p:[S*3,o,_*3],r:[_*.9,0,-S*.9],c:l}),r.add(In(5.5-m*.6,8,4),{p:[S*5.6,o+3,_*5.6],s:[1,.36,1],c:m%2?f:s,j:.1});for(let y=0;y<2;y++)r.add(Nl(.5,0),{p:[S*5.6+(i()-.5)*6,o+1.2,_*5.6+(i()-.5)*6],c:a,g:2.2,j:0})}return r.add(In(8,9,4),{p:[0,c+2,0],s:[1,.34,1],c:s,j:.1}),r.add(In(5,8,4),{p:[.8,c+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:r.build(),colliders:[Sn(0,0,0,0,c,0,2.6),Fn(0,c+2.5,0,8.5)]}}function z0(i){let t=new $t(i),r=7+Math.floor(i()*3);for(let l=0;l<r;l++){let s=l*Qt/r+i()*.4,f=Math.cos(s),a=Math.sin(s),c=2.2+i()*1.2;t.add(ze(.7,.08,c),{p:[f*c*.45,.6+i()*.3,a*c*.45],r:[.5,-s+Math.PI/2,0],c:i()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function W0(i,t){let r=new $t(i),l=7;r.add(It(.7,1.1,l,7),{p:[0,l/2,0],c:14209216}),r.add(In(4.6,12,5,0),{p:[0,l,0],s:[1,.42,1],c:11553440,j:.1}),r.add(It(4.1,4.1,.25,12),{p:[0,l-.25,0],c:t.accent,g:1.4,j:0});for(let s=0;s<6;s++){let f=i()*Qt,a=i()*3;r.add(In(.35,5,3),{p:[Math.cos(f)*a,l+1.75,Math.sin(f)*a],c:15786224})}return{geometry:r.build(),colliders:[Sn(0,0,0,0,l,0,1.2),Fn(0,l+.5,0,4.4)]}}function X0(i){let t=new $t(i),r=9071174,l=0,s=0,f=.12+i()*.18,a=6,c=2.4;for(let m=0;m<a;m++){let n=f*(1+m*.35);t.add(It(.36-m*.025,.42-m*.025,c,6,!0),{p:[l+Math.sin(n)*c/2,s+Math.cos(n)*c/2,0],r:[0,0,-n],c:m%2?r:8019004}),l+=Math.sin(n)*c,s+=Math.cos(n)*c}for(let m=0;m<8;m++){let n=m*Qt/8+i()*.3;t.add(ze(5.6,.1,1.1),{p:[l+Math.cos(n)*2.6,s-.6,Math.sin(n)*2.6],r:[0,-n,-.42],c:m%2?4102706:3046954})}for(let m=0;m<3;m++)t.add(Nl(.34,0),{p:[l+(i()-.5)*.8,s-.5,(i()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[Sn(0,0,0,l,s,0,.9)]}}function q0(i,t){let r=new $t(i),l=4+Math.floor(i()*4),s=[11563263,7399679,14708944,10125567],f=0;for(let a=0;a<l;a++){let c=a*Qt/l+i(),m=a===0?.05:.3+i()*.4,n=a===0?7+i()*3:2.5+i()*4,S=a===0?1.1:.5+i()*.4,_=Math.cos(c),o=Math.sin(c),y=s[Math.floor(i()*s.length)],w=o*m,K=-_*m;Hr.setFromEuler(ns.set(w,0,K)),Wi.set(0,1,0).applyQuaternion(Hr);let U=_*(a?.9:0),j=o*(a?.9:0);r.add(It(S,S*1.05,n,6),{p:[U+Wi.x*n/2,Wi.y*n/2-.2,j+Wi.z*n/2],r:[w,0,K],c:y,g:.35,j:.12}),r.add(bi(S,S*2.2,6),{p:[U+Wi.x*(n+S*1.1),Wi.y*(n+S*1.1)-.2,j+Wi.z*(n+S*1.1)],r:[w,0,K],c:y,g:1.6,j:0}),f=Math.max(f,n)}return{geometry:r.build(),colliders:[Sn(0,0,0,0,f*.8,0,1.6)]}}function Y0(i){let t=new $t(i),r=40;t.add(It(3.2,3.8,r,6),{p:[0,r/2,0],c:9067224,g:.22,j:.1}),t.add(bi(3.2,8,6),{p:[0,r+4,0],c:13148415,g:1.8,j:0});for(let l=0;l<3;l++){let s=l*Qt/3+i(),f=Math.cos(s),a=Math.sin(s),c=10+i()*10;t.add(It(1.3,1.5,c,6),{p:[f*3.4,c/2-.5,a*3.4],r:[a*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[Sn(0,0,0,0,r+6,0,3.8)]}}var b_={bunker:{build:w0,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:C0,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:P0,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:L0,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:I0,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:D0,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:N0,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:U0,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:F0,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:O0,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:H0,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:B0,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:G0,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:k0,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:V0,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:z0,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:W0,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:X0,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:q0,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:Y0,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var mi=Math.PI*2,hi=700,K0=1800,Br=2500,Wl=45,Ea=()=>typeof performance<"u"?performance.now():Date.now(),ss=null,Bo=192,Ta=96,lo=new re(.28,.92,-.27).normalize();function j0(){let i=new Uint8Array(Bo*Ta*4);for(let t=0;t<Ta;t++){let r=(t+.5)/Ta*Math.PI,l=Math.sin(r),s=-Math.cos(r);for(let f=0;f<Bo;f++){let a=(f+.5)/Bo*mi,c=-Math.cos(a)*l,m=Math.sin(a)*l,n=c*lo.x+s*lo.y+m*lo.z,S=Math.exp(-n*n*9),_=oa(c*2.1+3.7,s*2.1,m*2.1,4),o=oa(c*3.3+11,s*3.3+7,m*3.3,3),y=oa(c*5.5-4,s*5.5,m*5.5+9,2),w=(t*Bo+f)*4;i[w]=Math.min(255,(aa(.44,.74,_)*(.45+.75*S)+S*.12)*255),i[w+1]=aa(.5,.74,o)*255,i[w+2]=aa(.5,.68,y)*S*255,i[w+3]=255}}return i}var ao=null;function Z0(){if(!ao){let t=Gi(14580241),r=64;ao=new Uint8Array(r*r*4);for(let l=0;l<r*r;l++){let s=(t()*.7+t()*.3)*255;ao[l*4]=s,ao[l*4+1]=t()*255,ao[l*4+3]=255}}let i=new Zr(ao,64,64,Kr,Yr);return i.wrapS=i.wrapT=Xr,i.magFilter=qr,i.minFilter=Eo,i.generateMipmaps=!0,i.colorSpace=jr,i.needsUpdate=!0,i}var ql=i=>[i>>16&255,i>>8&255,i&255],xa=i=>i?i.map(([t,r])=>[t,ql(r)]):void 0,Sa=new re,ls=new re,ft=new re,so=new re,D_=new yn,Xl=new Mi,Ma=new st,Q0=new re(0,0,1);function N_(i,t){t=t||{};let r=Ea(),l=No[t.envId]?t.envId:"desert",s=No[l],f=((t.seed|0)>>>0^sa("space:"+(t.index||0)))>>>0,a=Gi(f),c=!!(i&&i.isPhone),m=t.starColor&&t.starColor.isColor?t.starColor.clone():new st(1,.92,.8),n=new Ui;n.name="world:space";let S=[],_=[],o=[],y=[],w=i&&i.camera&&i.camera.far?i.camera.far:3e4,K=Math.max(7e3,Math.min(2e4,w*.66)),U=a()*mi,j=I=>I.applyAxisAngle(ks.DEFAULT_UP,U),W=j(new re(0,-160,-1790).setLength(K0)),ne=j(new re(170,90,640)),ve=j(new re(.88+(a()-.5)*.3,.36+(a()-.5)*.3,.22+(a()-.5)*.3).normalize()),et=80+a()*40,Ue=j(new re(.85,.48+(a()-.5)*.3,.25).normalize().multiplyScalar(hi+560)).add(W),Ke=new re().subVectors(W,ne).normalize(),Ce=new Ws(m,3.1);Ce.position.copy(ve).multiplyScalar(1e3),Ce.target.position.set(0,0,0);let Gt=m.clone().lerp(new st(6979839),.6),xt=new st(2363930),Ot=new zs(Gt,xt,.42);n.add(Ce,Ce.target,Ot);let lt=new Ui;lt.name="sky";let je=new Ui;je.quaternion.setFromEuler(new Ni(a()*mi,a()*mi,a()*mi)),lt.add(je),n.add(lt);{ss||(ss=j0());let I=new Zr(ss,Bo,Ta,Kr,Yr);I.wrapS=Xr,I.magFilter=I.minFilter=qr,I.colorSpace=jr,I.needsUpdate=!0,o.push(I);let $=(()=>{let Re={};return m.getHSL(Re),Re.h})(),Y=new st().setHSL(($+.55+a()*.15)%1,.75,.42),se=new st().setHSL(($+.85+a()*.2)%1,.65,.36),me=new ar({side:Da,depthWrite:!1,fog:!1}),Ne=Nr(I,Qi());me.colorNode=pn(.0025,.003,.009).add(pn(Y.r,Y.g,Y.b).mul(Ne.r.mul(.34))).add(pn(se.r,se.g,se.b).mul(Ne.g.mul(.2))).mul(Rn(1).sub(Ne.b.mul(.7)));let We=new rr(K,48,24),Qe=new zn(We,me);Qe.renderOrder=20,Qe.frustumCulled=!1,Qe.name="nebula",je.add(Qe),S.push(We),_.push(me)}{let I=c?1300:2e3,$=K*.9,Y=new Float32Array(I*4),se=new Float32Array(I*4);for(let Z=0;Z<I;){let Q=a()*2-1,Ae=a()*mi,xe=Math.sqrt(1-Q*Q),Pe=xe*Math.cos(Ae),ae=Q,A=xe*Math.sin(Ae),O=Pe*lo.x+ae*lo.y+A*lo.z;if(a()>.3+.7*Math.exp(-O*O*12))continue;let J=a()<.045,z=Z*4;Y[z]=Pe*$,Y[z+1]=ae*$,Y[z+2]=A*$,Y[z+3]=$*.0034*(J?1.7+a()*.8:.55+a()*.9),Ma.setHSL(.55+a()*.17-(a()<.25?.5:0),.2+a()*.45,.8).multiplyScalar(J?3+a()*2:.35+a()*.9),se[z]=Ma.r,se[z+1]=Ma.g,se[z+2]=Ma.b,se[z+3]=a(),Z++}let me=Co(new gr(Y,4)),Ne=Co(new gr(se,4)),We=new Lo({transparent:!0,depthWrite:!1,blending:Vn,fog:!1});We.positionNode=me.xyz,We.scaleNode=me.w;let Qe=Qi().sub(.5).length().mul(2);We.colorNode=Ne.rgb.mul(ri(Bi.mul(2.2).add(Ne.a.mul(60))).mul(.15).add(.85)),We.opacityNode=Rn(1).sub(pi(0,1,Qe)).pow(2);let Re=new xo(We);Re.count=I,Re.frustumCulled=!1,Re.renderOrder=15,Re.name="stars",je.add(Re),_.push(We)}{let I=new Lo({transparent:!0,depthWrite:!1,blending:Vn,fog:!1}),$=Qi().sub(.5).mul(2),Y=$.length(),se=Rn(1).sub(pi(.035,.06,Y)),me=Jo(Y.mul(-9)).mul(1.7).add(Jo(Y.mul(-3.2)).mul(.32)),Ne=Ir(ri(Ao($.y,$.x).mul(3))).pow(28).mul(Jo(Y.mul(-5))).mul(.55),We=m,Qe=m.clone().lerp(new st(1,1,1),.65);I.colorNode=pn(Qe.r,Qe.g,Qe.b).mul(se.mul(9)).add(pn(We.r,We.g,We.b).mul(me.add(Ne))),I.opacityNode=Rn(1);let Re=new xo(I);Re.position.copy(ve).multiplyScalar(K*.8),Re.scale.setScalar(K*.5),Re.frustumCulled=!1,Re.renderOrder=16,Re.name="sun",lt.add(Re),_.push(I)}let St=s.planetLook,he=cn(ve.clone()),gt=$s({scene:n,uSunDir:he,isPhone:c}),X=f>>>5&1,De={key:"frontier-"+l+"-"+X+":planet",name:t.planetName||"PLANET",type:"rocky",paint:St.paint,r:hi,seed:7+X*31+sa(l)%40,tilt:.2+a()*.35,spin:.004,stops:xa(St.stops),ocean:xa(St.ocean),land:xa(St.land),desert:St.desert!==void 0?ql(St.desert):void 0,sea:St.sea,clouds:!!St.clouds,atmo:St.atmo,moons:[{r:et,stops:xa(St.moon)}]},Ee=gt.create(De,{x:1,y:0});Ee.group.position.copy(W),gt.runBakes(c?320:400);let ye=[],C=null,He=null;if(Ee.group.traverse(I=>{if(!I.isMesh)return;I.material&&I.material.map&&ye.push(I.material.map);let $=I.geometry&&I.geometry.parameters?I.geometry.parameters.radius:0;Math.abs($-hi)<.001&&I.material&&I.material.map?C=I:Math.abs($-et)<.001&&(He=I)}),He&&He.position.subVectors(Ue,W),C){let I=Z0();o.push(I);let $=new Po({roughness:1,metalness:0}),Y=Nr(C.material.map,Qi()),se=Nr(I,Qi().mul(bo(96,48))).r.mul(.6).add(Nr(I,Qi().mul(bo(331,165))).g.mul(.4));if($.colorNode=Y.rgb.mul(se.mul(.42).add(.79)),St.emissive){let me=St.emissive;$.emissiveNode=Y.rgb.mul(Y.rgb).mul(pn(me[0],me[1],me[2]).mul(1.6))}C.material=$,_.push($)}let qe={position:W,radius:hi,name:t.planetName||De.name,envId:l},Mt=oo(W.x,W.y,W.z,hi,null),Le=oo(Ue.x,Ue.y,Ue.z,et*.98,null),Oe=[Mt,Le],Wt=Ea(),vt=Hl(64),ht=[];{let I=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],$=a()<.6?3:2,Y=[0,1,a()<.5?2:3];for(let se=0;se<$;se++){let me=I[Y[se]];for(let Ne=0;Ne<20;Ne++){let We=j(new re(me[0]+(a()-.5)*300,me[1]+(a()-.5)*200,me[2]+(a()-.5)*300)),Qe=me[3]*(.85+a()*.3);if(We.length()+Qe*.5>Br-200||We.distanceTo(ne)<Qe+260||We.distanceTo(W)<hi+Qe+180)continue;ft.subVectors(W,ne);let Re=ft.length();ft.multiplyScalar(1/Re);let Z=Math.max(0,Math.min(Re,so.subVectors(We,ne).dot(ft)));if(so.copy(ne).addScaledVector(ft,Z).distanceTo(We)<Qe+200||ht.some(Ae=>Ae.center.distanceTo(We)<Ae.radius+Qe+150))continue;let Q=new yn().setFromEuler(new Ni((a()-.5)*1.2,a()*mi,(a()-.5)*1.2));ht.push({center:We,radius:Qe,flat:.32+a()*.2,q:Q});break}}}let Tt=4,nt=2,Rt=[],$e={desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[l]||[.07,.2];function At(I,$,Y,se,me){if(vt.overlaps(I,$,Y,se*.95+4)||ft.set(I,$,Y).distanceTo(ne)<se+120)return!1;let Ne={kind:"asteroid",position:new re(I,$,Y),r:se,size:se,hp:se*7,alive:!0,destructible:se<12,variant:me?Tt+Math.floor(a()*nt):Math.floor(a()*Tt),pool:null,idx:-1,color:new st,collider:null,q:new yn().setFromEuler(new Ni(a()*mi,a()*mi,a()*mi)),axis:new re(a()-.5,a()-.5,a()-.5).normalize(),rate:(.06+a()*.32)*Math.min(1,14/se)*(a()<.5?-1:1)};return a()<.12?Ne.color.setHSL($e[0]+(a()-.5)*.05,$e[1]+.15,.36+a()*.2):Ne.color.setHSL(.06+a()*.05,.06+a()*.16,.26+a()*.26),Ne.collider=vt.add(oo(I,$,Y,se*.86,Ne)),Rt.push(Ne),!0}{let I=c?72:96;for(let $ of ht){let Y=2+(a()<.5?1:0);for(let se=0,me=0;se<Y&&me<40;me++)ft.set((a()-.5)*1.1,(a()-.5)*1.1*$.flat,(a()-.5)*1.1).multiplyScalar($.radius).applyQuaternion($.q).add($.center),At(ft.x,ft.y,ft.z,60+a()*60,!0)&&se++;for(let se=0,me=0;se<I&&me<I*8;me++){let Ne=a()*2-1,We=a()*mi,Qe=Math.sqrt(1-Ne*Ne),Re=Math.cbrt(a())*$.radius;ft.set(Qe*Math.cos(We)*Re,Ne*Re*$.flat,Qe*Math.sin(We)*Re).applyQuaternion($.q).add($.center);let Z=3+37*Math.pow(a(),2.3);At(ft.x,ft.y,ft.z,Z,Z>30)&&se++}}}let tt=Fl({spin:!0});_.push(tt);let Jt=[];for(let I=0;I<Tt+nt;I++){let $=Rt.filter(Re=>Re.variant===I);if(!$.length){Jt.push(null);continue}let Y=I>=Tt,se=new $t(Gi(f^I*7919));se.add(no(f%9973+I*131,Y?2:1,{amp:Y?.24:.2,cuts:Y?4:3}),{c:16777215,j:.14});let me=se.build(),Ne=new gr(new Float32Array($.length*3),3),We=new gr(new Float32Array($.length*4),4);me.setAttribute("ctr",Ne),me.setAttribute("spin",We);let Qe=new oi(me,tt,$.length,{colors:!0,parent:n,name:"rocks"+I});for(let Re of $)Re.pool=Qe,Re.idx=Qe.alloc(),Qe.setTransform(Re.idx,Re.position,Re.q,Re.r),Qe.setColor(Re.idx,Re.color),Ne.setXYZ(Re.idx,Re.position.x,Re.position.y,Re.position.z),We.setXYZW(Re.idx,Re.axis.x,Re.axis.y,Re.axis.z,Re.rate);Qe.commit(),Jt.push(Qe),y.push(Qe),S.push(me)}let Xt=Ea(),sn=Ul({roughness:.55,metalness:.42});_.push(sn);let jt=null,bt=null,M="station",x={kind:"structure",destructible:!1,alive:!0};{let I=((t.index||0)+(f&1))%2===0;M=I?"station":"wreck";let $=null;for(let Q=0;Q<30&&!$;Q++){let Ae=j(new re(650+(a()-.5)*400,220+(a()-.5)*200,-900+(a()-.5)*400));Q>15&&Ae.set((a()-.5)*2600,(a()-.5)*800,(a()-.5)*2600),!(Ae.length()>Br-450||Ae.distanceTo(W)<hi+420||Ae.distanceTo(ne)<450)&&(ht.some(xe=>xe.center.distanceTo(Ae)<xe.radius+330)||($=Ae))}jt=$||j(new re(650,220,-900));let Y=new yn().setFromEuler(new Ni((a()-.5)*.7,a()*mi,(a()-.5)*.7)),se=I?Gl(Gi(f^22439)):kl(Gi(f^16068)),me=new zn(se.hull,sn);me.position.copy(jt),me.quaternion.copy(Y),me.name=M,n.add(me),S.push(se.hull),se.ring&&(bt=new zn(se.ring,sn),bt.position.copy(jt),bt.quaternion.copy(Y),bt.name="stationRing",n.add(bt),S.push(se.ring)),Xl.compose(jt,Y,ft.set(1,1,1));let Ne=[];Bl(se.colliders,Xl,1,x,Ne);for(let Q of Ne)vt.add(Q);let We=new $t(Gi(f^3563)),Qe=c?40:55;for(let Q=0,Ae=0;Q<Qe&&Ae<Qe*6;Ae++){let xe=a()*2-1,Pe=a()*mi,ae=Math.sqrt(1-xe*xe),A=95+Math.pow(a(),.8)*240;ft.set(ae*Math.cos(Pe)*A,xe*A*.45,ae*Math.sin(Pe)*A).applyQuaternion(Y).add(jt);let O=.6+a()*.9;if(vt.overlaps(ft.x,ft.y,ft.z,9*O+3))continue;let J=Vl(We,a,ft.x,ft.y,ft.z,O);vt.add(oo(ft.x,ft.y,ft.z,J*.75,x)),Q++}let Re=We.build(),Z=new zn(Re,sn);Z.name="debris",Z.frustumCulled=!1,n.add(Z),S.push(Re)}let b=zl(Gi(f^27262),Wl),D=new Ui;D.name="jumpGate",D.visible=!1;let B;{let I=null,$=-1e9,Y=96,se=Math.PI*(3-Math.sqrt(5));for(let me=0;me<Y;me++){let Ne=1-(me+.5)/Y*2,We=Math.sqrt(1-Ne*Ne),Qe=me*se,Re=ft.set(Math.cos(Qe)*We,Ne,Math.sin(Qe)*We).multiplyScalar(hi+560).add(W),Z=Re.length();if(Z>Br-400)continue;let Q=Re.distanceTo(jt)>420&&Re.distanceTo(Ue)>et+320&&Re.distanceTo(ne)>280;for(let xe of ht)Re.distanceTo(xe.center)<xe.radius+240&&(Q=!1);if(!Q)continue;let Ae=-Z+a()*150;Ae>$&&($=Ae,I=Re.clone())}B=I||W.clone().addScaledVector(ft.subVectors(ne,W).normalize(),hi+560)}D.position.copy(B);let ce=new zn(b.frame,sn),we=new zn(b.inner,sn);S.push(b.frame,b.inner);let Ze=cn(0),Je;{let I=new $o(b.innerR,64),$=new ar({transparent:!0,depthWrite:!1,blending:Vn,side:Si,fog:!1}),Y=Qi().sub(.5).mul(2),se=Y.length(),me=Ao(Y.y,Y.x),Ne=ri(me.mul(5).add(se.mul(14)).sub(Bi.mul(3.2))).mul(.5).add(.5),We=ri(se.mul(26).sub(Bi.mul(5))).mul(.5).add(.5).pow(4),Qe=pi(.6,1,se),Re=Rn(1).sub(pi(0,.35,se));$.colorNode=pn(.22,.9,1.35).mul(Ne.mul(.3).add(We.mul(.35)).add(Qe.mul(.9)).add(Re.mul(.5)).mul(Ze)),Je=new zn(I,$),Je.renderOrder=8,S.push(I),_.push($)}D.add(ce,we,Je),n.add(D);let Se=vt.add(os(B.x,B.y,B.z,0,0,1,Wl,3.4,x));Se.active=!1;let Ie=new re(0,0,1),Et=Ol({count:c?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:a});n.add(Et.object),_.push(Et.object.material);let R=Ea();console.log("[frontier/world] space "+l+": sky+planet "+(Wt-r).toFixed(1)+" ms, rocks "+(Xt-Wt).toFixed(1)+" ms, total "+(R-r).toFixed(1)+" ms; "+Rt.length+" asteroids in "+ht.length+" fields, "+M+", baking "+gt.baking);let Dt=!0,Ut=!1,ln=!1,nn=0,qn=!0,ti=0,li=!1,Dn=new re,F={planet:qe},fe={};function Ve(I,$){i&&i.events&&i.events.emit&&i.events.emit(I,$)}function ut(I){if(!I.alive)return;I.alive=!1,I.hp=0,I.collider.active=!1,I.pool.free(I.idx);let $=i&&i.fx;$&&($.explosion&&$.explosion(I.position,Math.max(.6,I.r/4),16752736),$.debris&&$.debris(I.position,Math.round(6+I.r*1.2),I.color,Math.max(.6,I.r/6))),Ve("obstacleDestroyed",{position:I.position.clone(),size:I.r,kind:"asteroid"})}let it={kind:"space",group:n,sunDir:ve,envId:l,name:t.name||"SECTOR",planet:qe,landmark:M,bounds:{center:new re(0,0,0),radius:Br},spawn:{position:ne,forward:Ke},hazardLevel:null,jumpGatePosition:null,asteroidFields:ht,update(I,$){let Y=$||i;Y&&Y.scene&&Y.scene.fog&&(Y.scene.fog=null);let se=Y&&Y.camera;se&&lt.position.copy(se.position),Ee.update(I,se),gt.baking&&gt.runBakes(c?2.5:4),bt&&bt.rotateY(I*.045);let me=Y&&Y.player,Ne=me&&me.position;if(Ut){if(nn<1){nn=Math.min(1,nn+I/1.6);let We=nn*nn*(3-2*nn);D.scale.setScalar(.05+.95*We),Ze.value=We}we.rotation.z-=I*.9,ce.rotation.z+=I*.08}if(Ne&&me.alive!==!1){let We=Ne.distanceTo(W);if(Dt&&We<hi*1.06?(Dt=!1,Ve("enterAtmosphere",F)):!Dt&&We>hi*1.12&&(Dt=!0),Ut&&!ln){let Qe=ft.subVectors(Ne,B).dot(Ie);if(li&&Qe>0!=ti>0){let Re=ti/(ti-Qe||1e-6);so.lerpVectors(Dn,Ne,Re).sub(B),so.addScaledVector(Ie,-so.dot(Ie)),so.length()<b.innerR+1&&(ln=!0,Ve("jumpGate",fe))}ti=Qe,Dn.copy(Ne),li=!0}}for(let We=0;We<Jt.length;We++)Jt[We]&&Jt[We].commit()},gravityAt(I,$){ft.subVectors(W,I);let Y=ft.length(),se=hi*2.5;if(Y>=se||Y<1)return $.set(0,0,0);let me=1-(Y-hi)/(se-hi);return $.copy(ft).multiplyScalar(3*Math.min(1,me)*me/Y)},heightAt(){return-1/0},groundNormalAt(I,$,Y){return Y.set(0,1,0)},hazardAt(){return null},collideSphere(I,$,Y){let se=vt.collide(I.x,I.y,I.z,$,Y);for(let me=0;me<Oe.length;me++){let Ne=va(Oe[me],I.x,I.y,I.z,$,Sa);Ne>se&&(se=Ne,Y.copy(Sa))}return se},raycast(I,$,Y,se){if(!(Y>0))return!1;let me=1/0,Ne=null;vt.raycast(I.x,I.y,I.z,$.x,$.y,$.z,Y)&&(me=vt.hit.t,Ne=vt.hit.collider.ref,ls.copy(vt.hit.normal));for(let We=0;We<Oe.length;We++){let Qe=as(Oe[We],I.x,I.y,I.z,$.x,$.y,$.z,Math.min(Y,me),Sa);Qe>=0&&Qe<me&&(me=Qe,Ne=null,ls.copy(Sa))}return me===1/0?!1:(se&&(se.dist=me,se.point&&se.point.set(I.x+$.x*me,I.y+$.y*me,I.z+$.z*me),se.normal&&se.normal.copy(ls),se.ref=Ne&&Ne.destructible||Ne&&Ne.kind==="asteroid"?Ne:null),!0)},obstaclesNear(I,$,Y){let se=vt.near(I,$,Y,0);for(let me=0;me<Oe.length;me++){let Ne=Oe[me],We=$+Ne.radius;Ne.position.distanceToSquared(I)<We*We&&(Y[se++]=Ne)}return Y.length>se&&(Y.length=se),se},hitObstacle(I,$,Y){!I||I.kind!=="asteroid"||!I.destructible||!I.alive||!($>0)||(I.hp-=$,I.hp<=0&&ut(I))},spawnPoints(I,$,Y){Y=Y||[],$=Math.max(0,$|0);let se=Gi((f^sa(I||"air")^Math.imul(++kt,2654435761))>>>0),me=(Re,Z)=>{(!Y[Re]||!Y[Re].isVector3)&&(Y[Re]=new re),Y[Re].copy(Z)},Ne=i&&i.player,We=Ne&&Ne.position?Ne.position:ne,Qe=0;if(I==="crate"||I==="core"){let Re=ht.map(Z=>({c:Z.center,r:Z.radius*.9,flat:Z.flat,q:Z.q})).concat([{c:jt,r:300,flat:.5,q:null}]);for(let Z=0;Z<$*80&&Qe<$;Z++){let Q=Re[Math.floor(se()*Re.length)],Ae=se()*2-1,xe=se()*mi,Pe=Math.sqrt(1-Ae*Ae),ae=(.25+.75*Math.cbrt(se()))*Q.r;if(ft.set(Pe*Math.cos(xe)*ae,Ae*ae*Q.flat,Pe*Math.sin(xe)*ae),Q.q&&ft.applyQuaternion(Q.q),ft.add(Q.c),ft.length()>Br-150||vt.overlaps(ft.x,ft.y,ft.z,9))continue;let A=!0;for(let O=0;O<Qe;O++)if(Y[O].distanceTo(ft)<(Z<$*40?110:50)){A=!1;break}A&&me(Qe++,ft)}}for(let Re=0;Qe<$&&Re<$*120;Re++){let Z=se()*2-1,Q=se()*mi,Ae=Math.sqrt(1-Z*Z),xe=400+se()*800;if(ft.set(Ae*Math.cos(Q),Z*.6,Ae*Math.sin(Q)).normalize().multiplyScalar(xe).add(We),ft.length()>Br-200&&ft.setLength(Br-200-se()*300),ft.distanceTo(W)<hi*1.15+80||ft.distanceTo(Ue)<et+80||vt.overlaps(ft.x,ft.y,ft.z,30))continue;let Pe=!0,ae=Re<$*60?260:120;for(let A=0;A<Qe;A++)if(Y[A].distanceTo(ft)<ae){Pe=!1;break}Pe&&me(Qe++,ft)}return Y.length=Qe,Y},activateJumpGate(){if(!Ut){Ut=!0,nn=0,li=!1,ln=!1;let I=i&&i.player;ft.copy(I&&I.position?I.position:ne).sub(B),ft.lengthSq()<1&&ft.set(0,0,1),Ie.copy(ft.normalize()),D.quaternion.setFromUnitVectors(Q0,Ie),D.scale.setScalar(.05),D.visible=!0,Se.nx=Ie.x,Se.ny=Ie.y,Se.nz=Ie.z,Se.active=!0,it.jumpGatePosition=B}return B},dispose(){if(qn){qn=!1,n.parent&&n.parent.remove(n),Ee.dispose();for(let I of ye)I.dispose();for(let I of y)I.dispose();for(let I of S)I.dispose();for(let I of _)I.dispose();for(let I of o)I.dispose();vt.clear()}},_debug:{rockRecs:Rt,fields:ht,cols:vt,gatePos:B,moonPos:Ue,moonR:et,landmarkPos:jt,bodies:gt,body:Ee,timings:{sky:Wt-r,rocks:Xt-Wt,total:R-r}}},kt=0;return it}var _n="#5fe3ff",vn="#ffd25a",fo="#ff4a5a",Go="#ff9a3c",Wo="#ff4fd8",ba="#6dff9a",$0="#58b6ff",J0="#a8dcff",ko='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',un=Math.PI*2,Yl={space:1,surface:1,transition:1},ep={planet:0,pickup:1,gate:2,enemy:3,objective:4},tp=["rgba(95,227,255,0.55)",vn,_n,fo,Wo],cs=[fo,Wo,vn],Kl=["upgrade0","upgrade1","upgrade2"],fs=["toggleTilt","toggleInvert","toggleAutoFire"],jl=["TILT STEERING","INVERT Y","AUTO-FIRE"],np=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],Zl=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2"],Mr=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause"],zo={};for(let i=0;i<Mr.length;i++)zo[Mr[i]]=["f:"+Mr[i]+":0","f:"+Mr[i]+":1"];var Ql=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],ip=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],rp=/HYPER|JUMP|WARP/i,op=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,ap=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,sp={brake:!0,jump:!1},us={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},co=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],En=(i,t,r)=>i<t?t:i>r?r:i,$l=[];function Gr(i){return i=Math.round(i),i>=0&&i<5e3?$l[i]||($l[i]=""+i):""+i}var Jl=[],ec=[];function ds(i){if(!(i>0))return"";if(i<995){let r=Math.round(i/10);return Jl[r]||(Jl[r]=r*10+" m")}let t=Math.min(9999,Math.round(i/100));return ec[t]||(ec[t]=(t/10).toFixed(1)+" km")}var Vo=i=>Math.round(i||0).toLocaleString("en-US"),tc=new Map;function nc(i,t){if(typeof i=="string")return i||t;let r;if(typeof i=="number")r=i&16777215;else if(i&&typeof i.r=="number")r=En(Math.round(i.r*255),0,255)<<16|En(Math.round(i.g*255),0,255)<<8|En(Math.round(i.b*255),0,255);else return t;let l=tc.get(r);return l===void 0&&(l="#"+r.toString(16).padStart(6,"0"),tc.set(r,l)),l}function ur(i,t){let r=i.charAt(0)==="#"?i.slice(1):i;r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]);let l=parseInt(r,16);return r.length!==6||isNaN(l)?i:"rgba("+(l>>16&255)+","+(l>>8&255)+","+(l&255)+","+t+")"}function Ri(i,t,r,l,s,f){f=Math.max(0,Math.min(f,l/2,s/2)),i.beginPath(),i.roundRect?i.roundRect(t,r,l,s,f):(i.moveTo(t+f,r),i.arcTo(t+l,r,t+l,r+s,f),i.arcTo(t+l,r+s,t,r+s,f),i.arcTo(t,r+s,t,r,f),i.arcTo(t,r,t+l,r,f),i.closePath())}var Xo=44,ps=new Float32Array(Xo),ic=new Float32Array(Xo),rc=new Float32Array(Xo);{let i=1234567,t=()=>(i=i*1103515245+12345&2147483647)/2147483647;for(let r=0;r<Xo;r++)ps[r]=t()*un,ic[r]=.7+t()*1.1,rc[r]=t()}function F_(i){let t=i.getContext("2d"),r=document.createElement("canvas");r.width=r.height=4;let l=r.getContext("2d"),s="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,a=1,c=1,m=1,n=1,S=0,_=0,o={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},y=new Map,w={};for(let e=0;e<Zl.length;e++)w[Zl[e]]=0;let K={resize:Tt,draw:yi,hit:Wt,mode:"",W:1,H:1,pressed:w,focus:-1,screenAge:0,drawMs:0};function U(e,u,d,g,p,h,E){return{size:e,weight:u,color:d,spacing:g||0,outline:!!p,upper:!!h,font:"",cache:new Map,max:E||48}}let j={title:U(50,900,"#ffffff",11),eyebrow:U(10.5,800,_n,5,!1,!0),sub:U(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:U(12.5,800,vn,2.5),newBest:U(16,900,vn,4),h1:U(30,900,"#ffffff",8,!0,!0),h2:U(20,900,"#ffffff",6,!1,!0),h2red:U(20,900,"#ff5a6e",6,!1,!0),big:U(46,900,"#ffffff",1),label:U(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:U(9,800,_n,3,!1,!0),obj:U(12.5,800,"#ffffff",.5,!1,!0),objS:U(10.5,800,"#ffffff",.3,!1,!0),hint:U(10.5,600,"rgba(225,240,255,0.9)",.3),notice:U(11,700,"#ffffff",.4),weapon:U(9,800,_n,1.4,!1,!0),locked:U(8.5,900,vn,3,!0),tag:U(7.5,900,vn,1.5),alt:U(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:U(19,900,"#ffffff",1),steer:U(9,800,"rgba(200,240,255,0.85)",3,!0),trans:U(26,900,"#ffffff",9,!0,!0),transSub:U(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:U(8,700,"rgba(160,230,255,0.8)",1)},W=[];for(let e in j)W.push(j[e]);let ne={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},ve=(e,u)=>e+" "+Math.round(u*n*10)/10+"px "+ko;function et(){ne.fps=ve(800,15),ne.perf=ve(600,9.5),ne.perfS=ve(600,9),ne.score=ve(800,16),ne.credits=ve(700,11),ne.val=ve(700,10),ne.num=ve(800,15),ne.tiny=ve(700,8.5),ne.btnNum=ve(900,12.5);for(let e=0;e<W.length;e++){let u=W[e];u.font=ve(u.weight,u.size),u.cache.clear()}}let Ue=e=>Math.round(e*m)/m;function Ke(e,u){let d=document.createElement("canvas");d.width=Math.max(1,Math.ceil(e*m)),d.height=Math.max(1,Math.ceil(u*m));let g=d.getContext("2d");return g.setTransform(m,0,0,m,0,0),{c:d,g,w:d.width/m,h:d.height/m,tw:0,pad:0,used:0}}function Ce(e,u,d,g,p,h){let E=y.get(e);return E===void 0&&(E=Ke(u,d),g(E.g,u,d,p,h),y.set(e,E)),E}function Gt(e,u){e.font=u.font,s&&(e.letterSpacing=(u.spacing*n).toFixed(2)+"px")}function xt(e,u){let d=e.cache.get(u);if(d===void 0){let g=e.upper?u.toUpperCase():u;Gt(l,e);let p=s?e.spacing*n:0,h=Math.max(1,l.measureText(g).width-p),E=Math.ceil((e.outline?3:1.5)*n),T=Math.ceil(e.size*n*1.45)+E*2;d=Ke(h+E*2+p,T);let G=d.g;Gt(G,e),G.textBaseline="middle",G.textAlign="left",e.outline&&(G.lineJoin="round",G.lineWidth=3*n,G.strokeStyle="rgba(0,0,0,0.5)",G.strokeText(g,E,T/2)),G.fillStyle=e.color,G.fillText(g,E,T/2),d.tw=h,d.pad=E,e.cache.size>=e.max&&Ot(e.cache),e.cache.set(u,d)}return d.used=S,d}function Ot(e){for(let[u,d]of e)S-d.used>60&&e.delete(u);e.size>120&&e.clear()}function lt(e,u,d,g,p,h){if(!u)return 0;let E=xt(e,u);return t.globalAlpha=h,t.drawImage(E.c,Ue(d-E.pad-E.tw*p),Ue(g-E.h/2),E.w,E.h),E.tw}function je(e,u,d,g,p,h,E){if(!u)return 0;let T=xt(e,u),G=T.tw>E?E/T.tw:1;return t.globalAlpha=h,t.drawImage(T.c,Ue(d-(T.pad+T.tw*p)*G),Ue(g-T.h/2),T.w*G,T.h),T.tw*G}let St="",he=null,gt=null,X="",ue=-1;function De(){St="",he=null,gt=null,X="",ue=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function Ee(e){e!==he&&(t.fillStyle=e,he=e)}function ye(e){e!==gt&&(t.strokeStyle=e,gt=e)}function C(e){e!==ue&&(t.lineWidth=e,ue=e)}function He(e,u,d,g,p,h){g!==St&&(t.font=g,St=g),h!==X&&(t.textAlign=h,X=h),Ee(p),t.fillText(e,u,d)}let qe=[];for(let e=0;e<32;e++)qe.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Mt=0;function Le(e,u,d,g,p){if(Mt>=qe.length)return;let h=qe[Mt++];h.id=e,h.x=u,h.y=d,h.w=g,h.h=p,h.cx=u+g/2,h.cy=d+p/2,h.r=0}function Oe(e,u,d,g){if(Mt>=qe.length)return;let p=qe[Mt++];p.id=e,p.cx=u,p.cy=d,p.r=g,p.x=u-g,p.y=d-g,p.w=p.h=2*g}function Wt(e,u){let d=null,g=1e9,p=10*n,h=5*n;for(let E=Mt-1;E>=0;E--){let T=qe[E],G;if(T.r>0){let k=e-T.cx,pe=u-T.cy;G=Math.sqrt(k*k+pe*pe)/(T.r+p)}else G=Math.max(Math.abs(e-T.cx)/(T.w/2+h),Math.abs(u-T.cy)/(T.h/2+h));G<=1&&G<g&&(g=G,d=T.id)}return d}function vt(e,u,d){let g=u*Math.PI/180;e.x=o.fx+Math.cos(g)*d,e.y=o.fy+Math.sin(g)*d}function ht(){let e=n;o.perfX=6*e,o.perfY=6*e,o.perfW=160*e,o.tb=38*e,o.tbY=10*e,o.pauseX=a-10*e-o.tb,o.muteX=o.pauseX-o.tb-7*e,o.camX=o.muteX-o.tb-7*e,o.scW=124*e,o.scH=o.tb,o.scR=o.camX-10*e,o.scX=o.scR-o.scW,o.scY=o.tbY;let u=o.perfX+o.perfW+10*e,d=o.scX-10*e;o.obW=Math.max(150*e,Math.min(310*e,d-u)),o.obH=66*e,o.obY=4*e;let g=a/2;g-o.obW/2<u&&(g=u+o.obW/2),g+o.obW/2>d&&(g=d-o.obW/2),o.obCx=g,o.obX=g-o.obW/2,o.obBarX=o.obX+o.obW*.12,o.obBarW=o.obW*.76,o.obBarY=42*e,o.fr=46*e,o.sr=30*e,o.fx=a-82*e,o.fy=c-78*e,vt(o.boost,180,92*e),vt(o.missile,228,92*e),vt(o.sit,276,92*e),vt(o.sit2,230,170*e),o.radR=46*e,o.wingW=150*e,o.wingH=58*e;let p=o.radR+8*e+o.wingW;o.dcx=Math.min(a/2,o.boost.x-o.sr-14*e-p),o.dashB=c-8*e,o.radCx=o.dcx,o.radCy=o.dashB-o.radR,o.lwX=o.dcx-p,o.rwX=o.dcx+o.radR+8*e,o.wY=o.dashB-o.wingH,o.segGap=2*e,o.segH=7*e,o.segW=(o.wingW-24*e-9*o.segGap)/10,o.dmgR=Math.min(a,c)*.31,o.arrL=a*.4,o.arrR=En(o.missile.x-o.sr-18*e-a/2,a*.2,a*.4),o.arrU=En(c/2-o.obY-o.obH-10*e,c*.2,c*.4),o.arrD=En(o.radCy-o.radR-12*e-c/2,c*.15,c*.4),o.noteX=o.perfX,o.noteW=250*e,o.noteH=20*e,o.warnY=o.obY+o.obH+15*e,o.ghostX=Math.max(96*e,a*.15),o.ghostY=c-112*e,o.wide=a/c>=1.5,o.wide?(o.mCardW=Math.min(360*e,a*.42),o.mCardX=a-16*e-o.mCardW,o.mCardH=300*e,o.mCardY=Math.max(o.tbY+o.tb+8*e,(c-o.mCardH)/2+12*e),o.mCardY+o.mCardH>c-8*e&&(o.mCardH=c-8*e-o.mCardY),o.mLX=o.mCardX/2+4*e,o.mY=Math.max(96*e,c*.27)):(o.mLX=a/2,o.mY=Math.max(92*e,c*.16)),o.mStartW=240*e,o.mStartH=52*e,o.mStartY=o.mY+116*e,o.upY0=26*e,o.upCardY=90*e,o.obGrad=t.createLinearGradient(o.obBarX,0,o.obBarX+o.obBarW,0),o.obGrad.addColorStop(0,Wo),o.obGrad.addColorStop(1,_n),o.noteGrad=t.createLinearGradient(o.noteX,0,o.noteX+o.noteW,0),o.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),o.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),o.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let h=Math.min(a,c),E=Math.hypot(a,c);o.vig=t.createRadialGradient(a/2,c/2,h*.32,a/2,c/2,E*.58),o.vig.addColorStop(0,"rgba(255,30,50,0)"),o.vig.addColorStop(1,"rgba(255,30,50,0.7)"),o.trGrad=[];let T=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let G=0;G<3;G++){let k=t.createRadialGradient(a/2,c/2,0,a/2,c/2,E*.6);k.addColorStop(0,T[G]+"0.42)"),k.addColorStop(.5,T[G]+"0.14)"),k.addColorStop(1,T[G]+"0)"),o.trGrad.push(k)}o.menuGrad=t.createLinearGradient(0,0,0,c),o.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),o.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),o.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function Tt(e,u,d){let g=Math.max(1,e),p=Math.max(1,u),h=Math.min(d||1,f?1.5:2);if(!(g===a&&p===c&&h===m&&_>0)){a=g,c=p,m=h,i.width=Math.round(a*m),i.height=Math.round(c*m),n=En(Math.min(c/393,a/800),.7,1.7),K.W=a,K.H=c,_++,y.clear(),Pt.clear(),J=null,Ye=-1,ge=-1;for(let E=0;E<3;E++)Ft[E].gen=-1;et(),ht(),nt()}}function nt(){Ce(Ql[3],o.perfW,72*n,Jt),Ce("obj",o.obW,o.obH,Xt),Ce("score",o.scW,o.scH,sn),Ce("wingL",o.wingW,o.wingH,ce),Ce("wingR",o.wingW,o.wingH,we),Ce("radar",2*o.radR+4*n,2*o.radR+4*n,D),Ce("ret",48*n,48*n,Ze),Ce("glowG",96*n,96*n,b,vn),Ce("glowC",96*n,96*n,b,_n);for(let u=0;u<2;u++){for(let d=7;d<Mr.length;d++)Ce(zo[Mr[d]][u],o.tb,o.tb,bt,Mr[d],u);for(let d=0;d<7;d++){let g=Mr[d],p=2*(d<2?o.fr:o.sr)+16*n;Ce(zo[g][u],p,p,x,g,u)}}let e=Math.min(70,c*.16);Ye=ge=e,Ce("stickB",2*e+8*n,2*e+8*n,Je,e),Ce("stickG",2*e+8*n,2*e+8*n,Je,e),Ce("stickK",e*.84+6*n,e*.84+6*n,Se,e),xt(j.locked,"LOCKED"),xt(j.tag,"LOCK"),xt(j.alt,"ALT"),xt(j.steer,"DRAG TO STEER")}function Rt(e,u,d,g,p,h,E,T){let G=e.createLinearGradient(0,d,0,d+p);if(G.addColorStop(0,T?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),G.addColorStop(1,T?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Ri(e,u,d,g,p,h),e.fillStyle=G,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(u+h,d+1.5),e.lineTo(u+g-h,d+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),E){let k=Math.min(12*n,g*.25,p*.45),pe=.75;e.strokeStyle=E,e.lineWidth=1.6*n,e.lineCap="round",e.beginPath(),e.moveTo(u+pe,d+h+k),e.lineTo(u+pe,d+h),e.arcTo(u+pe,d+pe,u+h,d+pe,h-pe),e.lineTo(u+h+k,d+pe),e.moveTo(u+g-pe,d+p-h-k),e.lineTo(u+g-pe,d+p-h),e.arcTo(u+g-pe,d+p-pe,u+g-h,d+p-pe,h-pe),e.lineTo(u+g-h-k,d+p-pe),e.stroke()}}function $e(e,u,d,g,p,h,E,T,G){e.font=h+" "+p*n+"px "+ko;let k=s&&G?G*n:0;s&&(e.letterSpacing=k+"px"),e.fillStyle=E,e.textAlign=T,e.textBaseline="middle",e.fillText(u,d+(T==="center"?k/2:T==="right"?k:0),g),s&&(e.letterSpacing="0px")}function At(e,u,d,g,p){e.font=g+" "+d*n+"px "+ko;let h=s&&p?p*n:0;s&&(e.letterSpacing=h+"px");let E=e.measureText(u).width-h;return s&&(e.letterSpacing="0px"),E}function tt(e,u,d,g){e.beginPath(),e.moveTo(u,d-g),e.lineTo(u+g,d),e.lineTo(u,d+g),e.lineTo(u-g,d),e.closePath()}function Jt(e,u,d){Ri(e,0,0,u,d,8*n),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*n,2*n,d-18*n)}function Xt(e,u,d){Rt(e,.5,.5,u-1,d-1,11*n,"rgba(95,227,255,0.55)"),Ri(e,u*.12,o.obBarY,u*.76,4*n,2*n),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function sn(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,null),$e(e,"SCORE",9*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6);let g=At(e,"CREDITS",8,800,1.6);$e(e,"CREDITS",9*n,28*n,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=vn,tt(e,9*n+g+7*n,28*n,3*n),e.fill()}function jt(e,u,d,g,p,h){if(e.save(),e.translate(d,g),e.scale(p,p),e.strokeStyle=h,e.fillStyle=h,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),u==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,un),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,un),e.fill();else if(u==="up2"||u==="down2"){let E=u==="up2"?1:-1;e.lineWidth=2.6;for(let T=0;T<2;T++){let G=(T*7-3.5)*E;e.moveTo(-7,G+4*E),e.lineTo(0,G-3*E),e.lineTo(7,G+4*E)}e.stroke()}else u==="rocket"?(e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill()):u==="jump"?(e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke()):u==="cam"?(Ri(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,un),e.stroke(),e.fillRect(-4,-9.5,8,3.5)):u==="pause"?(e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17)):(u==="mute"||u==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),u==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function bt(e,u,d,g,p){Ri(e,.5,.5,u-1,d-1,11*n),e.fillStyle=p?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=p?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),jt(e,g==="muted"?"muted":g,u/2,d/2,n*.95,p?"#ffffff":"rgba(235,248,255,0.9)")}let M={fire:{col:_n,ic:"cross",label:"FIRE"},fireA:{col:_n,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:vn,ic:"up2",label:"BOOST",track:!0},missile:{col:Go,ic:"rocket",label:"",track:!0},missileE:{col:Go,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:J0,ic:"down2",label:"BRAKE"},jump:{col:ba,ic:"jump",label:"JUMP"}};function x(e,u,d,g,p){let h=M[g],E=u/2,T=d/2,G=g==="fire"||g==="fireA",k=G?o.fr:o.sr,pe=h.col;h.dim&&(e.globalAlpha=.5);let _e=e.createRadialGradient(E,T-k*.35,k*.1,E,T,k);if(_e.addColorStop(0,p?ur(pe,.5):"rgba(34,54,84,0.6)"),_e.addColorStop(1,p?ur(pe,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(E,T,k,0,un),e.fillStyle=_e,e.fill(),e.lineWidth=(p?2.4:1.7)*n,e.strokeStyle=ur(pe,p?1:.75),e.beginPath(),e.arc(E,T,k-e.lineWidth/2,0,un),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(E,T,k-5*n,0,un),e.stroke(),h.track&&(e.lineWidth=3*n,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(E,T,k+4.5*n,0,un),e.stroke()),G){e.strokeStyle=ur(pe,.6),e.lineWidth=2*n,e.beginPath();for(let Ge=0;Ge<4;Ge++){let dt=Ge*Math.PI/2+Math.PI/4;e.moveTo(E+Math.cos(dt)*(k-1*n),T+Math.sin(dt)*(k-1*n)),e.lineTo(E+Math.cos(dt)*(k-6*n),T+Math.sin(dt)*(k-6*n))}e.stroke()}let Be=p?"#ffffff":ur(pe===_n?"#e8fbff":pe,.95);G?(jt(e,h.ic,E,T-6*n,n*1.2,Be),$e(e,h.label,E,T+22*n,10,900,p?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),h.tag&&$e(e,h.tag,E,T-31*n,7.5,900,vn,"center",1.5)):h.label?(jt(e,h.ic,E,T-5*n,n*.95,Be),$e(e,h.label,E,T+15*n,7.5,900,p?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):jt(e,h.ic,E,T-6*n,n*.85,Be),e.globalAlpha=1}function b(e,u,d,g){let p=u/2,h=e.createRadialGradient(p,p,0,p,p,p);h.addColorStop(0,ur(g,.5)),h.addColorStop(.5,ur(g,.18)),h.addColorStop(1,ur(g,0)),e.fillStyle=h,e.fillRect(0,0,u,d)}function D(e,u,d){let g=u/2,p=d/2,h=o.radR,E=e.createRadialGradient(g,p,0,g,p,h);E.addColorStop(0,"rgba(10,30,50,0.72)"),E.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(g,p,h,0,un),e.fillStyle=E,e.fill(),e.beginPath(),e.moveTo(g,p),e.arc(g,p,h-2*n,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(g,p,h*.5,0,un),e.stroke(),e.beginPath(),e.moveTo(g-h+3*n,p),e.lineTo(g+h-3*n,p),e.moveTo(g,p-h+3*n),e.lineTo(g,p+h-3*n),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*n,e.beginPath(),e.arc(g,p,h-.75*n,0,un),e.stroke(),e.lineWidth=1.2*n,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let T=0;T<12;T++){let G=T*un/12,k=T%3===0?6:3;e.moveTo(g+Math.cos(G)*(h-1.5*n),p+Math.sin(G)*(h-1.5*n)),e.lineTo(g+Math.cos(G)*(h-k*n),p+Math.sin(G)*(h-k*n))}e.stroke(),e.fillStyle=_n,e.beginPath(),e.moveTo(g,p-6*n),e.lineTo(g+4.5*n,p+4.5*n),e.lineTo(g,p+2*n),e.lineTo(g-4.5*n,p+4.5*n),e.closePath(),e.fill()}function B(e,u,d){e.fillStyle="rgba(255,255,255,0.1)";for(let g=0;g<10;g++)e.fillRect(u+g*(o.segW+o.segGap),d,o.segW,o.segH)}function ce(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,"rgba(95,227,255,0.5)"),$e(e,"SHIELD",12*n,11*n,8,800,"rgba(170,215,255,0.75)","left",1.6),$e(e,"HULL",12*n,33*n,8,800,"rgba(190,255,205,0.7)","left",1.6),B(e,12*n,17*n),B(e,12*n,39*n)}function we(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,"rgba(95,227,255,0.5)"),$e(e,"SPD",12*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6),$e(e,"m/s",69*n,14*n,8,700,"rgba(255,255,255,0.45)","left",.5),$e(e,"BOOST",12*n,30*n,8,800,"rgba(255,225,150,0.7)","left",1.6),Ri(e,50*n,27*n,u-62*n,6*n,3*n),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function Ze(e,u,d){let g=u/2,p=d/2,h=10*n;for(let E=0;E<2;E++)e.lineCap="round",e.strokeStyle=E?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(E?1.5:3.5)*n,e.beginPath(),e.arc(g,p,h,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(g,p,h,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(g-h-9*n,p),e.lineTo(g-h-3*n,p),e.moveTo(g+h+3*n,p),e.lineTo(g+h+9*n,p),e.moveTo(g,p+h+3*n),e.lineTo(g,p+h+7*n),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(g,p,1.4*n,0,un),e.fill()}function Je(e,u,d,g){let p=u/2,h=d/2,E=e.createRadialGradient(p,h,g*.2,p,h,g);E.addColorStop(0,"rgba(95,227,255,0.03)"),E.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(p,h,g,0,un),e.fillStyle=E,e.fill(),e.lineWidth=1.6*n,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let T=0;T<4;T++){let G=T*Math.PI/2,k=Math.cos(G),pe=Math.sin(G),_e=g-9*n;e.beginPath(),e.moveTo(p+k*(_e+4*n),h+pe*(_e+4*n)),e.lineTo(p+k*_e-pe*4*n,h+pe*_e+k*4*n),e.lineTo(p+k*_e+pe*4*n,h+pe*_e-k*4*n),e.closePath(),e.fill()}}function Se(e,u,d,g){let p=u/2,h=d/2,E=g*.42,T=e.createRadialGradient(p,h-E*.4,E*.1,p,h,E);T.addColorStop(0,"rgba(200,250,255,0.75)"),T.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(p,h,E,0,un),e.fillStyle=T,e.fill(),e.lineWidth=1.5*n,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function Ie(e,u,d,g,p,h){let E=Math.min(d/2,14*n);if(p>0){let T=e.createLinearGradient(0,0,u,d);T.addColorStop(0,h?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),T.addColorStop(1,h?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Ri(e,1,1,u-2,d-2,E),e.fillStyle=T,e.fill(),e.strokeStyle=h?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*n,e.stroke(),e.save(),Ri(e,1,1,u-2,d-2,E),e.clip();let G=e.createLinearGradient(0,0,0,d*.55);G.addColorStop(0,"rgba(255,255,255,0.18)"),G.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=G,e.fillRect(0,0,u,d*.55),e.restore()}else Ri(e,1,1,u-2,d-2,E),e.fillStyle=h?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();p===2?$e(e,g,u/2,d/2+1,19,900,"#ffffff","center",6):p===1?$e(e,g,u/2,d/2+1,16,900,"#ffffff","center",4):$e(e,g,u/2,d/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function Et(e,u,d,g){let p=42*n,h=22*n;Ri(e,u,d,p,h,h/2),e.fillStyle=g?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=g?_n:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(g?u+p-h/2:u+h/2,d+h/2,h/2-3.5*n,0,un),e.fillStyle=g?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),$e(e,g?"ON":"OFF",u-8*n,d+h/2,9,900,g?_n:"rgba(255,255,255,0.4)","right",1.5)}function R(e){return 36*n+e*42*n}function Dt(e,u,d,g){Rt(e,.5,.5,u-1,d-1,16*n,"rgba(95,227,255,0.6)",!0),$e(e,"PILOT SETTINGS",18*n,20*n,9.5,800,_n,"left",4);for(let E=0;E<3;E++){let T=R(E),G=!!(g&1<<E);E&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*n,T-3*n,u-32*n,1)),$e(e,jl[E],18*n,T+12*n,12,800,"#ffffff","left",1.5),$e(e,np[E],18*n,T+27*n,9,600,"rgba(220,235,255,0.55)","left",.2),Et(e,u-18*n-42*n,T+9*n,G)}let p=R(3)+6*n;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*n,p-8*n,u-32*n,1),$e(e,"CONTROLS",18*n,p+6*n,9.5,800,_n,"left",4);let h=112*n;for(let E=0;E<co.length;E++){let T=p+24*n+E*15*n;if(T>d-8*n)break;co[E][0]&&$e(e,co[E][0],18*n,T,8.5,900,"rgba(160,235,255,0.95)","left",1.2),$e(e,co[E][1],co[E][0]==="KEYS"||!co[E][0]?54*n:h,T,9,600,"rgba(230,240,255,0.78)","left",.2)}}function Ut(e,u,d){let g=u/2;e.save(),e.translate(g,d*.5),e.scale(1,d*.5/(u*.5));let p=e.createRadialGradient(0,0,0,0,0,u*.5);p.addColorStop(0,"rgba(95,227,255,0.16)"),p.addColorStop(.6,"rgba(95,227,255,0.06)"),p.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=p,e.fillRect(-u*.5,-u*.5,u,u),e.restore(),$e(e,"ORBIT DASH",g,12*n,10.5,800,_n,"center",6);let h=At(e,"ORBIT DASH",10.5,800,6)/2+12*n;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(g-h-40*n,12*n,40*n,1),e.fillRect(g+h,12*n,40*n,1),$e(e,"FRONTIER",g,48*n,50,900,"#ffffff","center",11),$e(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",g,84*n,10,700,"rgba(230,242,255,0.75)","center",2.6)}function ln(e,u,d,g,p){let h=p?"#ff5a6e":vn;Ri(e,1,1,u-2,d-2,d/2),e.fillStyle=p?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=ur(h,.85),e.stroke();let E=14*n,T=d/2;e.fillStyle=h,e.beginPath(),e.moveTo(E,T-6*n),e.lineTo(E+7*n,T+6*n),e.lineTo(E-7*n,T+6*n),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(E-.9*n,T-2.5*n,1.8*n,4.6*n),e.fillRect(E-.9*n,T+3*n,1.8*n,1.6*n),$e(e,g,26*n,d/2+.5,11.5,900,h,"left",2.5)}function nn(e,u,d,g,p){let h=u/2;if(p){$e(e,p,h,11*n,11,800,_n,"center",6);let G=At(e,p,11,800,6)/2+14*n,k=e.createLinearGradient(h-G-70*n,0,h-G,0);k.addColorStop(0,"rgba(95,227,255,0)"),k.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=k,e.fillRect(h-G-70*n,11*n,70*n,1.2*n);let pe=e.createLinearGradient(h+G,0,h+G+70*n,0);pe.addColorStop(0,"rgba(95,227,255,0.8)"),pe.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=pe,e.fillRect(h+G,11*n,70*n,1.2*n)}e.font="900 "+30*n+"px "+ko;let E=s?8*n:0;s&&(e.letterSpacing=E+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*n,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(g,h+E/2,38*n),e.fillStyle="#ffffff",e.fillText(g,h+E/2,38*n),s&&(e.letterSpacing="0px");let T=e.createLinearGradient(h-80*n,0,h+80*n,0);T.addColorStop(0,"rgba(95,227,255,0)"),T.addColorStop(.5,"rgba(95,227,255,0.9)"),T.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=T,e.fillRect(h-80*n,58*n,160*n,2*n)}function qn(e,u,d,g){Rt(e,.5,.5,u-1,d-1,10*n,null,!0),$e(e,g,u/2,12*n,8,800,"rgba(255,255,255,0.55)","center",2)}function ti(e,u,d,g,p,h){switch(e.save(),e.translate(d,g),e.scale(p,p),e.strokeStyle=h,e.fillStyle=h,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),u){case"rapid":for(let E=-1;E<=1;E++)e.moveTo(E*6-2.5,9),e.lineTo(E*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,un),e.arc(4.5,-11,2.2,0,un),e.fill();break;case"spread":for(let E=-1;E<=1;E++)e.moveTo(0,10),e.lineTo(E*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,un),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,un),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),jt(e,"rocket",d,g,p*1.05,h);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),u==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let E=0;E<6;E++){let T=E*Math.PI/3+Math.PI/6;E?e.lineTo(Math.cos(T)*11,Math.sin(T)*11):e.moveTo(Math.cos(T)*11,Math.sin(T)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let E=0;E<3;E++){let T=8-E*7;e.moveTo(-8,T+3),e.lineTo(0,T-4),e.lineTo(8,T+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function li(e,u,d,g){g.length=0;let p=String(u||"").split(/\s+/),h="";for(let E=0;E<p.length;E++){let T=h?h+" "+p[E]:p[E];h&&e.measureText(T).width>d?(g.push(h),h=p[E]):h=T}return h&&g.push(h),g}let Dn=[];function F(e,u,d,g){let p=nc(g.color,_n),h=14*n;Rt(e,.5,.5,u-1,d-1,h,null,!0),e.save(),Ri(e,.5,.5,u-1,d-1,h),e.clip();let E=e.createLinearGradient(0,0,0,d*.62);E.addColorStop(0,p),E.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=E,e.fillRect(0,0,u,d*.62),e.globalAlpha=1,e.fillStyle=p,e.fillRect(0,0,u,4*n),e.restore(),e.globalAlpha=.5,e.strokeStyle=p,e.lineWidth=1.2*n,Ri(e,.5,.5,u-1,d-1,h),e.stroke(),e.globalAlpha=1;let T=u/2,G=46*n,k=23*n;e.beginPath(),e.arc(T,G,k,0,un),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*n,e.strokeStyle=p,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*n,e.beginPath(),e.arc(T,G,k+5*n,0,un),e.stroke(),e.globalAlpha=1,ti(e,String(g.id||""),T,G,n*1.05,p);let pe=String(g.name||g.id||"").toUpperCase(),_e=16.5;for(;_e>10&&At(e,pe,_e,900,1.2)>u-22*n;)_e-=.5;$e(e,pe,u/2,88*n,_e,900,"#ffffff","center",1.2),e.font="500 "+11.5*n+"px "+ko,s&&(e.letterSpacing="0px");let Be=li(e,g.desc,u-30*n,Dn);for(let zt=0;zt<Be.length&&zt<4;zt++)$e(e,Be[zt],u/2,110*n+zt*15*n,11.5,500,"rgba(230,240,255,0.82)","center",0);let Ge=g.level|0,dt=g.maxLevel|0,Ht=Ge>0?"LEVEL "+Ge+"  \u2192  "+(Ge+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*n,d-52*n,u-36*n,1),$e(e,Ht,u/2,d-37*n,9.5,900,p,"center",2),dt>0&&dt<=10){let zt=14*n,dn=4*n,Tn=dt*zt+(dt-1)*dn;for(let qt=0;qt<dt;qt++){let Yn=u/2-Tn/2+qt*(zt+dn);e.globalAlpha=qt<Ge?1:qt===Ge?.9:.25,e.fillStyle=qt<Ge?p:qt===Ge?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect(Yn,d-24*n,zt,4*n)}e.globalAlpha=1}else $e(e,"TAP TO INSTALL",u/2,d-20*n,8,800,"rgba(255,255,255,0.42)","center",2)}let fe=-1,Ve="",ut=null,it=null,kt="",I="",$=0,Y=NaN,se="0",me=NaN,Ne="0",We=NaN,Qe="",Re=NaN,Z=null,Q=null,Ae=null,xe="",Pe=NaN,ae="",A=null,O="",J=null,z=null,de=null,H=null,L=0,Ye=-1,ge=-1,Xe="",mt=0,yt=-1e9,Zt=NaN,ot="",rt=NaN,Ct="",Pt=new Map,Lt={},Ft=[];for(let e=0;e<3;e++)Ft.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function ct(e,u,d,g){t.globalAlpha=g,t.drawImage(e.c,Ue(u),Ue(d),e.w,e.h)}function en(e){let u=e.perfLines,d=u?Math.min(u.length,6):0,g=Ce(Ql[d],o.perfW,(36+d*12)*n,Jt);ct(g,o.perfX,o.perfY,1);let p=e.fps|0;p!==fe&&(fe=p,Ve=p+" FPS");let h=o.perfX+9*n;He(Ve,h,o.perfY+13*n,ne.fps,p>=55?ba:p>=40?vn:fo,"left"),(e.backend!==ut||e.quality!==it||$<=0)&&(ut=e.backend,it=e.quality,$=30,I=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+K.drawMs.toFixed(2)+" ms"),$--,He(I,h,o.perfY+27*n,ne.perf,"rgba(255,255,255,0.62)","left");for(let E=0;E<d;E++)He(u[E],h,o.perfY+(40+E*12)*n,ne.perfS,"rgba(200,230,255,0.78)","left");return o.perfY+(36+d*12)*n}function mn(e,u){ct(Ce("obj",o.obW,o.obH,Xt),o.obX,o.obY,1),(e.sector!==Re||e.sectorName!==Z||e.envName!==Q||e.mode!==Ae)&&(Re=e.sector,Z=e.sectorName,Q=e.envName,Ae=e.mode,xe="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),je(j.sector,xe,o.obCx,o.obY+13*n,.5,1,o.obW-20*n);let d=e.objective,g=d&&d.text?d.text:"";if(g){let p=o.obW-36*n,h=xt(j.obj,g).tw>p?j.objS:j.obj,E=Math.min(xt(h,g).tw,p),T=o.obCx-(E+13*n)/2,G=o.obY+28*n;t.globalAlpha=1,Ee(Wo),t.beginPath(),t.moveTo(T+4*n,G-4.5*n),t.lineTo(T+8.5*n,G),t.lineTo(T+4*n,G+4.5*n),t.lineTo(T-.5*n,G),t.closePath(),t.fill(),je(h,g,T+13*n,G,0,1,p);let k=En(d.progress||0,0,1);k>0&&(Ee(o.obGrad),t.fillRect(o.obBarX,o.obY+o.obBarY,o.obBarW*k,4*n))}if(e.hint){let p=.78+.22*Math.sin(u*3),h=xt(j.hint,e.hint),E=Math.min(h.tw,o.obW-30*n),T=o.obCx-(E+10*n)/2,G=o.obY+56*n;t.globalAlpha=p,C(1.8*n),ye(_n),t.beginPath(),t.moveTo(T,G-3.5*n),t.lineTo(T+3.5*n,G),t.lineTo(T,G+3.5*n),t.stroke(),je(j.hint,e.hint,T+10*n,G,0,p,o.obW-30*n)}ct(Ce("score",o.scW,o.scH,sn),o.scX,o.scY,1),e.score!==Y&&(Y=e.score,se=Vo(e.score)),e.credits!==me&&(me=e.credits,Ne=Vo(e.credits)),t.globalAlpha=1,He(se,o.scR-9*n,o.scY+13.5*n,ne.score,"#ffffff","right"),He(Ne,o.scR-9*n,o.scY+28*n,ne.credits,vn,"right")}function Mn(e,u,d){let g=w[e]>0?1:0;ct(Ce(zo[d][g],o.tb,o.tb,bt,d,g),u,o.tbY,1),Le(e,u,o.tbY,o.tb,o.tb)}function On(e,u,d,g,p,h){let E=h?1:0,T=2*p+16*n,G=Ce(zo[u][E],T,T,x,u,E);ct(G,d-G.w/2,g-G.h/2,1),Oe(e,d,g,p)}function Li(e,u,d,g,p){let h=Ce(e===vn?"glowG":e===fo?"glowR":"glowC",96*n,96*n,b,e);t.globalAlpha=p,t.drawImage(h.c,u-g/2,d-g/2,g,g)}function Nn(e,u){let d=e.showControls||sp,g=e.settings||us;w.fire>0&&Li(_n,o.fx,o.fy,o.fr*3,.8),On("fire",g.autoFire?"fireA":"fire",o.fx,o.fy,o.fr,w.fire>0);let p=En(e.energy||0,0,1),h=e.boosting!==void 0?!!e.boosting:w.boost>0&&p>.02,E=o.boost.x,T=o.boost.y;h&&Li(vn,E,T,o.sr*3.4,.6+.4*Math.sin(u*14)),On("boost","boost",E,T,o.sr,h||w.boost>0),p>.005&&(t.globalAlpha=.95,C(3*n),ye(p<.2?"#ff7a4a":vn),t.beginPath(),t.arc(E,T,o.sr+4.5*n,-Math.PI/2,-Math.PI/2+un*p),t.stroke());let G=e.missiles|0,k=e.lock,pe=k?En(k.progress||0,0,1):0,_e=pe>=1&&G>0,Be=o.missile.x,Ge=o.missile.y;_e&&Li(vn,Be,Ge,o.sr*3.4,.55+.35*Math.sin(u*10)),On("missile",G>0?"missile":"missileE",Be,Ge,o.sr,w.missile>0),pe>0&&G>0&&(t.globalAlpha=_e?1:.9,C(3*n),ye(vn),t.beginPath(),t.arc(Be,Ge,o.sr+4.5*n,-Math.PI/2,-Math.PI/2+un*pe),t.stroke()),t.globalAlpha=1,He(Gr(G),Be,Ge+13*n,ne.btnNum,G>0?"#ffffff":"rgba(255,255,255,0.4)","center"),_e&&lt(j.tag,"LOCK",Be,Ge-o.sr-11*n,.5,1),d.brake&&d.jump?(On("brake","brake",o.sit.x,o.sit.y,o.sr,w.brake>0),On("jump","jump",o.sit2.x,o.sit2.y,o.sr,w.jump>0)):d.jump?On("jump","jump",o.sit.x,o.sit.y,o.sr,w.jump>0):d.brake&&On("brake","brake",o.sit.x,o.sit.y,o.sr,w.brake>0)}function Xi(e,u,d,g,p){if(d>0){t.globalAlpha=p,Ee(g),t.beginPath();for(let h=0;h<10;h++){let E=h/10;if(d<=E)break;t.rect(e+h*(o.segW+o.segGap),u,Math.min(1,(d-E)*10)*o.segW,o.segH)}t.fill()}}function dr(e,u){let d=Ce("wingL",o.wingW,o.wingH,ce),g=Ce("wingR",o.wingW,o.wingH,we);ct(d,o.lwX,o.wY,1),ct(g,o.rwX,o.wY,1);let p=e.maxShield>0?En((e.shield||0)/e.maxShield,0,1):0,h=e.maxHull>0?En((e.hull||0)/e.maxHull,0,1):0;Xi(o.lwX+12*n,o.wY+17*n,p,$0,1);let E=h<=.28;Xi(o.lwX+12*n,o.wY+39*n,h,h>.55?ba:E?fo:vn,E?.55+.45*Math.sin(u*9):1),t.globalAlpha=1;let T=o.lwX+o.wingW-12*n;He(Gr(Math.ceil(e.shield||0)),T,o.wY+11*n,ne.val,p>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),He(Gr(Math.ceil(e.hull||0)),T,o.wY+33*n,ne.val,E?"#ff8a96":"#e4ffe9","right");let G=o.rwX,k=o.wY;if(He(Gr(e.speed||0),G+66*n,k+13.5*n,ne.num,"#ffffff","right"),e.altitude!=null){lt(j.alt,"ALT",G+94*n,k+13*n,0,1),t.globalAlpha=1,He(Gr(Math.max(0,e.altitude)),G+o.wingW-12*n,k+13.5*n,ne.val,"#ffffff","right");let dt=e.exitAltitude||420,Ht=En(e.altitude/dt,0,1);Ee("rgba(255,255,255,0.12)"),t.fillRect(G+94*n,k+20*n,o.wingW-106*n,2*n),Ee(Ht>=1?ba:_n),t.fillRect(G+94*n,k+20*n,(o.wingW-106*n)*Ht,2*n)}let pe=En(e.energy||0,0,1);if(pe>0){let dt=e.boosting!==void 0?!!e.boosting:w.boost>0&&pe>.02;t.globalAlpha=1,Ee(dt?"#fff0b8":pe<.2?"#ff7a4a":vn),t.fillRect(G+50*n,k+27*n,(o.wingW-62*n)*pe,6*n)}let _e=e.maxMissiles|0,Be=e.missiles|0,Ge=0;if(_e>0&&_e<=10){let dt=4*n,Ht=2.5*n,zt=G+o.wingW-12*n;Ge=_e*dt+(_e-1)*Ht;let dn=zt-Ge,Tn=k+41.5*n;t.globalAlpha=1,Ee("rgba(255,255,255,0.15)"),t.beginPath();for(let qt=Be;qt<_e;qt++)t.rect(dn+qt*(dt+Ht),Tn,dt,9*n);if(t.fill(),Be>0){Ee(Go),t.beginPath();for(let qt=0;qt<Be&&qt<_e;qt++)t.rect(dn+qt*(dt+Ht),Tn,dt,9*n);t.fill()}}else _e>0&&(t.globalAlpha=1,He(Gr(Be),G+o.wingW-12*n,k+46*n,ne.val,Go,"right"),Ge=20*n);e.weaponName&&je(j.weapon,e.weaponName,G+12*n,k+46*n,0,1,o.wingW-30*n-Ge),pr(e)}function pr(e){let u=o.radR,d=o.radCx,g=o.radCy,p=Ce("radar",2*u+4*n,2*u+4*n,D);ct(p,d-p.w/2,g-p.h/2,1);let h=e.radar,E=h&&h.blips,T=E?E.length:0;if(T){let G=u-6*n,k=1.6*n,pe=2.2*n,_e=4*n;for(let Be=0;Be<5;Be++){let Ge=!1;t.beginPath();for(let dt=0;dt<T;dt++){let Ht=E[dt],zt=ep[Ht.kind];if(zt===void 0&&(zt=1),zt!==Be)continue;let dn=Ht.x||0,Tn=Ht.y||0,qt=dn*dn+Tn*Tn;if(qt>1){let Yi=1/Math.sqrt(qt);dn*=Yi,Tn*=Yi}let Yn=d+dn*G,gi=g-Tn*G;Be===0?(t.moveTo(Yn+5*n,gi),t.arc(Yn,gi,5*n,0,un)):Be===1?t.rect(Yn-k,gi-k,2*k,2*k):Be===2?(t.moveTo(Yn+3.5*n,gi),t.arc(Yn,gi,3.5*n,0,un)):Be===3?t.rect(Yn-pe,gi-pe,2*pe,2*pe):(t.moveTo(Yn,gi-_e),t.lineTo(Yn+_e,gi),t.lineTo(Yn,gi+_e),t.lineTo(Yn-_e,gi),t.closePath()),Ge=!0}Ge&&(t.globalAlpha=1,Be===2?(C(1.6*n),ye(_n),t.stroke()):(Ee(tp[Be]),t.fill()))}}h&&h.range!==Pe&&(Pe=h.range,ae=ds(h.range)),ae&&lt(j.tiny,ae,d,g+u-11*n,.5,.85)}function Ji(e){return En((e.size||10)+4*n,10*n,120*n)}function Tr(e){let u=e.targets,d=u?u.length:0;if(!d)return;for(let p=0;p<3;p++){let h=!1;t.beginPath();for(let E=0;E<d;E++){let T=u[E];if(!T.onScreen)continue;let G=T.locked?2:T.isObjective?1:0;if(G!==p)continue;let k=Ji(T),pe=Math.max(4*n,k*.36),_e=T.x-k,Be=T.x+k,Ge=T.y-k,dt=T.y+k;if(t.moveTo(_e,Ge+pe),t.lineTo(_e,Ge),t.lineTo(_e+pe,Ge),t.moveTo(Be-pe,Ge),t.lineTo(Be,Ge),t.lineTo(Be,Ge+pe),t.moveTo(Be,dt-pe),t.lineTo(Be,dt),t.lineTo(Be-pe,dt),t.moveTo(_e+pe,dt),t.lineTo(_e,dt),t.lineTo(_e,dt-pe),G===1){let Ht=Ge-8*n;t.moveTo(T.x,Ht-4*n),t.lineTo(T.x+4*n,Ht),t.lineTo(T.x,Ht+4*n),t.lineTo(T.x-4*n,Ht),t.closePath()}h=!0}h&&(t.globalAlpha=1,C(3.6*n),ye("rgba(0,0,0,0.38)"),t.stroke(),C((p===2?2.2:1.6)*n),ye(cs[p]),t.stroke(),p===1&&(Ee(Wo),t.fill()))}let g=0;for(let p=0;p<d;p++){let h=u[p];if(!h.onScreen)continue;let E=Ji(h),T=h.locked?2:h.isObjective?1:0,G=h.y+E+5*n,k=h.hpFrac;if(k>=0&&k<.999){let pe=Math.max(20*n,E*1.3),_e=h.x-pe/2;t.globalAlpha=.9,Ee("rgba(0,0,0,0.55)"),t.fillRect(_e-1,G-1,pe+2,3.5*n+2),Ee(T===0?"#ff6a78":cs[T]),t.fillRect(_e,G,pe*k,3.5*n),G+=5*n}h.dist>0&&g<qi&&(E>11*n||T>0)&&(br[g]=h.x,Rr[g]=G+6*n,hr[g]=ds(h.dist),g++)}uo(g)}let qi=16,br=new Float32Array(qi),Rr=new Float32Array(qi),hr=[];for(let e=0;e<qi;e++)hr.push("");function uo(e){if(!e)return;let u=11*n,d=5.1*n,g=7*n;t.globalAlpha=1,t.beginPath();for(let p=0;p<e;p++){let h=hr[p].length*d+g,E=br[p]-h/2,T=Rr[p]-u/2;t.roundRect?t.roundRect(E,T,h,u,u/2):t.rect(E,T,h,u)}Ee("rgba(4,8,18,0.55)"),t.fill();for(let p=0;p<e;p++)He(hr[p],br[p],Rr[p]+.5,ne.tiny,"rgba(255,240,250,0.95)","center")}function kr(e){let u=e.targets,d=u?u.length:0;if(!d)return;let g=a/2,p=c/2,h=10*n,E=4*n,T=6.5*n;for(let k=0;k<3;k++){let pe=!1;t.beginPath();for(let _e=0;_e<d;_e++){let Be=u[_e];if(Be.onScreen||(Be.locked?2:Be.isObjective?1:0)!==k)continue;let dt=Be.angle||0,Ht=Math.cos(dt),zt=Math.sin(dt),dn=po(Ht,zt),Tn=g+Ht*dn,qt=p+zt*dn;t.moveTo(Tn+Ht*h,qt+zt*h),t.lineTo(Tn-Ht*E-zt*T,qt-zt*E+Ht*T),t.lineTo(Tn-Ht*1*n,qt-zt*1*n),t.lineTo(Tn-Ht*E+zt*T,qt-zt*E-Ht*T),t.closePath(),pe=!0}pe&&(t.globalAlpha=.95,C(3*n),ye("rgba(0,0,0,0.4)"),t.stroke(),Ee(cs[k]),t.fill())}let G=0;for(let k=0;k<d&&G<qi;k++){let pe=u[k];if(pe.onScreen||!(pe.isObjective||pe.locked)||!(pe.dist>0))continue;let _e=pe.angle||0,Be=Math.cos(_e),Ge=Math.sin(_e),dt=po(Be,Ge)-18*n;br[G]=g+Be*dt,Rr[G]=p+Ge*dt,hr[G]=ds(pe.dist),G++}uo(G)}function po(e,u){let d=e>=0?o.arrR:o.arrL,g=u>=0?o.arrD:o.arrU;return 1/Math.sqrt(e*e/(d*d)+u*u/(g*g))}function Vr(e,u,d,g){let p=Math.cos(g)*d,h=Math.sin(g)*d;t.beginPath(),t.moveTo(e+h,u-p),t.lineTo(e+p,u+h),t.lineTo(e-h,u+p),t.lineTo(e-p,u-h),t.closePath()}function Yo(e,u){let d=e.lock;if(!d)return;let g=En(d.progress||0,0,1),p=g>=1,h=d.x,E=d.y,T=p?(15+1.6*Math.sin(u*12))*n:(42-25*g)*n,G=p?0:(1-g)*2.6;Vr(h,E,T,G),t.globalAlpha=p?1:.5+.5*g,C(4.2*n),ye("rgba(0,0,0,0.35)"),t.stroke(),C((p?2.4:1.7)*n),ye(vn),t.stroke(),p?(Vr(h,E,T*.42,0),t.globalAlpha=.45,Ee(vn),t.fill(),lt(j.locked,"LOCKED",h,E-T-9*n,.5,1)):(t.globalAlpha=.85,C(2.2*n),ye(vn),t.beginPath(),t.arc(h,E,T+6*n,-Math.PI/2,-Math.PI/2+un*g),t.stroke())}function ho(e){let u=e.damageDirs,d=u?u.length:0;if(!d)return;let g=a/2,p=c/2,h=o.dmgR;t.lineCap="butt";for(let E=0;E<d;E++){let T=u[E],G=En(T.alpha||0,0,1);if(G<=.01)continue;let k=(T.angle||0)-Math.PI/2;t.beginPath(),t.arc(g,p,h,k-.34,k+.34),t.globalAlpha=G*.22,C(9*n),ye(fo),t.stroke(),t.globalAlpha=G*.95,C(2.6*n),ye("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(g,p,h,k-.15,k+.15),C(5*n),t.stroke(),t.beginPath(),t.arc(g,p,h-5.5*n,k-.1,k+.1),t.globalAlpha=G*.9,C(1.4*n),ye("#ffd6dc"),t.stroke()}t.lineCap="round"}function mo(e,u){let d=e.maxHull>0?(e.hull||0)/e.maxHull:1,g=0;d>0&&d<.3&&(g=.2+.6*(.3-d)+.14*Math.sin(u*6));let p=e.damageDirs;if(p)for(let h=0;h<p.length;h++){let E=p[h].alpha||0,T=E*E*.45;T>g&&(g=T)}g>.01&&(t.globalAlpha=En(g,0,1),Ee(o.vig),t.fillRect(0,0,a,c))}function go(e,u){let d=e.joystick;if(d&&d.radius>0){let k=d.radius;Math.abs(k-Ye)>.5&&(Ye=k,y.delete("stickB"),y.delete("stickK"));let pe=Ce("stickB",2*k+8*n,2*k+8*n,Je,k),_e=Ce("stickK",k*.84+6*n,k*.84+6*n,Se,k);ct(pe,d.ox-pe.w/2,d.oy-pe.h/2,.95);let Be=d.x-d.ox,Ge=d.y-d.oy,dt=Math.sqrt(Be*Be+Ge*Ge);if(dt>k&&(Be*=k/dt,Ge*=k/dt),dt>3){let Ht=Math.atan2(Ge,Be);t.globalAlpha=Math.min(1,dt/k)*.9,C(3*n),ye(_n),t.beginPath(),t.arc(d.ox,d.oy,k,Ht-.45,Ht+.45),t.stroke()}ct(_e,d.ox+Be-_e.w/2,d.oy+Ge-_e.h/2,1);return}let g=e.settings||us,p=(e.t||0)-yt;if(g.tilt||p>8||e.mode==="transition")return;let h=p<6.5?1:(8-p)/1.5,E=Math.min(70,c*.16);Math.abs(E-ge)>.5&&(ge=E,y.delete("stickG"));let T=Ce("stickG",2*E+8*n,2*E+8*n,Je,E),G=.3+.12*Math.sin(u*4);ct(T,o.ghostX-T.w/2,o.ghostY-T.h/2,G*h),lt(j.steer,"DRAG TO STEER",o.ghostX,o.ghostY+E+14*n,.5,.85*h)}function kn(e,u){let d=e.notices,g=d?Math.min(d.length,5):0,p=u;for(let h=0;h<g;h++){let E=d[h],T=En(E.alpha==null?1:E.alpha,0,1);T<=.01||!E.text||(t.globalAlpha=T,Ee(o.noteGrad),t.fillRect(o.noteX,p,o.noteW,o.noteH),Ee(nc(E.color,_n)),t.fillRect(o.noteX,p,3*n,o.noteH),je(j.notice,E.text,o.noteX+11*n,p+o.noteH/2,0,T,o.noteW-24*n),p+=o.noteH+4*n)}}function er(e){let u=Pt.get(e);if(u===void 0){let d=ap.test(e),g=At(l,e.toUpperCase(),11.5,900,2.5);u=Ke(g+40*n,24*n),ln(u.g,g+40*n,24*n,e.toUpperCase(),d),Pt.size>=24&&Pt.clear(),Pt.set(e,u)}return u}function tr(e,u){let d=e.warnings,g=e.banner,p=d?Math.min(d.length,g&&g.alpha>.01&&g.text?1:3):0;if(!p)return;let h=.62+.38*Math.sin(u*7);for(let E=0;E<p;E++){if(!d[E])continue;let T=er(d[E]);ct(T,a/2-T.w/2,o.warnY+E*27*n-T.h/2,h)}}function nr(e){let u=e.banner;if(!u||!(u.alpha>.01)||!u.text)return;if(u.text!==J||(u.sub||"")!==z||!de){J=u.text,z=u.sub||"";let g=String(J).toUpperCase(),p=String(z).toUpperCase(),h=Math.min(a-20*n,Math.max(At(l,g,30,900,8)+40*n,At(l,p,11,800,6)+200*n));de=Ke(h,64*n),nn(de.g,h,64*n,g,p)}let d=e.warnings&&e.warnings.length?o.warnY+14*n:o.warnY-8*n;ct(de,a/2-de.w/2,d,En(u.alpha,0,1))}function ci(e){let u=Ce("ret",48*n,48*n,Ze),d=e.aim&&e.aim.x>0?e.aim.x:a/2,g=e.aim&&e.aim.y>0?e.aim.y:c/2;ct(u,d-u.w/2,g-u.h/2,1)}function Ar(e){let u=e.transition,d=En(u.alpha||0,0,1),g=e.t||0;if(!(d<=.003)){if(u.text!==H&&(H=u.text,L=H?rp.test(H)?1:op.test(H)?2:0:0),t.globalAlpha=d*.9,Ee("#02040b"),t.fillRect(0,0,a,c),t.globalAlpha=d,Ee(o.trGrad[L]),t.fillRect(0,0,a,c),L===1){let p=a/2,h=c/2,E=Math.sqrt(p*p+h*h);t.beginPath();for(let T=0;T<Xo;T++){let G=(g*ic[T]*.8+rc[T])%1,k=E*(.06+G*G*1.05),pe=k+E*(.04+G*.32),_e=Math.cos(ps[T]),Be=Math.sin(ps[T]);t.moveTo(p+_e*k,h+Be*k),t.lineTo(p+_e*pe,h+Be*pe)}t.globalAlpha=d*.75,C(1.6*n),ye("rgba(200,245,255,0.9)"),t.stroke()}if(u.text){let p=c*.46;lt(j.trans,u.text,a/2,p,.5,d);let h=220*n*(.35+.65*d);t.globalAlpha=d*.85,Ee(L===2?Go:_n),t.fillRect(a/2-h/2,p+22*n,h,2*n);let E=L===2?e.envName:L===0?e.sectorName:"";E&&lt(j.transSub,E,a/2,p+38*n,.5,d*.9)}}}function xi(e,u,d,g,p,h,E,T,G){let k=Lt[e];k||(k=Lt[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(k.label!==h||k.w!==g||k.h!==p||k.kind!==E||k.gen!==_)&&(k.label=h,k.w=g,k.h=p,k.kind=E,k.gen=_,k.s0=k.s1=null);let pe=w[e]>0,_e=pe?k.s1:k.s0;_e||(_e=Ke(g,p),Ie(_e.g,g,p,h,E,pe),pe?k.s1=_e:k.s0=_e),ct(_e,u,d,T),G&&Le(e,u,d,g,p)}function yr(e){let u=e.settings||us;t.globalAlpha=1,Ee(o.menuGrad),t.fillRect(0,0,a,c);let d=o.mLX,g=Ce("title",440*n,100*n,Ut);if(ct(g,d-g.w/2,o.mY-12*n,1),e.best>0&&(e.best!==We&&(We=e.best,Qe="BEST  "+Vo(e.best)),lt(j.best,Qe,d,o.mY+94*n,.5,1)),xi("start",d-o.mStartW/2,o.mStartY,o.mStartW,o.mStartH,"START",2,1,!0),o.wide){let p=(u.tilt?1:0)|(u.invertY?2:0)|(u.autoFire?4:0);ct(Ce(ip[p],o.mCardW,o.mCardH,Dt,p),o.mCardX,o.mCardY,1);for(let h=0;h<3;h++){let E=o.mCardY+R(h)-2*n,T=o.mCardX+8*n,G=o.mCardW-16*n,k=40*n;w[fs[h]]>0&&(t.globalAlpha=1,Ee("rgba(95,227,255,0.16)"),t.fillRect(T,E,G,k)),Le(fs[h],T,E,G,k)}}else{let p=Math.min(260*n,a-40*n),h=34*n;for(let E=0;E<3;E++){let T=E===0?u.tilt:E===1?u.invertY:u.autoFire;xi(fs[E],a/2-p/2,o.mStartY+o.mStartH+14*n+E*(h+8*n),p,h,jl[E]+(T?":  ON":":  OFF"),0,1,!0)}}xi("home",12*n,c-48*n,108*n,36*n,"\u25C0 MENU",0,1,!0),Mn("mute",a-10*n-o.tb,e.muted?"muted":"mute")}function wr(e){t.globalAlpha=.66,Ee("#02040a"),t.fillRect(0,0,a,c),lt(j.h1,"PAUSED",a/2,c*.27,.5,1),e.sector!==A&&(A=e.sector,O="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),lt(j.sub,O,a/2,c*.27+30*n,.5,1);let u=230*n,d=c*.27+56*n;xi("resume",a/2-u/2,d,u,50*n,"RESUME",1,1,!0),xi("home",a/2-u/2,d+62*n,u,40*n,"\u25C0 MENU",0,1,!0),Mn("mute",a-10*n-o.tb,e.muted?"muted":"mute")}function Cr(e){let u=e.over||e,d=e.t||0,g=K.screenAge,p=En(g/.5,0,1),h=1-(1-p)*(1-p)*(1-p),E=(1-h)*16*n;t.globalAlpha=.64*h,Ee("#02030a"),t.fillRect(0,0,a,c);let T=Math.max(42*n,c*.14);lt(j.h2red,"SHIP DESTROYED",a/2,T+E,.5,h),u.score!==Zt&&(Zt=u.score,ot=Vo(u.score)),lt(j.big,ot,a/2,T+44*n+E,.5,h),u.newBest?lt(j.newBest,"NEW BEST!",a/2,T+82*n+E,.5,h*(.65+.35*Math.sin(d*6))):(u.best!==rt&&(rt=u.best,Ct="BEST  "+Vo(u.best)),lt(j.best,Ct,a/2,T+82*n+E,.5,h*.95));let G=104*n,k=48*n,pe=10*n,_e=T+102*n+E,Be=Pr;for(let qt=0;qt<3;qt++){let Yn=a/2-(3*G+2*pe)/2+qt*(G+pe);ct(Ce(Be[qt],G,k,qn,Be[qt]),Yn,_e,h);let gi=qt===0?u.sector||e.sector||1:qt===1?u.kills!=null?u.kills:e.kills||0:e.credits||0;lt(j.tileV,Gr(gi),Yn+G/2,_e+31*n,.5,h)}let Ge=180*n,dt=48*n,Ht=14*n,zt=Math.min(c-dt-14*n,_e+k+22*n),dn=g>.7,Tn=h*(dn?1:.55);xi("retry",a/2-Ge-Ht/2,zt,Ge,dt,"RETRY",1,Tn,dn),xi("home",a/2+Ht/2,zt,Ge,dt,"\u25C0 MENU",0,Tn,dn)}let Pr=["SECTOR","KILLS","CREDITS"];function ni(e){let u=K.screenAge,d=En(u/.3,0,1);t.globalAlpha=.6*d,Ee("#02040c"),t.fillRect(0,0,a,c),lt(j.eyebrow,"HYPERSPACE JUMP COMPLETE",a/2,o.upY0,.5,d),lt(j.h2,"CHOOSE AN UPGRADE",a/2,o.upY0+24*n,.5,d);let g=e.upgrade&&e.upgrade.offers,p=g?Math.min(3,g.length):0;if(!p)return;let h=16*n,E=Math.min(232*n,(a-40*n-h*(p-1))/p),T=Math.min(214*n,c-o.upCardY-34*n),G=p*E+(p-1)*h,k=a/2-G/2,pe=u>.55;for(let _e=0;_e<p;_e++){let Be=g[_e],Ge=Ft[_e];(Ge.id!==Be.id||Ge.name!==Be.name||Ge.desc!==Be.desc||Ge.color!==Be.color||Ge.level!==(Be.level|0)||Ge.maxLevel!==(Be.maxLevel|0)||Ge.w!==E||Ge.h!==T||Ge.gen!==_)&&(Ge.id=Be.id,Ge.name=Be.name,Ge.desc=Be.desc,Ge.color=Be.color,Ge.level=Be.level|0,Ge.maxLevel=Be.maxLevel|0,Ge.w=E,Ge.h=T,Ge.gen=_,Ge.s=Ke(E,T),F(Ge.s.g,E,T,Be));let dt=En((u-.06-_e*.08)/.35,0,1),Ht=1-(1-dt)*(1-dt)*(1-dt),zt=k+_e*(E+h),dn=o.upCardY+(1-Ht)*22*n,Tn=w[Kl[_e]]>0||K.focus===_e;Tn&&Li(vn,zt+E/2,dn+T/2,T*1.5,.35*Ht),ct(Ge.s,zt,dn,Ht),Tn&&(t.globalAlpha=Ht,C(2.2*n),ye("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(zt-2*n,dn-2*n,E+4*n,T+4*n,16*n):t.rect(zt-2*n,dn-2*n,E+4*n,T+4*n),t.stroke()),pe&&Le(Kl[_e],zt,dn,E,T)}lt(j.label,"TAP A CARD TO INSTALL",a/2,Math.min(c-12*n,o.upCardY+T+18*n),.5,pe?.85:.4)}function zr(e,u){mo(e,u),Tr(e),Yo(e,u),ci(e),ho(e),go(e,u),dr(e,u),kr(e),Nn(e,u),Mn("cam",o.camX,"cam"),Mn("mute",o.muteX,e.muted?"muted":"mute"),Mn("pause",o.pauseX,"pause"),mn(e,u),tr(e,u),nr(e)}function Ai(e){let u=e.t||0,d=e.mode||"menu";if(d!==Xe){let g=Xe;Xe=d,mt=u,Yl[d]&&(g===""||g==="menu"||g==="over")&&(yt=u),d==="upgrade"&&(K.focus=-1)}K.mode=Xe,K.screenAge=u-mt}function yi(e){let u=performance.now();S++,Ai(e),Mt=0,t.setTransform(m,0,0,m,0,0),t.clearRect(0,0,a,c),De();let d=e.t||0,g=Xe;g==="menu"?yr(e):g==="paused"?(zr(e,d),Mt=0,wr(e)):g==="over"?Cr(e):g==="upgrade"?ni(e):zr(e,d),e.transition&&Ar(e);let p=en(e);Yl[g]&&kn(e,p+8*n),t.globalAlpha=1;let h=performance.now()-u;K.drawMs=K.drawMs?K.drawMs*.95+h*.05:h}return K}var lp={fire:1,boost:1,brake:1},cp={missile:1,jump:1,cam:1,pause:1},fp={space:1,surface:1,transition:1},oc=["upgrade0","upgrade1","upgrade2"],up={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},dp={invertY:!1,tilt:!1,autoFire:!1},pp=600,hp=.08,mp=.35,gp=.15,_p=.35,vp=.06,Ep=.3,xp=7,Sp=12,Mp=Math.PI/180,qo=(i,t,r)=>i<t?t:i>r?r:i;function hs(i,t,r){if(i<=t)return 0;let l=Math.min(1,(i-t)/(1-t));return(1-r)*l+r*l*l*l}var ac=()=>(typeof performance<"u"?performance.now():Date.now())||1;function H_(i,t,r){let l={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},s=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,a=typeof document<"u"?document:null,c=typeof navigator<"u"?navigator:null,m=[];for(let F=0;F<12;F++)m.push({pid:-1,id:"",kind:0,sx:0,sy:0});let n={fire:0,boost:0,brake:0},S={missile:0,jump:0,cam:0,pause:0},_=[],o={ox:0,oy:0,x:0,y:0,radius:60},y=-1,w=Object.create(null),K={fire:!1,boost:!1,brake:!1},U=0,j=0,W=!1,ne=0,ve=0,et=0,Ue=new Uint8Array(20),Ke={fire:!1,boost:!1,brake:!1},Ce=!1,Gt=!1,xt=0,Ot=0,lt=0,je=4.9,St=!1,he=!1,gt=0,X=0,ue=()=>i.settings||dp,De=()=>t&&t.mode||"",Ee=()=>t&&t.W||(f?f.innerWidth:800),ye=()=>t&&t.H||(f?f.innerHeight:400),C=F=>!(t&&t.screenAge<F);function He(F,fe){if(s&&s[F]!==void 0){let Ve=s[F]+fe;s[F]=Ve>0?Ve:0}}function qe(F){S[F]=ac()}function Mt(F,fe){let Ve=S[F];return Ve?(S[F]=0,fe-Ve<pp):!1}function Le(F){for(let fe=0;fe<_.length;fe++)if(_[fe]===F)return;_.length<16&&_.push(F)}function Oe(F){t&&(t.focus=F)}function Wt(F){let fe=t&&t.focus>=0?t.focus:-1;Oe(fe<0?F>0?0:2:qo(fe+F,0,2))}function vt(){let F=t&&t.focus>=0?t.focus:-1;F<0?Oe(1):Le(oc[F])}function ht(){let F=De();F==="menu"?Le("start"):F==="over"?C(.7)&&Le("retry"):F==="paused"?Le("resume"):F==="upgrade"&&C(.55)&&vt()}function Tt(){if(r&&r.getBoundingClientRect){let F=r.getBoundingClientRect();gt=F.left||0,X=F.top||0}}function nt(F){try{r.setPointerCapture&&r.setPointerCapture(F.pointerId)}catch{}}function Rt(F){if(F.cancelable&&F.preventDefault(),F.pointerType==="mouse"&&F.button!==0)return;Tt(),Ie();let fe=F.clientX-gt,Ve=F.clientY-X,ut=t&&t.hit?t.hit(fe,Ve):null;if(ut){let it=null;for(let kt=0;kt<m.length;kt++)if(m[kt].pid===-1){it=m[kt];break}if(!it)return;it.pid=F.pointerId,it.id=ut,it.sx=fe,it.sy=Ve,lp[ut]?(it.kind=1,n[ut]++):cp[ut]?(it.kind=2,qe(ut)):it.kind=3,He(ut,1),nt(F);return}y<0&&fp[De()]&&fe<Ee()*.45&&(y=F.pointerId,o.radius=Math.min(70,ye()*.16),o.ox=o.x=fe,o.oy=o.y=Ve,nt(F))}function $e(F){if(F.pointerId!==y)return;let fe=F.clientX-gt,Ve=F.clientY-X;o.x=fe,o.y=Ve;let ut=fe-o.ox,it=Ve-o.oy,kt=Math.sqrt(ut*ut+it*it),I=o.radius*1.15;if(kt>I){let $=(kt-I)/kt;o.ox+=ut*$,o.oy+=it*$}}function At(F,fe){let Ve=F.pointerId;if(Ve===y){y=-1;return}for(let ut=0;ut<m.length;ut++){let it=m[ut];if(it.pid===Ve){if(He(it.id,-1),it.kind===1)n[it.id]=Math.max(0,n[it.id]-1);else if(it.kind===3&&fe){let kt=F.clientX-gt,I=F.clientY-X,$=kt-it.sx,Y=I-it.sy;(t&&t.hit&&t.hit(kt,I)===it.id||$*$+Y*Y<400)&&Le(it.id)}it.pid=-1,it.id="",it.kind=0}}}let tt=F=>At(F,!0),Jt=F=>At(F,!1);function Xt(F,fe){K[F]!==fe&&(K[F]=fe,He(F,fe?1:-1))}function sn(){Xt("fire",!!w.Space),Xt("boost",!!(w.ShiftLeft||w.ShiftRight)),Xt("brake",!!w.KeyX)}function jt(F){if(F.ctrlKey||F.metaKey||F.altKey)return;let fe=F.code;up[fe]&&F.cancelable&&F.preventDefault();let Ve=!w[fe]&&!F.repeat;if(w[fe]=!0,Ve){let ut=De();switch(fe){case"KeyE":qe("missile"),He("missile",1);break;case"KeyQ":qe("jump"),He("jump",1);break;case"KeyC":qe("cam"),He("cam",1);break;case"KeyP":case"Escape":qe("pause");break;case"Enter":case"NumpadEnter":ht();break;case"KeyM":Le("mute");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":ut==="upgrade"&&C(.55)&&Le(oc[fe.charCodeAt(fe.length-1)-49]);break;case"ArrowLeft":case"KeyA":ut==="upgrade"&&Wt(-1);break;case"ArrowRight":case"KeyD":ut==="upgrade"&&Wt(1);break}}sn()}function bt(F){let fe=F.code;w[fe]&&(w[fe]=!1,fe==="KeyE"?He("missile",-1):fe==="KeyQ"?He("jump",-1):fe==="KeyC"&&He("cam",-1),sn())}function M(F,fe,Ve){if(fe===0){let kt=Sp*Ve;return Math.abs(F)<=kt?0:F-(F>0?kt:-kt)}F*fe<0&&(F=0);let ut=xp*Ve,it=fe-F;return Math.abs(it)<=ut?fe:F+(it>0?ut:-ut)}function x(){if(!c||!c.getGamepads)return!1;let F=c.getGamepads();if(F){for(let fe=0;fe<F.length;fe++)if(F[fe]&&F[fe].connected!==!1)return!0}return!1}let b=(F,fe)=>{let Ve=F[fe];return!!Ve&&(Ve.pressed||Ve.value>.5)};function D(F,fe){Ke[F]!==fe&&(Ke[F]=fe,He(F,fe?1:-1))}let B=["jump","missile","","cam","","missile","","","","pause"];function ce(F){let fe=De();if(fe==="menu"||fe==="over"||fe==="paused"||fe==="upgrade"){F===0||F===9?fe==="paused"&&F===9?qe("pause"):ht():fe==="upgrade"&&(F===14||F===15)&&Wt(F===14?-1:1);return}let Ve=B[F];Ve&&(qe(Ve),He(Ve,1))}function we(F){let fe=F<B.length?B[F]:"";fe&&s&&s[fe]>0&&He(fe,-1)}function Ze(){if(ne=0,ve=0,!W||!c||!c.getGamepads)return;let F=c.getGamepads(),fe=null;if(F){for(let Y=0;Y<F.length;Y++)if(F[Y]&&F[Y].connected!==!1){fe=F[Y];break}}if(!fe){D("fire",!1),D("boost",!1),D("brake",!1);return}let Ve=fe.buttons||[],ut=fe.axes||[],it=ut.length>0?ut[0]:0,kt=ut.length>1?ut[1]:0;b(Ve,14)?it=-1:b(Ve,15)&&(it=1),b(Ve,12)?kt=-1:b(Ve,13)&&(kt=1);let I=Math.sqrt(it*it+kt*kt);if(I>0){let Y=hs(Math.min(1,I),gp,_p)/I;ne=it*Y,ve=-kt*Y}let $=Math.min(Ve.length,Ue.length);for(let Y=0;Y<$;Y++){let se=b(Ve,Y)?1:0,me=Ue[Y];Ue[Y]=se,se&&!me?ce(Y):!se&&me&&we(Y)}De()==="upgrade"&&Math.abs(it)>.6&&Math.abs(et)<=.6&&Wt(it>0?1:-1),et=it,D("fire",b(Ve,7)),D("boost",b(Ve,4)),D("brake",b(Ve,2)||b(Ve,6))}function Je(F){let fe=F.accelerationIncludingGravity;if(!fe||fe.x==null)return;let Ve=typeof screen<"u"?screen.orientation:null,ut=(Ve&&Ve.angle||f&&f.orientation||0)*Mp,it=Math.cos(ut),kt=Math.sin(ut),I=fe.x*it-fe.y*kt,$=fe.z||0;Gt?(xt+=(I-xt)*.35,Ot+=($-Ot)*.35):(xt=I,Ot=$,Gt=!0),St&&(St=!1,lt=qo(xt,-3,3),je=Ot)}function Se(F){F===Ce||!f||(Ce=F,F?f.addEventListener("devicemotion",Je):(f.removeEventListener("devicemotion",Je),Gt=!1))}function Ie(){if(he||!ue().tilt)return;let F=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;F&&typeof F.requestPermission=="function"&&(he=!0,F.requestPermission().catch(()=>{}))}function Et(){Gt?(lt=qo(xt,-3,3),je=Ot):St=!0}function R(){for(let F=0;F<m.length;F++){let fe=m[F];fe.pid=-1,fe.id="",fe.kind=0}n.fire=n.boost=n.brake=0,y=-1;for(let F in w)w[F]=!1;if(K.fire=K.boost=K.brake=!1,Ke.fire=Ke.boost=Ke.brake=!1,U=j=0,s)for(let F in s)s[F]=0}function Dt(){R(),S.missile=S.jump=S.cam=S.pause=0,_.length=0,l.taps.length=0,l.steerX=l.steerY=0,l.fire=l.boost=l.brake=l.missile=l.jump=l.cam=l.pause=!1}function Ut(){let F=ac(),fe=ue();Se(!!fe.tilt),Ze();let Ve=0,ut=0,it=i.time&&i.time.dt>0?Math.min(i.time.dt,.1):1/60,kt=(w.ArrowRight||w.KeyD?1:0)-(w.ArrowLeft||w.KeyA?1:0),I=(w.ArrowUp||w.KeyW?1:0)-(w.ArrowDown||w.KeyS?1:0);if(U=M(U,kt,it),j=M(j,I,it),y>=0){let Y=o.radius>0?o.radius:60,se=(o.x-o.ox)/Y,me=-(o.y-o.oy)/Y,Ne=Math.sqrt(se*se+me*me);if(Ne>1e-6){let We=hs(Math.min(1,Ne),hp,mp)/Ne;Ve=se*We,ut=me*We}}else if(U!==0||j!==0)Ve=U,ut=j;else if(ne!==0||ve!==0)Ve=ne,ut=ve;else if(fe.tilt&&Gt){let Y=-(xt-lt)/4.1202,se=-(Ot-je)/(9.81*.35),me=Math.sqrt(Y*Y+se*se);if(me>1e-6){let Ne=hs(Math.min(1,me),vp,Ep)/me;Ve=Y*Ne,ut=se*Ne}}fe.invertY&&(ut=-ut),l.steerX=qo(Ve,-1,1),l.steerY=qo(ut,-1,1),l.fire=n.fire>0||K.fire||Ke.fire,l.boost=n.boost>0||K.boost||Ke.boost,l.brake=n.brake>0||K.brake||Ke.brake,l.missile=Mt("missile",F),l.jump=Mt("jump",F),l.cam=Mt("cam",F),l.pause=Mt("pause",F);let $=l.taps;$.length=0;for(let Y=0;Y<_.length;Y++)$.push(_[Y]);return _.length=0,l}let ln=()=>R(),nn=()=>{a&&a.hidden&&R()},qn=()=>{W=!0},ti=()=>{W=x()},li=F=>{F.cancelable&&F.preventDefault()};r&&(r.style&&(r.style.touchAction="none"),r.addEventListener("pointerdown",Rt,{passive:!1}),r.addEventListener("pointermove",$e),r.addEventListener("pointerup",tt),r.addEventListener("pointercancel",Jt),r.addEventListener("contextmenu",li)),f&&(f.addEventListener("keydown",jt),f.addEventListener("keyup",bt),f.addEventListener("blur",ln),f.addEventListener("resize",Tt),f.addEventListener("gamepadconnected",qn),f.addEventListener("gamepaddisconnected",ti)),a&&a.addEventListener("visibilitychange",nn),W=x(),Tt();function Dn(){Se(!1),r&&(r.removeEventListener("pointerdown",Rt),r.removeEventListener("pointermove",$e),r.removeEventListener("pointerup",tt),r.removeEventListener("pointercancel",Jt),r.removeEventListener("contextmenu",li)),f&&(f.removeEventListener("keydown",jt),f.removeEventListener("keyup",bt),f.removeEventListener("blur",ln),f.removeEventListener("resize",Tt),f.removeEventListener("gamepadconnected",qn),f.removeEventListener("gamepaddisconnected",ti)),a&&a.removeEventListener("visibilitychange",nn)}return{read:Ut,calibrateTilt:Et,reset:Dt,dispose:Dn,get joystick(){return y>=0?o:null}}}function k_(i,t){let r=i.camera,l=new re,s=new re,f=new re,a=new re,c=new re,m=new re(0,1,0),n=new yn,S=!0,_=66,o=0,y=!1,w=1;function K(U){U!==y&&(y=U,t&&(U?r.add(t.group):r.remove(t.group)),i.player&&i.player.setVisible&&i.player.setVisible(!U))}return{snap(){S=!0},setAspect(U){w=U},get cockpit(){return y},update(U,j){let W=i.player;if(!W)return;W.forward(a),W.up(c);let ne=i.settings.cameraMode==="cockpit"&&j!=="menu"&&j!=="over"&&W.alive!==!1;if(K(ne),j==="menu")o+=U*.1,r.position.set(W.position.x+Math.cos(o)*15,W.position.y+4+Math.sin(o*.7)*2,W.position.z+Math.sin(o)*15),r.up.set(0,1,0),r.lookAt(W.position.x-a.x*6,W.position.y+1,W.position.z-a.z*6);else if(y)l.set(0,.62,-.9).applyQuaternion(W.quaternion),r.position.copy(W.position).add(l),r.quaternion.copy(W.quaternion),W.object&&W.object.userData&&W.object.userData.bank&&r.rotateZ(W.object.userData.bank*.6);else{let Ue=W.mode==="hover",Ke=(Ue?14:12.5)+(W.boosting?4:0)+Kt((W.speed||0)/150,0,1)*2;if(s.set(0,Ue?4.4:3.4,Ke).applyQuaternion(W.quaternion),Ue&&(s.y=Math.max(s.y,3.6)),S?l.copy(s):l.lerp(s,1-Math.exp(-U*(Ue?6:7))),r.position.copy(W.position).add(l),Ue&&i.world&&i.world.heightAt){let Ce=i.world.heightAt(r.position.x,r.position.z)+2.5;r.position.y<Ce&&(r.position.y=Ce)}Ue?m.set(0,1,0):(m.lerp(c,S?1:1-Math.exp(-U*3)),m.lengthSq()<1e-6&&m.set(0,1,0),m.normalize()),f.copy(W.position).addScaledVector(a,24).addScaledVector(c,1.8),r.up.copy(m),r.lookAt(f)}let ve=(y?74:66)+(W.boosting?9:0)+Kt(((W.speed||70)-70)/80,-.5,1)*4;w<1&&(ve=Math.min(100,ve/Math.max(.55,w)*.75)),_=S?ve:ki(_,ve,4,U),Math.abs(r.fov-_)>.05&&(r.fov=_,r.updateProjectionMatrix());let et=i.fx;et&&et.shakeOffset&&(r.position.add(et.shakeOffset),et.shakeRoll&&r.rotateZ(et.shakeRoll)),S=!1}}}export{Gi as a,Tp as b,el as c,sa as d,bp as e,Kt as f,ki as g,Xa as h,Js as i,qa as j,Rp as k,la as l,wp as m,oi as n,Dp as o,Xn as p,i_ as q,dl as r,hl as s,f_ as t,d_ as u,No as v,v_ as w,Ul as x,Ol as y,Hl as z,Bl as A,T_ as B,b_ as C,N_ as D,F_ as E,H_ as F,k_ as G};

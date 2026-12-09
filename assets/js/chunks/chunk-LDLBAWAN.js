import{a as pl}from"./chunk-BIYHXGW4.js";import{a as io,b as ul,c as Qr,d as $r,k as Ma,l as Sa,p as dl}from"./chunk-AVPX4OXU.js";import{Ad as qi,Ao as Ea,Ba as ur,Bo as cl,Cd as nl,Dd as Ji,Dm as No,Do as xa,El as jr,Fd as Je,Go as gr,Hc as tl,He as Ki,Ho as co,Ii as gn,Je as ga,Ke as Cn,Le as ji,Md as Ri,Mr as vr,Nk as os,Ok as $o,Qa as dr,Sk as xo,Tk as sl,Uk as Kr,Vd as eo,Wo as _r,Xd as Eo,Xl as Zr,Xn as ll,Xo as fl,Y as Qs,Z as $s,_ as Js,aa as Qa,ac as pr,af as mr,ba as $a,be as Gr,bi as Tn,bl as yi,ca as Ja,cf as kr,cg as ol,ck as _a,cp as no,da as es,df as Ii,ea as ts,ee as Yi,ef as Vr,fa as ns,fe as wn,ff as zr,fi as Xr,fl as wi,ga as is,ie as hr,j as js,jd as lo,jf as to,jg as rl,ji as mn,kd as Nn,ke as Do,ko as rs,l as Zs,la as el,ld as re,le as il,lf as Bn,lk as va,md as Jt,mk as mi,n as ja,ni as al,o as bi,oa as cr,ok as qr,q as Za,qf as Ai,r as Hn,tf as Wr,wa as fr,wk as Yr,xp as Jo,yk as Qo,za as Br,zd as Fi}from"./chunk-URPBWP3O.js";function Zi(i){let t=i>>>0;return function(){t=t+1831565813|0;let l=Math.imul(t^t>>>15,1|t);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}var rh=(i,t,o)=>t+Math.floor(i()*(o-t+1));function ml(i,t){let o=0;for(let s=0;s<t.length;s++)o+=t[s][1];let l=i()*o;for(let s=0;s<t.length;s++)if(l-=t[s][1],l<=0)return t[s][0];return t[t.length-1][0]}function Er(i){let t=2166136261;for(let o=0;o<i.length;o++)t^=i.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function ah(){let i=new Map,t=0,o=[];function l(s,f){if(t>0){o.push(s,f);return}let c=i.get(s);if(!c)return;let r=c.indexOf(f);r>=0&&c.splice(r,1)}return{on(s,f){let c=i.get(s);return c||(c=[],i.set(s,c)),c.push(f),()=>l(s,f)},off:l,emit(s,f){let c=i.get(s);if(!(!c||c.length===0)){t++;try{for(let r=0;r<c.length;r++)c[r](f)}finally{if(t--,t===0&&o.length){for(let r=0;r<o.length;r+=2)l(o[r],o[r+1]);o.length=0}}}},clear(){i.clear()}}}var kt=(i,t,o)=>i<t?t:i>o?o:i;var Hi=(i,t,o,l)=>i+(t-i)*(1-Math.exp(-o*l)),as=(i,t,o)=>{let l=kt((o-i)/(t-i),0,1);return l*l*(3-2*l)},hl=Math.PI*2;function ss(i){return i=(i+Math.PI)%hl,i<0&&(i+=hl),i-Math.PI}function sh(i,t){let o=i.length-1,l=i[t];return t!==o&&(i[t]=i[o]),i.length=o,l}function Ta(i,t,o,l,s){let f=t.x-i.x,c=t.y-i.y,r=t.z-i.z,m=o.x*o.x+o.y*o.y+o.z*o.z-l*l,n=2*(f*o.x+c*o.y+r*o.z),_=f*f+c*c+r*r,x=-1;if(Math.abs(m)<1e-6)Math.abs(n)>1e-6&&(x=-_/n);else{let y=n*n-4*m*_;if(y>=0){let a=Math.sqrt(y),L=(-n-a)/(2*m),le=(-n+a)/(2*m);x=Math.min(L,le),x<0&&(x=Math.max(L,le))}}return x<0?(s.x=t.x,s.y=t.y,s.z=t.z,-1):(s.x=t.x+o.x*x,s.y=t.y+o.y*x,s.z=t.z+o.z*x,x)}function Uo(i,t,o){let l=t.x-i.x,s=t.y-i.y,f=t.z-i.z,c=o.x-i.x,r=o.y-i.y,m=o.z-i.z,n=l*l+s*s+f*f,_=n>0?(c*l+r*s+m*f)/n:0;_=_<0?0:_>1?1:_;let x=i.x+l*_-o.x,y=i.y+s*_-o.y,a=i.z+f*_-o.z;return x*x+y*y+a*a}function gl(i){let t=new Map,o=1/i,l=0,s=(f,c,r)=>f*73856093^c*19349663^r*83492791|0;return{insert(f){let c=f.radius,r=f.position,m=Math.floor((r.x-c)*o),n=Math.floor((r.x+c)*o),_=Math.floor((r.y-c)*o),x=Math.floor((r.y+c)*o),y=Math.floor((r.z-c)*o),a=Math.floor((r.z+c)*o);for(let L=m;L<=n;L++)for(let le=_;le<=x;le++)for(let X=y;X<=a;X++){let ue=s(L,le,X),$=t.get(ue);$||($=[],t.set(ue,$)),$.push(f)}f._hs=0},query(f,c,r){l++,r.length=0;let m=Math.floor((f.x-c)*o),n=Math.floor((f.x+c)*o),_=Math.floor((f.y-c)*o),x=Math.floor((f.y+c)*o),y=Math.floor((f.z-c)*o),a=Math.floor((f.z+c)*o);for(let L=m;L<=n;L++)for(let le=_;le<=x;le++)for(let X=y;X<=a;X++){let ue=t.get(s(L,le,X));if(ue)for(let $=0;$<ue.length;$++){let U=ue[$];U._hs!==l&&(U._hs=l,r.push(U))}}return r.length},remove(f){for(let c of t.values()){let r=c.indexOf(f);r>=0&&c.splice(r,1)}},clear(){t.clear()}}}var _l=.9,vl=40,zc=22,ba=(i,t,o)=>i<t?t:i>o?o:i;function fh(i){let t=dl(),o=null,l=!1,s=null,f=null,c=null,r=null,m=null,n=null,_=new Float64Array(vl);function x(M,S){let w=o.createGain();return w.gain.value=M,S&&w.connect(S),w}function y(M,S,w,I){let G=o.createBiquadFilter();return G.type=M,G.frequency.value=S,G.Q.value=w||.7,I&&G.connect(I),G}function a(M,S,w,I,G,z,Pe){let Ie=o.createOscillator();return Ie.type=M,Ie.frequency.setValueAtTime(S,I),w!==S&&Ie.frequency.exponentialRampToValueAtTime(Math.max(1,w),I+(Pe||G)),Ie.connect(z),Ie.start(I),Ie.stop(I+G+.03),Ie}function L(M,S,w,I,G){let z=o.createBufferSource();return z.buffer=M,z.loop=!0,G&&G!==1&&(z.playbackRate.value=G),z.connect(I),z.start(S,Math.random()*(M.duration-.05)),z.stop(S+w+.03),z}function le(M,S,w,I,G){let z=M.gain;return z.setValueAtTime(1e-4,S),z.exponentialRampToValueAtTime(Math.max(2e-4,I),S+w),z.exponentialRampToValueAtTime(1e-4,S+G),M}function X(M,S,w,I,G){return le(x(1e-4,G),M,S,w,I)}function ue(M,S,w){let I=X(M,.003,.16,.13,y("lowpass",5200,.8,w));return a("square",1650*S,260*S,M,.13,I,.11),a("sine",900*S,170*S,M,.12,X(M,.003,.13,.12,w),.1),L(m,M,.03,X(M,.001,.07,.03,y("highpass",3200,.7,w))),.14}function $(M,S,w){let I=y("lowpass",2600*S,4,w);I.frequency.setValueAtTime(2600*S,M),I.frequency.exponentialRampToValueAtTime(500*S,M+.18);let G=X(M,.004,.16,.19,I);return a("sawtooth",620*S,125*S,M,.19,G,.17),a("sawtooth",640*S,131*S,M,.19,G,.17),.2}function U(M,S,w){let I=y("bandpass",300*S,1.2,w);return I.frequency.setValueAtTime(300*S,M),I.frequency.exponentialRampToValueAtTime(2600*S,M+.22),I.frequency.exponentialRampToValueAtTime(800*S,M+.7),L(m,M,.72,X(M,.04,.42,.72,I)),a("sawtooth",95*S,50*S,M,.55,X(M,.01,.12,.55,y("lowpass",320,.8,w))),.75}function be(M,S,w){return a("square",1900*S,1900*S,M,.035,X(M,.002,.07,.035,y("highpass",800,.7,w))),.04}function Ce(M,S,w){return a("square",880*S,880*S,M,.09,X(M,.003,.1,.09,y("lowpass",3500,.7,w))),a("square",1320*S,1320*S,M+.11,.12,X(M+.11,.003,.1,.12,y("lowpass",3800,.7,w))),.25}function Be(M,S,w){let I=y("lowpass",3200*S,.7,w);return I.frequency.setValueAtTime(3200*S,M),I.frequency.exponentialRampToValueAtTime(260*S,M+.55),L(m,M,.7,X(M,.004,.5,.7,I)),a("sine",140*S,42*S,M,.32,X(M,.004,.5,.32,w),.25),L(m,M,.16,X(M,.002,.12,.16,y("highpass",2e3,.7,w))),.72}function at(M,S,w){a("sine",85*S,26*S,M,1.25,X(M,.006,.75,1.25,w),.9);let I=y("lowpass",1400*S,.8,w);I.frequency.setValueAtTime(1400*S,M),I.frequency.exponentialRampToValueAtTime(85*S,M+1.7),L(n,M,2.6,X(M,.008,.8,2.6,I)),L(m,M,.28,X(M,.002,.26,.28,y("highpass",1500,.7,w)));let G=y("lowpass",2200*S,.7,w);return G.frequency.setValueAtTime(2200*S,M),G.frequency.exponentialRampToValueAtTime(180*S,M+.9),L(m,M,.9,X(M,.005,.3,.9,G)),2.65}function ot(M,S,w){return a("square",240*S,90*S,M,.11,X(M,.002,.16,.11,y("lowpass",2400,.7,w)),.1),L(m,M,.07,X(M,.001,.24,.07,y("bandpass",2500*S,2,w))),a("triangle",1250*S,760*S,M,.13,X(M,.002,.06,.13,w)),.14}function It(M,S,w){let I=X(M,.004,.09,.42,w);return a("sine",1046*S,1046*S,M,.42,I),a("sine",1571*S,1571*S,M,.42,I),a("sine",2353*S,2353*S,M,.38,X(M,.004,.06,.38,w)),a("sine",720*S,340*S,M,.3,X(M,.003,.09,.3,w)),L(m,M,.22,X(M,.003,.09,.22,y("bandpass",6200,3,w))),.45}function Xe(M,S,w){let I=[784,1175,1568];for(let G=0;G<3;G++){let z=M+G*.06;a("triangle",I[G]*S,I[G]*S,z,.13,X(z,.004,.14,.13,w))}return .27}function Wt(M,S,w){let I=[523.3,659.3,784,1046.5,1318.5];for(let G=0;G<5;G++){let z=M+G*.07,Pe=G===4?.6:.32;a("triangle",I[G]*S,I[G]*S,z,Pe,X(z,.005,.12,Pe,w)),a("sine",I[G]*2*S,I[G]*2*S,z,Pe*.8,X(z,.005,.04,Pe*.8,w))}return .95}function yt(M,S,w){let I=y("lowpass",400,2,w);I.frequency.setValueAtTime(400,M),I.frequency.exponentialRampToValueAtTime(4200,M+.45),a("sawtooth",120*S,980*S,M,.6,X(M,.01,.18,.6,I),.45);let G=y("bandpass",500,1.4,w);return G.frequency.setValueAtTime(500*S,M),G.frequency.exponentialRampToValueAtTime(3200*S,M+.45),L(m,M,.6,X(M,.02,.17,.6,G)),.62}function Xt(M,S,w){return a("sine",220*S,520*S,M,.22,X(M,.005,.17,.22,w),.15),L(m,M,.16,X(M,.004,.2,.16,y("lowpass",1200*S,.7,w))),.24}function Ze(M,S,w,I){let G=I>.6?I:2.4,z=G*.8,Pe=y("lowpass",300,6,w);Pe.frequency.setValueAtTime(300,M),Pe.frequency.exponentialRampToValueAtTime(6e3,M+z);let Ie=x(1e-4,Pe);Ie.gain.setValueAtTime(1e-4,M),Ie.gain.exponentialRampToValueAtTime(.16,M+z),Ie.gain.exponentialRampToValueAtTime(1e-4,M+G),a("sawtooth",70*S,1100*S,M,G,Ie,z),a("sawtooth",70.7*S,1112*S,M,G,Ie,z);let Ct=y("bandpass",400,2,w);Ct.frequency.setValueAtTime(400*S,M),Ct.frequency.exponentialRampToValueAtTime(5e3*S,M+z);let xe=x(1e-4,Ct);xe.gain.setValueAtTime(1e-4,M),xe.gain.exponentialRampToValueAtTime(.24,M+z),xe.gain.exponentialRampToValueAtTime(1e-4,M+G),L(m,M,G,xe);let De=M+z*.98,St=y("lowpass",8e3,.7,w);return St.frequency.setValueAtTime(8e3,De),St.frequency.exponentialRampToValueAtTime(200,De+.9),L(m,De,.95,X(De,.02,.5,.95,St)),a("sine",120*S,30*S,De,.85,X(De,.01,.6,.85,w),.8),z+1}function ce(M,S,w,I){let G=I>.4?I:1.9,z=G*.5,Pe=x(1,w),Ie=o.createOscillator();Ie.type="sine",Ie.frequency.value=9;let Ct=x(.28,Pe.gain);Ie.connect(Ct),Ie.start(M),Ie.stop(M+G+.05);let xe=y("lowpass",250*S,1,Pe);xe.frequency.setValueAtTime(250*S,M),xe.frequency.exponentialRampToValueAtTime(1600*S,M+z),xe.frequency.exponentialRampToValueAtTime(300*S,M+G);let De=x(1e-4,xe);De.gain.setValueAtTime(1e-4,M),De.gain.exponentialRampToValueAtTime(.6,M+z),De.gain.exponentialRampToValueAtTime(1e-4,M+G),L(n,M,G,De);let St=y("bandpass",900*S,.7,Pe),Bt=x(1e-4,St);Bt.gain.setValueAtTime(1e-4,M),Bt.gain.exponentialRampToValueAtTime(.16,M+z),Bt.gain.exponentialRampToValueAtTime(1e-4,M+G),L(m,M,G,Bt);let E=x(1e-4,w);return E.gain.setValueAtTime(1e-4,M),E.gain.exponentialRampToValueAtTime(.12,M+z),E.gain.exponentialRampToValueAtTime(1e-4,M+G),a("sine",50*S,50*S,M,G,E),G+.05}function nt(M,S,w){let I=y("lowpass",3e3,.7,w);return a("square",880*S,880*S,M,.12,X(M,.005,.11,.12,I)),a("square",660*S,660*S,M+.18,.14,X(M+.18,.005,.11,.14,I)),.35}function ft(M,S,w){return a("triangle",1400*S,700*S,M,.03,X(M,.001,.13,.03,w)),.035}let Ht={laser:{fn:ue,gap:.045,max:6,pri:0},enemyLaser:{fn:$,gap:.08,max:5,pri:0},missile:{fn:U,gap:.12,max:3,pri:1},lock:{fn:be,gap:.09,max:2,pri:0},locked:{fn:Ce,gap:.3,max:1,pri:1},explosionS:{fn:Be,gap:.06,max:5,pri:1},explosionL:{fn:at,gap:.15,max:3,pri:2},hit:{fn:ot,gap:.05,max:4,pri:0},shieldHit:{fn:It,gap:.08,max:2,pri:1},pickup:{fn:Xe,gap:.06,max:3,pri:1},upgrade:{fn:Wt,gap:.3,max:1,pri:2},jumpPad:{fn:yt,gap:.3,max:1,pri:2},jump:{fn:Xt,gap:.15,max:2,pri:1},warp:{fn:Ze,gap:1,max:1,pri:2},reentry:{fn:ce,gap:1,max:1,pri:2},alarm:{fn:nt,gap:.6,max:1,pri:2},click:{fn:ft,gap:.03,max:2,pri:2}};for(let M in Ht)Ht[M].last=-1e9,Ht[M].ends=new Float64Array(Ht[M].max);function k(M){let S=0;for(let w=0;w<vl;w++)_[w]>M&&S++;return S}function te(M,S){let w=0;for(let I=1;I<M.length;I++)M[I]<M[w]&&(w=I);M[w]=S}function _e(M,S){let w=Ht[M];if(!w||!l||t.muted||o.state!=="running")return!1;let I=o.currentTime;if(I-w.last<w.gap)return!1;let G=0;for(let xe=0;xe<w.ends.length;xe++)w.ends[xe]>I&&G++;if(G>=w.max||k(I)>=zc+w.pri*4)return!1;let z=1,Pe=1,Ie=0,Ct=0;if(S&&(typeof S.volume=="number"&&(z=ba(S.volume,0,2)),S.pitch>0&&(Pe=ba(S.pitch,.25,4)),typeof S.pan=="number"&&S.pan===S.pan&&(Ie=ba(S.pan,-1,1)),S.duration>0&&(Ct=Math.min(S.duration,8))),z<.01)return!1;w.last=I;try{let xe=x(z,f);if(Ie!==0&&o.createStereoPanner){let St=o.createStereoPanner();St.pan.value=Ie,St.connect(xe),xe=St}let De=w.fn(I+.005,Pe,xe,Ct);return te(w.ends,I+De),te(_,I+De),!0}catch{return!1}}let P=null,Le={on:!1,th:0,boost:!1,set:!1},oe={on:!1,th:-1,boost:!1,t:-1};function Mt(){let M=o.currentTime,S=x(0,c),w=y("lowpass",300,2.5,S),I=o.createOscillator();I.type="sawtooth",I.frequency.value=45;let G=o.createOscillator();G.type="sawtooth",G.frequency.value=45.6,I.connect(w),G.connect(w);let z=o.createOscillator();z.type="sine",z.frequency.value=22.5,z.connect(x(.7,S));let Pe=o.createOscillator();Pe.type="sine",Pe.frequency.value=6.3;let Ie=x(1.2,null);Pe.connect(Ie),Ie.connect(I.frequency),Ie.connect(G.frequency);let Ct=x(0,S),xe=y("bandpass",900,.9,Ct),De=o.createBufferSource();De.buffer=m,De.loop=!0,De.connect(xe);let St=x(0,S),Bt=y("bandpass",1800,1.5,St),E=o.createOscillator();E.type="square",E.frequency.value=180,E.connect(Bt);let jt=x(0,S),Gt=y("highpass",400,.7,y("lowpass",3e3,.7,jt)),an=o.createBufferSource();an.buffer=m,an.loop=!0,an.playbackRate.value=.8,an.connect(Gt);for(let Yn of[I,G,z,Pe,E])Yn.start(M);De.start(M,.3),an.start(M,1.1),P={out:S,lp:w,o1:I,o2:G,sub:z,hissG:Ct,hissF:xe,bG:St,bo:E,rG:jt}}function Ke(M,S,w){let I=ba(+S||0,0,1),G=!!w;if(Le.on=!!M,Le.th=I,Le.boost=G,Le.set=!0,!l)return;P||Mt();let z=o.currentTime;if(oe.on===Le.on&&oe.boost===G&&Math.abs(oe.th-I)<.03&&z-oe.t<.5)return;oe.on=Le.on,oe.boost=G,oe.th=I,oe.t=z;let Pe=.12;if(!M){P.out.gain.setTargetAtTime(0,z,.15),P.bG.gain.setTargetAtTime(0,z,.1),P.rG.gain.setTargetAtTime(0,z,.1);return}let Ie=42+50*I+(G?16:0);P.o1.frequency.setTargetAtTime(Ie,z,Pe),P.o2.frequency.setTargetAtTime(Ie*1.007+.6,z,Pe),P.sub.frequency.setTargetAtTime(Ie*.5,z,Pe),P.lp.frequency.setTargetAtTime(220+900*I+(G?1400:0),z,Pe),P.out.gain.setTargetAtTime(.085+.05*I+(G?.02:0),z,.2),P.hissG.gain.setTargetAtTime(.012+.035*I+(G?.02:0),z,Pe),P.hissF.frequency.setTargetAtTime(700+1600*I,z,Pe),P.bo.frequency.setTargetAtTime(Ie*4,z,Pe),P.bG.gain.setTargetAtTime(G?.03:0,z,.08),P.rG.gain.setTargetAtTime(G?.05:0,z,.08)}let Ye={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},Ge=null,Re=null,Kt=!1;function Qe(M){let S=o.currentTime,w={id:M,out:x(0,r),srcs:[]},I=w.out,G=xe=>(w.srcs.push(xe),xe),z=(xe,De,St)=>{let Bt=o.createBufferSource();return Bt.buffer=xe,Bt.loop=!0,De&&(Bt.playbackRate.value=De),Bt.connect(St),Bt.start(S,Math.random()*(xe.duration-.1)),G(Bt)},Pe=(xe,De,St,Bt)=>{let E=o.createOscillator();E.type=Bt||"sine",E.frequency.value=xe;let jt=x(De,null);return E.connect(jt),jt.connect(St),E.start(S),G(E)},Ie=(xe,De,St)=>{let Bt=o.createOscillator();Bt.type="sine",Bt.frequency.value=xe;let E=x(De,St);return Bt.connect(E),Bt.start(S),G(Bt),E},Ct=.5;switch(M){case"desert":{let xe=x(.5,I);Pe(.09,.3,xe.gain);let De=y("bandpass",520,.8,xe);Pe(.13,260,De.frequency),z(m,.7,y("lowpass",1400,.7,De)),z(n,1,y("lowpass",250,.7,x(.25,I))),Ct=.55;break}case"ice":{let xe=y("bandpass",680,10,x(1.3,I));Pe(.21,300,xe.frequency);let De=y("bandpass",1150,14,x(1,I));Pe(.16,380,De.frequency),z(m,1,xe),z(m,.9,De),z(m,.6,y("lowpass",380,.7,x(.3,I))),Ct=.5;break}case"lava":{let xe=x(.9,I);Pe(.33,.35,xe.gain),z(n,1,y("lowpass",120,.9,xe)),Ie(38,.06,I);let De=x(.03,I);Pe(6.5,.03,De.gain,"square"),z(m,1,y("bandpass",1800,1.5,De)),Ct=.6;break}case"jungle":{let xe=x(.6,I);Pe(.27,.4,xe.gain);let De=x(.12,xe);Pe(24,.12,De.gain,"square"),z(m,1,y("bandpass",4700,7,De));let St=x(.5,I);Pe(.19,.35,St.gain);let Bt=x(.1,St);Pe(31,.1,Bt.gain,"square"),z(m,.95,y("bandpass",3300,9,Bt)),Ie(110,.03,I),Ie(164.8,.02,I),z(n,1,y("lowpass",500,.7,x(.25,I))),Ct=.5;break}case"ocean":{let xe=x(.55,I);Pe(.11,.45,xe.gain);let De=y("lowpass",650,.7,xe);Pe(.11,250,De.frequency),z(m,1,De);let St=x(.06,I);Pe(.11,.05,St.gain),z(m,1.1,y("highpass",2500,.7,St)),z(n,1,y("lowpass",200,.7,x(.4,I))),Ct=.6;break}case"crystal":{let xe=[1318.5,1760,2637,3520];for(let St=0;St<4;St++){let Bt=Ie(xe[St],.012,I);Pe(.3+St*.19,.012,Bt.gain)}let De=x(.05,I);Pe(.23,.04,De.gain),z(m,1,y("bandpass",6500,3,De)),Ie(220,.02,I),Ct=.55;break}default:{let xe=x(.5,I);Pe(.07,.2,xe.gain),z(n,1,y("lowpass",180,.7,xe));let De=Ie(55,.05,I);Pe(.05,.02,De.gain),Ie(82.5,.025,I),Ct=.45}}return I.gain.setValueAtTime(0,S),I.gain.linearRampToValueAtTime(Ct,S+1.5),w}function wt(M){let S=o.currentTime,w=M.out.gain;w.cancelAndHoldAtTime?w.cancelAndHoldAtTime(S):w.cancelScheduledValues(S),w.setTargetAtTime(0,S,.35);for(let G=0;G<M.srcs.length;G++)try{M.srcs[G].stop(S+2)}catch{}let I=M.out;M.srcs.length&&(M.srcs[0].onended=()=>{try{I.disconnect()}catch{}})}function rt(M){let S=M&&Ye[M]?M:M?"desert":"space";Re=S,Kt=!0,l&&(Ge&&Ge.id===S||(Ge&&wt(Ge),Ge=Qe(S)))}function Et(M,S){let w=Math.max(1,Math.floor(o.sampleRate*M)),I=o.createBuffer(1,w,o.sampleRate),G=I.getChannelData(0);if(S==="brown"){let Pe=0,Ie=0;for(let xe=0;xe<w;xe++){Pe=(Pe+.02*(Math.random()*2-1))/1.02,G[xe]=Pe;let De=Pe<0?-Pe:Pe;De>Ie&&(Ie=De)}let Ct=Ie>0?.9/Ie:1;for(let xe=0;xe<w;xe++)G[xe]*=Ct}else for(let Pe=0;Pe<w;Pe++)G[Pe]=Math.random()*2-1;let z=Math.min(w>>3,Math.floor(o.sampleRate*.02));for(let Pe=0;Pe<z;Pe++){let Ie=Pe/z;G[w-z+Pe]=G[w-z+Pe]*(1-Ie)+G[Pe]*Ie}return I}function bt(){s=x(t.muted?0:_l,o.destination);let M=s;if(o.createDynamicsCompressor){let S=o.createDynamicsCompressor();S.threshold.value=-2,S.knee.value=0,S.ratio.value=20,S.attack.value=.002,S.release.value=.12,S.connect(s);let w=o.createDynamicsCompressor();w.threshold.value=-16,w.knee.value=10,w.ratio.value=3.5,w.attack.value=.004,w.release.value=.25,w.connect(S),M=w}f=x(.8,M),c=x(1,M),r=x(.5,M),m=Et(2,"white"),n=Et(3,"brown"),l=!0}let Y=!1;function de(){if(Y||typeof window>"u"||!window.addEventListener)return;Y=!0;let M=()=>{o&&o.state==="suspended"&&!Oe&&o.resume(),(!o||o.state==="running")&&(Y=!1,window.removeEventListener("pointerdown",M,!0),window.removeEventListener("touchend",M,!0),window.removeEventListener("keydown",M,!0))};window.addEventListener("pointerdown",M,!0),window.addEventListener("touchend",M,!0),window.addEventListener("keydown",M,!0)}let Oe=!1;function ae(){if(Oe=!1,t.init(),!l){if(o=t.ctx,!o)return;try{bt()}catch{l=!1,o=null;return}}o.state!=="running"&&de(),Kt&&rt(Re==="space"?null:Re),Le.set&&(oe.t=-1,Ke(Le.on,Le.th,Le.boost))}function Ve(){let M=t.toggleMute();return s&&s.gain.setTargetAtTime(M?0:_l,o.currentTime,.02),M}function ke(){Oe=!0,t.suspend()}return{init:ae,play:_e,engine:Ke,ambience:rt,toggleMute:Ve,suspend:ke,get muted(){return t.muted},get ready(){return l},get context(){return o},get voices(){return l?k(o.currentTime):0},names:Object.keys(Ht)}}var El=new Fi,Ra=new re,Wc=new Nn,Aa=new Fi().makeScale(0,0,0),gi=class{constructor(t,o,l,s={}){this.capacity=l,this.mesh=new il(t,o,l),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(tl),this.free_=new Int32Array(l),this.freeCount=l;for(let f=0;f<l;f++)this.free_[f]=l-1-f,this.mesh.setMatrixAt(f,Aa);if(this.live=0,this.trim=!!s.trim,this.trim&&(this.used=new Uint8Array(l),this.maxIdx=-1,this.mesh.count=0),s.colors){let f=new Je(1,1,1);for(let c=0;c<l;c++)this.mesh.setColorAt(c,f)}this.dirtyM=!0,this.dirtyC=!!s.colors,s.parent&&s.parent.add(this.mesh),s.name&&(this.mesh.name=s.name)}alloc(){if(this.freeCount===0)return-1;this.live++;let t=this.free_[--this.freeCount];return this.trim&&(this.used[t]=1,t>this.maxIdx&&(this.maxIdx=t)),t}free(t){t<0||(this.mesh.setMatrixAt(t,Aa),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0,this.trim&&(this.used[t]=0))}setTransform(t,o,l,s){typeof s=="number"?Ra.set(s,s,s):s?Ra.set(s.x,s.y,s.z):Ra.set(1,1,1),El.compose(o,l||Wc.identity(),Ra),this.mesh.setMatrixAt(t,El),this.dirtyM=!0}setMatrix(t,o){this.mesh.setMatrixAt(t,o),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,Aa),this.dirtyM=!0}setColor(t,o){this.mesh.setColorAt(t,o),this.dirtyC=!0}commit(){if(this.trim){let t=this.maxIdx;for(;t>=0&&!this.used[t];)t--;this.maxIdx=t,this.mesh.count=t+1}this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,Aa),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0,this.trim&&(this.used.fill(0),this.maxIdx=-1,this.mesh.count=0)}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var fn=768,ti=256,Mn=160,Gn=48,xl=72,Xc=180,wa=Math.PI*2,Jr=795548221;function _i(){Jr=Jr+1831565813|0;let i=Math.imul(Jr^Jr>>>15,1|Jr);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}var At=(i,t)=>i+(t-i)*_i(),Kn=0,jn=0,Zn=0;function Di(){let i=_i()*2-1,t=_i()*wa,o=Math.sqrt(1-i*i);Kn=o*Math.cos(t),jn=o*Math.sin(t),Zn=i}function Tl(i,t){let o=new Float32Array(t*3);for(let l=0;l<t;l++){let s=l/(t-1),f=0;for(;f<i.length-2&&i[f+1][0]<s;)f++;let c=i[f],r=i[f+1],m=Math.min(1,Math.max(0,(s-c[0])/(r[0]-c[0])));for(let n=1;n<=3;n++)o[l*3+n-1]=c[n]+(r[n]-c[n])*m}return o}var cs=64,qc=Tl([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],cs),Yc=Tl([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],cs);function Kc(){let i=new Ii(1,1),t=i.getAttribute("position"),o=new Map,l=[],s=[];for(let c=0;c<t.count;c++){let r=t.getX(c),m=t.getY(c),n=t.getZ(c),_=Math.round(r*1e4)+","+Math.round(m*1e4)+","+Math.round(n*1e4),x=o.get(_);x===void 0&&(x=l.length/3,o.set(_,x),l.push(r,m,n)),s.push(x)}i.dispose();let f=new Eo;return f.setAttribute("position",new eo(l,3)),f.setAttribute("normal",new eo(l.slice(),3)),f.setIndex(s),f}function jc(){let i=new Ii(1,0),t=i.getAttribute("position");for(let o=0;o<t.count;o++){let l=t.getX(o),s=t.getY(o),f=t.getZ(o),c=Math.sin(l*12.9898+s*78.233+f*37.719)*43758.5453,r=.62+.5*(c-Math.floor(c));t.setXYZ(o,l*r,s*r*.62,f*r)}return i.deleteAttribute("uv"),i.computeVertexNormals(),i}function Zc(){let t=[.3,.84,.95,1],o=[0,.35,1,0],l=[],s=[],f=[];for(let r=0;r<t.length;r++)for(let m=0;m<48;m++){let n=m/48*wa;l.push(Math.cos(n)*t[r],Math.sin(n)*t[r],0),s.push(o[r],o[r],o[r])}for(let r=0;r<t.length-1;r++)for(let m=0;m<48;m++){let n=r*48+m,_=r*48+(m+1)%48,x=n+48,y=_+48;f.push(n,_,y,n,y,x)}let c=new Eo;return c.setAttribute("position",new eo(l,3)),c.setAttribute("color",new eo(s,3)),c.setIndex(f),c}function Qc(i){let t=new Uint8Array(i*i*4),o=Math.sqrt(3),l=3;for(let f=0;f<i;f++)for(let c=0;c<i;c++){let r=(c+.5)/i*o,m=(f+.5)/i*l,n=1e9,_=1e9;for(let a=-1;a<=3;a++)for(let L=-1;L<=2;L++){let le=L*o+(a&1?o/2:0),X=a*1.5,ue=r-le,$=m-X,U=ue*ue+$*$;U<n?(_=n,n=U):U<_&&(_=U)}let x=Math.max(0,1-(Math.sqrt(_)-Math.sqrt(n))/.26),y=(f*i+c)*4;t[y]=t[y+1]=t[y+2]=Math.round(255*x*x),t[y+3]=255}let s=new hr(t,i,i,dr,ur);return s.colorSpace=pr,s.wrapS=s.wrapT=cr,s.magFilter=fr,s.minFilter=Br,s.generateMipmaps=!0,s.needsUpdate=!0,s}function $c(){let i=new to(1,40,12,0,wa,0,Math.PI*.5);i.rotateX(-Math.PI/2);let t=i.getAttribute("position"),o=i.getIndex(),l=t.count,s=xl+Xc,f=l+s*4,c=new Float32Array(f*3),r=new Float32Array(f*4),m=new Float32Array(f*4);c.set(t.array.subarray(0,l*3));let n=[];for(let x=0;x<o.count;x++)n.push(o.getX(x));for(let x=0;x<s;x++){let y=x>=xl,a=_i()*wa,L=y?2+26*Math.sqrt(_i()):2.6+7*_i(),le=_i(),X=.6+.8*_i(),ue=_i();for(let U=0;U<4;U++){let be=l+x*4+U;c[be*3+2]=-1,r[be*4]=a,r[be*4+1]=L,r[be*4+2]=le,r[be*4+3]=X,m[be*4]=U===0||U===3?-1:1,m[be*4+1]=U>=2?1:0,m[be*4+2]=y?2:1,m[be*4+3]=ue}let $=l+x*4;n.push($,$+1,$+2,$,$+2,$+3)}i.dispose();let _=new Eo;return _.setAttribute("position",new Ri(c,3)),_.setAttribute("aA",new Ri(r,4)),_.setAttribute("aB",new Ri(m,4)),_.setIndex(n),_}function Ml(i,t,o,l,s,f,c,r,m,n){let _=0,x=1,y=0;(c>.9||c<-.9)&&(_=1,x=0);let a=x*r-y*c,L=y*f-_*r,le=_*c-x*f,X=1/Math.sqrt(a*a+L*L+le*le);a*=X,L*=X,le*=X;let ue=c*le-r*L,$=r*a-f*le,U=f*L-c*a;i[t]=a*m,i[t+1]=L*m,i[t+2]=le*m,i[t+3]=0,i[t+4]=ue*m,i[t+5]=$*m,i[t+6]=U*m,i[t+7]=0,i[t+8]=f*n,i[t+9]=c*n,i[t+10]=r*n,i[t+11]=0,i[t+12]=o,i[t+13]=l,i[t+14]=s,i[t+15]=1}function ls(i,t,o,l,s,f){i[t]=f,i[t+1]=0,i[t+2]=0,i[t+3]=0,i[t+4]=0,i[t+5]=f,i[t+6]=0,i[t+7]=0,i[t+8]=0,i[t+9]=0,i[t+10]=f,i[t+11]=0,i[t+12]=o,i[t+13]=l,i[t+14]=s,i[t+15]=1}function Sl(i,t,o){i.clearUpdateRanges(),i.addUpdateRange(0,Math.max(1,t)*o)}var vn=new re,Ni=new Nn,ya=new Je;function mh(i){let t=i.scene,o=i.camera,l=i.isPhone?.75:1,s=new Ji;s.name="fx",t.add(s);let f=Kc(),c=new io({transparent:!0,depthWrite:!1,blending:Hn,fog:!1});c.colorNode=mn(Kr(Qo(xo(_r,gr)),1.7));let r=new gi(f,c,fn,{colors:!0,parent:s,name:"fx-glow"});r.mesh.renderOrder=6;let m=new io({transparent:!0,depthWrite:!1});{let T=Qo(xo(_r,gr)),B=wi(0,.9,T),se=vr.r.mul(fl.y.mul(.28).add(.86)),me=mn(1,.42,.12).mul(vr.r.mul(4));m.fragmentNode=al(yi(mn(se),me,vr.b),vr.g.mul(B))}let n=new gi(f,m,ti,{colors:!0,parent:s,name:"fx-smoke"});n.mesh.renderOrder=5;let _=new ul({flatShading:!0});_.emissiveNode=os(vr.sub(1),mn(0)).mul(1.5);let x=new gi(jc(),_,Mn,{colors:!0,parent:s,name:"fx-debris"}),y=new io({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hn,side:bi,fog:!1}),a=new gi(Zc(),y,Gn,{colors:!0,parent:s,name:"fx-rings"});a.mesh.renderOrder=7;let L=gn(0),le=gn(0),X=gn(new re(0,0,-1)),ue=gn(new re(1,0,0)),$=gn(new re(0,1,0)),U=gn(new Je(.45,1.5,3.2)),be=new io({transparent:!0,depthWrite:!1,blending:Hn,side:bi,fog:!1}),Ce=Qc(128);{let T=Ea,B=xo(T,X),se=wi(.2,1,B),me=Tn(1).sub(wi(0,.17,Qo(Tn(1).sub(B).sub(le)))),Ne=Xr(xo(T,ue).mul(5/Math.sqrt(3)),xo(T,$).mul(5/3)),j=Jo(Ce,Ne).r,ge=Kr(Tn(1).sub(Qo(xo(_r,gr))),2.5),fe=se.mul(se).mul(j.mul(1.8).add(.28)).add(me.mul(j.mul(.9).add(.55))).add(ge.mul(.32));be.colorNode=mn(U).mul(fe.mul(L))}let Be=new wn(new to(1,32,18),be);Be.name="fx-shield",Be.visible=!1,Be.frustumCulled=!1,Be.renderOrder=8,s.add(Be);let at=gn(0),ot=gn(0),It=gn(0),Xe=gn(0),Wt=gn(1),yt=gn(0),Xt=gn(0),Ze=gn(3),ce=gn(2),nt=gn(.05),ft=gn(.05),Ht=gn(Math.max(3,(o.near||.3)*8)),k=gn(new Je(1.5,1.75,2.3)),te=new io({transparent:!0,depthWrite:!1,blending:Hn,side:bi,fog:!1});{let T=No("aA","vec4"),B=No("aB","vec4"),se=$o(.5,B.z),me=$o(1.5,B.z),Ne=yi(at,ot,me),j=va(T.z.add(yi(yt,Xt,me).mul(T.w))),ge=yi(yi(Tn(-60),Tn(-420),me),yi(Tn(3),Tn(10),me),j),fe=yi(Ze,ce,me).mul(T.w.mul(.5).add(.5)),Te=yi(nt,ft,me).mul($o(.002,Ne)).mul(B.x),ee=qr(T.x),Ue=mi(T.x),Fe=mn(ee.mul(T.y).sub(Ue.mul(Te)),Ue.mul(T.y).add(ee.mul(Te)),ge.sub(B.y.mul(fe)));te.positionNode=yi(Ea.mul(Ht),Fe,se);let We=jr(j,"vFxProg"),Z=Tn(1).sub(B.y),Lt=wi(0,.22,We).mul(Tn(1).sub(wi(.9,1,We))),qt=yi(mn(2.4,.85,.24),mn(3,2.2,1.2),B.w).mul(at),pn=yi(mn(.5,.95,3),mn(2.4,2.7,3.2),B.w).mul(ot.mul(1.3)),yn=yi(qt,pn,me).mul(Z.mul(Z)).mul(Tn(1).sub(B.x.mul(B.x))).mul(Lt),Rt=Ea,vt=Rt.z.negate(),Ft=Tn(1).sub(vt),sn=Yr(Rt.y,Rt.x.add(1e-4)),Dn=mi(sn.mul(7).add(Xe.mul(2.3))).mul(mi(sn.mul(12).sub(Xe.mul(3.4)).add(Ft.mul(5)))).mul(.5).add(.5),ai=mi(Ft.mul(20).sub(Xe.mul(14)).add(sn.mul(3))).mul(.5).add(.5),si=jr(Dn,"vFxTong"),li=jr(ai,"vFxFlow"),ci=jr(os(vt,0),"vFxCos"),hn=wi(.35,1.3,ll.sub(.5).mul(2).length()),Ti=yi(mn(1,.3,.06),mn(1.8,1.15,.55),si).mul(hn.mul(si.mul(li).mul(1.3).add(.4))).add(mn(.8,.42,.16).mul(Kr(ci,6).mul(.3))).mul(at.mul(Wt)),fi=mn(.4,.7,1.5).mul(Kr(ci,14).mul(ot.mul(ot).mul(1.8).add(.1)).add(hn.mul(.25))).mul(ot),lr=Ti.add(fi).add(mn(k).mul(It));te.colorNode=yi(lr,yn,se)}let _e=new wn($c(),te);_e.name="fx-veil",_e.frustumCulled=!1,_e.visible=!1,_e.renderOrder=20,o.add(_e);let P=T=>new Float32Array(T),Le=r.mesh.instanceMatrix.array,oe=r.mesh.instanceColor.array,Mt=new Int32Array(fn),Ke=0,Ye=0,Ge=P(fn),Re=P(fn),Kt=P(fn),Qe=P(fn),wt=P(fn),rt=P(fn),Et=P(fn),bt=P(fn),Y=P(fn),de=P(fn),Oe=P(fn),ae=P(fn),Ve=P(fn),ke=P(fn),M=P(fn),S=P(fn),w=P(fn),I=P(fn),G=P(fn),z=P(fn),Pe=P(fn),Ie=P(fn),Ct=P(fn),xe=new Uint8Array(fn),De=new Uint8Array(fn),St=new Uint8Array(fn),Bt=n.mesh.instanceMatrix.array,E=n.mesh.instanceColor.array,jt=new Int32Array(ti),Gt=0,an=0,Yn=P(ti),Ei=P(ti),ii=P(ti),zn=P(ti),Qn=P(ti),In=P(ti),Rn=P(ti),En=P(ti),$n=P(ti),W=P(ti),Se=P(ti),st=P(ti),_t=P(ti),ct=P(ti),Dt=P(ti),cn=P(ti),N=x.mesh.instanceMatrix.array,Q=x.mesh.instanceColor.array,ne=new Int32Array(Mn),ie=0,ve=0,He=P(Mn),F=P(Mn),O=P(Mn),J=P(Mn),pe=P(Mn),Ee=P(Mn),V=P(Mn),Me=P(Mn),ut=P(Mn),dt=P(Mn),A=P(Mn),D=P(Mn),C=P(Mn),b=P(Mn),we=P(Mn),K=P(Mn),Ae=P(Mn),tt=P(Mn),je=P(Mn),Ut=P(Mn),mt=P(Mn),Tt=P(Mn),it=P(Mn),lt=a.mesh.instanceMatrix.array,pt=a.mesh.instanceColor.array,Pt=new Int32Array(Gn),ht=0,Zt=0,_n=P(Gn),un=P(Gn),Fn=P(Gn),oi=P(Gn),po=P(Gn),Xo=P(Gn),ir=P(Gn),Wn=P(Gn),ho=P(Gn),mo=P(Gn),yo=P(Gn),ki=P(Gn),Vi=P(Gn),go=P(Gn),_o=P(Gn),Nr=P(Gn),Ur=P(Gn),or=P(Gn),rr=P(Gn),Jn=0,vo=0,ao=0,so=0,xi=!1,qo=0,wo=0,Co=0,Yo=0,Ko=0,An=-1,pi=0,Or=!1,zi=0,Wi=0,Xi=0,Li=1,ei=1,Oi=1,ri=!1,Mi={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function pa(){let T=o.matrixWorld.elements;qo=T[12],wo=T[13],Co=T[14],Yo=-T[8],Ko=-T[9],An=-T[10];let B=Math.sqrt(Yo*Yo+Ko*Ko+An*An)||1;Yo/=B,Ko/=B,An/=B}function Po(T,B){pa();let se=T.x-qo,me=T.y-wo,Ne=T.z-Co;pi=Math.sqrt(se*se+me*me+Ne*Ne),Or=se*Yo+me*Ko+Ne*An<-B}let ar=(T,B,se)=>T<=B?1:T>=se?.25:1-.75*(T-B)/(se-B);function sr(T,B){zi=Wi=Xi=0;let se=i.player;if(se&&se.position&&se.velocity&&se.alive!==!1){let Ne=T.x-se.position.x,j=T.y-se.position.y,ge=T.z-se.position.z,fe=(se.radius||2.6)*2.5+B;if(Ne*Ne+j*j+ge*ge<fe*fe)return zi=se.velocity.x,Wi=se.velocity.y,Xi=se.velocity.z,!0}let me=i.enemies&&i.enemies.list;if(me)for(let Ne=0;Ne<me.length;Ne++){let j=me[Ne];if(!j||!j.position||!j.velocity)continue;let ge=T.x-j.position.x,fe=T.y-j.position.y,Te=T.z-j.position.z,ee=(j.radius||3)*1.6+B;if(ge*ge+fe*fe+Te*Te<ee*ee)return zi=j.velocity.x,Wi=j.velocity.y,Xi=j.velocity.z,!0}return!1}function Lo(T){if(ri=!1,T==null||(typeof T=="number"?(ya.setHex(T),T=ya):typeof T=="string"&&(ya.set(T),T=ya),typeof T.r!="number"))return;let B=Math.max(T.r,T.g,T.b);B>0&&(Li=T.r/B,ei=T.g/B,Oi=T.b/B,ri=!0)}function e(T,B,se,me,Ne,j){let ge=r.alloc();return ge<0?-1:(Mt[Ke++]=ge,ge>=Ye&&(Ye=ge+1,r.mesh.count=Ye),r.mesh.visible=!0,Ge[ge]=T,Re[ge]=B,Kt[ge]=se,Qe[ge]=0,wt[ge]=0,rt[ge]=0,Et[ge]=0,bt[ge]=0,Y[ge]=0,de[ge]=0,Oe[ge]=me,ae[ge]=Ne,Ve[ge]=j,ke[ge]=0,M[ge]=0,S[ge]=1,w[ge]=1,I[ge]=1,G[ge]=0,Ct[ge]=0,xe[ge]=0,De[ge]=0,St[ge]=1,ge)}function u(T,B,se,me,Ne,j,ge){let fe=n.alloc();if(fe<0){if(!ge||Gt===0)return-1;let Te=0,ee=-1;for(let Ue=0;Ue<Gt;Ue++){let Fe=jt[Ue],We=Rn[Fe]/En[Fe];We>Te&&(Te=We,ee=Ue)}if(ee<0)return-1;fe=jt[ee],n.hide(fe)}else jt[Gt++]=fe,fe>=an&&(an=fe+1,n.mesh.count=an);return n.mesh.visible=!0,Yn[fe]=T,Ei[fe]=B,ii[fe]=se,zn[fe]=0,Qn[fe]=0,In[fe]=0,Rn[fe]=0,En[fe]=me,$n[fe]=Ne,W[fe]=j,Se[fe]=.6,st[fe]=0,_t[fe]=.14,ct[fe]=.26,Dt[fe]=.55,cn[fe]=0,fe}function p(T,B,se,me,Ne){let j=x.alloc();return j<0?-1:(ne[ie++]=j,j>=ve&&(ve=j+1,x.mesh.count=ve),x.mesh.visible=!0,He[j]=T,F[j]=B,O[j]=se,J[j]=0,pe[j]=0,Ee[j]=0,V[j]=0,Me[j]=0,ut[j]=0,dt[j]=1,A[j]=0,D[j]=0,C[j]=0,b[j]=0,we[j]=me,K[j]=Ne,Ae[j]=1,tt[j]=1,je[j]=1,Ut[j]=.32,mt[j]=.33,Tt[j]=.36,it[j]=0,j)}function g(T,B,se,me,Ne,j,ge,fe,Te){let ee=a.alloc();if(ee<0)return-1;Pt[ht++]=ee,ee>=Zt&&(Zt=ee+1,a.mesh.count=Zt),a.mesh.visible=!0,_n[ee]=T,un[ee]=B,Fn[ee]=se,Vi[ee]=0,go[ee]=me,_o[ee]=Ne,Nr[ee]=j,Ur[ee]=2.4,or[ee]=1.6,rr[ee]=1;let Ue=0,Fe=1,We=0;(fe>.9||fe<-.9)&&(Ue=1,Fe=0);let Z=Fe*Te-We*fe,Lt=We*ge-Ue*Te,qt=Ue*fe-Fe*ge,pn=1/Math.sqrt(Z*Z+Lt*Lt+qt*qt);return Z*=pn,Lt*=pn,qt*=pn,oi[ee]=Z,po[ee]=Lt,Xo[ee]=qt,ir[ee]=fe*qt-Te*Lt,Wn[ee]=Te*Z-ge*qt,ho[ee]=ge*Lt-fe*Z,mo[ee]=ge,yo[ee]=fe,ki[ee]=Te,ee}function h(T,B,se,me,Ne,j,ge,fe,Te){let ee,Ue,Fe,We=i.world;if(xi&&We&&We.heightAt&&B-We.heightAt(T,se)<me*.6+3)ee=0,Ue=1,Fe=0;else{ee=qo-T,Ue=wo-B,Fe=Co-se;let Lt=Math.sqrt(ee*ee+Ue*Ue+Fe*Fe)||1;Di(),ee=ee/Lt+Kn*.55,Ue=Ue/Lt+jn*.55,Fe=Fe/Lt+Zn*.55;let qt=Math.sqrt(ee*ee+Ue*Ue+Fe*Fe)||1;ee/=qt,Ue/=qt,Fe/=qt}let Z=g(T,B,se,Ne,me*.25,me,ee,Ue,Fe);Z<0||(Ur[Z]=j,or[Z]=ge,rr[Z]=fe,Vi[Z]=-(Te||0))}function d(T,B,se){if(!T||(B=B>0?Math.min(B,40):1,Po(T,0),pi>7e3))return;let me=Math.sqrt(B),Ne=3.2*Math.pow(B,.85),j=ar(pi,220+30*B,2400)*l,ge=.85+.15*me;Lo(se),sr(T,Ne);let fe=zi*.4,Te=Wi*.4,ee=Xi*.4,Ue=T.x,Fe=T.y,We=T.z,Z=e(Ue,Fe,We,.14+.025*B,Ne*.9,Ne*1.6);Z>=0&&(De[Z]=1,St[Z]=2,Qe[Z]=fe,wt[Z]=Te,rt[Z]=ee,ri?(S[Z]=3.2+1.8*Li,w[Z]=3.2+1.8*ei,I[Z]=3.2+1.8*Oi):(S[Z]=5,w[Z]=4.5,I[Z]=3.6)),Z=e(Ue,Fe,We,.38*ge,Ne*.35,Ne*.75),Z>=0&&(xe[Z]=1,S[Z]=1,De[Z]=1,Qe[Z]=fe,wt[Z]=Te,rt[Z]=ee,ke[Z]=2,M[Z]=-.12);let Lt=Math.max(3,Math.round((5+3*me)*Math.max(.5,j)));for(let Rt=0;Rt<Lt;Rt++){Di();let vt=Ne*.28*_i(),Ft=Ne*At(1.1,2.6);if(Z=e(Ue+Kn*vt,Fe+jn*vt,We+Zn*vt,At(.5,.95)*ge,Ne*At(.22,.4),Ne*At(.55,.95)),Z<0)break;xe[Z]=1,S[Z]=At(.45,.7),De[Z]=1,ke[Z]=3.5,M[Z]=-.15,Qe[Z]=Kn*Ft+fe,wt[Z]=jn*Ft+Te,rt[Z]=Zn*Ft+ee,de[Z]=-At(0,.05*me)}if(ri)for(let Rt=0;Rt<3;Rt++){Di();let vt=Ne*At(1.5,3);if(Z=e(Ue,Fe,We,At(.3,.5)*ge,Ne*.3,Ne*At(.7,1)),Z<0)break;S[Z]=Li*2.6,w[Z]=ei*2.6,I[Z]=Oi*2.6,De[Z]=1,St[Z]=2,ke[Z]=4,Qe[Z]=Kn*vt+fe,wt[Z]=jn*vt+Te,rt[Z]=Zn*vt+ee}let qt=Math.round((10+6*me)*j);for(let Rt=0;Rt<qt;Rt++){Di();let vt=Ne*At(3,9)*At(.6,1.2);if(Z=e(Ue,Fe,We,At(.5,1.3)*ge,At(.1,.22)*(.7+.3*me),.06),Z<0)break;xe[Z]=2,S[Z]=At(.7,1.2),ke[Z]=1.2,M[Z]=.55,G[Z]=.03,Qe[Z]=Kn*vt+fe,wt[Z]=jn*vt+Te+(xi?vt*.25:0),rt[Z]=Zn*vt+ee}let pn=Math.round((3+2*me)*j*(xi?1:.6));for(let Rt=0;Rt<pn;Rt++){Di();let vt=Ne*.45*_i(),Ft=u(Ue+Kn*vt,Fe+jn*vt,We+Zn*vt,At(1.8,3.2)*ge*(xi?1:.6),Ne*.35,Ne*At(1.1,1.6),!0);if(Ft<0)break;let sn=Ne*At(.3,.8);zn[Ft]=Kn*sn+fe*.6,Qn[Ft]=jn*sn+Te*.6,In[Ft]=Zn*sn+ee*.6,Rn[Ft]=-At(.08,.28),Se[Ft]=1.2,st[Ft]=xi?1.4:0,_t[Ft]=.1,ct[Ft]=At(.18,.28),Dt[Ft]=xi?.72:.42,cn[Ft]=1}let yn=B>=4?Math.floor(B/2.5):0;for(let Rt=0;Rt<yn;Rt++){Di();let vt=Ne*At(.4,1.1),Ft=Ue+Kn*vt,sn=Fe+jn*vt,Dn=We+Zn*vt,ai=At(.12,.9),si=Ne*At(.35,.55);Z=e(Ft,sn,Dn,.12,si*.9,si*1.5),Z>=0&&(de[Z]=-ai,De[Z]=1,St[Z]=2,S[Z]=5.5,w[Z]=4.8,I[Z]=3.8);for(let li=0;li<3;li++){Di();let ci=si*At(1.2,2.4);if(Z=e(Ft,sn,Dn,At(.45,.8),si*.3,si*At(.6,1)),Z<0)break;xe[Z]=1,S[Z]=At(.55,.8),De[Z]=1,ke[Z]=3.5,M[Z]=-.15,de[Z]=-ai,Qe[Z]=Kn*ci,wt[Z]=jn*ci,rt[Z]=Zn*ci}for(let li=0;li<Math.round(5*j);li++){Di();let ci=si*At(4,9);if(Z=e(Ft,sn,Dn,At(.5,1.1),At(.12,.25),.06),Z<0)break;xe[Z]=2,S[Z]=At(.7,1.1),ke[Z]=1.2,M[Z]=.55,G[Z]=.03,de[Z]=-ai,Qe[Z]=Kn*ci,wt[Z]=jn*ci,rt[Z]=Zn*ci}}if(B>=2){let Rt=ri?2.2:0;h(Ue,Fe,We,Ne*3.2,.5+.04*B,ri?Li*Rt+.6:2.4,ri?ei*Rt+.5:1.6,ri?Oi*Rt+.4:1,.02)}if(Hr.autoShake){let Rt=.2*me/(1+pi/(25+12*B)*(pi/(25+12*B)));Rt>.03&&Ns(Math.min(.4,Rt))}}function v(T,B,se,me){if(!T||(Po(T,20),pi>650||Or&&pi>25))return;let Ne=Math.max(1,Math.round((me>0?me:8)*ar(pi,60,650)*l)),j=4,ge=2.8,fe=1.3;Lo(se),ri&&(j=Li*3.6+.4,ge=ei*3.6+.4,fe=Oi*3.6+.4),sr(T,2);let Te=0,ee=0,Ue=0,Fe=!1;if(B&&(B.x||B.y||B.z)){let Z=Math.sqrt(B.x*B.x+B.y*B.y+B.z*B.z);Te=B.x/Z,ee=B.y/Z,Ue=B.z/Z,Fe=!0}for(let Z=0;Z<Ne;Z++){Di();let Lt=Kn,qt=jn,pn=Zn;if(Fe){Lt=Te+Kn*.8,qt=ee+jn*.8,pn=Ue+Zn*.8;let vt=Math.sqrt(Lt*Lt+qt*qt+pn*pn)||1;Lt/=vt,qt/=vt,pn/=vt}let yn=At(35,110),Rt=e(T.x,T.y,T.z,At(.12,.32),At(.07,.14),.04);if(Rt<0)break;Qe[Rt]=Lt*yn,wt[Rt]=qt*yn,rt[Rt]=pn*yn,Et[Rt]=zi,bt[Rt]=Wi,Y[Rt]=Xi,ke[Rt]=2.5,M[Rt]=.5,G[Rt]=.032,S[Rt]=j,w[Rt]=ge,I[Rt]=fe}let We=e(T.x,T.y,T.z,.08,At(.5,.8),1.3);We>=0&&(S[We]=j*.7+.9,w[We]=ge*.7+.9,I[We]=fe*.7+.9,St[We]=2,Et[We]=zi,bt[We]=Wi,Y[We]=Xi)}function R(T,B,se,me){if(!T||(Po(T,30),pi>550||Or&&pi>30))return;Lo(se),ri||(Li=.4,ei=.9,Oi=1),me?(zi=me.x,Wi=me.y,Xi=me.z):sr(T,3);let Ne=0,j=0,ge=-1;if(B&&(B.x||B.y||B.z)){let Te=Math.sqrt(B.x*B.x+B.y*B.y+B.z*B.z);Ne=B.x/Te,j=B.y/Te,ge=B.z/Te}let fe=e(T.x+Ne*.9,T.y+j*.9,T.z+ge*.9,.065,.42,.3);fe>=0&&(S[fe]=Li*2.6+.7,w[fe]=ei*2.6+.7,I[fe]=Oi*2.6+.7,z[fe]=Ne,Pe[fe]=j,Ie[fe]=ge,Ct[fe]=3.2,Et[fe]=zi,bt[fe]=Wi,Y[fe]=Xi),fe=e(T.x,T.y,T.z,.05,.55,.25),fe>=0&&(S[fe]=Li*1.5+1.6,w[fe]=ei*1.5+1.6,I[fe]=Oi*1.5+1.6,St[fe]=2,Et[fe]=zi,bt[fe]=Wi,Y[fe]=Xi)}function H(T,B){if(!T||(B=B>0?Math.min(B,30):1,Po(T,0),pi>1600))return;let se=B<1.5?1:2,me=.8+.2*Math.sqrt(B);for(let Ne=0;Ne<se;Ne++){Di();let j=.3*B*_i(),ge=u(T.x+Kn*j,T.y+jn*j,T.z+Zn*j,At(1.6,2.6)*me,.5*B,At(1.6,2.2)*B,!0);if(ge<0)return;let fe=.6*B;zn[ge]=Kn*fe,Qn[ge]=jn*fe,In[ge]=Zn*fe,st[ge]=xi?1.6:0,Se[ge]=.8,_t[ge]=At(.12,.17),ct[ge]=At(.22,.3),Dt[ge]=xi?.6:.4}}function q(T,B,se,me){if(!T||(Po(T,0),pi>950))return;let Ne=Math.round((B>0?Math.min(B,60):6)*ar(pi,150,950)*l),j=me>0?me:1,ge=.32,fe=.33,Te=.36;se!=null&&(Lo(se),ri&&(ge=.18+Li*.42,fe=.18+ei*.42,Te=.18+Oi*.42)),sr(T,4);for(let ee=0;ee<Ne;ee++){Di();let Ue=p(T.x,T.y,T.z,xi?At(2.4,4):At(3,5),At(.25,.75)*j);if(Ue<0)break;let Fe=At(10,34)*(.8+.2*j);J[Ue]=Kn*Fe+zi*.5,pe[Ue]=jn*Fe+Wi*.5+(xi?At(6,14):0),Ee[Ue]=Zn*Fe+Xi*.5,Di();let We=At(2,10);A[Ue]=Kn*We,D[Ue]=jn*We,C[Ue]=Zn*We,Di();let Z=_i()*Math.PI,Lt=Math.sin(Z);V[Ue]=Kn*Lt,Me[Ue]=jn*Lt,ut[Ue]=Zn*Lt,dt[Ue]=Math.cos(Z),Ae[Ue]=At(.7,1.4),tt[Ue]=At(.6,1.3),je[Ue]=At(.7,1.5);let qt=At(.75,1.15);Ut[Ue]=ge*qt,mt[Ue]=fe*qt,Tt[Ue]=Te*qt,it[Ue]=At(.6,1)}}function he(T,B,se){if(!T||(B=B>0?Math.min(B,40):1,Po(T,0),pi>5e3))return;let me=3.2*Math.pow(B,.85);Lo(se);let Ne=ri?Li*2.6+.3:2.4,j=ri?ei*2.6+.3:1.6,ge=ri?Oi*2.6+.3:1;h(T.x,T.y,T.z,me*3.4,.45+.05*B,Ne,j,ge,0);let fe=e(T.x,T.y,T.z,.12,me*.6,me*1.1);fe>=0&&(S[fe]=Ne*.8,w[fe]=j*.8,I[fe]=ge*.8,St[fe]=2,De[fe]=1)}let ye=0,ze=.45,qe=new re;function gt(T,B){let se=i.player,me=se&&se.position?se.position:T;if(!me)return;T&&(T.x!==me.x||T.y!==me.y||T.z!==me.z)?vn.set(T.x-me.x,T.y-me.y,T.z-me.z):B?vn.set(-B.x,-B.y,-B.z):vn.set(0,0,-1),vn.lengthSq()<1e-8&&vn.set(0,0,-1),se&&se.quaternion&&vn.applyQuaternion(Ni.copy(se.quaternion).invert());let Ne=se&&se.radius||2.6;vn.x/=Ne*1.3,vn.y/=Ne*.85,vn.z/=Ne*1.6,vn.normalize(),X.value.copy(vn),Math.abs(vn.y)<.9?ue.value.set(0,1,0).cross(vn).normalize():ue.value.set(1,0,0).cross(vn).normalize(),$.value.copy(vn).cross(ue.value),ye=ze,qe.set(me.x,me.y,me.z),Be.visible=!0,Nt(),T&&v(T,B||null,6284287,5)}function Nt(){let T=i.player,B=T&&T.radius||2.6;T&&T.position?Be.position.copy(T.position):Be.position.copy(qe),T&&T.quaternion&&Be.quaternion.copy(T.quaternion),Be.scale.set(B*1.3,B*.85,B*1.6);let se=ye/ze;L.value=se*se*1.15,le.value=(1-se)*1.7}let Vt=new WeakMap;function dn(T,B){let se=Vt.get(T);if(se)return se;let me=T.position.clone();for(let Ue=T.parent;Ue&&Ue!==B;Ue=Ue.parent)me.multiply(Ue.scale).applyQuaternion(Ue.quaternion).add(Ue.position);(!T.geometry||!T.geometry.boundingSphere)&&T.geometry&&T.geometry.computeBoundingSphere&&T.geometry.computeBoundingSphere();let Ne=T.geometry&&T.geometry.boundingSphere?T.geometry.boundingSphere.radius:.5,j=.5,ge=1.4,fe=2,Te=T.material,ee=T.geometry&&T.geometry.getAttribute?T.geometry.getAttribute("color"):null;if(Te&&Te.vertexColors&&ee){let Ue=-1;for(let Fe=0;Fe<ee.count;Fe++){let We=ee.getX(Fe),Z=ee.getY(Fe),Lt=ee.getZ(Fe),qt=We+Z+Lt;qt>Ue&&(Ue=qt,j=We,ge=Z,fe=Lt)}}else Te&&Te.color&&(j=Te.color.r,ge=Te.color.g,fe=Te.color.b);return se={local:me,sx:T.scale.x,sy:T.scale.y,sz:T.scale.z,size:Math.max(.15,Ne*Math.max(T.scale.x,T.scale.y)),r:j,g:ge,b:fe,ph:_i()*100,acc:_i()},Vt.set(T,se),se}function xn(T,B){if(!T||!T.userData)return;let se=T.userData.engines;if(!se)return;let me=B>0?Math.min(B,2):0,Ne=i.time&&i.time.dt||1/60,j=se.length!==void 0?se.length:1,ge=me>.05&&T.visible!==!1&&r.live<fn*.7,fe=0;if(ge){let ee=T.position,Ue=ee.x-qo,Fe=ee.y-wo,We=ee.z-Co,Z=Ue*Ue+Fe*Fe+We*We;Z>700*700?ge=!1:fe=(8+14*me)*(Z>62500?.35:1)*l}let Te=!T.parent||T.parent===t||T.parent.isScene;for(let ee=0;ee<j;ee++){let Ue=se.length!==void 0?se[ee]:se;if(!Ue||!Ue.scale)continue;let Fe=dn(Ue,T),We=1+.07*Math.sin(Jn*41+Fe.ph)+.05*Math.sin(Jn*67.3+Fe.ph*1.7),Z=(.7+.35*me)*We,Lt=(.55+1.1*me)*We;if(Ue.scale.set(Fe.sx*Z,Fe.sy*Z,Fe.sz*Lt),!!ge)for(Fe.acc+=Ne*fe;Fe.acc>=1;){Fe.acc-=1,Te?vn.copy(Fe.local).multiply(T.scale).applyQuaternion(T.quaternion).add(T.position):vn.copy(Fe.local).applyMatrix4(T.matrixWorld),Ni.copy(T.quaternion);let qt=2*(Ni.x*Ni.z+Ni.w*Ni.y),pn=2*(Ni.y*Ni.z-Ni.w*Ni.x),yn=1-2*(Ni.x*Ni.x+Ni.y*Ni.y);Di();let Rt=Fe.size*.3,vt=e(vn.x+Kn*Rt,vn.y+jn*Rt,vn.z+Zn*Rt,At(.25,.4),Fe.size*At(.6,.9),Fe.size*.12);if(vt<0){Fe.acc=0;break}let Ft=4+8*me;Qe[vt]=qt*Ft,wt[vt]=pn*Ft,rt[vt]=yn*Ft,ke[vt]=2;let sn=.32*Math.min(1,me);S[vt]=Fe.r*sn,w[vt]=Fe.g*sn,I[vt]=Fe.b*sn}}}let zt=0,$t=0,Sn=0,Xn=0,Si=0,jo=0;function Pc(T){zt=T>0?Math.min(1,T):0}function Lc(T){let B=T>0?Math.min(1,T):0;B>=.97&&Sn<.97?Si=Math.max(Si,1):B===0&&jo>.8&&(Si=Math.max(Si,.55)),B===0?jo=0:jo=Math.max(jo,B),Sn=B}function Ic(T,B){T?(Lo(T),ri&&k.value.setRGB(Li*2,ei*2,Oi*2)):k.value.setRGB(1.5,1.75,2.3),Si=Math.max(Si,B>0?B:1)}let Zo=0,ha=new re,Fr=new re;function Ns(T){T>0&&(Zo=Math.min(1,Zo+T))}function Dc(T,B){if(B&&B!==i&&(i=B),!(T>0))return;T>.1&&(T=.1),Jn+=T,pa();let se=i.world;vo=ao=so=0,se&&se.gravityAt&&(vn.set(qo,wo,Co),se.gravityAt(vn,vn),vo=vn.x||0,ao=vn.y||0,so=vn.z||0),xi=vo*vo+ao*ao+so*so>.25,Nc(T),Uc(T),Oc(T,se),Fc(T),Hc(T),Bc(T),Gc(T),Mi.glow=Ke,Mi.smoke=Gt,Mi.debris=ie,Mi.rings=ht,Mi.shield=Be.visible,Mi.veil=_e.visible}function Nc(T){let B=vo*T,se=ao*T,me=so*T,Ne=Le,j=oe,ge=0;for(let fe=Ke-1;fe>=0;fe--){let Te=Mt[fe],ee=de[Te]+T;if(de[Te]=ee,ee<0){Te>=ge&&(ge=Te+1);continue}let Ue=Oe[Te];if(ee>=Ue){r.free(Te),Mt[fe]=Mt[--Ke];continue}Te>=ge&&(ge=Te+1);let Fe=ee/Ue,We=Qe[Te],Z=wt[Te],Lt=rt[Te],qt=ke[Te];if(qt!==0){let hn=1/(1+qt*T);We*=hn,Z*=hn,Lt*=hn}let pn=M[Te];pn!==0&&(We+=B*pn,Z+=se*pn,Lt+=me*pn),Qe[Te]=We,wt[Te]=Z,rt[Te]=Lt;let yn=Ge[Te]+=(We+Et[Te])*T,Rt=Re[Te]+=(Z+bt[Te])*T,vt=Kt[Te]+=(Lt+Y[Te])*T,Ft=Fe;if(De[Te]===1){let hn=1-Fe;Ft=1-hn*hn*hn}let Dn=ae[Te]+(Ve[Te]-ae[Te])*Ft,ai=Te*3,si=xe[Te];if(si===0){let hn=1-Fe,Ti=St[Te],fi=Ti===1?hn:Ti===2?hn*hn:hn*hn*hn;j[ai]=S[Te]*fi,j[ai+1]=w[Te]*fi,j[ai+2]=I[Te]*fi}else{let hn=si===1?qc:Yc,Ti=(Fe*(cs-1)|0)*3,fi=S[Te];j[ai]=hn[Ti]*fi,j[ai+1]=hn[Ti+1]*fi,j[ai+2]=hn[Ti+2]*fi}let li=Te*16,ci=G[Te];if(ci!==0){let hn=We*We+Z*Z+Lt*Lt;if(hn>1e-6){let Ti=Math.sqrt(hn),fi=1/Ti;Ml(Ne,li,yn,Rt,vt,We*fi,Z*fi,Lt*fi,Dn,Dn+Ti*ci)}else ls(Ne,li,yn,Rt,vt,Dn)}else Ct[Te]!==0?Ml(Ne,li,yn,Rt,vt,z[Te],Pe[Te],Ie[Te],Dn,Dn*Ct[Te]):ls(Ne,li,yn,Rt,vt,Dn)}Ye=ge,Io(r,Ke,ge)}function Uc(T){let B=Bt,se=E,me=0;for(let Ne=Gt-1;Ne>=0;Ne--){let j=jt[Ne],ge=Rn[j]+T;if(Rn[j]=ge,ge<0){j>=me&&(me=j+1);continue}let fe=En[j];if(ge>=fe){n.free(j),jt[Ne]=jt[--Gt];continue}j>=me&&(me=j+1);let Te=ge/fe,ee=1/(1+Se[j]*T),Ue=zn[j]*ee,Fe=Qn[j]*ee,We=In[j]*ee,Z=st[j];if(Z!==0){let sn=.25*Z*T;Ue-=vo*sn,Fe-=ao*sn,We-=so*sn}zn[j]=Ue,Qn[j]=Fe,In[j]=We;let Lt=Yn[j]+=Ue*T,qt=Ei[j]+=Fe*T,pn=ii[j]+=We*T,yn=1-Te,Rt=1-yn*yn;ls(B,j*16,Lt,qt,pn,$n[j]+(W[j]-$n[j])*Rt);let vt=j*3,Ft=cn[j]*(Te<.22?1-Te/.22:0);se[vt]=_t[j]+(ct[j]-_t[j])*Te,se[vt+1]=Dt[j]*(Te<.1?Te*10:1)*yn*Math.sqrt(yn),se[vt+2]=Ft*Ft}an=me,Io(n,Gt,me)}function Oc(T,B){let se=N,me=Q,Ne=xi&&B&&B.heightAt,j=B&&B.hazardLevel!==null&&B.hazardLevel!==void 0?B.hazardLevel:-1/0,ge=1/(1+(xi?.5:.15)*T),fe=0;for(let Te=ie-1;Te>=0;Te--){let ee=ne[Te],Ue=b[ee]+T;b[ee]=Ue;let Fe=we[ee];if(Ue>=Fe){x.free(ee),ne[Te]=ne[--ie];continue}let We=(J[ee]+vo*T)*ge,Z=(pe[ee]+ao*T)*ge,Lt=(Ee[ee]+so*T)*ge,qt=He[ee]+We*T,pn=F[ee]+Z*T,yn=O[ee]+Lt*T,Rt=K[ee];if(Ne){let Ks=B.heightAt(qt,yn)+Rt*.4;pn<Ks&&(pn=Ks,Z<0&&(Z=-Z*.35),We*=.6,Lt*=.6,A[ee]*=.7,D[ee]*=.7,C[ee]*=.7)}if(pn<j){x.free(ee),ne[Te]=ne[--ie];continue}ee>=fe&&(fe=ee+1),J[ee]=We,pe[ee]=Z,Ee[ee]=Lt,He[ee]=qt,F[ee]=pn,O[ee]=yn;let vt=V[ee],Ft=Me[ee],sn=ut[ee],Dn=dt[ee],ai=A[ee]*.5*T,si=D[ee]*.5*T,li=C[ee]*.5*T,ci=vt+ai*Dn+si*sn-li*Ft,hn=Ft+si*Dn+li*vt-ai*sn,Ti=sn+li*Dn+ai*Ft-si*vt,fi=Dn-ai*vt-si*Ft-li*sn,lr=1/Math.sqrt(ci*ci+hn*hn+Ti*Ti+fi*fi);vt=ci*lr,Ft=hn*lr,sn=Ti*lr,Dn=fi*lr,V[ee]=vt,Me[ee]=Ft,ut[ee]=sn,dt[ee]=Dn;let Os=Ue/Fe,Vc=Os>.75?(1-Os)*4:1,Va=Rt*Vc,za=Va*Ae[ee],Wa=Va*tt[ee],Xa=Va*je[ee],Fs=vt+vt,qa=Ft+Ft,ma=sn+sn,Hs=vt*Fs,Bs=vt*qa,Gs=vt*ma,ks=Ft*qa,Vs=Ft*ma,zs=sn*ma,Ws=Dn*Fs,Xs=Dn*qa,qs=Dn*ma,hi=ee*16;se[hi]=(1-(ks+zs))*za,se[hi+1]=(Bs+qs)*za,se[hi+2]=(Gs-Xs)*za,se[hi+3]=0,se[hi+4]=(Bs-qs)*Wa,se[hi+5]=(1-(Hs+zs))*Wa,se[hi+6]=(Vs+Ws)*Wa,se[hi+7]=0,se[hi+8]=(Gs+Xs)*Xa,se[hi+9]=(Vs-Ws)*Xa,se[hi+10]=(1-(Hs+ks))*Xa,se[hi+11]=0,se[hi+12]=qt,se[hi+13]=pn,se[hi+14]=yn,se[hi+15]=1;let Ys=Ue<1.1?1-Ue/1.1:0,Ya=it[ee]*Ys*Ys,Ka=ee*3;me[Ka]=Ut[ee]+Ya*3.2,me[Ka+1]=mt[ee]+Ya*1.15,me[Ka+2]=Tt[ee]+Ya*.3}ve=fe,Io(x,ie,fe)}function Fc(T){let B=lt,se=pt,me=0;for(let Ne=ht-1;Ne>=0;Ne--){let j=Pt[Ne],ge=Vi[j]+T;if(Vi[j]=ge,ge<0){j>=me&&(me=j+1);continue}let fe=go[j];if(ge>=fe){a.free(j),Pt[Ne]=Pt[--ht];continue}j>=me&&(me=j+1);let Te=ge/fe,ee=1-Te,Ue=1-ee*ee*ee,Fe=_o[j]+(Nr[j]-_o[j])*Ue,We=j*16;B[We]=oi[j]*Fe,B[We+1]=po[j]*Fe,B[We+2]=Xo[j]*Fe,B[We+3]=0,B[We+4]=ir[j]*Fe,B[We+5]=Wn[j]*Fe,B[We+6]=ho[j]*Fe,B[We+7]=0,B[We+8]=mo[j]*Fe,B[We+9]=yo[j]*Fe,B[We+10]=ki[j]*Fe,B[We+11]=0,B[We+12]=_n[j],B[We+13]=un[j],B[We+14]=Fn[j],B[We+15]=1;let Z=ee*ee,Lt=j*3;se[Lt]=Ur[j]*Z,se[Lt+1]=or[j]*Z,se[Lt+2]=rr[j]*Z}Zt=me,Io(a,ht,me)}function Io(T,B,se){let me=T.mesh;me.count=Math.max(1,se),me.visible=B>0,B>0&&(T.dirtyM=!0,T.dirtyC=!0),T.dirtyM&&Sl(me.instanceMatrix,se,16),T.dirtyC&&Sl(me.instanceColor,se,3),T.commit()}function Hc(T){if(ye<=0){Be.visible=!1;return}if(ye-=T,ye<=0){ye=0,Be.visible=!1,L.value=0;return}Nt()}function Bc(T){let B=1-Math.exp(-T*10);$t+=(zt-$t)*B,$t<.002&&zt===0&&($t=0),Xn+=(Sn-Xn)*B,Xn<.002&&Sn===0&&(Xn=0),Si*=Math.exp(-T*3.2),Si<.004&&(Si=0);let se=$t>0||Xn>0||Si>0;if(_e.visible=se,!se){yt.value=0,Xt.value=0;return}Xe.value=Jn,at.value=$t,ot.value=Xn,It.value=Si,Wt.value=.82+.12*Math.sin(Jn*37)*Math.sin(Jn*23.7)+.1*_i(),yt.value+=T*(70+150*$t)/63,Xt.value+=T*(30+1900*Xn*Xn)/430,Ze.value=3+9*$t,nt.value=.05+.05*$t,ce.value=1.5+110*Xn*Xn,ft.value=.035+.1*Xn}function Gc(T){Zo=Math.max(0,Zo-T*1.25);let B=Math.max($t*.34,Xn*Xn*.26),se=Math.max(Zo,B),me=se*se;if(me<=0){ha.set(0,0,0),Fr.set(0,0,0),Hr.shakeRoll=0;return}let Ne=Math.sin(Jn*23.1+.3)*.6+Math.sin(Jn*37.7+1.9)*.4,j=Math.sin(Jn*26.3+4.1)*.6+Math.sin(Jn*41.9+.7)*.4,ge=Math.sin(Jn*21.7+2.6)*.6+Math.sin(Jn*33.1+5.3)*.4,fe=Math.sin(Jn*19.3+3.3)*.6+Math.sin(Jn*29.9+1.1)*.4,Te=Math.sin(Jn*24.9+5.9)*.6+Math.sin(Jn*35.3+2.2)*.4;ha.set(Ne*.7*me,j*.7*me,ge*.7*me),Fr.set(fe*.035*me,Te*.035*me,Ne*.07*me),Hr.shakeRoll=Fr.z}function Us(){for(let T=0;T<Ke;T++)r.free(Mt[T]);for(let T=0;T<Gt;T++)n.free(jt[T]);for(let T=0;T<ie;T++)x.free(ne[T]);for(let T=0;T<ht;T++)a.free(Pt[T]);Ke=Gt=ie=ht=0,Ye=an=ve=Zt=0,Io(r,0,0),Io(n,0,0),Io(x,0,0),Io(a,0,0),ye=0,Be.visible=!1,L.value=0,Zo=0,ha.set(0,0,0),Fr.set(0,0,0),Hr.shakeRoll=0,Mi.glow=Mi.smoke=Mi.debris=Mi.rings=0,Mi.shield=!1}function kc(){Us(),r.dispose(),n.dispose(),x.dispose(),a.dispose(),s.remove(Be),o.remove(_e),t.remove(s),Be.geometry.dispose(),_e.geometry.dispose(),f.dispose(),c.dispose(),m.dispose(),_.dispose(),y.dispose(),be.dispose(),te.dispose(),Ce.dispose()}let Hr={explosion:d,sparks:v,muzzle:R,smoke:H,debris:q,shockwave:he,shieldHit:gt,engineGlow:xn,reentry:Pc,hyperspace:Lc,flash:Ic,shake:Ns,shakeOffset:ha,shakeRoll:0,shakeRot:Fr,update:Dc,clear:Us,dispose:kc,autoShake:!0,counts:Mi,get live(){return Ke+Gt+ie+ht},get trauma(){return Zo},get reentryLevel(){return $t},get hyperspaceLevel(){return Xn},_meshes:[r.mesh,n.mesh,x.mesh,a.mesh,Be,_e]};return Hr}var Jc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,$f=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,eu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cu=`#if defined( USE_POINTS_UV )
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
#endif`,fu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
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
#endif`,hu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mu=`#ifdef USE_MORPHTARGETS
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
#endif`,gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Su=`#ifdef USE_NORMALMAP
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
#endif`,Tu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ru=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Au=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Du=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hu=`float getShadowMask() {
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
}`,Bu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,ku=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,zu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yu=`#ifdef USE_TRANSMISSION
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
#endif`,Ku=`#ifdef USE_TRANSMISSION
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
#endif`,ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ju=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ed=`uniform sampler2D t2D;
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nd=`uniform float backgroundBlurriness;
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`#include <common>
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
}`,ad=`#if DEPTH_PACKING == 3200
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
}`,sd=`#define DISTANCE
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
}`,ld=`#define DISTANCE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`uniform float scale;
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
}`,dd=`uniform vec3 diffuse;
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
}`,pd=`#include <common>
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
}`,hd=`uniform vec3 diffuse;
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
}`,md=`#define LAMBERT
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
}`,gd=`#define LAMBERT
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
}`,_d=`#define MATCAP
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
}`,vd=`#define MATCAP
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
}`,Ed=`#define NORMAL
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
}`,xd=`#define NORMAL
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
}`,Md=`#define PHONG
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
}`,Sd=`#define PHONG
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
}`,Td=`#define STANDARD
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
}`,bd=`#define STANDARD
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
}`,Rd=`#define TOON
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
}`,Ad=`#define TOON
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
}`,yd=`uniform float size;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Cd=`#include <common>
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
}`,Pd=`uniform vec3 color;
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
}`,Ld=`uniform float rotation;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Jc,alphahash_pars_fragment:ef,alphamap_fragment:tf,alphamap_pars_fragment:nf,alphatest_fragment:of,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:sf,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:ff,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:pf,bumpmap_pars_fragment:hf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:vf,color_fragment:Ef,color_pars_fragment:xf,color_pars_vertex:Mf,color_vertex:Sf,common:Tf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Rf,displacementmap_vertex:Af,emissivemap_fragment:yf,emissivemap_pars_fragment:wf,colorspace_fragment:Cf,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:If,envmap_pars_fragment:Df,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:Xf,envmap_vertex:Uf,fog_vertex:Of,fog_pars_vertex:Ff,fog_fragment:Hf,fog_pars_fragment:Bf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:kf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:zf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Kf,lights_phong_pars_fragment:jf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Qf,lights_fragment_begin:$f,lights_fragment_maps:Jf,lights_fragment_end:eu,lightprobes_pars_fragment:tu,logdepthbuf_fragment:nu,logdepthbuf_pars_fragment:iu,logdepthbuf_pars_vertex:ou,logdepthbuf_vertex:ru,map_fragment:au,map_pars_fragment:su,map_particle_fragment:lu,map_particle_pars_fragment:cu,metalnessmap_fragment:fu,metalnessmap_pars_fragment:uu,morphinstance_vertex:du,morphcolor_vertex:pu,morphnormal_vertex:hu,morphtarget_pars_vertex:mu,morphtarget_vertex:gu,normal_fragment_begin:_u,normal_fragment_maps:vu,normal_pars_fragment:Eu,normal_pars_vertex:xu,normal_vertex:Mu,normalmap_pars_fragment:Su,clearcoat_normal_fragment_begin:Tu,clearcoat_normal_fragment_maps:bu,clearcoat_pars_fragment:Ru,iridescence_pars_fragment:Au,opaque_fragment:yu,packing:wu,premultiplied_alpha_fragment:Cu,project_vertex:Pu,dithering_fragment:Lu,dithering_pars_fragment:Iu,roughnessmap_fragment:Du,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:Uu,shadowmap_pars_vertex:Ou,shadowmap_vertex:Fu,shadowmask_pars_fragment:Hu,skinbase_vertex:Bu,skinning_pars_vertex:Gu,skinning_vertex:ku,skinnormal_vertex:Vu,specularmap_fragment:zu,specularmap_pars_fragment:Wu,tonemapping_fragment:Xu,tonemapping_pars_fragment:qu,transmission_fragment:Yu,transmission_pars_fragment:Ku,uv_pars_fragment:ju,uv_pars_vertex:Zu,uv_vertex:Qu,worldpos_vertex:$u,background_vert:Ju,background_frag:ed,backgroundCube_vert:td,backgroundCube_frag:nd,cube_vert:id,cube_frag:od,depth_vert:rd,depth_frag:ad,distance_vert:sd,distance_frag:ld,equirect_vert:cd,equirect_frag:fd,linedashed_vert:ud,linedashed_frag:dd,meshbasic_vert:pd,meshbasic_frag:hd,meshlambert_vert:md,meshlambert_frag:gd,meshmatcap_vert:_d,meshmatcap_frag:vd,meshnormal_vert:Ed,meshnormal_frag:xd,meshphong_vert:Md,meshphong_frag:Sd,meshphysical_vert:Td,meshphysical_frag:bd,meshtoon_vert:Rd,meshtoon_frag:Ad,points_vert:yd,points_frag:wd,shadow_vert:Cd,shadow_frag:Pd,sprite_vert:Ld,sprite_frag:Id},$e={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new lo(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new lo(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},bl={basic:{uniforms:Ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ai([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ai([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Je(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ai([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ai([$e.points,$e.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ai([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ai([$e.common,$e.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ai([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ai([$e.sprite,$e.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Ai([$e.common,$e.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Ai([$e.lights,$e.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bl.physical={uniforms:Ai([bl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new lo(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new lo},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new lo},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Dd=new Jt;Dd.set(-1,0,0,0,1,0,0,0,1);var v_={[Qa]:"LINEAR_TONE_MAPPING",[$a]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[ns]:"AGX_TONE_MAPPING",[is]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"};var E_=new Float32Array(16),x_=new Float32Array(9),M_=new Float32Array(4);var S_={[Qa]:"Linear",[$a]:"Reinhard",[Ja]:"Cineon",[es]:"ACESFilmic",[ns]:"AgX",[is]:"Neutral",[ts]:"Custom"};var T_={[js]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};var b_={[el]:"ENVMAP_MODE_REFRACTION"};var R_={[Qs]:"ENVMAP_BLENDING_MULTIPLY",[$s]:"ENVMAP_BLENDING_MIX",[Js]:"ENVMAP_BLENDING_ADD"};var Nd=new Jt;Nd.set(-1,0,0,0,1,0,0,0,1);var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function bn(i,t=!1){let o=i[0].index!==null,l=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),f={},c={},r=i[0].morphTargetsRelative,m=new Eo;m.morphTargetsRelative=r;let n=0;for(let _=0;_<i.length;++_){let x=i[_],y=0,a=0;if(o!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let L in x.attributes){if(!l.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+L+'" attribute exists among all geometries, or in none of them.'),null;f[L]===void 0&&(f[L]=[]),f[L].push(x.attributes[L]),y++}if(y!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(r!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let L in x.morphAttributes){if(!s.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[L].length!==i[0].morphAttributes[L].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have the same number of morph targets for the "'+L+'" morph attribute.'),null;c[L]===void 0&&(c[L]=[]),c[L].push(x.morphAttributes[L]),a++}if(a!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of morph attributes."),null;if(t){let L;if(o)L=x.index.count;else if(x.attributes.position!==void 0)L=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;m.addGroup(n,L,_),n+=L}}if(o){let _=0,x=[];for(let y=0;y<i.length;++y){let a=i[y].index;for(let L=0;L<a.count;++L)x.push(a.getX(L)+_);_+=i[y].attributes.position.count}m.setIndex(x)}for(let _ in f){let x=Rl(f[_]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;m.setAttribute(_,x)}for(let _ in c){let x=c[_][0].length;if(x!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[_]=[];for(let y=0;y<x;++y){let a=[];for(let le=0;le<c[_].length;++le)a.push(c[_][le][y]);let L=Rl(a);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;m.morphAttributes[_].push(L)}}}return m}function Rl(i){let t,o,l,s=-1,f=0;for(let n=0;n<i.length;++n){let _=i[n];if(t===void 0&&(t=_.array.constructor),t!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=_.itemSize),o!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(l===void 0&&(l=_.normalized),l!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=_.gpuType),s!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=_.count*o}let c=new t(f),r=new Ri(c,o,l),m=0;for(let n=0;n<i.length;++n){let _=i[n];if(_.isInterleavedBufferAttribute){let x=m/o;for(let y=0,a=_.count;y<a;y++)for(let L=0;L<o;L++){let le=_.getComponent(y,L);r.setComponent(y+x,L,le)}}else c.set(_.array,m);m+=_.count*o}return s!==void 0&&(r.gpuType=s),r}var Pn=300,Un=40,fs=64,Ud=14,Od=2.4,Fd=.12,Hd=.25,Bd=Math.cos(40*Math.PI/180),Gd=.065,kd=1400*1400,Vd=1.6,zd=1.7,Wd=.5;function oo(i,t,o,l){let s=i.index?i.toNonIndexed():i;for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return s.setAttribute("color",new Ri(c,3)),s}function Al(i,t,o,l){let s=i.attributes.position,f=i.attributes.color;for(let c=0;c<s.count;c++){let r=Math.pow(1-kt((s.getZ(c)-t)/(o-t),0,1),l);f.setXYZ(c,f.getX(c)*r,f.getY(c)*r,f.getZ(c)*r)}return i}var Mo=(i,t)=>new lo(i,t);function Xd(){let i=new Vr([Mo(0,-.5),Mo(.075,-.3),Mo(.11,.25),Mo(.06,.44),Mo(0,.5)],6);i.rotateX(Math.PI/2);let t=new Vr([Mo(0,-.62),Mo(.22,-.2),Mo(.3,.2),Mo(0,.64)],6);return t.rotateX(Math.PI/2),bn([oo(i,1.45,1.45,1.45),oo(t,.3,.3,.3)])}function qd(){let i=[],t=new Cn(.15,.15,1.5,8);t.rotateX(Math.PI/2),i.push(oo(t,.86,.88,.92));let o=new ji(.15,.46,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.98),i.push(oo(o,.95,.35,.12));let l=new Cn(.162,.162,.16,8);l.rotateX(Math.PI/2),l.translate(0,0,-.4),i.push(oo(l,.95,.35,.12));let s=new Ki(.62,.035,.34);s.translate(0,0,.58);let f=new Ki(.035,.62,.34);f.translate(0,0,.58),i.push(oo(s,.4,.42,.46),oo(f,.4,.42,.46));let c=new Cn(.15,.11,.14,8);return c.rotateX(Math.PI/2),c.translate(0,0,.82),i.push(oo(c,.2,.2,.22)),bn(i)}function Yd(){let i=new ji(.34,1,8,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new ji(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let o=new Ii(.3,0);return o.translate(0,0,.04),bn([Al(oo(i,.55,.55,.55),0,1,1.4),Al(oo(t,1.3,1.3,1.3),0,.7,1.1),oo(o,1.1,1.1,1.1)])}function B_(i){let t=i.scene,o={vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,fog:!1},l=new gi(Xd(),new Yi(o),Pn,{colors:!0,parent:t,name:"bolts"}),s=new gi(qd(),new Wr({vertexColors:!0,metalness:.35,roughness:.45}),Un,{colors:!0,parent:t,name:"missiles"}),f=new Yi(Object.assign({side:bi},o)),c=new gi(Yd(),f,Un,{colors:!0,parent:t,name:"missileTails"}),r=new Float64Array(Pn*3),m=new Float64Array(Pn*3),n=new Float64Array(Pn*3),_=new Float64Array(Pn*3),x=new Float64Array(Pn*4),y=new Float64Array(Pn),a=new Float64Array(Pn),L=new Float64Array(Pn),le=new Float64Array(Pn),X=new Float64Array(Pn),ue=new Float64Array(Pn),$=new Float64Array(Pn),U=new Float64Array(Pn),be=new Uint8Array(Pn),Ce=new Uint8Array(Pn),Be=new Uint8Array(Pn),at=new Uint8Array(Pn),ot=new Array(Pn).fill(null),It=new Int32Array(Pn),Xe=0,Wt=new Array(Pn).fill(null),yt=new Array(Pn).fill(null),Xt=new Int32Array(Pn),Ze=0,ce=new Float64Array(Un*3),nt=new Float64Array(Un*3),ft=new Float64Array(Un*3),Ht=new Float64Array(Un),k=new Float64Array(Un),te=new Float64Array(Un),_e=new Float64Array(Un),P=new Float64Array(Un),Le=new Float64Array(Un),oe=new Float64Array(Un),Mt=new Float64Array(Un),Ke=new Float64Array(Un),Ye=new Float64Array(Un),Ge=new Int32Array(Un),Re=new Uint8Array(Un),Kt=new Uint8Array(Un),Qe=new Uint8Array(Un),wt=new Array(Un).fill(null),rt=new Array(Un).fill(null),Et=new Int32Array(Un),bt=0,Y=0,de=new re,Oe=new re,ae=new re,Ve=new re,ke=new re,M=new re,S=new re,w=new re,I=new Nn,G={x:0,y:0,z:0},z={x:0,y:0,z:0},Pe={x:0,y:0,z:0},Ie={dist:0,point:new re,normal:new re,ref:null},Ct=new re,xe=new re(0,0,1),De=new re(0,0,-1),St=new Array(fs).fill(null),Bt=new Float64Array(fs),E={},jt=new Je(.35,2.4,3.2),Gt=new Je(3.4,.55,.45),an=[new Je(.7,2.3,3),new Je(1.7,1.6,3.6),new Je(3,1,.45)],Yn=new Je(3.2,1.6,.6),Ei=new Je(3.3,.8,.4),ii=new Je(3.1,1.9,.85),zn=new Je(3.4,.65,.35),Qn=new Je(1,1,1),In=new Je(1,.55,.5),Rn=0,En=0,$n=0;function W(F,O,J,pe){let Ee=O.x-F.x,V=O.y-F.y,Me=O.z-F.z,ut=Math.sqrt(Ee*Ee+V*V+Me*Me);if(ut<1e-9)return 0;let dt=J.x-F.x,A=J.y-F.y,D=J.z-F.z,C=(dt*Ee+A*V+D*Me)/ut,b=dt*dt+A*A+D*D-pe*pe;if(b<=0)return 0;let we=C*C-b,K=we>0?C-Math.sqrt(we):C;return K<0?0:K>ut?ut:K}function Se(F,O,J,pe,Ee,V,Me,ut){let dt=F*pe+O*Ee+J*V,A=Math.cos(Me);if(dt>=A)return ut.set(pe,Ee,V);let D=pe-F*dt,C=Ee-O*dt,b=V-J*dt,we=Math.sqrt(D*D+C*C+b*b);we<1e-6&&(Math.abs(O)<.9?(D=-J,C=0,b=F):(D=0,C=J,b=-O),we=Math.sqrt(D*D+C*C+b*b)||1);let K=Math.sin(Me);return ut.set(F*A+D/we*K,O*A+C/we*K,J*A+b/we*K)}function st(F){let O=F*3,J=F*4,pe=Math.min(X[F],ue[F]*a[F]+.9),Ee=.5*pe/(ue[F]||1);de.set(r[O]-_[O]*Ee,r[O+1]-_[O+1]*Ee,r[O+2]-_[O+2]*Ee),I.set(x[J],x[J+1],x[J+2],x[J+3]),Ve.set(le[F],le[F],pe),l.setTransform(F,de,I,Ve)}function _t(F,O,J,pe){ae.set(O,J,pe),I.setFromUnitVectors(xe,ae);let Ee=F*4;x[Ee]=I.x,x[Ee+1]=I.y,x[Ee+2]=I.z,x[Ee+3]=I.w}function ct(F){let O=Xt[F];if(l.free(O),Wt[O]=null,yt[O]=null,ot[O]=null,at[O]=0,be[O]===0&&$[O]>0){for(let J=0;J<Xe;J++)if(It[J]===O){It[J]=It[--Xe];break}}Be[O]=0,$[O]=0,Xt[F]=Xt[--Ze]}function Dt(F){let O=F*3;ae.set(ft[O],ft[O+1],ft[O+2]),I.setFromUnitVectors(De,ae),de.set(ce[O],ce[O+1],ce[O+2]),s.setTransform(F,de,I,1);let J=.85+.3*Math.abs(Math.sin(Le[F]*61+F*1.7)),pe=(1.6+1.6*kt(Ht[F]/300,0,1))*J;de.set(ce[O]-ft[O]*.9,ce[O+1]-ft[O+1]*.9,ce[O+2]-ft[O+2]*.9),Ve.set(1,1,pe),c.setTransform(Ge[F],de,I,Ve)}function cn(F){let O=Et[F];s.free(O),c.free(Ge[O]),wt[O]=null,rt[O]=null,Et[F]=Et[--bt]}function N(F,O,J,pe){if(!O||!J)return-1;pe=pe||E;let Ee=F==="player",V=l.alloc();if(V<0){let b=-1,we=1/0;for(let K=0;K<Ze;K++){let Ae=Xt[K];y[Ae]<we&&(we=y[Ae],b=Ae)}if(b<0)return-1;if(V=b,be[V]===0&&$[V]>0){for(let K=0;K<Xe;K++)if(It[K]===V){It[K]=It[--Xe];break}}}else Xt[Ze++]=V;let Me=J.x,ut=J.y,dt=J.z,A=Math.sqrt(Me*Me+ut*ut+dt*dt);A<1e-9?(Me=0,ut=0,dt=-1):(Me/=A,ut/=A,dt/=A);let D=pe.speed>0?pe.speed:Ee?450:280,C=V*3;return r[C]=m[C]=n[C]=O.x,r[C+1]=m[C+1]=n[C+1]=O.y,r[C+2]=m[C+2]=n[C+2]=O.z,_[C]=Me*D,_[C+1]=ut*D,_[C+2]=dt*D,ue[V]=D,y[V]=pe.life>0?pe.life:Ee?1.7:2.6,a[V]=0,U[V]=0,L[V]=pe.damage!=null?pe.damage:Ee?10:8,le[V]=pe.size>0?pe.size:1,X[V]=kt(D*.011,1.4,6.5)*(.7+.3*le[V]),$[V]=pe.homing>0?Math.min(1,pe.homing):0,yt[V]=$[V]>0&&pe.target?pe.target:null,Wt[V]=F||null,be[V]=Ee?1:0,Ce[V]=Ee?le[V]>1.2?1:0:2,Be[V]=0,ot[V]=null,at[V]=Ee&&i.gear?Math.min(8,i.gear.K.pierce|0):0,!Ee&&$[V]>0&&(It[Xe++]=V),l.setColor(V,pe.color||(Ee?jt:Gt)),V>=l.mesh.count&&(l.mesh.count=V+1),_t(V,Me,ut,dt),st(V),V}function Q(F,O,J,pe,Ee){if(!O||!J)return-1;Ee=Ee||E;let V=s.alloc();if(V<0)return-1;let Me=c.alloc();if(Me<0)return s.free(V),-1;let ut=F==="player",dt=J.x,A=J.y,D=J.z,C=Math.sqrt(dt*dt+A*A+D*D);C<1e-9?(dt=0,A=0,D=-1):(dt/=C,A/=C,D/=C);let b=V*3;return ce[b]=nt[b]=O.x,ce[b+1]=nt[b+1]=O.y,ce[b+2]=nt[b+2]=O.z,ft[b]=dt,ft[b+1]=A,ft[b+2]=D,Ht[V]=Ee.speed>0?Ee.speed:ut?120:90,k[V]=Ee.maxSpeed>0?Ee.maxSpeed:ut?330:230,te[V]=Ee.accel>0?Ee.accel:280,_e[V]=Ee.turnRate>0?Ee.turnRate:ut?3.3:1.9,P[V]=Ee.life>0?Ee.life:ut?4.5:6,oe[V]=Ee.damage!=null?Ee.damage:ut?60:22,Mt[V]=Ee.splash>0?Ee.splash:ut?16:10,Le[V]=0,Ke[V]=0,Ye[V]=0,wt[V]=F||null,rt[V]=pe&&pe.position?pe:null,Kt[V]=rt[V]?1:0,Re[V]=ut?1:0,Qe[V]=0,Ge[V]=Me,s.setColor(V,ut?Qn:In),c.setColor(Me,Ee.color||(ut?ii:zn)),Et[bt++]=V,V>=s.mesh.count&&(s.mesh.count=V+1),Me>=c.mesh.count&&(c.mesh.count=Me+1),Dt(V),i.audio&&i.audio.play("missile"),V}function ne(F,O,J,pe,Ee,V,Me){let ut=Me.world,dt=Me.fx,A=Me.enemies,D=Me.player,C=oe[F],b=Mt[F],we=Re[F]===1;if(w.set(O,J,pe),dt&&dt.explosion&&dt.explosion(w,we?1.15:1,we?Yn:Ei),En<=0&&Me.audio&&(Me.audio.play("explosionS"),En=.05),we){V!=null&&ut&&ut.hitObstacle&&ut.hitObstacle(V,C,w);let K=A&&A.list,Ae=0;if(K)for(let tt=0;tt<K.length&&Ae<fs;tt++){let je=K[tt];if(!je||je.alive===!1||!je.position)continue;if(je===Ee){St[Ae]=je,Bt[Ae++]=C;continue}let Ut=je.position.x-O,mt=je.position.y-J,Tt=je.position.z-pe,it=Math.sqrt(Ut*Ut+mt*mt+Tt*Tt)-(je.radius||2);it<b&&(St[Ae]=je,Bt[Ae++]=C*.6*(1-Math.max(0,it)/b))}for(let tt=0;tt<Ae;tt++)A.damage&&A.damage(St[tt],Bt[tt],w,"player"),St[tt]=null;Me.gear&&Me.gear.onMissileExplode(w,C,b)}else if(D&&D.alive!==!1&&D.position&&D.damage){if(Me.gear&&(Me.gear.incomingKind="missile"),Ee===D)D.damage(C,w,wt[F]);else{let K=D.position.x-O,Ae=D.position.y-J,tt=D.position.z-pe,je=Math.sqrt(K*K+Ae*Ae+tt*tt)-(D.radius||2.6);je<b&&D.damage(C*.6*(1-Math.max(0,je)/b),w,wt[F])}Me.gear&&(Me.gear.incomingKind=null)}}function ie(F,O){if(O=O||i,!(F>0))return;$n++,Rn-=F,En-=F;let J=O.world,pe=O.player,Ee=O.enemies,V=O.fx,Me=Ee&&Ee.list,ut=!!(J&&J.raycast),dt=!!(pe&&pe.alive!==!1&&pe.position),A=O.camera?O.camera.position:null;for(let D=0;D<Ze;){let C=Xt[D],b=C*3;if(Be[C]){ct(D);continue}if(y[C]-=F,a[C]+=F,$[C]>0){let mt=yt[C];if(mt&&mt.alive!==!1&&mt.position){let Tt=ue[C],it=_[b]/Tt,lt=_[b+1]/Tt,pt=_[b+2]/Tt,Pt=mt.position.x-r[b],ht=mt.position.y-r[b+1],Zt=mt.position.z-r[b+2],_n=Math.sqrt(Pt*Pt+ht*ht+Zt*Zt);_n>.001&&(Pt/=_n,ht/=_n,Zt/=_n,it*Pt+lt*ht+pt*Zt<.2?yt[C]=null:(Se(it,lt,pt,Pt,ht,Zt,$[C]*Od*F,ae),_[b]=ae.x*Tt,_[b+1]=ae.y*Tt,_[b+2]=ae.z*Tt,_t(C,ae.x,ae.y,ae.z)))}else yt[C]=null}m[b]=r[b],m[b+1]=r[b+1],m[b+2]=r[b+2],r[b]+=_[b]*F,r[b+1]+=_[b+1]*F,r[b+2]+=_[b+2]*F,U[C]+=ue[C]*F,G.x=m[b],G.y=m[b+1],G.z=m[b+2],z.x=r[b],z.y=r[b+1],z.z=r[b+2];let we=.35*le[C],K=0,Ae=1/0,tt=null,je=-1;if(be[C]===1){if(Me)for(let Tt=0;Tt<Me.length;Tt++){let it=Me[Tt];if(!it||it.alive===!1||!it.position||it===ot[C])continue;let lt=(it.radius||2)+we;if(Uo(G,z,it.position)<=lt*lt){let pt=W(G,z,it.position,lt);pt<Ae&&(Ae=pt,tt=it,K=1)}}for(let Tt=0;Tt<bt;Tt++){let it=Et[Tt];if(Re[it]===1)continue;Pe.x=ce[it*3],Pe.y=ce[it*3+1],Pe.z=ce[it*3+2];let lt=zd+we;if(Uo(G,z,Pe)<=lt*lt){let pt=W(G,z,Pe,lt);pt<Ae&&(Ae=pt,je=it,tt=null,K=4)}}for(let Tt=0;Tt<Xe;Tt++){let it=It[Tt];if(Be[it])continue;Pe.x=r[it*3],Pe.y=r[it*3+1],Pe.z=r[it*3+2];let lt=le[it]*Wd+we;if(Uo(G,z,Pe)<=lt*lt){let pt=W(G,z,Pe,lt);pt<Ae&&(Ae=pt,je=it,tt=null,K=5)}}let mt=O.shootables;if(mt)for(let Tt=0;Tt<mt.length;Tt++){let it=mt[Tt];if(!it.alive)continue;let lt=it.radius+we;if(Uo(G,z,it.position)<=lt*lt){let pt=W(G,z,it.position,lt);pt<Ae&&(Ae=pt,tt=it,je=-1,K=6)}}}else if(dt){let mt=(pe.radius||2.6)+we;Uo(G,z,pe.position)<=mt*mt&&(Ae=W(G,z,pe.position,mt),K=2)}let Ut=y[C]<=0;if(ut&&(K!==0||Ut||U[C]>=Ud)){let mt=n[b],Tt=n[b+1],it=n[b+2],lt=z.x-mt,pt=z.y-Tt,Pt=z.z-it,ht=Math.sqrt(lt*lt+pt*pt+Pt*Pt);if(ht>1e-6&&(Oe.set(mt,Tt,it),ae.set(lt/ht,pt/ht,Pt/ht),Ie.ref=null,J.raycast(Oe,ae,ht,Ie))){let Zt=!0;if(K!==0){let _n=ue[C]*F||1,un=G.x+(z.x-G.x)*Ae/_n-mt,Fn=G.y+(z.y-G.y)*Ae/_n-Tt,oi=G.z+(z.z-G.z)*Ae/_n-it;Zt=Ie.dist*Ie.dist<un*un+Fn*Fn+oi*oi}Zt&&(K=3)}n[b]=z.x,n[b+1]=z.y,n[b+2]=z.z,U[C]=0}if(K!==0){let mt=an[Ce[C]];if(K===3)be[C]===1&&Ie.ref!=null&&J.hitObstacle&&J.hitObstacle(Ie.ref,L[C],Ie.point),be[C]===1&&O.gear&&O.gear.onBoltWorld(Ie.point,L[C]),V&&V.sparks&&V.sparks(Ie.point,Ie.normal,mt,4);else{let Tt=Math.sqrt((z.x-G.x)**2+(z.y-G.y)**2+(z.z-G.z)**2)||1,it=Ae/Tt;if(M.set(G.x+(z.x-G.x)*it,G.y+(z.y-G.y)*it,G.z+(z.z-G.z)*it),K===1){ke.subVectors(M,tt.position),ke.lengthSq()<1e-8&&ke.set(-_[b],-_[b+1],-_[b+2]),ke.normalize();let lt=O.gear?O.gear.onBoltHit(tt,L[C],M):L[C];if(Ee.damage&&Ee.damage(tt,lt,M,"player"),V&&V.sparks&&V.sparks(M,ke,mt,5),Rn<=0&&O.audio&&(O.audio.play("hit"),Rn=.06),at[C]>0){at[C]--,ot[C]=tt,st(C),D++;continue}}else if(K===2){let lt=Wt[C];lt&&lt.position?Oe.copy(lt.position):Oe.set(z.x-_[b]*.5,z.y-_[b+1]*.5,z.z-_[b+2]*.5),pe.damage&&pe.damage(L[C],Oe,lt)}else if(K===6)tt.hit(L[C],M),V&&V.sparks&&V.sparks(M,null,mt,6),Rn<=0&&O.audio&&(O.audio.play("hit",{pitch:1.5}),Rn=.06);else if(K===5)Be[je]=1,l.hide(je),w.set(r[je*3],r[je*3+1],r[je*3+2]),V&&V.sparks&&V.sparks(w,null,an[2],10),Rn<=0&&O.audio&&(O.audio.play("hit"),Rn=.06);else if(K===4){for(let lt=0;lt<bt;lt++)if(Et[lt]===je){V&&V.explosion&&(w.set(ce[je*3],ce[je*3+1],ce[je*3+2]),V.explosion(w,.6,Ei)),En<=0&&O.audio&&(O.audio.play("explosionS"),En=.05),cn(lt);break}}}ct(D);continue}if(Ut){ct(D);continue}st(C),D++}Y=0;for(let D=0;D<bt;){let C=Et[D],b=C*3,we=Re[C]===1;Le[C]+=F,P[C]-=F;let K=rt[C];if(K&&(K.alive===!1||!K.position)&&(K=rt[C]=null),!K&&Kt[C]&&(Ye[C]-=F,Ye[C]<=0)){if(Ye[C]=Hd,we){if(Ee&&Ee.nearestInCone){Oe.set(ce[b],ce[b+1],ce[b+2]),ae.set(ft[b],ft[b+1],ft[b+2]);let pt=Ee.nearestInCone(Oe,ae,Bd,900);K=pt&&pt.alive!==!1?pt:null}}else dt&&(K=pe);rt[C]=K}if(K&&!we&&K===pe&&(Y++,O.gear&&!Qe[C]&&dt)){let pt=ce[b]-pe.position.x,Pt=ce[b+1]-pe.position.y,ht=ce[b+2]-pe.position.z;if(pt*pt+Pt*Pt+ht*ht<8100&&(Qe[C]=1,O.gear.interceptRoll())){w.set(ce[b],ce[b+1],ce[b+2]),V&&V.explosion&&V.explosion(w,.5,Ei),V&&V.sparks&&V.sparks(w,null,an[0],8),En<=0&&O.audio&&(O.audio.play("explosionS"),En=.05),cn(D);continue}}if(K&&Le[C]>Fd){Oe.set(ce[b],ce[b+1],ce[b+2]),Ta(Oe,K.position,K.velocity||Ct,Math.max(60,Ht[C]),S);let pt=S.x-Oe.x,Pt=S.y-Oe.y,ht=S.z-Oe.z,Zt=Math.sqrt(pt*pt+Pt*Pt+ht*ht);if(Zt>.001){pt/=Zt,Pt/=Zt,ht/=Zt,Se(ft[b],ft[b+1],ft[b+2],pt,Pt,ht,_e[C]*F,ae);let _n=Math.sqrt(ae.x*ae.x+ae.y*ae.y+ae.z*ae.z)||1;ft[b]=ae.x/_n,ft[b+1]=ae.y/_n,ft[b+2]=ae.z/_n}}Ht[C]=Math.min(k[C],Ht[C]+te[C]*F);let Ae=Ht[C]*F;nt[b]=ce[b],nt[b+1]=ce[b+1],nt[b+2]=ce[b+2],ce[b]+=ft[b]*Ae,ce[b+1]+=ft[b+1]*Ae,ce[b+2]+=ft[b+2]*Ae,G.x=nt[b],G.y=nt[b+1],G.z=nt[b+2],z.x=ce[b],z.y=ce[b+1],z.z=ce[b+2];let tt=!1,je=null,Ut=1/0,mt=null;if(we){if(Me)for(let pt=0;pt<Me.length;pt++){let Pt=Me[pt];if(!Pt||Pt.alive===!1||!Pt.position)continue;let ht=(Pt.radius||2)+Vd;if(Uo(G,z,Pt.position)<=ht*ht){let Zt=W(G,z,Pt.position,ht);Zt<Ut&&(Ut=Zt,je=Pt,tt=!0)}}}else if(dt){let pt=(pe.radius||2.6)+1.2;Uo(G,z,pe.position)<=pt*pt&&(Ut=W(G,z,pe.position,pt),je=pe,tt=!0)}let Tt=0,it=0,lt=0;if(tt){let pt=Ae>1e-9?Ut/Ae:0;Tt=G.x+(z.x-G.x)*pt,it=G.y+(z.y-G.y)*pt,lt=G.z+(z.z-G.z)*pt}if(ut&&Ae>1e-6&&(Oe.set(G.x,G.y,G.z),ae.set(ft[b],ft[b+1],ft[b+2]),Ie.ref=null,J.raycast(Oe,ae,Ae+.6,Ie)&&(!tt||Ie.dist<Ut)&&(tt=!0,je=null,mt=Ie.ref,Tt=Ie.point.x,it=Ie.point.y,lt=Ie.point.z)),!tt&&P[C]<=0&&(tt=!0,Tt=z.x,it=z.y,lt=z.z),tt){ne(C,Tt,it,lt,je,mt,O),cn(D);continue}if(Ke[C]-=F,Ke[C]<=0&&(Ke[C]=Gd,V&&V.smoke)){let pt=!0;if(A){let Pt=A.x-z.x,ht=A.y-z.y,Zt=A.z-z.z;pt=Pt*Pt+ht*ht+Zt*Zt<kd}pt&&(de.set(z.x-ft[b]*1.3,z.y-ft[b+1]*1.3,z.z-ft[b+2]*1.3),V.smoke(de,.55))}Dt(C),D++}ve(),l.commit(),s.commit(),c.commit()}function ve(){let F=-1,O=-1,J=-1;for(let pe=0;pe<Ze;pe++)Xt[pe]>F&&(F=Xt[pe]);for(let pe=0;pe<bt;pe++){let Ee=Et[pe];Ee>O&&(O=Ee),Ge[Ee]>J&&(J=Ge[Ee])}l.mesh.count=F+1,s.mesh.count=O+1,c.mesh.count=J+1}function He(){for(let F=0;F<Ze;F++){let O=Xt[F];Wt[O]=null,yt[O]=null}for(let F=0;F<bt;F++){let O=Et[F];wt[O]=null,rt[O]=null}Ze=0,bt=0,Xe=0,Y=0,Be.fill(0),$.fill(0),l.clear(),s.clear(),c.clear(),ve(),l.commit(),s.commit(),c.commit()}return ve(),{fireBolt:N,fireMissile:Q,update:ie,clear:He,get count(){return Ze+bt},get boltCount(){return Ze},get missileCount(){return bt},get incoming(){return Y},meshes:[l.mesh,s.mesh,c.mesh],dispose(){l.dispose(),s.dispose(),c.dispose()}}}var yl=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],xr={};for(let i of yl)xr[i.id]=i;var Kd=["","I","II","III","IV","V","VI","VII","VIII"];function wl(i,t){let o=xr[i];return o?t>1?o.name+" "+(Kd[t]||t):o.name:String(i).toUpperCase()}function Cl(i,t,o=3){let l=typeof i=="function"?i:Math.random,s=t||{},f=[];for(let r of yl){let m=s[r.id]|0;m>=r.maxLevel||f.push([r.id,r.weight*(m===0?1:1-.12*m)])}let c=[];for(;c.length<o&&f.length;){let r=0;for(let _=0;_<f.length;_++)r+=f[_][1];let m=l()*r,n=f.length-1;for(let _=0;_<f.length;_++)if(m-=f[_][1],m<=0){n=_;break}c.push(f[n][0]),f.splice(n,1)}return c}var Ca=[{id:"laser",name:"LASER BEAM",short:"LASER",dur:14,color:"#ff5a86",glow:[3.6,.7,1.4],desc:"Hold FIRE for a continuous beam"},{id:"aegis",name:"AEGIS SHIELD",short:"AEGIS",dur:8,color:"#7fdcff",glow:[.8,2.6,3.8],desc:"Invulnerable bubble"},{id:"net",name:"NET LAUNCHER",short:"NETS",dur:45,color:"#9dff6a",glow:[1.3,3.6,.8],desc:"MISSILE fires nets that trap ships",charges:3},{id:"infinity",name:"INFINITY BOOST",short:"INFINITY",dur:300,color:"#ffe14f",glow:[3.6,3,.6],desc:"Unlimited, faster boost for 5 minutes"},{id:"overdrive",name:"OVERDRIVE",short:"OVERDRIVE",dur:15,color:"#ffa43c",glow:[3.8,1.7,.4],desc:"Double fire rate"},{id:"damage",name:"DOUBLE DAMAGE",short:"2\xD7 DAMAGE",dur:15,color:"#ff4fd8",glow:[3.6,.7,3.2],desc:"Every weapon hits twice as hard"},{id:"emp",name:"EMP NOVA",short:"EMP",dur:0,color:"#b58cff",glow:[2,1.2,4],desc:"Shockwave: damages and stuns everything nearby"},{id:"storm",name:"MISSILE STORM",short:"STORM",dur:12,color:"#ff6a3c",glow:[3.8,1,.3],desc:"Unlimited rapid missiles"},{id:"nano",name:"NANO REPAIR",short:"NANO",dur:12,color:"#5dff7a",glow:[.8,3.6,1],desc:"Hull repairs itself"}],Fo={};for(let i of Ca)Fo[i.id]=i;var jd={laser:8,aegis:8,net:8,infinity:6,overdrive:9,damage:7,emp:6,storm:7,nano:8},Zd={desert:{infinity:3,storm:2,overdrive:1.4},ice:{aegis:2.2,net:2,laser:1.5},lava:{damage:3,overdrive:2,storm:1.4},jungle:{net:3,nano:2.2},ocean:{aegis:3,nano:2,infinity:1.4},crystal:{laser:3,emp:2.2}};function Qd(i,t){let o=Zd[i]||{},l=t==="surface"?1.7:1;return Ca.map(s=>[s.id,jd[s.id]*(o[s.id]?1+(o[s.id]-1)*l:1)])}function Pa(i,t,o){let l=Qd(t,o),s=0;for(let c of l)s+=c[1];let f=(typeof i=="function"?i():Math.random())*s;for(let c of l)if(f-=c[1],f<=0)return c[0];return l[l.length-1][0]}var Qi=["repair","shield","missiles","energy","credits","core","upgrade","power","loot"],ea={loot:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:40,size:1.9,beacon:!0},repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0},power:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:24,size:2.1,beacon:!0}},$d=160,Pl=5,Jd=30,e0=4,us=2.2,t0=32;function Yt(i,t,o,l){let s=i.index?i.toNonIndexed():i;for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return s.setAttribute("color",new Ri(c,3)),s}var Ui=(i,t,o,l)=>(i.translate(t,o,l),i),Ci=(i,t,o)=>new Ki(i,t,o);function n0(i){let t=new mr;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function ds(i,t,o){let l=new kr(i,{depth:t,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:6});return l.translate(0,0,-t/2),l}function i0(){return bn([Yt(Ci(1.7,.52,.5),.45,2.6,.7),Yt(Ci(.52,1.7,.5),.45,2.6,.7),Yt(new Bn(1.18,.075,5,20),.8,1.6,.9)])}function o0(){let i=new mr;i.moveTo(0,1.05),i.quadraticCurveTo(.55,.98,.88,.78),i.lineTo(.8,0),i.quadraticCurveTo(.62,-.68,0,-1.08),i.quadraticCurveTo(-.62,-.68,-.8,0),i.lineTo(-.88,.78),i.quadraticCurveTo(-.55,.98,0,1.05);let t=new mr;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),bn([Yt(ds(i,.28,.06),.3,.8,2.4),Yt(ds(t,.5,.03),.9,1.9,3.8)])}function r0(){let i=[];for(let o=0;o<3;o++){let l=o*Math.PI*2/3,s=Math.cos(l)*.34,f=Math.sin(l)*.34;i.push(Yt(Ui(new Cn(.18,.18,1.3,8),s,-.1,f),1,.95,.9)),i.push(Yt(Ui(new ji(.18,.42,8),s,.76,f),3,1.25,.28)),i.push(Yt(Ui(Ci(.5,.26,.04),s,-.68,f),.5,.45,.4))}let t=new Bn(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),i.push(Yt(t,2.6,1.1,.22)),bn(i)}function a0(){let i=n0([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return bn([Yt(ds(i,.3,.05),.5,2.4,3.2),Yt(new Bn(1.2,.06,4,20),.25,.9,1.2)])}function s0(){let i=new Cn(.85,.85,.2,14);i.rotateX(Math.PI/2);let t=new zr(.4,0);return t.scale(1,1,.5),bn([Yt(i,1.9,1.45,.25),Yt(new Bn(.85,.075,4,18),3,2.4,.5),Yt(t,3.2,2.6,.8)])}function l0(){let i=new zr(.8,0);i.scale(1,1.45,1);let t=new Bn(1.2,.06,4,22);t.rotateX(Math.PI/2);let o=new Bn(1.05,.05,4,20);return o.rotateX(Math.PI/2+.9),o.rotateY(.6),bn([Yt(i,3.2,.6,2.8),Yt(t,2.2,.8,2.2),Yt(o,1.6,.5,1.8)])}function c0(){let i=[Yt(Ci(1.42,1.42,1.42),.32,.22,.06)],t=.76,o=.17,l=1.68;for(let s of[-t,t])for(let f of[-t,t])i.push(Yt(Ui(Ci(l,o,o),0,s,f),2.8,1.9,.35)),i.push(Yt(Ui(Ci(o,l,o),s,0,f),2.8,1.9,.35)),i.push(Yt(Ui(Ci(o,o,l),s,f,0),2.8,1.9,.35));for(let s of[-1,1])i.push(Yt(Ui(Ci(.7,.18,.06),0,0,s*.73),3.2,2.6,1),Yt(Ui(Ci(.18,.7,.06),0,0,s*.73),3.2,2.6,1)),i.push(Yt(Ui(Ci(.06,.18,.7),s*.73,0,0),3.2,2.6,1),Yt(Ui(Ci(.06,.7,.18),s*.73,0,0),3.2,2.6,1));return bn(i)}function f0(){let i=(l,s)=>{let f=l.attributes.position,c=l.attributes.color;for(let r=0;r<f.count;r++){let m=s*Math.pow(1-kt(f.getY(r),0,1),1.6);c.setXYZ(r,m,m,m)}return l},t=new Cn(1,1,1,10,1,!0);t.translate(0,.5,0);let o=new Cn(.32,.32,1,6,1,!0);return o.translate(0,.5,0),bn([i(Yt(t,1,1,1),.55),i(Yt(o,1,1,1),1.4)])}function u0(){let i=new Ii(.62,0),t=new Ii(.9,0),o=new Bn(1.25,.07,4,24);o.rotateX(Math.PI/2);let l=new Bn(1.08,.06,4,22);l.rotateX(Math.PI/2+1);let s=[Yt(i,1.6,1.6,1.6),Yt(o,1.25,1.25,1.25),Yt(l,.95,.95,.95)],f=Yt(t,.22,.22,.22);s.push(f);for(let c=0;c<4;c++){let r=c*Math.PI/2,m=new zr(.2,0);m.scale(1,2.2,1),m.translate(Math.cos(r)*1.25,0,Math.sin(r)*1.25),s.push(Yt(m,1.4,1.4,1.4))}return bn(s)}function d0(){let i=new zr(.62,0);i.scale(1,1.35,1);let t=[Yt(i,1.7,1.7,1.7)],o=.82,l=.07,s=1.64;for(let f of[-o,o])for(let c of[-o,o]){t.push(Yt(Ui(Ci(s,l,l),0,f,c),.9,.9,.9)),t.push(Yt(Ui(Ci(l,s,l),f,0,c),.9,.9,.9)),t.push(Yt(Ui(Ci(l,l,s),f,c,0),.9,.9,.9));for(let r of[-o,o])t.push(Yt(Ui(Ci(.2,.2,.2),f,c,r),1.3,1.3,1.3))}return bn(t)}var p0={repair:i0,shield:o0,missiles:r0,energy:a0,credits:s0,core:l0,upgrade:c0,power:u0,loot:d0};function K_(i){let t=i.scene,o=new Yi({vertexColors:!0}),l={};for(let k of Qi)l[k]=new gi(p0[k](),o,ea[k].cap,{colors:!0,parent:t,name:"pickup_"+k});let s=new Yi({vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,fog:!1,side:bi}),f=new gi(f0(),s,t0,{colors:!0,parent:t,name:"pickupBeacons"}),c={},r={};for(let k of Qi){let te=ea[k].glow;c[k]=new Je(te[0],te[1],te[2]),r[k]=new Je(te[0]*.2,te[1]*.2,te[2]*.2)}let m=[],n=[];for(let k=0;k<$d;k++)n.push({kind:"",position:new re,velocity:new re,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0,power:"",netId:0,claimT:0,tint:new Je(1,1,1),item:"",mat:"",n:0,label:""});let _=new re,x=new re,y=new Nn,a=new qi,L=new Je,le=new re(0,1,0),X=new re(0,0,0),ue=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3],["power",6]],$=[];for(let k=0;k<4;k++)$.push({kind:"",position:new re,label:"",color:"",credits:0,score:0});let U=0,be=0,Ce=()=>typeof i.rng=="function"?i.rng():Math.random();function Be(k,te,_e){if(!k||k.kind!=="surface"||!k.heightAt)return-1/0;let P=k.heightAt(te,_e);if(!Number.isFinite(P))return-1/0;let Le=k.hazardLevel;return Le!=null&&Number.isFinite(Le)&&P<Le&&(P=Le),P}function at(k){let te=m[k];l[te.kind].free(te.slot),te.beacon>=0&&f.free(te.beacon),te.slot=-1,te.beacon=-1,te.kind="";let _e=m.length-1;k!==_e&&(m[k]=m[_e]),m.length=_e,n.push(te)}function ot(k){let te=-1,_e=1/0;for(let P=0;P<m.length;P++){let Le=m[P];if(k&&Le.kind!==k)continue;let oe=(Le.life===1/0?1e6:Le.life)+(Le.kind==="core"?1e7:0);oe<_e&&(_e=oe,te=P)}return te}function It(k,te,_e){let P=l[k];if(!P||!te)return null;let Le=P.alloc();if(Le<0){let Ke=ot(k);if(Ke<0||(at(Ke),Le=P.alloc(),Le<0))return null}if(!n.length){let Ke=ot(null);Ke>=0&&at(Ke)}let oe=n.pop();if(!oe)return P.free(Le),null;if(oe.kind=k,oe.slot=Le,oe.position.set(te.x,te.y,te.z),_e&&_e.velocity?oe.velocity.copy(_e.velocity):oe.velocity.set(0,0,0),oe.life=_e&&_e.life>0?_e.life:1/0,oe.age=0,oe.phase=Ce()*Math.PI*2,oe.pull=0,oe.attracted=!1,oe.settled=!1,_e&&_e.attract&&(oe.attracted=!0,oe.pull=12),oe.netId=_e&&_e.netId?_e.netId:0,oe.claimT=0,oe.power="",oe.item="",oe.mat="",oe.n=0,oe.label="",k==="power"){let Ke=i.world;oe.power=_e&&Fo[_e.power]?_e.power:Pa(Ce,Ke&&Ke.envId,Ke&&Ke.kind==="surface"?"surface":"space");let Ye=Fo[oe.power].glow;oe.tint.setRGB(Ye[0]*.55,Ye[1]*.55,Ye[2]*.55)}else k==="loot"?(oe.item=_e&&_e.item||"",oe.mat=_e&&_e.mat||"",oe.n=_e&&_e.n||1,oe.label=_e&&_e.label||"",L.set(_e&&_e.color||"#ffffff"),oe.tint.setRGB(.25+L.r*1.6,.25+L.g*1.6,.25+L.b*1.6)):oe.tint.setRGB(1,1,1);oe.beacon=ea[k].beacon?f.alloc():-1,oe.beacon>=0&&(f.setColor(oe.beacon,k==="power"||k==="loot"?L.copy(oe.tint).multiplyScalar(.36):r[k]),oe.beacon>=f.mesh.count&&(f.mesh.count=oe.beacon+1)),Le>=P.mesh.count&&(P.mesh.count=Le+1);let Mt=Be(i.world,oe.position.x,oe.position.z);return oe.ground=Mt,Number.isFinite(Mt)&&oe.position.y<Mt+us&&(oe.position.y=Mt+us),m.push(oe),Wt(oe,i.player),oe}function Xe(k){if(!k)return null;let te=i.player,_e=1,P=1,Le=1,oe=1;te&&(_e=te.maxHull?te.hull/te.maxHull:1,P=te.maxShield?te.shield/te.maxShield:1,Le=te.maxMissiles?te.missiles/te.maxMissiles:1,oe=te.energy!=null?te.energy:1),ue[0][1]=46,ue[1][1]=12*(oe<.4?1.6:1),ue[2][1]=11*(Le<.35?2:1),ue[3][1]=11*(P<.4?1.6:1),ue[4][1]=9*(1+2*(1-kt(_e,0,1))),ue[5][1]=3;let Mt=ml(Ce,ue),Ke=It(Mt,k,null);if(!Ke)return null;Ke.life=Jd;let Ye=Ce()*Math.PI*2,Ge=3+Ce()*6;return Ke.velocity.set(Math.cos(Ye)*Ge,Number.isFinite(Ke.ground)?9+Ce()*5:(Ce()-.5)*Ge,Math.sin(Ye)*Ge),Ke}function Wt(k,te){let P=ea[k.kind].size;if(k.age<.35){let Ke=k.age/.35;P*=.2+.8*(1+2.2*(Ke-1)**3+1.2*(Ke-1)**2)}k.life<e0&&Math.sin(k.life*16)<-.2&&(P=1e-4),k.claimT>0&&(P=1e-4);let Le=be*(k.kind==="credits"?2.8:k.kind==="core"?.9:1.5)+k.phase,oe=k.kind==="credits"?0:.22*Math.sin(be*1.3+k.phase);a.set(oe,Le,0),y.setFromEuler(a),_.copy(k.position),k.attracted||(_.y+=Math.sin(be*2.4+k.phase)*.35),l[k.kind].setTransform(k.slot,_,y,P);let Mt=(.82+.25*Math.sin(be*4+k.phase))*(k.attracted?1.4:1);if(l[k.kind].setColor(k.slot,L.copy(k.tint).multiplyScalar(Mt)),k.beacon>=0){let Ke=2.2;if(te&&te.position){let Ge=te.position.x-k.position.x,Re=te.position.z-k.position.z;Ke=.35+1.85*kt((Math.sqrt(Ge*Ge+Re*Re)-15)/60,0,1)}let Ye=Number.isFinite(k.ground)?k.ground:k.position.y-40;_.set(k.position.x,Ye,k.position.z),x.set(Ke,Number.isFinite(k.ground)?220:120,Ke),f.setTransform(k.beacon,_,null,P>.001?x:X)}}function yt(k,te){let _e=te.player;if(k.kind==="loot"||k.kind==="upgrade"&&te.campaign){let Ge=te.campaign?te.campaign.collectLoot(k):null;te.audio&&te.audio.play("upgrade"),te.fx&&te.fx.sparks&&te.fx.sparks(k.position,le,L.copy(k.tint),16),te.fx&&te.fx.shockwave&&te.fx.shockwave(k.position,.7,L.copy(k.tint));let Re=$[U=U+1&3];Re.kind=k.kind,Re.position.copy(k.position),Re.label=Ge?Ge.label:"",Re.color=Ge?Ge.color:"#ffffff",Re.credits=0,Re.score=60,te.events&&te.events.emit("pickupCollected",Re);return}if(k.kind==="power"){let Ge=Fo[k.power];if(k.netId){te.onClaimItem&&te.onClaimItem(k.netId);return}te.powers&&te.powers.activate(k.power);let Re=$[U=U+1&3];Re.kind="power",Re.position.copy(k.position),Re.label=Ge?Ge.name+(Ge.desc?" \xB7 "+Ge.desc.toUpperCase():""):"POWER-UP",Re.color=Ge?Ge.color:"#fff",Re.credits=0,Re.score=40,te.fx&&te.fx.sparks&&te.fx.sparks(k.position,le,c.power,18),te.events&&te.events.emit("pickupCollected",Re);return}let P=_e&&_e.applyPickup?_e.applyPickup(k.kind):null,Le="",oe=ea[k.kind].color,Mt=0;switch(k.kind){case"repair":Le=P>0?"+"+Math.round(P)+" HULL":"HULL REPAIRED";break;case"shield":Le="SHIELDS RECHARGED";break;case"missiles":Le=P>0?"+"+Math.round(P)+" MISSILES":"MISSILES FULL";break;case"energy":Le="ENERGY RESTORED";break;case"credits":Mt=Math.round((20+8*(te.difficulty||0))/5)*5,Le="+"+Mt+" CREDITS";break;case"core":Le="DATA CORE SECURED";break;case"upgrade":{let Ge=typeof P=="string"?xr[P]:null;Ge?(Le=wl(Ge.id,_e.upgrades&&_e.upgrades[Ge.id]||1).toUpperCase(),oe=Ge.color):Le="SYSTEMS RESTORED";break}}te.audio&&te.audio.play(k.kind==="upgrade"||k.kind==="core"?"upgrade":"pickup");let Ke=te.fx;Ke&&(Ke.sparks&&Ke.sparks(k.position,le,c[k.kind],k.kind==="credits"?8:14),(k.kind==="upgrade"||k.kind==="core")&&Ke.shockwave&&Ke.shockwave(k.position,.8,c[k.kind]));let Ye=$[U=U+1&3];Ye.kind=k.kind,Ye.position.copy(k.position),Ye.label=Le,Ye.color=oe,Ye.credits=Mt,Ye.score=k.kind==="core"?100:k.kind==="upgrade"?50:20,te.events&&te.events.emit("pickupCollected",Ye)}function Xt(k,te){return yt(k,te),k.netId?(k.claimT=1.5,k.attracted=!1,k.velocity.set(0,0,0),!1):!0}function Ze(k){for(let te=m.length-1;te>=0;te--)if(m[te].netId===k)return at(te),!0;return!1}function ce(k,te){if(te=te||i,!(k>0))return;be+=k;let _e=te.player,P=te.world,Le=!!(_e&&_e.alive!==!1&&_e.position),oe=Le?_e.stats&&_e.stats.magnetRadius||30:0,Mt=oe*oe,Ke=Pl*Pl,Ye=Math.exp(-1.6*k);for(let Ge=m.length-1;Ge>=0;Ge--){let Re=m[Ge];if(Re.age+=k,Re.life!==1/0&&(Re.life-=k,Re.life<=0)){at(Ge);continue}if(Re.claimT>0){Re.claimT-=k,Wt(Re,null);continue}let Kt=0,Qe=0,wt=0,rt=1/0;if(Le){if(Kt=_e.position.x-Re.position.x,Qe=_e.position.y-Re.position.y,wt=_e.position.z-Re.position.z,rt=Kt*Kt+Qe*Qe+wt*wt,rt<Ke){Xt(Re,te)&&at(Ge);continue}!Re.attracted&&rt<Mt&&(Re.attracted=!0,Re.pull=25)}if(Re.attracted&&Le){let Et=Math.sqrt(rt);Re.pull=Math.min(Re.pull+170*k,(_e.speed||0)+95);let bt=Math.min(Et,Re.pull*k);Re.position.x+=Kt/Et*bt,Re.position.y+=Qe/Et*bt,Re.position.z+=wt/Et*bt;let Y=_e.position.x-Re.position.x,de=_e.position.y-Re.position.y,Oe=_e.position.z-Re.position.z;if(Y*Y+de*de+Oe*Oe<Ke){Xt(Re,te)&&at(Ge);continue}}else if(!Re.settled){Re.position.addScaledVector(Re.velocity,k),Re.velocity.multiplyScalar(Ye);let Et=Be(P,Re.position.x,Re.position.z);if(Re.ground=Et,Number.isFinite(Et)){let bt=Et+us;Re.position.y>bt+.02?Re.velocity.y-=28*k:(Re.position.y=bt,Re.velocity.y<0&&(Re.velocity.y=0),Re.velocity.lengthSq()<.05&&(Re.settled=!0))}else Re.velocity.lengthSq()<4e-4&&(Re.settled=!0)}Wt(Re,Le?_e:null)}ft();for(let Ge=0;Ge<Qi.length;Ge++)l[Qi[Ge]].commit();f.commit()}let nt={};function ft(){let k=-1;for(let te=0;te<Qi.length;te++)nt[Qi[te]]=-1;for(let te=0;te<m.length;te++){let _e=m[te];_e.slot>nt[_e.kind]&&(nt[_e.kind]=_e.slot),_e.beacon>k&&(k=_e.beacon)}for(let te=0;te<Qi.length;te++)l[Qi[te]].mesh.count=nt[Qi[te]]+1;f.mesh.count=k+1}function Ht(){for(;m.length;)at(m.length-1);for(let k of Qi)l[k].clear(),l[k].commit();f.clear(),f.commit(),ft()}return ft(),{spawn:It,drop:Xe,update:ce,clear:Ht,list:m,removeNet:Ze,meshes:Qi.map(k=>l[k].mesh).concat([f.mesh]),dispose(){for(let k of Qi)l[k].dispose();f.dispose()}}}var Z_=["desert","ice","lava","jungle","ocean","crystal"];function Il(i){let t=(i>>16&255)/255,o=(i>>8&255)/255,l=(i&255)/255,s=Math.max(t,o,l),f=Math.min(t,o,l),c=(s+f)/2,r=0,m=0;if(s!==f){let n=s-f;m=c>.5?n/(2-s-f):n/(s+f),r=s===t?(o-l)/n+(o<l?6:0):s===o?(l-t)/n+2:(t-o)/n+4,r/=6}return[r,m,c]}function Dl(i,t,o){if(t===0)return[o,o,o];let l=o<.5?o*(1+t):o+t-o*t,s=2*o-l,f=c=>(c=(c%1+1)%1,c<1/6?s+(l-s)*6*c:c<.5?l:c<2/3?s+(l-s)*(2/3-c)*6:s);return[f(i+1/3),f(i),f(i-1/3)]}function h0(i,t,o,l){let s=Math.max(i,t,o,1e-6),f=s>1?s:1,c=Math.round(Math.min(1,i/f)*255)<<16|Math.round(Math.min(1,t/f)*255)<<8|Math.round(Math.min(1,o/f)*255),[r,m,n]=Il(c),_=Dl(r+(l.hue||0)/360,Math.min(1,m*(l.sat??1)),Math.min(1,n*(l.light??1)));return[_[0]*f,_[1]*f,_[2]*f]}function Ll(i,t){let[o,l,s]=Il(i),f=Dl(o+(t.hue||0)/360,Math.min(1,l*(t.sat??1)),Math.min(1,s*(t.light??1)));return Math.round(f[0]*255)<<16|Math.round(f[1]*255)<<8|Math.round(f[2]*255)}var m0={skyTop:1,skyHorizon:1,fogColor:1,ambientSky:1,ambientGround:1,wall:1,slope:1,slope2:1,crater:1,lake:1,shore:1,glow:1,glow2:1,color:1,under:1,desert:1,rock:1,sandbags:1,concrete:1,foliage:1,accent:1},g0={height:1,stops:1,ocean:1,land:1,moon:1},_0={props:1,terrain:1,hazard:1};function ps(i,t){if(Array.isArray(i))return i.map(l=>ps(l,t));if(!i||typeof i!="object")return i;let o={};for(let l in i){let s=i[l];_0[l]?o[l]=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):s:m0[l]&&typeof s=="number"?o[l]=Ll(s,t):g0[l]&&Array.isArray(s)?o[l]=s.map(([f,c])=>[f,typeof c=="number"?Ll(c,t):c]):(l==="c"||l==="emissive")&&Array.isArray(s)&&s.length===3?o[l]=h0(s[0],s[1],s[2],t):o[l]=ps(s,t)}return o}function Q_(i,t,o){let l=fo[i]||fo.desert,s=t||{},c=!s.hue&&(s.sat??1)===1&&(s.light??1)===1?JSON.parse(JSON.stringify(l)):ps(l,s);if(c.sunColor=l.sunColor,c.id=l.id,o)for(let r in o)o[r]!=null&&(c[r]=o[r]);return c}var fo={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:1/420,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:1/400,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:1/400,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:1/380,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:1/360,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:1/420,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var Mr=Math.PI/180,vi={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},hs=.13,Nl=.6,Ul=.3,v0=6,E0=2.4,Ol=1.9,ta=4,x0=1.7,M0=.7,Fl=40,S0=10,Hl=9,T0=3,b0=.1,R0=3.2,A0=2,y0=24,Bl=1.1,w0=75,Gl=27,C0=.45,P0=.05,L0=.2,I0=1,D0=.4,N0=900,kl=700,Vl=900,U0=1050,zl=.6,O0=Math.cos(4*Mr),Wl=Math.cos(6*Mr),Xl=Math.cos(18*Mr),F0=Math.cos(25*Mr),H0=Math.cos(9*Mr),ms=320,ql=5*Mr,B0=.3,Yl=new re(-2,-.08,-1.95),Kl=new re(2,-.08,-1.95),La=new re(0,-.42,-3.05),G0=new re(-1.3,-.55,-.5),k0=new re(1.3,-.55,-.5),jl=new Je(.35,2.4,3.2),V0=new Je(1.1,1.7,4.4),gs=new Je(.37,.89,1),Zl=new Je(3,1.5,.5),z0=new Je(1.6,2.2,2.6),W0=new Je(2.4,2.6,3.2),X0=new Je(.6,.65,.75);function er(i,t,o,l){let s=i.index?i.toNonIndexed():i;for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return s.setAttribute("color",new Ri(c,3)),s}function Ql(i,t,o,l){let s=i.attributes.position,f=i.attributes.color;for(let c=0;c<s.count;c++){let r=Math.pow(1-kt((s.getZ(c)-t)/(o-t),0,1),l);f.setXYZ(c,f.getX(c)*r,f.getY(c)*r,f.getZ(c)*r)}return i}var On=(i,t,o,l)=>(i.translate(t,o,l),i),Ho=i=>(i.rotateX(Math.PI/2),i),$i=(i,t,o)=>new Ki(i,t,o);function $l(i){let t=new mr;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function q0(i,t,o,l,s,f,c,r){let m=new re(i,t,o),n=new re(l,s,f),_=new re().subVectors(n,m),x=$i(c,r,_.length());return x.applyQuaternion(new Nn().setFromUnitVectors(new re(0,0,1),_.normalize())),On(x,(i+l)/2,(t+s)/2,(o+f)/2)}function Y0(){let i=[],t=[],o=[],l=(ce,nt)=>i.push(er(ce,nt[0],nt[1],nt[2])),s=(ce,nt)=>t.push(er(ce,nt[0],nt[1],nt[2])),f=[.8,.82,.88],c=[.6,.63,.7],r=[.2,.22,.26],m=[.14,.15,.18],n=[.12,.52,.7],_=[.95,.42,.12],x=[.85,.86,.9],y=[.35,2,2.8],a=[.3,1.5,2.1],L=[1.2,2.6,3.2],le=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],X=new Vr(le.map(ce=>new lo(ce[0],ce[1])),10);X.rotateX(-Math.PI/2),X.scale(1,.72,1),l(X,f),l(On($i(.34,.26,2.3),0,.5,1.15),c),l(On($i(.5,.16,.8),0,-.4,-1.1),r),l(On(Ho(new Cn(.06,.06,.8,6)),0,-.42,-2.6),m),l(On($i(.05,.4,.05),0,.82,1.7),r);for(let ce of[-1,1]){let nt=new kr($l([ce*.55,-.5,ce*3.75,1.25,ce*3.95,1.95,ce*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});nt.rotateX(Math.PI/2),nt.translate(0,-.06,0),l(nt,c),l(On($i(.9,.04,.42),ce*3.2,0,1.62),n),s(q0(ce*.62,0,-.53,ce*3.74,0,1.2,.07,.05),y),l(On(Ho(new Cn(.46,.5,2.7,12)),ce*.98,-.1,1.6),c),l(On(Ho(new Cn(.53,.53,.2,12)),ce*.98,-.1,.22),r),l(On(Ho(new Cn(.41,.47,.42,12)),ce*.98,-.1,3.13),r),s(On(new Bn(.42,.045,5,14),ce*.98,-.1,3.35),y),l(On(Ho(new Cn(.17,.2,1.4,8)),ce*2,-.08,.35),r),l(On(Ho(new Cn(.06,.07,1.5,6)),ce*2,-.08,-1.05),m),s(On(Ho(new Cn(.085,.085,.12,6)),ce*2,-.08,-1.82),L);let ft=new kr($l([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});ft.translate(0,0,-.04),ft.rotateY(-Math.PI/2),ft.rotateZ(-ce*.3),ft.translate(ce*.98,.3,1.45),l(ft,n),s(On($i(.07,.05,.42),ce*1.32,1.42,2.72),y);let Ht=$i(.95,.05,.42);Ht.rotateY(ce*.35),Ht.translate(ce*.62,-.02,-1.7),l(Ht,c),l(On($i(.08,.22,.7),ce*1.3,-.28,-.1),r),l(On(Ho(new Cn(.11,.11,1.3,8)),ce*1.3,-.5,-.2),x);let k=new ji(.11,.3,8);k.rotateX(-Math.PI/2),k.translate(ce*1.3,-.5,-1),l(k,_),l(On($i(.16,.12,.85),ce*3.88,-.12,1.6),r),o.push(er(On(new Ii(.13,0),ce*3.9,-.06,1.15),ce<0?3:.3,ce<0?.25:3,ce<0?.2:.55)),s(On($i(.04,.05,2.2),ce*.78,.02,.2),a),s(On($i(.035,.035,2),ce*.54,.36,-.95),a)}s(On($i(.06,.035,1.9),0,.64,1.15),a),o.push(er(On(new Ii(.1,0),0,.7,2.3),2.6,2.6,2.6));let ue=new Wr({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),$=new Wr({color:729650,metalness:.9,roughness:.1,emissive:new Je(.03,.2,.3)}),U=new Yi({vertexColors:!0}),be=new Yi({vertexColors:!0}),Ce=new Yi({vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,side:bi,fog:!1}),Be=new to(.5,14,7,0,Math.PI*2,0,Math.PI/2);Be.scale(1.12,.95,2.5),Be.translate(0,.33,-.95);let at=new ji(.38,1,12,1,!0);at.rotateX(Math.PI/2),at.translate(0,0,.5);let ot=new ji(.2,.7,10,1,!0);ot.rotateX(Math.PI/2),ot.translate(0,0,.35);let It=new ga(.37,14),Xe=bn([Ql(er(at,.45,1.8,2.8),0,1,1.3),Ql(er(ot,1.6,2.5,3.2),0,.7,1),er(It,1.1,2,2.8)]),Wt=new Ji,yt=[new wn(bn(i),ue),new wn(Be,$),new wn(bn(t),U),new wn(bn(o),be)];for(let ce of yt)Wt.add(ce);let Xt=[];for(let ce of[-1,1]){let nt=new wn(Xe,Ce);nt.position.set(ce*.98,-.1,3.35),nt.renderOrder=2,Wt.add(nt),Xt.push(nt)}let Ze=0;return Wt.traverse(ce=>{ce.isMesh&&(Ze+=(ce.geometry.index?ce.geometry.index.count:ce.geometry.attributes.position.count)/3)}),{group:Wt,engines:Xt,hullMat:ue,engineMat:Ce,navMat:be,tris:Ze}}function iv(i){let t=Y0(),o=new Ji;o.name="player";let l=new Ji;l.name="player-visual",l.add(t.group),o.add(l),o.userData.engines=t.engines,o.userData.visual=l,o.userData.bank=0,o.userData.triangles=t.tris,i.scene&&i.scene.add(o);let s=o.position,f=o.quaternion,c=new re,r={},m={},n=null,_=i,x=0,y=0,a=0,L=0,le=0,X=0,ue=!1,$=0,U=0,be=0,Ce=0,Be=0,at=0,ot=0,It=0,Xe=0,Wt=0,yt=0,Xt=0,Ze=1,ce=0,nt=0,ft=0,Ht=0,k=0,te=0,_e=0,P=0,Le=0,oe=0,Mt=!0,Ke=!1,Ye=new re,Ge=new re,Re=new re,Kt=new re,Qe=new re,wt=new re,rt=new re,Et=new re,bt=new re,Y=new re,de=new re,Oe=new re,ae=new re,Ve=new re,ke=new re,M=new re,S=new Nn,w=new Nn,I=new qi,G=new Fi,z=new re,Pe=new re(0,1,0),Ie=new re(0,0,1),Ct={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},xe={speed:450,damage:10,life:1.7,color:jl,size:1,homing:0,target:null},De={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},St=[];for(let A=0;A<8;A++)St.push({amount:0,dir:new re,shieldOnly:!1,source:null});let Bt=0,E={object:o,position:s,velocity:c,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new re,stats:r,upgrades:m,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,pw:{laser:0,aegis:0,net:0,nets:0,infinity:0,overdrive:0,damage:0,storm:0,nano:0,netted:0},forward(A){return(A||new re).set(0,0,-1).applyQuaternion(f)},up(A){return(A||new re).set(0,1,0).applyQuaternion(f)},right(A){return(A||new re).set(1,0,0).applyQuaternion(f)},update:pe,setMode:V,placeAt:Me,damage:In,applyPickup:Qn,applyUpgrade:zn,setVisible:ut,reset:dt,setGear:Ei,gearName:"",throttleMode:!1,throttle:.5,parked:!1};function jt(A){let D=_.audio;D&&D.play&&D.play(A)}let Gt=A=>m[A]|0,an={};function Yn(){let A=Gt("engine"),D=Gt("plasma"),C=Gt("regen"),b=Gt("missiles"),we=n||an,K=Ae=>+we[Ae]||0;r.cruise=vi.cruise*(1+.07*A)*Math.max(.5,1+K("cruise")),r.boostSpeed=vi.boostSpeed*(1+.08*A)*Math.max(.5,1+K("boost")),r.brakeSpeed=vi.brakeSpeed,r.turnRate=vi.turnRate*(1+.06*A)*Math.max(.5,1+K("turn")),r.boostDrain=vi.boostDrain*(1-.15*A)*Math.max(.1,1-K("drain")),r.energyRegen=hs*Math.max(.3,1+K("eregen")),r.infBoost=K("infboost")>0,r.fireRate=vi.fireRate*(1+.2*Gt("rapid"))*Math.max(.25,1+K("rof")),r.plasma=D,r.damage=vi.damage*(1+.15*Gt("power"))*(1+.35*D)*Math.max(.25,1+K("dmg")),r.boltSpeed=vi.boltSpeed*Math.max(.5,1+K("bspd")),r.boltSize=1+.3*D+K("bsize"),r.boltLife=vi.boltLife*Math.max(.5,1+K("blife")),r.spread=Gt("spread")+Math.round(K("spread")),r.twin=Math.max(Gt("twin"),Math.round(K("twin"))),r.homing=Math.min(1,.15*Gt("homing")+K("homing")),r.maxHull=Math.max(30,vi.maxHull+25*Gt("hull")+K("hull")),r.maxShield=Math.max(10,vi.maxShield+25*Gt("shield")+K("shield")),r.shieldRegen=vi.shieldRegen*(1+.4*C)*Math.max(.2,1+K("sregen")),r.shieldRegenDelay=Math.max(.4,vi.shieldRegenDelay-.6*C-K("sdelay")),r.maxMissiles=Math.max(1,vi.maxMissiles+2*b+Math.round(K("mis"))),r.missileDamage=vi.missileDamage*(1+.25*b)*Math.max(.3,1+K("misdmg")),r.missileSpeedK=Math.max(.5,1+K("misspd")),r.missileSplash=16*Math.max(.3,1+K("missplash")),r.magnetRadius=vi.magnetRadius+25*Gt("magnet")+K("magnet"),r.armor=Math.min(.6,.1*Gt("armor")+K("armor")),r.lockTime=zl*Math.max(.25,1-K("lock")-K("mislock")),r.hullRegen=K("regen"),r.jumpK=1+K("jump"),r.hoverK=Math.max(.5,1+K("hover")),r.hazardResist=kt(K("hazard"),0,1),r.boltColor=_&&_.gear&&_.gear.boltColor?_.gear.boltColor:null,E.maxHull=r.maxHull,E.maxShield=r.maxShield,E.maxMissiles=r.maxMissiles}function Ei(A){let D=E.maxHull>0?E.hull/E.maxHull:1,C=E.maxShield>0?E.shield/E.maxShield:1,b=E.maxMissiles>0?E.missiles/E.maxMissiles:1;n=A&&Object.keys(A).length?A:null,Yn(),E.alive&&(E.hull=Math.max(1,Math.round(E.maxHull*D)),E.shield=Math.round(E.maxShield*C),E.missiles=Math.round(E.maxMissiles*b)),ii()}function ii(){if(E.gearName){E.weaponName=E.gearName;return}let A=Gt("twin"),D=Gt("plasma")>0?"PLASMA":"BLASTER";A>=2?D="TRI "+D:A===1&&(D="TWIN "+D),Gt("spread")>0&&(D+=" + SPREAD"),Gt("homing")>0&&(D="SEEKER "+D),E.weaponName=D}function zn(A){let D=xr[A];if(!D)return!1;let C=m[A]|0;if(C>=D.maxLevel)return!1;m[A]=C+1;let b=E.maxHull,we=E.maxShield,K=E.maxMissiles;return Yn(),E.hull=Math.min(E.maxHull,E.hull+(E.maxHull-b)+(A==="hull"?25:0)),E.shield=A==="shield"?E.maxShield:Math.min(E.maxShield,E.shield+(E.maxShield-we)),E.missiles=A==="missiles"?E.maxMissiles:Math.min(E.maxMissiles,E.missiles+(E.maxMissiles-K)),E.lastUpgrade=A,ii(),!0}function Qn(A){switch(A){case"repair":{let D=Math.max(0,Math.min(E.maxHull-E.hull,Math.max(30,E.maxHull*.35)));return E.hull+=D,D}case"shield":{let D=Math.max(0,E.maxShield-E.shield);return E.shield=E.maxShield,It=0,D}case"missiles":{let D=Math.max(0,Math.min(E.maxMissiles-E.missiles,4));return E.missiles+=D,D}case"energy":return E.energy=1,ue=!1,1;case"upgrade":{let D=Cl(_.rng,m,1);return D.length&&zn(D[0])?D[0]:(E.hull=E.maxHull,E.shield=E.maxShield,E.missiles=E.maxMissiles,null)}default:return 0}}function In(A,D,C){if(!E.alive||!(A>0))return 0;let b=C==="hazard";if(!b&&E.invuln>0)return 0;if(E.pw.aegis>0)return!b&&_.fx&&_.fx.shieldHit&&(D&&typeof D.x=="number"?ae.subVectors(D,s):ae.set(0,0,-1).applyQuaternion(f),ae.normalize(),Ve.copy(s).addScaledVector(ae,E.radius*2.2),_.fx.shieldHit(Ve,ae)),0;if(_.gear&&(A=_.gear.onPlayerDamage(A,C,D),!(A>0)))return 0;b&&r.hazardResist>0&&(A*=1-r.hazardResist),A*=1-(r.armor||0),D&&typeof D.x=="number"?ae.set(D.x-s.x,D.y-s.y,D.z-s.z):C&&C.position?ae.subVectors(C.position,s):b?ae.set(0,-1,0):ae.set(0,0,-1).applyQuaternion(f),ae.lengthSq()<1e-8&&ae.set(0,0,-1).applyQuaternion(f),ae.normalize();let we=Math.min(Math.max(0,E.shield),A);E.shield-=we;let K=A-we;E.hull-=K,It=r.shieldRegenDelay;let Ae=K<=1e-6;b||(E.invuln=Ae?P0:L0);let tt=_.fx;Ve.copy(s).addScaledVector(ae,E.radius*1.15),tt&&(we>0&&tt.shieldHit&&tt.shieldHit(Ve,ae),K>0&&tt.sparks&&tt.sparks(Ve,ae,Zl,10)),K>0&&(oe=1),(!b||yt<=0)&&(jt(Ae?"shieldHit":"hit"),b&&(yt=.8));let je=St[Bt=Bt+1&7];if(je.amount=A,je.dir.copy(ae),je.shieldOnly=Ae,je.source=C||null,_.events&&_.events.emit("playerHit",je),E.hull<=0&&_.gear){let Ut=_.gear.tryPhoenix();if(Ut>0)return E.hull=Math.max(1,E.maxHull*Ut),E.shield=E.maxShield,E.invuln=2,A}return E.hull<=0?Rn():E.hull<E.maxHull*.25&&ce<=0&&(jt("alarm"),ce=5),A}function Rn(){if(!E.alive)return;E.alive=!1,E.hull=0,E.boosting=!1,ne(),E.aimTarget=null;let A=_.fx;A&&(A.explosion&&A.explosion(s,3.2,W0),A.debris&&A.debris(s,26,X0),A.shockwave&&A.shockwave(s,2.4,gs)),jt("explosionL"),o.visible=!1,_.events&&_.events.emit("playerDied",{position:s.clone()})}function En(A,D,C){let b=r,we=E.pw.infinity>0||b.infBoost;if(E.pw.netted>0&&(C*=.3),E.mode==="hover"&&(C*=b.hoverK||1),E.throttleMode)return Se(A,D,C,we);E.boosting=!!D.boost&&(we||!ue&&E.energy>0),E.boosting?(we?(E.energy=1,ue=!1):(E.energy-=b.boostDrain*A,E.energy<=0&&(E.energy=0,ue=!0)),$=0):($+=A,$>Nl&&(E.energy=Math.min(1,E.energy+(b.energyRegen||hs)*A)),ue&&E.energy>=Ul&&(ue=!1));let K=(E.boosting?b.boostSpeed*(we?1.22:1):D.brake?b.brakeSpeed:b.cruise)*C;X=Hi(X,K,K>X?E.boosting?2.2:1.3:2.6,A)}let $n=0,W=!1;function Se(A,D,C,b){let we=r;if(D.boost&&(E.throttle=Math.min(1,E.throttle+A*.75)),D.brake){let Ae=E.throttle;E.throttle=Math.max(W?0:-.3,E.throttle-A*1.1),Ae>0&&E.throttle<=0&&(E.throttle=0,W=!0)}else W=!1;E.parked&&(E.throttle=0),$n=D.boost&&E.throttle>=1?$n+A:0,E.boosting=$n>.35&&(b||!ue&&E.energy>0),E.boosting?(b?(E.energy=1,ue=!1):(E.energy-=we.boostDrain*A,E.energy<=0&&(E.energy=0,ue=!0)),$=0):($+=A,$>Nl&&(E.energy=Math.min(1,E.energy+(we.energyRegen||hs)*A)),ue&&E.energy>=Ul&&(ue=!1));let K=(E.boosting?we.boostSpeed*(b?1.22:1):E.throttle*we.cruise)*C;X=Hi(X,K,Math.abs(K)>Math.abs(X)?E.boosting?2.2:1.1:1.6,A),Math.abs(K)<.01&&Math.abs(X)<.4&&(X=0)}function st(A,D){let C=r;En(A,D,1),Ye.set(0,0,-1).applyQuaternion(f),Ge.set(0,1,0).applyQuaternion(f),Re.set(1,0,0).applyQuaternion(f);let b=C.turnRate*(E.boosting?.82:D.brake?1.2:1),we=kt(D.steerY||0,-1,1)*b,K=-kt(D.steerX||0,-1,1)*b;E.boundaryWarning=0;let Ae=_.world;if(Ae&&Ae.bounds&&Ae.bounds.radius>0){let Tt=Ae.bounds.center||z,it=Ae.bounds.radius;Qe.subVectors(Tt,s);let lt=Qe.length();if(E.boundaryWarning=as(it*.9,it,lt),lt>it){let pt=kt((lt-it)/180,.15,1);Qe.multiplyScalar(1/lt);let Pt=Qe.dot(Re),ht=Qe.dot(Ge),Zt=Qe.dot(Ye),_n=Math.atan2(-Pt,Zt),un=Math.atan2(ht,Math.sqrt(Pt*Pt+Zt*Zt));K=K*(1-.75*pt)+kt(_n*1.6,-1,1)*b*pt,we=we*(1-.75*pt)+kt(un*1.6,-1,1)*b*pt}}x=Hi(x,we,10,A),y=Hi(y,K,10,A);let tt=Math.sqrt(Math.max(0,1-Ye.y*Ye.y)),je=Math.atan2(Re.y,Ge.y);a=Hi(a,kt(-E0*je,-Ol,Ol)*tt,6,A),I.set(x*A,y*A,a*A,"YXZ"),f.multiply(S.setFromEuler(I)).normalize(),Ye.set(0,0,-1).applyQuaternion(f);let Ut=1-Math.exp(-v0*A);c.x+=(Ye.x*X-c.x)*Ut,c.y+=(Ye.y*X-c.y)*Ut,c.z+=(Ye.z*X-c.z)*Ut,s.addScaledVector(c,A);let mt=Ae&&Ae.planet;E.altitude=mt&&mt.position?Math.max(0,s.distanceTo(mt.position)-(mt.radius||0)):0}function _t(A,D){let C=r,b=_.world;En(A,D,Ze);let we=C.turnRate*(E.boosting?.85:1),K=-kt(D.steerX||0,-1,1)*we;if(E.boundaryWarning=0,b&&b.bounds&&b.bounds.radius>0){let Wn=b.bounds.center||z,ho=b.bounds.radius,mo=Wn.x-s.x,yo=Wn.z-s.z,ki=Math.sqrt(mo*mo+yo*yo);if(E.boundaryWarning=as(ho*.9,ho,ki),ki>ho){let Vi=kt((ki-ho)/120,.15,1),go=ss(Math.atan2(-mo,-yo)-L);K=K*(1-.75*Vi)+kt(go*1.6,-1,1)*we*Vi}}y=Hi(y,K,9,A),L=ss(L+y*A),le=Hi(le,kt(D.steerY||0,-1,1)*M0,4.5,A),x=0,a=0,I.set(le,L,0,"YXZ"),f.setFromEuler(I);let Ae=-1/0,tt=-1/0;b&&b.heightAt&&(Ae=b.heightAt(s.x,s.z),tt=b.heightAt(s.x+c.x*.25,s.z+c.z*.25),Number.isFinite(Ae)||(Ae=-1/0),Number.isFinite(tt)||(tt=Ae));let je=Math.max(Ae,tt),Ut=Number.isFinite(Ae)&&Number.isFinite(tt)?kt((tt-Ae)/.25,-80,80):0,mt=!1;Ke=!1;let Tt=b?b.hazardLevel:null;if(Tt!=null&&Number.isFinite(Tt)&&je<Tt&&(Ke=!0,je=Tt,Ut=0,b.hazardAt)){ke.set(s.x,Tt-.5,s.z);let Wn=b.hazardAt(ke);mt=!!(Wn&&Wn.damagePerSec>0)}let it=mt?x0:ta,lt=s.y-je,pt=Math.cos(le),Pt=-Math.sin(L)*pt,ht=-Math.cos(L)*pt,Zt=1-Math.exp(-R0*ct(b)*A);if(c.x+=(Pt*X-c.x)*Zt,c.z+=(ht*X-c.z)*Zt,D.jump&&Ce<=0){c.y=Math.max(c.y,0)+y0*(C.jumpK||1),Ce=Bl,Be=.35,jt("jump");let Wn=_.fx;Wn&&Wn.shockwave&&Number.isFinite(je)&&lt<12&&(Kt.set(s.x,je+.3,s.z),Wn.shockwave(Kt,.45,gs))}let _n=-9;b&&b.gravityAt&&(b.gravityAt(s,bt),_n=bt.y),_n*=A0;let un=_n,Fn=c.y,oi=Fn-Ut,po=X*Math.sin(le),Xo=le>.06;if(Xo&&(un-=_n*Math.min(1,le/.3),po>Fn&&(un+=(po-Fn)*T0)),Be>0||Xo||lt>it+9||oi>4&&lt>it+.8)le<-.06&&Fn>po&&(un+=(po-Fn)*2.2),lt<it+3&&oi<0&&(un+=Fl*Math.max(0,it-lt)-Hl*1.2*oi);else{un-=_n;let Wn=it-lt;un+=(Wn>0?Fl:S0)*Wn-Hl*oi}if(un-=Fn*b0,c.y+=un*A,s.addScaledVector(c,A),Number.isFinite(je)){let Wn=je+(mt?-.4:.9);s.y<Wn&&(s.y=Wn,c.y<Ut&&(c.y=Math.max(0,Ut)))}E.altitude=Number.isFinite(je)?s.y-je:0,ft-=A,Ke&&!mt&&E.altitude<it+2.5&&X>35&&ft<=0&&_.fx&&_.fx.sparks&&(ft=.06,Kt.set(s.x,je+.15,s.z),_.fx.sparks(Kt,Pe,z0,3))}function ct(A){if(!A)return 1;if(typeof A.traction=="number")return A.traction;let D=A.envId&&fo[A.envId];return D&&typeof D.traction=="number"?D.traction:1}function Dt(A){if(!E.alive||E.mode!=="hover"||at>0||!A)return;let D=A.strength>0?A.strength:1,C=D<6?D*w0:D,b=0,we=1,K=0,Ae=A.dir;if(Ae&&(Ae.x||Ae.y||Ae.z)){let je=Math.sqrt(Ae.x*Ae.x+Ae.y*Ae.y+Ae.z*Ae.z);b=Ae.x/je,we=Ae.y/je,K=Ae.z/je}c.y<0&&(c.y=0),c.x+=b*C,c.y+=we*C,c.z+=K*C,Be=1.2,at=.6,jt("jumpPad");let tt=_.fx;tt&&tt.shockwave&&tt.shockwave(A.position||s,1.2,gs)}i.events&&i.events.on&&i.events.on("jumpPad",Dt);function cn(){let A=_.world;if(!(!A||!A.collideSphere))for(let D=0;D<3;D++){let C=A.collideSphere(s,E.radius,rt);if(!(C>0))break;rt.lengthSq()<1e-8&&(c.lengthSq()>1e-6?rt.copy(c).negate():rt.set(0,1,0)),rt.normalize(),s.addScaledVector(rt,Math.min(C,20)+.02);let b=c.dot(rt);if(b>=0)continue;let we=-b;if(!(E.mode==="hover"&&rt.y>.62)&&we>Gl){if(c.addScaledVector(rt,-b*(1+C0)),X*=.55,E.mode==="space"?(Re.set(1,0,0).applyQuaternion(f),Ge.set(0,1,0).applyQuaternion(f),y-=rt.dot(Re)*2.6,x+=rt.dot(Ge)*2.6):y-=(rt.x*Math.cos(L)-rt.z*Math.sin(L))*2.6,ot<=0&&(ot=.4,Et.copy(s).addScaledVector(rt,-E.radius),E.damage((we-Gl)*.55+3,Et,"collision"),_.fx&&_.fx.sparks&&_.fx.sparks(Et,rt,Zl,16),!E.alive))return}else c.addScaledVector(rt,-b)}}function N(A){Ze=1,E.hazard=null;let D=_.world;if(!D||!D.hazardAt){Xe=0;return}ke.copy(s),E.mode==="hover"&&(ke.y-=E.radius*.85);let C=D.hazardAt(ke);if(!C){Xe=0,Wt=0;return}E.hazard=C.type||"hazard",(C.slow>0||C.type==="water")&&(Ze=1-kt(C.slow>0?C.slow:.45,0,.9));let b=C.damagePerSec||0;if(b>0){if(Xe+=b*A,Wt-=A,Wt<=0){Wt=D0;let we=Xe;Xe=0,E.damage(we,null,"hazard")}Xt-=A,Xt<=0&&_.fx&&_.fx.smoke&&(Xt=.15,_.fx.smoke(s,.9))}}function Q(A,D,C){let b=A.radius||0,we=A.position.x-s.x,K=A.position.y-s.y,Ae=A.position.z-s.z,tt=we*we+K*K+Ae*Ae,je=C+b;if(tt>je*je)return!1;let Ut=we*Ye.x+K*Ye.y+Ae*Ye.z;if(Ut<=0)return!1;let mt=Ut*Math.sqrt(Math.max(0,1-D*D))/D+b*.75;return tt-Ut*Ut<=mt*mt}function ne(){E.lockTarget=null,E.locked=!1,E.lockProgress=0,te=0}function ie(A,D){nt-=A;let C=E.lockTarget;C&&(C.alive===!1||!C.position||!Q(C,E.locked?F0:Xl,E.locked?U0:Vl))&&(C=null),!C&&D&&(C=D.nearestInCone(s,Ye,Xl,Vl),C&&(C.alive===!1||!C.position)&&(C=null)),C!==E.lockTarget&&(E.lockTarget=C,E.locked=!1,te=0,C&&nt<=0&&(jt("lock"),nt=.3));let b=r.lockTime||zl;C&&!E.locked&&(te+=A,te>=b&&(E.locked=!0,jt("locked"))),E.lockProgress=C?E.locked?1:te/b:0}function ve(A,D,C){de.copy(C).applyQuaternion(w).add(s),Qe.subVectors(Y,de),Qe.lengthSq()<1e-6&&Qe.copy(Ye),Qe.normalize(),A.fireBolt("player",de,Qe,xe),D&&D.muzzle&&D.muzzle(de,Qe,xe.color,c)}function He(A,D,C){let b=r,we=_.fx;w.copy(f).multiply(l.quaternion),xe.speed=C,xe.life=b.boltLife,xe.size=b.boltSize,xe.homing=b.homing,xe.target=b.homing>0?D||(E.locked?E.lockTarget:null):null,xe.color=b.boltColor||(b.plasma>0?V0:jl);let K=E.pw.damage>0?2:1;if(xe.damage=b.damage*K*(b.twin>=2?.75:b.twin===1?.8:1),b.twin>=1?(ve(A,we,Yl),ve(A,we,Kl),b.twin>=2&&ve(A,we,La)):(Ht^=1,ve(A,we,Ht?Kl:Yl)),b.spread>0){xe.damage=b.damage*.55*K,xe.life=b.boltLife*.65,xe.size=b.boltSize*.85,xe.homing=0,xe.target=null,de.copy(La).applyQuaternion(w).add(s),Qe.subVectors(Y,de).normalize(),Oe.set(0,1,0).applyQuaternion(w);for(let Ae=1;Ae<=b.spread;Ae++)Kt.copy(Qe).applyAxisAngle(Oe,Ae*ql),A.fireBolt("player",de,Kt,xe),Kt.copy(Qe).applyAxisAngle(Oe,-Ae*ql),A.fireBolt("player",de,Kt,xe)}U+=1/(b.fireRate*(E.pw.overdrive>0?2:1)),jt("laser")}function F(A){let D=E.pw,C=_.powers,b=E.locked&&E.lockTarget&&E.lockTarget.alive!==!1?E.lockTarget:null;if(w.copy(f).multiply(l.quaternion),D.nets>0&&C&&C.launchNet){be=.6,de.copy(La).applyQuaternion(w).add(s),C.launchNet(de,Ye,b||E.aimTarget,Math.max(60,X)),--D.nets<=0&&(D.net=0);return}let we=D.storm>0;if(be=we?.13:B0,!we&&E.missiles<=0||!A||!A.fireMissile){jt("click");return}k^=1,de.copy(k?k0:G0).applyQuaternion(w).add(s);let K=r.missileSpeedK||1;De.speed=(Math.max(60,X)+45)*K,De.maxSpeed=330*K,De.turnRate=3.3*(.5+.5*K),De.splash=r.missileSplash||16,De.damage=r.missileDamage*(D.damage>0?2:1),A.fireMissile("player",de,Ye,b||(we?E.aimTarget:null),De),we||E.missiles--}function O(A,D){U-=A,be-=A,U<-A&&(U=-A),Ye.set(0,0,-1).applyQuaternion(f);let C=_.enemies,b=_.weapons,we=!!(C&&C.nearestInCone);ie(A,we?C:null);let K=we?C.nearestInCone(s,Ye,O0,N0):null;K&&(K.alive===!1||!K.position)&&(K=null);let Ae=r.boltSpeed+Math.max(0,c.dot(Ye)),tt=!1;if(K){Ta(s,K.position,K.velocity||z,Ae,Y),Qe.subVectors(Y,s);let mt=Qe.length();tt=mt>1&&Qe.dot(Ye)>=mt*H0}tt||(K=null,Y.copy(s).addScaledVector(Ye,ms)),E.aimTarget=K,E.aimPoint.copy(Y);let je=!!D.fire;if(!je&&we&&U<=0&&_.settings&&_.settings.autoFire){let mt=K&&Q(K,Wl,kl)?K:C.nearestInCone(s,Ye,Wl,kl);je=!!(mt&&mt.alive!==!1)}let Ut=_.powers;E.pw.laser>0&&Ut&&Ut.laser?je?(w.copy(f).multiply(l.quaternion),de.copy(La).applyQuaternion(w).add(s),Qe.subVectors(Y,de),Qe.lengthSq()<1e-6&&Qe.copy(Ye),Qe.normalize(),Ut.laser(A,de,Qe,E.pw.damage>0?2:1)):Ut.laser(A,null):je&&U<=0&&b&&b.fireBolt&&He(b,K,Ae),D.missile&&be<=0&&F(b)}function J(A){let D=r,C=D.turnRate||1,b=kt(X/D.boostSpeed,0,1),we=.93+.07*Math.sin(Le*53)*Math.sin(Le*37),K=(.55+b*.7+(E.boosting?.55:0))*we;E.boosting?t.engineMat.color.setRGB(K*1.3,K*1.1,K*.95):t.engineMat.color.setRGB(K,K,K);let Ae=_.fx;if(Ae&&Ae.engineGlow)Ae.engineGlow(o,.35+b*.75+(E.boosting?.6:0));else{let mt=(.5+b*1.1+(E.boosting?.9:0))*we;t.engines[0].scale.set(1,1,mt),t.engines[1].scale.set(1,1,mt)}let tt,je=0;if(E.mode==="hover"){let mt=Math.cos(L),Tt=-Math.sin(L),it=c.x*mt+c.z*Tt;tt=kt(y/C,-1.2,1.2)*.62-kt(it/45,-.3,.3);let lt=_.world;if(lt&&lt.groundNormalAt&&!Ke&&E.altitude<ta+7){lt.groundNormalAt(s.x,s.z,wt);let pt=1-kt((E.altitude-ta)/7,0,1),Pt=Math.max(.25,wt.y),ht=-Math.sin(L),Zt=-Math.cos(L);je=Math.atan(-(wt.x*ht+wt.z*Zt)/Pt)*.75*pt,tt+=Math.atan(-(wt.x*mt+wt.z*Tt)/Pt)*.75*pt}}else tt=kt(y/C,-1.2,1.2)*.75,je=kt(x/C,-1,1)*.07;_e=Hi(_e,tt,7,A),P=Hi(P,je,6,A),l.rotation.set(P,0,_e),o.userData.bank=_e,E.bank=_e;let Ut=Le%1.4;t.navMat.color.setScalar(Ut<.09||Ut>.2&&Ut<.27?2.2:.45),oe>0&&(oe=Math.max(0,oe-A*5),t.hullMat.emissive.setRGB(oe*1.6,oe*.2,oe*.12))}function pe(A,D,C){if(C&&(_=C),!(A>0))return;A>.05&&(A=.05);let b=D||Ct;if(Le+=A,!E.alive){E.boosting=!1;return}E.invuln>0&&(E.invuln=Math.max(0,E.invuln-A));let we=E.pw;for(let K in we)K!=="nets"&&we[K]>0&&(we[K]=Math.max(0,we[K]-A));if(we.net<=0&&(we.nets=0),we.nano>0&&!_.netAuthority&&E.hull<E.maxHull&&(E.hull=Math.min(E.maxHull,E.hull+9*A)),r.hullRegen>0&&!_.netAuthority&&E.hull<E.maxHull&&(E.hull=Math.min(E.maxHull,E.hull+r.hullRegen*A)),Ce-=A,Be-=A,at-=A,ot-=A,ce-=A,yt-=A,E.jumpReady=Ce<=0?1:1-Ce/Bl,E.parked){c.set(0,0,0),X=0,E.speed=0,E.boosting=!1,E.throttle01=0,ne(),E.aimTarget=null,J(A);return}E.mode==="hover"?_t(A,b):st(A,b),cn(),E.alive&&(N(A),E.alive&&(It-=A,It<=0&&E.shield<E.maxShield&&(E.shield=Math.min(E.maxShield,E.shield+r.shieldRegen*A)),O(A,b),J(A),E.speed=c.length(),E.throttle01=kt(X/r.boostSpeed,0,1)))}function Ee(){x=y=a=0,_e=P=0,l.rotation.set(0,0,0),o.userData.bank=0,E.bank=0,Be=0,Ce=0,at=0,ot=0,Xe=0,Wt=0,Ze=1,Ke=!1}function V(A){let D=A==="hover"?"hover":"space";M.set(0,0,-1).applyQuaternion(f),E.mode=D,D==="hover"&&(L=Math.atan2(-M.x,-M.z),le=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I)),x=y=a=0,Be=0}function Me(A,D){if(A&&s.set(A.x,A.y,A.z),D&&(D.x||D.y||D.z)?M.set(D.x,D.y,D.z).normalize():M.set(0,0,-1).applyQuaternion(f),X=E.throttleMode?r.cruise*Math.max(0,E.throttle):r.cruise*.5,E.mode==="hover"){L=Math.atan2(-M.x,-M.z),le=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I),c.set(-Math.sin(L)*X,0,-Math.cos(L)*X);let C=_.world;if(C&&C.heightAt){let b=C.heightAt(s.x,s.z);C.hazardLevel!=null&&Number.isFinite(C.hazardLevel)&&b<C.hazardLevel&&(b=C.hazardLevel),Number.isFinite(b)&&(s.y<b+ta&&(s.y=b+ta),E.altitude=s.y-b)}}else G.lookAt(z,M,Math.abs(M.y)>.99?Ie:Pe),f.setFromRotationMatrix(G),c.copy(M).multiplyScalar(X);Ee(),ne(),E.aimTarget=null,E.invuln=I0,E.speed=X,E.throttle01=kt(X/r.boostSpeed,0,1),Ye.set(0,0,-1).applyQuaternion(f),E.aimPoint.copy(s).addScaledVector(Ye,ms),o.updateMatrixWorld(!0)}function ut(A){Mt=!!A,o.visible=Mt&&E.alive}function dt(){for(let A in m)delete m[A];for(let A in E.pw)E.pw[A]=0;Yn(),E.hull=E.maxHull,E.shield=E.maxShield,E.energy=1,E.missiles=E.maxMissiles,E.alive=!0,E.mode="space",E.boosting=!1,E.invuln=0,E.hazard=null,E.lastUpgrade=null,s.set(0,0,0),f.identity(),c.set(0,0,0),X=0,L=0,le=0,ue=!1,$=0,U=0,be=0,It=0,ce=0,nt=0,yt=0,Xt=0,ft=0,oe=0,t.hullMat.emissive.setRGB(0,0,0),Ee(),ne(),E.aimTarget=null,E.aimPoint.set(0,0,-ms),E.speed=0,E.throttle01=0,E.altitude=0,E.boundaryWarning=0,E.jumpReady=1,o.visible=Mt,ii()}return dt(),E}var tn=Math.PI*2,_s=new Fi,vs=new Fi,tr=new Nn,Es=new qi,Ia=new re,Da=new re,ro=new re,na=new Je,nn=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,o,l){return vs.compose(Ia.set(t[0],t[1],t[2]),tr.setFromEuler(Es.set(o[0],o[1],o[2])),Da.setScalar(l||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(vs):t.identity()}add(t,o={}){let l=t.index?t.toNonIndexed():t,s=o.s===void 0?1:o.s;typeof s=="number"?Da.set(s,s,s):Da.set(s[0],s[1],s[2]),o.q?tr.copy(o.q):o.r?tr.setFromEuler(Es.set(o.r[0],o.r[1],o.r[2])):tr.identity(),o.p?Ia.set(o.p[0],o.p[1],o.p[2]):Ia.set(0,0,0),_s.compose(Ia,tr,Da),this.hasBase&&_s.premultiply(vs),o.c&&o.c.isColor?na.copy(o.c):na.set(o.c===void 0?8947848:o.c);let f=l.attributes.position,c=f.count-f.count%3,r=o.j===void 0?.07:o.j,m=o.g||0;for(let n=0;n<c;n+=3){let _=1+(this.rng()-.5)*2*r;for(let x=0;x<3;x++)ro.fromBufferAttribute(f,n+x).applyMatrix4(_s),this.pos.push(ro.x,ro.y,ro.z),this.col.push(na.r*_,na.g*_,na.b*_),this.glow.push(m)}return l!==t&&l.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new Eo;return t.setAttribute("position",new eo(this.pos,3)),t.setAttribute("color",new eo(this.col,3)),t.setAttribute("glow",new eo(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},et=(i,t,o)=>new Ki(i,t,o),Ot=(i,t,o,l=8,s=!1)=>new Cn(i,t,o,l,1,s),Vn=(i,t=10,o=7)=>new to(i,t,o),Jl=(i,t=0)=>new Ii(i,t),di=(i,t,o=6,l=24,s=tn)=>new Bn(i,t,o,l,s),Bi=(i,t,o=6)=>new ji(i,t,o);function Tr(i,t=1,o={}){let l=Zi((i*9973^1540483477)>>>0),s=new Ii(1,t),f=s.attributes.position,c=l()*tn,r=l()*tn,m=l()*tn,n=l()*tn,_=o.sx||.85+l()*.4,x=o.sy||.68+l()*.36,y=o.sz||.85+l()*.4,a=o.amp===void 0?.2:o.amp,L=[],le=o.cuts===void 0?3:o.cuts;for(let ue=0;ue<le;ue++){let $=l()*2-1,U=l()*tn,be=Math.sqrt(1-$*$);L.push(be*Math.cos(U),$,be*Math.sin(U),.55+l()*.3)}let X=0;for(let ue=0;ue<f.count;ue++){let $=f.getX(ue),U=f.getY(ue),be=f.getZ(ue),Ce=1+a*Math.sin($*3.1+c)*Math.sin(U*2.7+r)*Math.sin(be*3.3+m)+a*.4*Math.sin($*7.3+U*5.1+be*6.2+n);$*=Ce,U*=Ce,be*=Ce;for(let at=0;at<L.length;at+=4){let ot=$*L[at]+U*L[at+1]+be*L[at+2]-L[at+3];ot>0&&($-=L[at]*ot*.9,U-=L[at+1]*ot*.9,be-=L[at+2]*ot*.9)}$*=_,U*=x,be*=y,f.setXYZ(ue,$,U,be);let Be=Math.sqrt($*$+U*U+be*be);Be>X&&(X=Be)}return s.scale(1/X,1/X,1/X),s}function ec(i={}){let t=new Qr({vertexColors:!0,flatShading:!0,roughness:i.roughness??.78,metalness:i.metalness??.15}),o=No("glow","float"),l=xa.x.mul(.23).add(xa.z.mul(.17)).add(xa.y.mul(.11)),s=$o(.6,mi(no.mul(i.blinkRate??3.2).add(l))),f=o.max(0).add(o.negate().max(0).mul(s));return t.emissiveNode=No("color","vec3").mul(f),t}function tc(i={}){let t=new Qr({vertexColors:!0,flatShading:!0,roughness:i.roughness??.94,metalness:i.metalness??.05});if(i.spin){let o=No("spin","vec4"),l=No("ctr","vec3"),s=no.mul(o.w),f=qr(s),c=mi(s),r=cl.sub(l),m=o.xyz;t.positionNode=l.add(r.mul(f)).add(sl(m,r).mul(c)).add(m.mul(xo(m,r)).mul(f.oneMinus()))}return t}function nc(i){let t=i.count,o=i.box,l=i.rng||Math.random,s=new Float32Array(t*4);for(let U=0;U<t*4;U++)s[U]=l();let f=Zr(new Do(s,4)),c=gn(new re),r=gn(new Je(i.color)),m=gn(i.opacity??1),n=i.flutter||0,_=f.w.mul(tn),x=va(f.xyz.add(c.div(o)).sub(rs.div(o))).sub(.5).mul(o),y=mn(mi(no.mul(1.3).add(_)),mi(no.mul(.9).add(_.mul(1.7))).mul(.5),qr(no.mul(1.1).add(_.mul(2.3)))).mul(n),a=new $r({transparent:!0,depthWrite:!1,blending:i.additive?Hn:Za});a.positionNode=rs.add(x).add(y),a.scaleNode=Tn(i.size).mul(f.w.mul(.8).add(.6));let L=Tn(1).sub(wi(.62,.98,x.length().div(o*.5))),le=co().sub(.5).length().mul(2),X=Tn(1).sub(wi(.15,1,le)),ue=r;i.twinkle&&(ue=r.mul(mi(no.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(i.twinkle).add(.3))),i.embers&&(ue=r.mul($o(1-i.embers,f.y).mul(3.2).add(.35))),a.colorNode=ue,a.opacityNode=X.mul(L).mul(m),a.fog=!!i.fog;let $=new Gr(a);return $.count=t,$.frustumCulled=!1,$.renderOrder=5,{object:$,uDrift:c,uColor:r,uOpacity:m,update(U,be,Ce,Be){c.value.x+=be*U,c.value.y+=Ce*U,c.value.z+=Be*U},dispose(){a.dispose()}}}var br=0,Rr=1,xs=2;function Ms(i,t,o,l,s,f,c,r,m,n,_,x,y){let a={position:new re,radius:0,type:i,r,ax:t,ay:o,az:l,bx:s,by:f,bz:c,nx:m,ny:n,nz:_,R:x||0,ref:y||null,active:!0,_hs:0};return i===Rr?(a.position.set((t+s)/2,(o+f)/2,(l+c)/2),a.radius=Math.hypot(s-t,f-o,c-l)/2+r):(a.position.set(t,o,l),a.radius=i===xs?x+r:r),a}var Ar=(i,t,o,l,s)=>Ms(br,i,t,o,i,t,o,l,0,1,0,0,s),K0=(i,t,o,l,s,f,c,r)=>Ms(Rr,i,t,o,l,s,f,c,0,1,0,0,r),Ss=(i,t,o,l,s,f,c,r,m)=>Ms(xs,i,t,o,i,t,o,r,l,s,f,c,m),kn={x:0,y:0,z:0};function Ua(i,t,o,l){if(i.type===br){kn.x=i.ax,kn.y=i.ay,kn.z=i.az;return}if(i.type===Rr){let y=i.bx-i.ax,a=i.by-i.ay,L=i.bz-i.az,le=y*y+a*a+L*L,X=le>0?((t-i.ax)*y+(o-i.ay)*a+(l-i.az)*L)/le:0;X=X<0?0:X>1?1:X,kn.x=i.ax+y*X,kn.y=i.ay+a*X,kn.z=i.az+L*X;return}let s=t-i.ax,f=o-i.ay,c=l-i.az,r=s*i.nx+f*i.ny+c*i.nz,m=s-i.nx*r,n=f-i.ny*r,_=c-i.nz*r,x=Math.sqrt(m*m+n*n+_*_);x<1e-6&&(Math.abs(i.nx)<.9?(m=0,n=-i.nz,_=i.ny):(m=i.nz,n=0,_=-i.nx),x=Math.sqrt(m*m+n*n+_*_)),kn.x=i.ax+m/x*i.R,kn.y=i.ay+n/x*i.R,kn.z=i.az+_/x*i.R}function Oa(i,t,o,l,s,f){Ua(i,t,o,l);let c=t-kn.x,r=o-kn.y,m=l-kn.z,n=c*c+r*r+m*m,_=i.r+s;if(n>=_*_)return 0;let x=Math.sqrt(n);return x>1e-6?f.set(c/x,r/x,m/x):f.set(0,1,0),_-x}function Ts(i,t,o,l,s,f,c,r,m){let n=-1;if(i.type===br)n=oa(t,o,l,s,f,c,i.ax,i.ay,i.az,i.r);else if(i.type===Rr)n=j0(t,o,l,s,f,c,i);else{let ue=oa(t,o,l,s,f,c,i.ax,i.ay,i.az,i.R+i.r);if(ue<0||ue>r)return-1;for(let $=0;$<48&&ue<=r;$++){let U=t+s*ue,be=o+f*ue,Ce=l+c*ue;Ua(i,U,be,Ce);let Be=Math.hypot(U-kn.x,be-kn.y,Ce-kn.z)-i.r;if(Be<.03){n=ue;break}ue+=Be}}if(n<0||n>r)return-1;let _=t+s*n,x=o+f*n,y=l+c*n;Ua(i,_,x,y);let a=_-kn.x,L=x-kn.y,le=y-kn.z,X=Math.sqrt(a*a+L*L+le*le);return X>1e-6?m.set(a/X,L/X,le/X):m.set(-s,-f,-c),n}function oa(i,t,o,l,s,f,c,r,m,n){let _=i-c,x=t-r,y=o-m,a=_*l+x*s+y*f,L=_*_+x*x+y*y-n*n;if(L<=0)return 0;let le=a*a-L;return le<0||a>0?-1:-a-Math.sqrt(le)}function j0(i,t,o,l,s,f,c){let r=c.bx-c.ax,m=c.by-c.ay,n=c.bz-c.az,_=i-c.ax,x=t-c.ay,y=o-c.az,a=r*r+m*m+n*n,L=r*l+m*s+n*f,le=r*_+m*x+n*y,X=l*_+s*x+f*y,ue=_*_+x*x+y*y,$=c.r;if(Ua(c,i,t,o),(i-kn.x)**2+(t-kn.y)**2+(o-kn.z)**2<=$*$)return 0;let U=a-L*L;if(U>1e-9){let Be=a*X-le*L,at=a*ue-le*le-$*$*a,ot=Be*Be-U*at;if(ot<0)return-1;let It=(-Be-Math.sqrt(ot))/U,Xe=le+It*L;if(Xe>0&&Xe<a)return It>=0?It:-1;let Wt=Xe<=0?c.ax:c.bx,yt=Xe<=0?c.ay:c.by,Xt=Xe<=0?c.az:c.bz;return oa(i,t,o,l,s,f,Wt,yt,Xt,$)}let be=oa(i,t,o,l,s,f,c.ax,c.ay,c.az,$),Ce=oa(i,t,o,l,s,f,c.bx,c.by,c.bz,$);return be<0?Ce:Ce<0?be:Math.min(be,Ce)}function ic(i){let t=gl(i),o=[],l=[],s=new re,f=new re,c={t:-1,collider:null,normal:new re};return{list:o,hit:c,add(r){return o.push(r),t.insert(r),r},collide(r,m,n,_,x,y){s.set(r,m,n),t.query(s,_,l);let a=0;for(let L=0;L<l.length;L++){let le=l[L];if(!le.active||le===y)continue;let X=Oa(le,r,m,n,_,f);X>a&&(a=X,x.copy(f),c.collider=le)}return a},raycast(r,m,n,_,x,y,a){c.t=-1,c.collider=null;let L=1/0,le=i;for(let X=0;X<a;X+=le){let ue=Math.min(a,X+le),$=(X+ue)*.5;s.set(r+_*$,m+x*$,n+y*$),t.query(s,(ue-X)*.5+.01,l);for(let U=0;U<l.length;U++){let be=l[U];if(!be.active)continue;let Ce=Ts(be,r,m,n,_,x,y,a,f);Ce>=0&&Ce<L&&(L=Ce,c.t=Ce,c.collider=be,c.normal.copy(f))}if(L<=ue)break}return c.t>=0},near(r,m,n,_){t.query(r,m,l);let x=_;for(let y=0;y<l.length;y++){let a=l[y];if(!a.active)continue;let L=m+a.radius;a.position.distanceToSquared(r)<L*L&&(n[x++]=a)}return x},overlaps(r,m,n,_){s.set(r,m,n),t.query(s,_,l);for(let x=0;x<l.length;x++){let y=l[x];if(y.active&&Oa(y,r,m,n,_,f)>0)return!0}return!1},clear(){t.clear(),o.length=0}}}var qn=(i,t,o,l)=>({t:br,a:[i,t,o],r:l}),Ln=(i,t,o,l,s,f,c)=>({t:Rr,a:[i,t,o],b:[l,s,f],r:c}),Z0=(i,t,o,l,s,f,c,r)=>({t:xs,a:[i,t,o],n:[l,s,f],R:c,r}),ui=new re,Go=new re,Na=new re,sv=new Fi;function oc(i,t,o,l,s){for(let f=0;f<i.length;f++){let c=i[f];ui.set(c.a[0],c.a[1],c.a[2]).applyMatrix4(t);let r;c.t===br?r=Ar(ui.x,ui.y,ui.z,c.r*o,l):c.t===Rr?(Go.set(c.b[0],c.b[1],c.b[2]).applyMatrix4(t),r=K0(ui.x,ui.y,ui.z,Go.x,Go.y,Go.z,c.r*o,l)):(Na.set(c.n[0],c.n[1],c.n[2]).transformDirection(t),r=Ss(ui.x,ui.y,ui.z,Na.x,Na.y,Na.z,c.R*o,c.r*o,l)),s.push(r)}return s}var Sr=11844808,So=9081502,To=4870748,Q0=1846362,Bo=16766106,ia=8382207,bo=16725032,$0=4259696,ko=16742950;function rc(i){let t=new nn(i),o=new nn(i);t.add(Ot(7,7,124,10),{c:So});for(let s of[-30,-18,18,30])t.add(Ot(9,9,4,10),{p:[0,s,0],c:To});t.add(Vn(18,16,10),{c:Sr}),t.add(di(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Bo,g:2.4,j:0});for(let s of[-8.5,8.5])t.add(di(16,.6,4,36),{p:[0,s,0],r:[Math.PI/2,0,0],c:Bo,g:2,j:0});t.add(Ot(13,13,16,12),{p:[0,46,0],c:Sr}),t.add(di(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Bo,g:2.2,j:0}),t.add(di(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:ia,g:1.8,j:0}),t.add(Bi(13,9,12),{p:[0,58.5,0],c:So}),t.add(Ot(.6,.6,30,5),{p:[0,76,0],c:To}),t.add(Bi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:Sr}),t.add(Vn(1.2,6,4),{p:[0,91.5,0],c:bo,g:-5,j:0}),t.add(Ot(10,11,20,10),{p:[0,-48,0],c:Sr}),t.add(Bi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:So}),t.add(di(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Bo,g:2,j:0});for(let s of[-1,1])t.add(et(44,4,4),{p:[s*32,-40,0],c:So}),t.add(et(7,9,9),{p:[s*56,-40,0],c:Sr}),t.add(et(.6,5,5),{p:[s*59.8,-40,0],c:ia,g:1.6,j:0}),t.add(Vn(.9,6,4),{p:[s*56,-34.6,0],c:s>0?$0:bo,g:-4,j:0});for(let s of[-1,1]){t.add(et(2.4,2.4,74),{p:[0,32,s*44],c:To});for(let f=0;f<3;f++){let c=s*(21+f*22);t.add(et(32,.5,19),{p:[0,32,c],c:Q0,j:.15}),t.add(et(32.6,.7,.7),{p:[0,32,c-9.6],c:So}),t.add(et(32.6,.7,.7),{p:[0,32,c+9.6],c:So})}t.add(Vn(.8,6,4),{p:[0,33.5,s*81],c:Bo,g:-3.5,j:0})}for(let s=0;s<9;s++)t.add(et(.8,.8,.8),{p:[7.3,-27+s*6.6,0],c:s%2?ia:Bo,g:-2.6,j:0});o.add(di(62,5.6,8,72),{r:[Math.PI/2,0,0],c:Sr}),o.add(di(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Bo,g:2.3,j:0}),o.add(di(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:ia,g:1.5,j:0});for(let s=0;s<4;s++){let f=s*Math.PI/2;o.add(Ot(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:So})}for(let s=0;s<12;s++){let f=s*tn/12+.26;o.add(et(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:s%3?So:To}),o.add(Vn(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:s%2?bo:ia,g:-3,j:0})}let l=[Ln(0,-66,0,0,62,0,10),qn(0,0,0,19),qn(0,47,0,14),qn(0,-50,0,12),Ln(-60,-40,0,60,-40,0,5),Ln(0,32,-78,0,32,-12,10),Ln(0,32,12,0,32,78,10),Z0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:o.build(),colliders:l,radius:100}}function ac(i){let t=new nn(i),o=5922664,l=4541010,s=3027512,f=9054756,c=3814964,r=(x,y,a,L,le,X)=>t.add(Ot(L,a,y-x,6),{p:[0,0,(x+y)/2],r:[Math.PI/2,0,0],s:[1,1,le],c:X});r(-150,-95,5,15,.55,o),r(-95,-16,15,24,.58,o),t.add(et(6,6,120),{p:[0,12,-80],c:l}),t.add(et(46,2,40),{p:[0,-2,-45],c:l}),t.add(et(48,.8,4),{p:[0,-.6,-64],c:f});for(let x of[-118,-70,-38]){t.add(et(8,3,8),{p:[0,16,x],c:s}),t.add(Ot(3.6,4,3,8),{p:[0,19,x],c:l});for(let y of[-1,1])t.add(Ot(.6,.6,12,5),{p:[y*1.4,19.6,x-6],r:[Math.PI/2+(x===-70?.25:0),0,0],c:s})}for(let x=0;x<10;x++){let y=-140+i()*120,a=i()<.5?-1:1;t.add(et(2+i()*3,1.5+i()*2,2+i()*4),{p:[a*(6+(y+150)*.12),(i()-.3)*8,y],c:ko,g:2.6+i()*1.5,j:0})}for(let x=0;x<5;x++)t.add(di(19-x*1.2,.7,4,10,Math.PI*(.9+i()*.4)),{p:[0,0,-14+x*2.2],r:[0,0,i()*2],s:[1,.62,1],c});t.add(et(10,6,6),{p:[3,-2,-13],c:ko,g:3.4,j:0}),t.add(Vn(1.1,6,4),{p:[0,8,-150],c:bo,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),r(0,108,24,26,.6,o),t.add(et(54,2.2,46),{p:[0,-3,50],c:l}),t.add(et(56,.9,4),{p:[0,-1.6,30],c:f}),t.add(et(13,22,18),{p:[0,22,66],c:l}),t.add(et(20,5,11),{p:[0,34,64],c:o}),t.add(et(18,1.1,.4),{p:[0,34.6,58.4],c:Bo,g:1.1,j:0}),t.add(Ot(.5,.5,14,5),{p:[4,43,66],c:s}),t.add(Vn(.9,6,4),{p:[4,50.5,66],c:bo,g:-4.5,j:0});for(let[x,y,a]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(Ot(8,7,14,10),{p:[x,y,113],r:[Math.PI/2,0,0],c:s}),t.add(Ot(5.6,5.6,.6,10),{p:[x,y,120.2],r:[Math.PI/2,0,0],c:a?5943551:1711136,g:a?1.4:0,j:0});for(let x=0;x<6;x++)t.add(et(2.5,2,3),{p:[(i()-.5)*40,6+i()*8,10+i()*90],c:ko,g:2.4+i(),j:0});for(let x=0;x<4;x++)t.add(di(21-x*1.4,.8,4,10,Math.PI*(.8+i()*.5)),{p:[0,0,1+x*2],r:[0,0,1+i()*2],s:[1,.6,1],c});let m=t.baseMatrix(new Fi);t.clearBase();let n=[Ln(0,0,-146,0,0,-95,9),Ln(0,0,-95,0,0,-18,17),qn(0,14,-80,8)],_=[Ln(0,0,4,0,0,106,19),qn(0,24,66,13),qn(0,2,114,15)];return J0(_,m,n),{hull:t.build(),colliders:n,radius:160}}function J0(i,t,o){for(let l of i)ui.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t),l.t===br?o.push(qn(ui.x,ui.y,ui.z,l.r)):(Go.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),o.push(Ln(ui.x,ui.y,ui.z,Go.x,Go.y,Go.z,l.r)))}function sc(i,t,o,l,s,f){let c=Math.floor(t()*6);i.setBase([o,l,s],[t()*tn,t()*tn,t()*tn],f);let r=[So,To,5922664,6965818][Math.floor(t()*4)],m;switch(c){case 0:i.add(et(14,.9,8),{c:r}),i.add(et(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),m=7.5;break;case 1:i.add(et(1.4,1.4,24),{c:To}),i.add(et(1.4,1.4,24),{p:[4,0,0],c:To});for(let n=-2;n<=2;n++)i.add(et(4,.6,.6),{p:[2,0,n*5],r:[0,.6,0],c:To});m=12;break;case 2:i.add(et(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),i.add(et(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),m=7.5;break;case 3:i.add(Tr(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),m=4.5;break;case 4:i.add(Ot(2.2,2.2,12,8),{c:r}),i.add(Ot(2.5,2.5,1,8),{p:[0,4,0],c:To}),m=6.5;break;default:i.add(et(8,5,8),{c:r}),i.add(et(3,2,3),{p:[1,2.8,1],c:ko,g:2.6,j:0}),m=6;break}return i.clearBase(),m*f}function lc(i,t=45){let o=new nn(i),l=new nn(i),s=9214122,f=3818064,c=7334143;o.add(di(t,3,10,80),{c:s}),o.add(di(t+3.3,1,6,80),{c:f}),o.add(di(t-2.7,.5,4,80),{c,g:2.6,j:0});for(let r=0;r<12;r++){let m=r*tn/12,n=Math.cos(m),_=Math.sin(m);o.add(et(7,9,10),{p:[n*t,_*t,0],r:[0,0,m],c:r%3===0?12897496:s}),o.add(et(.6,7.6,10.5),{p:[n*(t+3.6),_*(t+3.6),0],r:[0,0,m],c,g:2.3,j:0})}for(let r=0;r<4;r++){let m=r*tn/4+tn/8,n=Math.cos(m),_=Math.sin(m);o.add(et(16,4,4),{p:[n*(t+10),_*(t+10),0],r:[0,0,m],c:f}),o.add(Bi(3.2,7,6),{p:[n*(t+17),_*(t+17),0],r:[0,0,m-Math.PI/2],c:s}),o.add(Vn(1.6,8,6),{p:[n*(t+21),_*(t+21),0],c,g:4,j:0})}l.add(di(t-5.5,.6,4,72),{c,g:3,j:0});for(let r=0;r<24;r++){let m=r*tn/24,n=Math.cos(m),_=Math.sin(m);l.add(et(2.2,.8,.8),{p:[n*(t-5.5),_*(t-5.5),0],r:[0,0,m],c:r%2?16777215:c,g:2.5,j:0})}return{frame:o.build(),inner:l.build(),R:t,innerR:t-3}}function lv(i){let t=new nn(i),o=6287584;t.add(Ot(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(Ot(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(di(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.6,j:0}),t.add(di(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.2,j:0});for(let l=0;l<6;l++){let s=l*tn/6+tn/12,f=Math.cos(s),c=Math.sin(s);t.add(et(.6,.6,.6),{p:[f*7.9,1.25,c*7.9],c:o,g:-3,j:0}),t.add(et(1.6,.2,.5),{p:[f*5,1.32,c*5],r:[0,-s,0],c:o,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function ep(i,t){let o=new nn(i),l=t.concrete;o.add(et(12,3.8,9),{p:[0,1.6,0],c:l}),o.add(et(13,.9,10),{p:[0,3.9,0],c:5591626}),o.add(et(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c:l}),o.add(et(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),o.add(et(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),o.add(Ot(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),o.add(et(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:bo,g:-3,j:0}),o.add(Ot(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let s=0;s<4;s++)o.add(et(1.6,.7,1),{p:[-6.6+s*1.5*(s%2?1:.6),.35,5.6+s%2*.3],r:[0,i()*.4,0],c:t.sandbags,j:.12});return{geometry:o.build(),colliders:[qn(-3,1.6,0,5.3),qn(3,1.6,0,5.3)]}}function tp(i){let t=new nn(i),o=6179390;return t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:o}),t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:o}),t.add(et(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[qn(0,1.2,0,2)]}}function np(i,t){let o=new nn(i);for(let l=0;l<2;l++)for(let s=0;s<5-l;s++){let f=-3.4+s*1.7+l*.85,c=Math.abs(f)*Math.abs(f)*.06;o.add(et(1.65,.72,.95),{p:[f,.36+l*.7,c],r:[0,-f*.12+(i()-.5)*.15,(i()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:o.build(),colliders:[qn(-2.6,.7,.4,1.3),qn(0,.7,0,1.3),qn(2.6,.7,.4,1.3)]}}function ip(i){let t=new nn(i),o=4078132,l=2762532,s=5917242;t.add(et(4.2,1.6,7),{p:[0,1.4,0],c:o}),t.add(et(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:o});for(let f of[-1,1]){t.add(et(1.1,1.3,7.6),{p:[f*2.5,.7,0],c:l});for(let c=0;c<4;c++)t.add(Ot(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+c*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(Ot(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:s}),t.add(Ot(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c:l}),t.add(et(.8,.5,.8),{p:[-1,2.2,2.4],c:ko,g:1.6,j:0}),t.add(et(.5,.4,.6),{p:[1.4,2.1,-1.5],c:ko,g:1.2,j:0}),{geometry:t.build(),colliders:[qn(0,1.6,-1.8,2.8),qn(0,1.6,1.8,2.8)]}}function op(i){let t=new nn(i),o=6975094,l=4869718,s=2788040;t.add(Ot(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:o}),t.add(Bi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c:l}),t.add(et(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c:l}),t.add(et(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c:l}),t.add(et(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:o}),t.add(et(17,.6,1.2),{p:[0,2.8,-6],c:s}),t.add(et(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(di(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+i()],s:[1,.64,1],c:3814964});return t.add(et(3,2,2.4),{p:[2.5,2.4,4],c:ko,g:2.6,j:0}),t.add(et(2,1.4,2),{p:[-3.5,1,20],c:ko,g:3,j:0}),t.add(Vn(.6,6,4),{p:[0,12,21],c:bo,g:-4,j:0}),{geometry:t.build(),colliders:[Ln(0,.5,-30,0,.5,-6,5.6),Ln(0,.5,-6,0,.5,23,7.5),Ln(-18,-1.2,8,8,-1.2,8,3.2)]}}function rp(i){let t=new nn(i),o=7238264,l=4869716,s=34;for(let f=0;f<4;f++){let c=f*tn/4+tn/8,r=Math.cos(c),m=Math.sin(c);t.add(Ot(.22,.3,s,4),{p:[r*1.2,s/2,m*1.2],r:[m*.06,0,-r*.06],c:o})}for(let f=3;f<s-2;f+=4.5){let c=2.6-f*.035;t.add(et(c*1.9,.18,.18),{p:[0,f,c*.95*.72],c:l}),t.add(et(c*1.9,.18,.18),{p:[0,f,-c*.95*.72],c:l}),t.add(et(.18,.18,c*1.9),{p:[c*.95*.72,f,0],c:l}),t.add(et(.18,.18,c*1.9),{p:[-c*.95*.72,f,0],c:l})}return t.add(Bi(2.6,1.1,10),{p:[1.8,s*.72,0],r:[0,0,-1.9],c:13685976}),t.add(Bi(1.8,.8,10),{p:[-1.5,s*.55,.6],r:[.3,0,1.8],c:13685976}),t.add(et(2.2,1.6,2.2),{p:[0,1,0],c:l}),t.add(Ot(.12,.12,6,4),{p:[0,s+3,0],c:o}),t.add(Vn(.55,6,4),{p:[0,s+6.2,0],c:bo,g:-5,j:0}),t.add(Vn(.35,6,4),{p:[1.1,s*.5,1.1],c:bo,g:-3.5,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,s+5,0,1.9)]}}function ap(i){let t=new nn(i),o=14725152,l=1973790;t.add(Ot(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(Vn(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,2,0],c:o}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c:l}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:o}),t.add(Ot(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(Vn(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let s=0;s<4;s++){let f=s*tn/4+.4;t.add(et(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[Ln(0,1.9,0,0,4.6,0,2.4)]}}function sp(i,t){let o=new nn(i);return o.add(Tr(Math.floor(i()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:o.build(),colliders:[qn(0,.35,0,.82)]}}function lp(i,t){let o=new nn(i),l=0,s=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let c=2.6-f*.45,r=3.4+i()*1.4;o.add(Tr(Math.floor(i()*1e6),0,{sy:1}),{p:[0,l+r/2,0],s:[c,r*.62,c],c:s[f],j:.08}),l+=r*.92}return o.add(Tr(Math.floor(i()*1e6),0),{p:[.3,l+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:o.build(),colliders:[Ln(0,0,0,0,l,0,2.2),qn(.3,l+.8,0,3)]}}function cp(i,t){let o=new nn(i),l=5929530,s=4876850;o.add(Ot(.55,.7,6.5,7),{p:[0,3.25,0],c:l}),o.add(Vn(.55,7,4),{p:[0,6.5,0],c:l});for(let[f,c,r]of[[1,2.6,2.4],[-1,3.6,1.8]])o.add(Ot(.36,.36,1.4,6),{p:[f*.9,c,0],r:[0,0,Math.PI/2],c:s}),o.add(Ot(.36,.4,r,6),{p:[f*1.55,c+r/2,0],c:s}),o.add(Vn(.28,6,4),{p:[f*1.55,c+r+.1,0],c:t.accent,g:1.6,j:0});return o.add(Vn(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:o.build(),colliders:[Ln(0,0,0,0,6.5,0,.9)]}}function fp(i){let t=new nn(i),o=4+Math.floor(i()*3);for(let l=0;l<o;l++){let s=l*tn/o+i(),f=l===0?0:.25+i()*.35,c=l===0?11:5+i()*5,r=l===0?1.6:.8+i()*.6;t.add(Bi(r,c,5),{p:[Math.cos(s)*(l?1.4:0),c/2-.3,Math.sin(s)*(l?1.4:0)],r:[Math.sin(s)*f,i()*tn,-Math.cos(s)*f],c:i()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,9,0,1.6)]}}function up(i){let t=new nn(i);t.add(Ot(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let o=0;o<4;o++){let l=3.4-o*.7,s=3+o*2.4;t.add(Bi(l,3.6,7),{p:[0,s+1.8,0],r:[0,i(),0],c:2381898}),t.add(Bi(l*.82,1.3,7),{p:[0,s+3,0],r:[0,i(),0],c:15660280})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,12,0,1.4)]}}function dp(i){let t=new nn(i),o=5+Math.floor(i()*4),l=0;for(let s=0;s<o;s++){let f=i()*tn,c=s===0?0:1.2+i()*1.6,r=3+i()*7;l=Math.max(l,r),t.add(Ot(.85,.9,r,6),{p:[Math.cos(f)*c,r/2,Math.sin(f)*c],c:i()<.5?2367518:3156520,j:.1})}return t.add(et(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,i()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,l,0,2.4)]}}function pp(i){let t=new nn(i);t.add(Ot(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(Ot(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let o=0;o<5;o++){let l=i()*tn;t.add(et(.25,.2,2.4),{p:[Math.cos(l)*2.4,1.5,Math.sin(l)*2.4],r:[.6,-l,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[qn(0,1.2,0,3.2)]}}function hp(i,t){let o=new nn(i),l=5916214,s=t.foliage,f=4104288,c=t.accent,r=26;o.add(Ot(1.3,2.4,r,7,!0),{p:[0,r/2,0],c:l});for(let m=0;m<3;m++){let n=m*tn/3+i();o.add(Bi(1.1,6,5),{p:[Math.cos(n)*2.2,1.6,Math.sin(n)*2.2],r:[Math.sin(n)*1,0,-Math.cos(n)*1],c:l})}for(let m=0;m<3;m++){let n=m*tn/3+i(),_=Math.cos(n),x=Math.sin(n),y=r-6+m*2.5;o.add(Ot(.4,.6,7,5,!0),{p:[_*3,y,x*3],r:[x*.9,0,-_*.9],c:l}),o.add(Vn(5.5-m*.6,8,4),{p:[_*5.6,y+3,x*5.6],s:[1,.36,1],c:m%2?f:s,j:.1});for(let a=0;a<2;a++)o.add(Jl(.5,0),{p:[_*5.6+(i()-.5)*6,y+1.2,x*5.6+(i()-.5)*6],c,g:2.2,j:0})}return o.add(Vn(8,9,4),{p:[0,r+2,0],s:[1,.34,1],c:s,j:.1}),o.add(Vn(5,8,4),{p:[.8,r+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:o.build(),colliders:[Ln(0,0,0,0,r,0,2.6),qn(0,r+2.5,0,8.5)]}}function mp(i){let t=new nn(i),o=7+Math.floor(i()*3);for(let l=0;l<o;l++){let s=l*tn/o+i()*.4,f=Math.cos(s),c=Math.sin(s),r=2.2+i()*1.2;t.add(et(.7,.08,r),{p:[f*r*.45,.6+i()*.3,c*r*.45],r:[.5,-s+Math.PI/2,0],c:i()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function gp(i,t){let o=new nn(i),l=7;o.add(Ot(.7,1.1,l,7),{p:[0,l/2,0],c:14209216}),o.add(Vn(4.6,12,5,0),{p:[0,l,0],s:[1,.42,1],c:11553440,j:.1}),o.add(Ot(4.1,4.1,.25,12),{p:[0,l-.25,0],c:t.accent,g:1.4,j:0});for(let s=0;s<6;s++){let f=i()*tn,c=i()*3;o.add(Vn(.35,5,3),{p:[Math.cos(f)*c,l+1.75,Math.sin(f)*c],c:15786224})}return{geometry:o.build(),colliders:[Ln(0,0,0,0,l,0,1.2),qn(0,l+.5,0,4.4)]}}function _p(i){let t=new nn(i),o=9071174,l=0,s=0,f=.12+i()*.18,c=6,r=2.4;for(let m=0;m<c;m++){let n=f*(1+m*.35);t.add(Ot(.36-m*.025,.42-m*.025,r,6,!0),{p:[l+Math.sin(n)*r/2,s+Math.cos(n)*r/2,0],r:[0,0,-n],c:m%2?o:8019004}),l+=Math.sin(n)*r,s+=Math.cos(n)*r}for(let m=0;m<8;m++){let n=m*tn/8+i()*.3;t.add(et(5.6,.1,1.1),{p:[l+Math.cos(n)*2.6,s-.6,Math.sin(n)*2.6],r:[0,-n,-.42],c:m%2?4102706:3046954})}for(let m=0;m<3;m++)t.add(Jl(.34,0),{p:[l+(i()-.5)*.8,s-.5,(i()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[Ln(0,0,0,l,s,0,.9)]}}function vp(i,t){let o=new nn(i),l=4+Math.floor(i()*4),s=[11563263,7399679,14708944,10125567],f=0;for(let c=0;c<l;c++){let r=c*tn/l+i(),m=c===0?.05:.3+i()*.4,n=c===0?7+i()*3:2.5+i()*4,_=c===0?1.1:.5+i()*.4,x=Math.cos(r),y=Math.sin(r),a=s[Math.floor(i()*s.length)],L=y*m,le=-x*m;tr.setFromEuler(Es.set(L,0,le)),ro.set(0,1,0).applyQuaternion(tr);let X=x*(c?.9:0),ue=y*(c?.9:0);o.add(Ot(_,_*1.05,n,6),{p:[X+ro.x*n/2,ro.y*n/2-.2,ue+ro.z*n/2],r:[L,0,le],c:a,g:.35,j:.12}),o.add(Bi(_,_*2.2,6),{p:[X+ro.x*(n+_*1.1),ro.y*(n+_*1.1)-.2,ue+ro.z*(n+_*1.1)],r:[L,0,le],c:a,g:1.6,j:0}),f=Math.max(f,n)}return{geometry:o.build(),colliders:[Ln(0,0,0,0,f*.8,0,1.6)]}}function Ep(i){let t=new nn(i),o=40;t.add(Ot(3.2,3.8,o,6),{p:[0,o/2,0],c:9067224,g:.22,j:.1}),t.add(Bi(3.2,8,6),{p:[0,o+4,0],c:13148415,g:1.8,j:0});for(let l=0;l<3;l++){let s=l*tn/3+i(),f=Math.cos(s),c=Math.sin(s),r=10+i()*10;t.add(Ot(1.3,1.5,r,6),{p:[f*3.4,r/2-.5,c*3.4],r:[c*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,o+6,0,3.8)]}}var cv={bunker:{build:ep,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:tp,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:np,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:ip,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:op,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:rp,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:ap,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:sp,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:lp,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:cp,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:fp,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:up,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:dp,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:pp,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:hp,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:mp,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:gp,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:_p,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:vp,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:Ep,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ni=Math.PI*2,Pi=700,xp=1800,nr=2500,cc=45,Fa=()=>typeof performance<"u"?performance.now():Date.now(),bs=null,ra=192,Ga=96,Cr=new re(.28,.92,-.27).normalize();function Mp(){let i=new Uint8Array(ra*Ga*4);for(let t=0;t<Ga;t++){let o=(t+.5)/Ga*Math.PI,l=Math.sin(o),s=-Math.cos(o);for(let f=0;f<ra;f++){let c=(f+.5)/ra*ni,r=-Math.cos(c)*l,m=Math.sin(c)*l,n=r*Cr.x+s*Cr.y+m*Cr.z,_=Math.exp(-n*n*9),x=Ma(r*2.1+3.7,s*2.1,m*2.1,4),y=Ma(r*3.3+11,s*3.3+7,m*3.3,3),a=Ma(r*5.5-4,s*5.5,m*5.5+9,2),L=(t*ra+f)*4;i[L]=Math.min(255,(Sa(.44,.74,x)*(.45+.75*_)+_*.12)*255),i[L+1]=Sa(.5,.74,y)*255,i[L+2]=Sa(.5,.68,a)*_*255,i[L+3]=255}}return i}var yr=null;function Sp(){if(!yr){let t=Zi(14580241),o=64;yr=new Uint8Array(o*o*4);for(let l=0;l<o*o;l++){let s=(t()*.7+t()*.3)*255;yr[l*4]=s,yr[l*4+1]=t()*255,yr[l*4+3]=255}}let i=new hr(yr,64,64,dr,ur);return i.wrapS=i.wrapT=cr,i.magFilter=fr,i.minFilter=Br,i.generateMipmaps=!0,i.colorSpace=pr,i.needsUpdate=!0,i}var ka=i=>[i>>16&255,i>>8&255,i&255],uo=i=>i?i.map(([t,o])=>[t,ka(o)]):void 0,Ha=new re,Rs=new re,xt=new re,wr=new re,vv=new Nn,fc=new Fi,Ba=new Je,Tp=new re(0,0,1);function Ev(i,t){t=t||{};let o=Fa(),l=fo[t.envId]?t.envId:"desert",s=t.env||fo[l],f=!!t.belt,c=((t.seed|0)>>>0^Er("space:"+(t.index||0)))>>>0,r=Zi(c),m=!!(i&&i.isPhone),n=t.starColor&&t.starColor.isColor?t.starColor.clone():new Je(1,.92,.8),_=new Ji;_.name="world:space";let x=[],y=[],a=[],L=[],le=i&&i.camera&&i.camera.far?i.camera.far:3e4,X=Math.max(7e3,Math.min(2e4,le*.66)),ue=r()*ni,$=N=>N.applyAxisAngle(nl.DEFAULT_UP,ue),U=f?2600:Pi,be=$(f?new re(-.35,-.28,-1).setLength(9e3):new re(0,-160,-1790).setLength(xp)),Ce=$(new re(170,90,640)),Be=$(new re(.88+(r()-.5)*.3,.36+(r()-.5)*.3,.22+(r()-.5)*.3).normalize()),at=80+r()*40,ot=$(new re(.85,.48+(r()-.5)*.3,.25).normalize().multiplyScalar(U+560)).add(be),It=new re().subVectors(be,Ce).normalize(),Xe=new rl(n,3.1);Xe.position.copy(Be).multiplyScalar(1e3),Xe.target.position.set(0,0,0);let Wt=n.clone().lerp(new Je(6979839),.6),yt=new Je(2363930),Xt=new ol(Wt,yt,.42);_.add(Xe,Xe.target,Xt);let Ze=new Ji;Ze.name="sky";let ce=new Ji;ce.quaternion.setFromEuler(new qi(r()*ni,r()*ni,r()*ni)),Ze.add(ce),_.add(Ze);{bs||(bs=Mp());let N=new hr(bs,ra,Ga,dr,ur);N.wrapS=cr,N.magFilter=N.minFilter=fr,N.colorSpace=pr,N.needsUpdate=!0,a.push(N);let Q=(()=>{let J={};return n.getHSL(J),J.h})(),ne=new Je().setHSL((Q+.55+r()*.15)%1,.75,.42),ie=new Je().setHSL((Q+.85+r()*.2)%1,.65,.36),ve=new io({side:ja,depthWrite:!1,fog:!1}),He=Jo(N,co());ve.colorNode=mn(.0025,.003,.009).add(mn(ne.r,ne.g,ne.b).mul(He.r.mul(.34))).add(mn(ie.r,ie.g,ie.b).mul(He.g.mul(.2))).mul(Tn(1).sub(He.b.mul(.7)));let F=new to(X,48,24),O=new wn(F,ve);O.renderOrder=20,O.frustumCulled=!1,O.name="nebula",ce.add(O),x.push(F),y.push(ve)}{let N=m?1300:2e3,Q=X*.9,ne=new Float32Array(N*4),ie=new Float32Array(N*4);for(let pe=0;pe<N;){let Ee=r()*2-1,V=r()*ni,Me=Math.sqrt(1-Ee*Ee),ut=Me*Math.cos(V),dt=Ee,A=Me*Math.sin(V),D=ut*Cr.x+dt*Cr.y+A*Cr.z;if(r()>.3+.7*Math.exp(-D*D*12))continue;let C=r()<.045,b=pe*4;ne[b]=ut*Q,ne[b+1]=dt*Q,ne[b+2]=A*Q,ne[b+3]=Q*.0034*(C?1.7+r()*.8:.55+r()*.9),Ba.setHSL(.55+r()*.17-(r()<.25?.5:0),.2+r()*.45,.8).multiplyScalar(C?3+r()*2:.35+r()*.9),ie[b]=Ba.r,ie[b+1]=Ba.g,ie[b+2]=Ba.b,ie[b+3]=r(),pe++}let ve=Zr(new Do(ne,4)),He=Zr(new Do(ie,4)),F=new $r({transparent:!0,depthWrite:!1,blending:Hn,fog:!1});F.positionNode=ve.xyz,F.scaleNode=ve.w;let O=co().sub(.5).length().mul(2);F.colorNode=He.rgb.mul(mi(no.mul(2.2).add(He.a.mul(60))).mul(.15).add(.85)),F.opacityNode=Tn(1).sub(wi(0,1,O)).pow(2);let J=new Gr(F);J.count=N,J.frustumCulled=!1,J.renderOrder=15,J.name="stars",ce.add(J),y.push(F)}{let N=new $r({transparent:!0,depthWrite:!1,blending:Hn,fog:!1}),Q=co().sub(.5).mul(2),ne=Q.length(),ie=Tn(1).sub(wi(.035,.06,ne)),ve=_a(ne.mul(-9)).mul(1.7).add(_a(ne.mul(-3.2)).mul(.32)),He=Qo(mi(Yr(Q.y,Q.x).mul(3))).pow(28).mul(_a(ne.mul(-5))).mul(.55),F=n,O=n.clone().lerp(new Je(1,1,1),.65);N.colorNode=mn(O.r,O.g,O.b).mul(ie.mul(9)).add(mn(F.r,F.g,F.b).mul(ve.add(He))),N.opacityNode=Tn(1);let J=new Gr(N);J.position.copy(Be).multiplyScalar(X*.8),J.scale.setScalar(X*.5),J.frustumCulled=!1,J.renderOrder=16,J.name="sun",Ze.add(J),y.push(N)}let nt=s.planetLook,ft=gn(Be.clone()),Ht=pl({scene:_,uSunDir:ft,isPhone:m}),k=c>>>5&1,te=t.key||"frontier-"+l+"-"+k,_e=(N,Q,ne)=>{let ie=new Je().setHSL((N%1+1)%1,Q,ne);return[ie.r*255,ie.g*255,ie.b*255]},P=r(),Le=f?{key:te+":giant",name:"GIANT",type:"gas",paint:"gas",r:U,seed:40+c%50,stops:[[0,_e(t.tint||0,.4,.28)],[.3,_e((t.tint||0)+.05,.42,.52)],[.55,_e((t.tint||0)+.09,.3,.8)],[.8,_e((t.tint||0)-.03,.45,.42)],[1,_e(t.tint||0,.3,.84)]],turb:.14,freq:11,detail:.45,tilt:.25+P*.3,spin:.006,atmo:{c:_e(t.tint||0,.6,.7).map(N=>N/255),p:3,s:.9,k:1.025},ring:"saturn",gap:60,ringColors:[_e((t.tint||0)+.05,.25,.55),_e((t.tint||0)+.08,.2,.85)]}:{key:te+":planet",name:t.planetName||"PLANET",type:"rocky",paint:nt.paint,r:Pi,seed:7+k*31+Er(l)%40,tilt:.2+P*.35,spin:.004,stops:uo(nt.stops),ocean:uo(nt.ocean),land:uo(nt.land),desert:nt.desert!==void 0?ka(nt.desert):void 0,sea:nt.sea,clouds:!!nt.clouds,atmo:nt.atmo,moons:[{r:at,stops:uo(nt.moon)}]},oe=Ht.create(Le,{x:1,y:0});oe.group.position.copy(be),Ht.runBakes(m?320:400);let Mt=[],Ke=null,Ye=null;if(oe.group.traverse(N=>{if(!N.isMesh)return;N.material&&N.material.map&&Mt.push(N.material.map);let Q=N.geometry&&N.geometry.parameters?N.geometry.parameters.radius:0;!f&&Math.abs(Q-Pi)<.001&&N.material&&N.material.map?Ke=N:!f&&Math.abs(Q-at)<.001&&(Ye=N)}),Ye&&Ye.position.subVectors(ot,be),Ke){let N=Sp();a.push(N);let Q=new Qr({roughness:1,metalness:0}),ne=Jo(Ke.material.map,co()),ie=Jo(N,co().mul(Xr(96,48))).r.mul(.6).add(Jo(N,co().mul(Xr(331,165))).g.mul(.4));if(Q.colorNode=ne.rgb.mul(ie.mul(.42).add(.79)),nt.emissive){let ve=nt.emissive;Q.emissiveNode=ne.rgb.mul(ne.rgb).mul(mn(ve[0],ve[1],ve[2]).mul(1.6))}Ke.material=Q,y.push(Q)}let Ge=[];{let N=Zi((c^189562133)>>>0),Q=be.clone().normalize(),ne=[],ie=Object.keys(fo).filter(F=>F!==l);for(let F=ie.length-1;F>0;F--){let O=Math.floor(N()*(F+1)),J=ie[F];ie[F]=ie[O],ie[O]=J}let ve=Array.isArray(t.backdrops)&&t.backdrops.length?t.backdrops:null,He=ve?Math.min(ve.length,m?3:4):m?3:4;for(let F=0;F<He;F++){let O=null;for(let V=0;V<60&&!O;V++){let Me=N()*ni,ut=(N()-.5)*.9,dt=Math.sqrt(1-ut*ut),A=new re(Math.cos(Me)*dt,ut,Math.sin(Me)*dt);A.dot(Q)>Math.cos(.75)||A.dot(Be)>Math.cos(.45)||ne.some(D=>D.dot(A)>Math.cos(.6))||(O=A)}if(!O)continue;ne.push(O);let J,pe;if(ve){let V=ve[F],Me=V.look;J={key:"frontier-bg-"+V.id,name:V.name,type:"rocky",paint:Me.paint,r:V.r||500,seed:11+Er(V.id)%50,tilt:N()*.5,spin:.012,stops:uo(Me.stops),ocean:uo(Me.ocean),land:uo(Me.land),desert:Me.desert!==void 0?ka(Me.desert):void 0,sea:Me.sea,clouds:!!Me.clouds&&!m,atmo:Me.atmo},pe=4800+N()*2800}else if(F===0){let V=N(),Me=(ut,dt,A)=>{let D=new Je().setHSL((ut%1+1)%1,dt,A);return[D.r*255,D.g*255,D.b*255]};J={key:"frontier-bg-gas-"+c%7,name:"GIANT",type:"gas",paint:"gas",r:900+N()*300,seed:N()*100,stops:[[0,Me(V,.45,.3)],[.3,Me(V+.04,.45,.55)],[.55,Me(V+.08,.35,.82)],[.8,Me(V-.03,.5,.45)],[1,Me(V,.3,.85)]],turb:.1+N()*.08,freq:9+N()*6,detail:.45,tilt:.2+N()*.4,spin:.01,atmo:{c:Me(V,.6,.7).map(ut=>ut/255),p:3,s:.9,k:1.025},ring:N()<.65?"saturn":"uranus",gap:60,ringColors:[Me(V+.05,.25,.55),Me(V+.08,.2,.85)]},pe=8200+N()*1200}else{let V=ie[(F-1)%ie.length],Me=fo[V].planetLook;J={key:"frontier-bg-"+V,name:fo[V].name,type:"rocky",paint:Me.paint,r:380+N()*320,seed:11+Er(V)%50,tilt:N()*.5,spin:.012,stops:uo(Me.stops),ocean:uo(Me.ocean),land:uo(Me.land),desert:Me.desert!==void 0?ka(Me.desert):void 0,sea:Me.sea,clouds:!!Me.clouds&&!m,atmo:Me.atmo},pe=4600+N()*2600}let Ee=Ht.create(J,{x:1,y:0});Ee.group.position.copy(O).multiplyScalar(pe),Ee.group.traverse(V=>{V.isMesh&&V.material&&V.material.map&&Mt.push(V.material.map)}),Ge.push(Ee)}}let Re={position:be,radius:Pi,name:t.planetName||Le.name,envId:l},Kt=Ar(be.x,be.y,be.z,Pi,null),Qe=Ar(ot.x,ot.y,ot.z,at*.98,null),wt=f?[]:[Kt,Qe],rt=Fa(),Et=ic(64),bt=[];if(f){let Q=r()*ni;for(let ne=0;ne<8;ne++){let ie=ne/7*2-1,ve=$(new re(ie*1700,Math.sin(ie*2.2+Q)*90,-380-ie*ie*320+(r()-.5)*120)),He=250+r()*80;if(ve.distanceTo(Ce)<He+220)continue;let F=new Nn().setFromEuler(new qi((r()-.5)*.25,r()*ni,(r()-.5)*.25));bt.push({center:ve,radius:He,flat:.22+r()*.08,q:F})}}else{let N=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],Q=r()<.6?3:2,ne=[0,1,r()<.5?2:3];for(let ie=0;ie<Q;ie++){let ve=N[ne[ie]];for(let He=0;He<20;He++){let F=$(new re(ve[0]+(r()-.5)*300,ve[1]+(r()-.5)*200,ve[2]+(r()-.5)*300)),O=ve[3]*(.85+r()*.3);if(F.length()+O*.5>nr-200||F.distanceTo(Ce)<O+260||F.distanceTo(be)<Pi+O+180)continue;xt.subVectors(be,Ce);let J=xt.length();xt.multiplyScalar(1/J);let pe=Math.max(0,Math.min(J,wr.subVectors(F,Ce).dot(xt)));if(wr.copy(Ce).addScaledVector(xt,pe).distanceTo(F)<O+200||bt.some(V=>V.center.distanceTo(F)<V.radius+O+150))continue;let Ee=new Nn().setFromEuler(new qi((r()-.5)*1.2,r()*ni,(r()-.5)*1.2));bt.push({center:F,radius:O,flat:.32+r()*.2,q:Ee});break}}}let Y=4,de=2,Oe=[],ae=f?[t.tint||.07,.3]:{desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[l]||[.07,.2];function Ve(N,Q,ne,ie,ve){if(Et.overlaps(N,Q,ne,ie*.95+4)||xt.set(N,Q,ne).distanceTo(Ce)<ie+120)return!1;let He={kind:"asteroid",position:new re(N,Q,ne),r:ie,size:ie,hp:ie*7,alive:!0,destructible:ie<12,variant:ve?Y+Math.floor(r()*de):Math.floor(r()*Y),pool:null,idx:-1,color:new Je,collider:null,q:new Nn().setFromEuler(new qi(r()*ni,r()*ni,r()*ni)),axis:new re(r()-.5,r()-.5,r()-.5).normalize(),rate:(.06+r()*.32)*Math.min(1,14/ie)*(r()<.5?-1:1)};return r()<.12?He.color.setHSL(ae[0]+(r()-.5)*.05,ae[1]+.15,.36+r()*.2):He.color.setHSL(.06+r()*.05,.06+r()*.16,.26+r()*.26),He.collider=Et.add(Ar(N,Q,ne,ie*.86,He)),Oe.push(He),!0}{let N=f?m?50:70:m?72:96;for(let Q of bt){let ne=2+(r()<.5?1:0);for(let ie=0,ve=0;ie<ne&&ve<40;ve++)xt.set((r()-.5)*1.1,(r()-.5)*1.1*Q.flat,(r()-.5)*1.1).multiplyScalar(Q.radius).applyQuaternion(Q.q).add(Q.center),Ve(xt.x,xt.y,xt.z,60+r()*60,!0)&&ie++;for(let ie=0,ve=0;ie<N&&ve<N*8;ve++){let He=r()*2-1,F=r()*ni,O=Math.sqrt(1-He*He),J=Math.cbrt(r())*Q.radius;xt.set(O*Math.cos(F)*J,He*J*Q.flat,O*Math.sin(F)*J).applyQuaternion(Q.q).add(Q.center);let pe=3+37*Math.pow(r(),2.3);Ve(xt.x,xt.y,xt.z,pe,pe>30)&&ie++}}}let ke=tc({spin:!0});y.push(ke);let M=[];for(let N=0;N<Y+de;N++){let Q=Oe.filter(J=>J.variant===N);if(!Q.length){M.push(null);continue}let ne=N>=Y,ie=new nn(Zi(c^N*7919));ie.add(Tr(c%9973+N*131,ne?2:1,{amp:ne?.24:.2,cuts:ne?4:3}),{c:16777215,j:.14});let ve=ie.build(),He=new Do(new Float32Array(Q.length*3),3),F=new Do(new Float32Array(Q.length*4),4);ve.setAttribute("ctr",He),ve.setAttribute("spin",F);let O=new gi(ve,ke,Q.length,{colors:!0,parent:_,name:"rocks"+N});for(let J of Q)J.pool=O,J.idx=O.alloc(),O.setTransform(J.idx,J.position,J.q,J.r),O.setColor(J.idx,J.color),He.setXYZ(J.idx,J.position.x,J.position.y,J.position.z),F.setXYZW(J.idx,J.axis.x,J.axis.y,J.axis.z,J.rate);O.commit(),M.push(O),L.push(O),x.push(ve)}let S=Fa(),w=ec({roughness:.55,metalness:.42});y.push(w);let I=null,G=null,z="station",Pe=null,Ie={kind:"structure",destructible:!1,alive:!0};{let N=t.station!=null?!!t.station:((t.index||0)+(c&1))%2===0;z=N?"station":"wreck";let Q=null;for(let Ee=0;Ee<30&&!Q;Ee++){let V=$(new re(650+(r()-.5)*400,220+(r()-.5)*200,-900+(r()-.5)*400));Ee>15&&V.set((r()-.5)*2600,(r()-.5)*800,(r()-.5)*2600),!(V.length()>nr-450||V.distanceTo(be)<Pi+420||V.distanceTo(Ce)<450)&&(bt.some(Me=>Me.center.distanceTo(V)<Me.radius+330)||(Q=V))}I=Q||$(new re(650,220,-900));let ne=new Nn().setFromEuler(new qi((r()-.5)*.7,r()*ni,(r()-.5)*.7));if(N){let Ee=Me=>new re(Me*74,-40,0).applyQuaternion(ne).add(I),V=Me=>new re(-Me,0,0).applyQuaternion(ne);Pe={position:I,quaternion:ne,ports:[Ee(1),Ee(-1)],faces:[V(1),V(-1)]}}let ie=N?rc(Zi(c^22439)):ac(Zi(c^16068)),ve=new wn(ie.hull,w);ve.position.copy(I),ve.quaternion.copy(ne),ve.name=z,_.add(ve),x.push(ie.hull),ie.ring&&(G=new wn(ie.ring,w),G.position.copy(I),G.quaternion.copy(ne),G.name="stationRing",_.add(G),x.push(ie.ring)),fc.compose(I,ne,xt.set(1,1,1));let He=[];oc(ie.colliders,fc,1,Ie,He);for(let Ee of He)Et.add(Ee);let F=new nn(Zi(c^3563)),O=m?40:55;for(let Ee=0,V=0;Ee<O&&V<O*6;V++){let Me=r()*2-1,ut=r()*ni,dt=Math.sqrt(1-Me*Me),A=95+Math.pow(r(),.8)*240;xt.set(dt*Math.cos(ut)*A,Me*A*.45,dt*Math.sin(ut)*A).applyQuaternion(ne).add(I);let D=.6+r()*.9;if(Et.overlaps(xt.x,xt.y,xt.z,9*D+3))continue;let C=sc(F,r,xt.x,xt.y,xt.z,D);Et.add(Ar(xt.x,xt.y,xt.z,C*.75,Ie)),Ee++}let J=F.build(),pe=new wn(J,w);pe.name="debris",pe.frustumCulled=!1,_.add(pe),x.push(J)}let Ct=lc(Zi(c^27262),cc),xe=new Ji;xe.name="jumpGate",xe.visible=!1;let De;{let N=null,Q=-1e9,ne=96,ie=Math.PI*(3-Math.sqrt(5));for(let ve=0;ve<ne;ve++){let He=1-(ve+.5)/ne*2,F=Math.sqrt(1-He*He),O=ve*ie,J=f?xt.set(Math.cos(O)*F,He*.4,Math.sin(O)*F).multiplyScalar(1100):xt.set(Math.cos(O)*F,He,Math.sin(O)*F).multiplyScalar(Pi+560).add(be),pe=J.length();if(pe>nr-400)continue;let Ee=J.distanceTo(I)>420&&J.distanceTo(ot)>at+320&&J.distanceTo(Ce)>280;for(let Me of bt)J.distanceTo(Me.center)<Me.radius+240&&(Ee=!1);if(!Ee)continue;let V=-pe+r()*150;V>Q&&(Q=V,N=J.clone())}De=N||(f?$(new re(0,150,1100)):be.clone().addScaledVector(xt.subVectors(Ce,be).normalize(),Pi+560))}xe.position.copy(De);let St=new wn(Ct.frame,w),Bt=new wn(Ct.inner,w);x.push(Ct.frame,Ct.inner);let E=gn(0),jt;{let N=new ga(Ct.innerR,64),Q=new io({transparent:!0,depthWrite:!1,blending:Hn,side:bi,fog:!1}),ne=co().sub(.5).mul(2),ie=ne.length(),ve=Yr(ne.y,ne.x),He=mi(ve.mul(5).add(ie.mul(14)).sub(no.mul(3.2))).mul(.5).add(.5),F=mi(ie.mul(26).sub(no.mul(5))).mul(.5).add(.5).pow(4),O=wi(.6,1,ie),J=Tn(1).sub(wi(0,.35,ie));Q.colorNode=mn(.22,.9,1.35).mul(He.mul(.3).add(F.mul(.35)).add(O.mul(.9)).add(J.mul(.5)).mul(E)),jt=new wn(N,Q),jt.renderOrder=8,x.push(N),y.push(Q)}xe.add(St,Bt,jt),_.add(xe);let Gt=Et.add(Ss(De.x,De.y,De.z,0,0,1,cc,3.4,Ie));Gt.active=!1;let an=new re(0,0,1),Yn=nc({count:m?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:r});_.add(Yn.object),y.push(Yn.object.material);let Ei=Fa();console.log("[frontier/world] space "+l+": sky+planet "+(rt-o).toFixed(1)+" ms, rocks "+(S-rt).toFixed(1)+" ms, total "+(Ei-o).toFixed(1)+" ms; "+Oe.length+" asteroids in "+bt.length+" fields, "+z+", baking "+Ht.baking);let ii=!0,zn=!1,Qn=!1,In=0,Rn=!0,En=0,$n=!1,W=new re,Se={planet:Re},st={};function _t(N,Q){i&&i.events&&i.events.emit&&i.events.emit(N,Q)}function ct(N){if(!N.alive)return;N.alive=!1,N.hp=0,N.collider.active=!1,N.pool.free(N.idx);let Q=i&&i.fx;Q&&(Q.explosion&&Q.explosion(N.position,Math.max(.6,N.r/4),16752736),Q.debris&&Q.debris(N.position,Math.round(6+N.r*1.2),N.color,Math.max(.6,N.r/6))),_t("obstacleDestroyed",{position:N.position.clone(),size:N.r,kind:"asteroid"})}let Dt={kind:"space",group:_,sunDir:Be,envId:l,name:t.name||"SECTOR",planet:f?null:Re,landmark:z,belt:f,station:Pe,bounds:{center:new re(0,0,0),radius:nr},spawn:{position:Ce,forward:It},hazardLevel:null,jumpGatePosition:null,asteroidFields:bt,update(N,Q){let ne=Q||i;ne&&ne.scene&&ne.scene.fog&&(ne.scene.fog=null);let ie=ne&&ne.camera;ie&&Ze.position.copy(ie.position),oe.update(N,ie);for(let F=0;F<Ge.length;F++)Ge[F].update(N,ie);Ht.baking&&Ht.runBakes(m?2.5:4),G&&G.rotateY(N*.045);let ve=ne&&ne.player,He=ve&&ve.position;if(zn){if(In<1){In=Math.min(1,In+N/1.6);let F=In*In*(3-2*In);xe.scale.setScalar(.05+.95*F),E.value=F}Bt.rotation.z-=N*.9,St.rotation.z+=N*.08}if(He&&ve.alive!==!1){let F=He.distanceTo(be);if(f||(ii&&F<Pi*1.06?(ii=!1,_t("enterAtmosphere",Se)):!ii&&F>Pi*1.12&&(ii=!0)),zn&&!Qn){let O=xt.subVectors(He,De).dot(an);if($n&&O>0!=En>0){let J=En/(En-O||1e-6);wr.lerpVectors(W,He,J).sub(De),wr.addScaledVector(an,-wr.dot(an)),wr.length()<Ct.innerR+1&&(Qn=!0,_t("jumpGate",st))}En=O,W.copy(He),$n=!0}}for(let F=0;F<M.length;F++)M[F]&&M[F].commit()},gravityAt(N,Q){if(f)return Q.set(0,0,0);xt.subVectors(be,N);let ne=xt.length(),ie=Pi*2.5;if(ne>=ie||ne<1)return Q.set(0,0,0);let ve=1-(ne-Pi)/(ie-Pi);return Q.copy(xt).multiplyScalar(3*Math.min(1,ve)*ve/ne)},heightAt(){return-1/0},groundNormalAt(N,Q,ne){return ne.set(0,1,0)},hazardAt(){return null},collideSphere(N,Q,ne){let ie=Et.collide(N.x,N.y,N.z,Q,ne);for(let ve=0;ve<wt.length;ve++){let He=Oa(wt[ve],N.x,N.y,N.z,Q,Ha);He>ie&&(ie=He,ne.copy(Ha))}return ie},raycast(N,Q,ne,ie){if(!(ne>0))return!1;let ve=1/0,He=null;Et.raycast(N.x,N.y,N.z,Q.x,Q.y,Q.z,ne)&&(ve=Et.hit.t,He=Et.hit.collider.ref,Rs.copy(Et.hit.normal));for(let F=0;F<wt.length;F++){let O=Ts(wt[F],N.x,N.y,N.z,Q.x,Q.y,Q.z,Math.min(ne,ve),Ha);O>=0&&O<ve&&(ve=O,He=null,Rs.copy(Ha))}return ve===1/0?!1:(ie&&(ie.dist=ve,ie.point&&ie.point.set(N.x+Q.x*ve,N.y+Q.y*ve,N.z+Q.z*ve),ie.normal&&ie.normal.copy(Rs),ie.ref=He&&He.destructible||He&&He.kind==="asteroid"?He:null),!0)},obstaclesNear(N,Q,ne){let ie=Et.near(N,Q,ne,0);for(let ve=0;ve<wt.length;ve++){let He=wt[ve],F=Q+He.radius;He.position.distanceToSquared(N)<F*F&&(ne[ie++]=He)}return ne.length>ie&&(ne.length=ie),ie},hitObstacle(N,Q,ne){!N||N.kind!=="asteroid"||!N.destructible||!N.alive||!(Q>0)||(N.hp-=Q,N.hp<=0&&ct(N))},spawnPoints(N,Q,ne){ne=ne||[],Q=Math.max(0,Q|0);let ie=Zi((c^Er(N||"air")^Math.imul(++cn,2654435761))>>>0),ve=(J,pe)=>{(!ne[J]||!ne[J].isVector3)&&(ne[J]=new re),ne[J].copy(pe)},He=i&&i.player,F=He&&He.position?He.position:Ce,O=0;if(N==="crate"||N==="core"){let J=bt.map(pe=>({c:pe.center,r:pe.radius*.9,flat:pe.flat,q:pe.q})).concat([{c:I,r:300,flat:.5,q:null}]);for(let pe=0;pe<Q*80&&O<Q;pe++){let Ee=J[Math.floor(ie()*J.length)],V=ie()*2-1,Me=ie()*ni,ut=Math.sqrt(1-V*V),dt=(.25+.75*Math.cbrt(ie()))*Ee.r;if(xt.set(ut*Math.cos(Me)*dt,V*dt*Ee.flat,ut*Math.sin(Me)*dt),Ee.q&&xt.applyQuaternion(Ee.q),xt.add(Ee.c),xt.length()>nr-150||Et.overlaps(xt.x,xt.y,xt.z,9))continue;let A=!0;for(let D=0;D<O;D++)if(ne[D].distanceTo(xt)<(pe<Q*40?110:50)){A=!1;break}A&&ve(O++,xt)}}for(let J=0;O<Q&&J<Q*120;J++){let pe=ie()*2-1,Ee=ie()*ni,V=Math.sqrt(1-pe*pe),Me=400+ie()*800;if(xt.set(V*Math.cos(Ee),pe*.6,V*Math.sin(Ee)).normalize().multiplyScalar(Me).add(F),xt.length()>nr-200&&xt.setLength(nr-200-ie()*300),xt.distanceTo(be)<Pi*1.15+80||xt.distanceTo(ot)<at+80||Et.overlaps(xt.x,xt.y,xt.z,30))continue;let ut=!0,dt=J<Q*60?260:120;for(let A=0;A<O;A++)if(ne[A].distanceTo(xt)<dt){ut=!1;break}ut&&ve(O++,xt)}return ne.length=O,ne},activateJumpGate(){if(!zn){zn=!0,In=0,$n=!1,Qn=!1;let N=i&&i.player;xt.copy(N&&N.position?N.position:Ce).sub(De),xt.lengthSq()<1&&xt.set(0,0,1),an.copy(xt.normalize()),xe.quaternion.setFromUnitVectors(Tp,an),xe.scale.setScalar(.05),xe.visible=!0,Gt.nx=an.x,Gt.ny=an.y,Gt.nz=an.z,Gt.active=!0,Dt.jumpGatePosition=De}return De},dispose(){if(Rn){Rn=!1,_.parent&&_.parent.remove(_),oe.dispose();for(let N of Ge)N.dispose();for(let N of Mt)N.dispose();for(let N of L)N.dispose();for(let N of x)N.dispose();for(let N of y)N.dispose();for(let N of a)N.dispose();Et.clear()}},_debug:{rockRecs:Oe,fields:bt,cols:Et,gatePos:De,moonPos:ot,moonR:at,landmarkPos:I,bodies:Ht,body:oe,timings:{sky:rt-o,rocks:S-rt,total:Ei-o}}},cn=0;return Dt}var bp=Math.PI/180,As=1100,Rp=120,Ap=Math.cos(1.6*bp),yp=230,wp=3.4,uc=3.4,dc=4.5,pc=460,Cp=85,Pp=2.2,hc=6,Lp=8,ys=10,ws=10,mc=new re(0,0,1);function Pr(i,t,o,l){let s=i.index?i.toNonIndexed():i;for(let r of Object.keys(s.attributes))r!=="position"&&s.deleteAttribute(r);let f=s.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return s.setAttribute("color",new Ri(c,3)),s}function Ip(){let i=new Cn(1,1,1,10,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new Cn(.32,.32,1,6,1,!0);return t.rotateX(Math.PI/2),t.translate(0,0,.5),bn([Pr(i,.35,.35,.35),Pr(t,2.2,2.2,2.2)])}function Dp(){let i=[Pr(new Bn(1,.07,4,20),1,1,1),Pr(new Bn(.55,.05,4,16),.8,.8,.8)];for(let t=0;t<4;t++){let o=new Ki(2,.05,.05);o.rotateZ(t*Math.PI/4),i.push(Pr(o,.75,.75,.75))}return bn(i)}function Np(){let i=[],t=new Bn(1,.045,4,24),o=new Bn(1,.045,4,24);o.rotateX(Math.PI/2);let l=new Bn(1,.045,4,24);l.rotateY(Math.PI/2);let s=new Bn(1,.035,4,24);s.rotateY(Math.PI/4);let f=new Bn(1,.035,4,24);f.rotateY(-Math.PI/4);for(let c of[t,o,l,s,f])i.push(Pr(c,1,1,1));return bn(i)}function Rv(i,t){t=t||{};let o=!!t.arena,l=i.scene,s=Y=>(Y.visible=!1,Y.frustumCulled=!1,l.add(Y),Y),f=Y=>new Yi({vertexColors:!0,color:Y,transparent:!0,blending:Hn,depthWrite:!1,fog:!1,side:bi}),c=Ip(),r=Dp(),m=Np(),n=[];for(let Y=0;Y<hc;Y++)n.push({mesh:s(new wn(c,f(Y===0?new Je(3.4,.7,1.4):new Je(3.6,.45,.4)))),life:0});let _=f(new Je(1.3,3.4,.8)),x=[];for(let Y=0;Y<Lp;Y++)x.push({mesh:s(new wn(r,_)),alive:!1,pos:new re,dir:new re,target:null,speed:0,life:0,visual:!1,spin:0});let y=f(new Je(1,2.8,.6)),a=[];for(let Y=0;Y<ys;Y++)a.push(s(new wn(m,y)));let L=new io({transparent:!0,blending:Hn,depthWrite:!1,fog:!1});{let Y=Tn(1).sub(_r.dot(gr).abs().clamp(0,1));L.colorNode=mn(.22,.75,1.6).mul(Y.pow(3.2).mul(.85).add(.012))}let le=new to(1,24,16),X=[];for(let Y=0;Y<ws;Y++)X.push(s(new wn(le,L)));let ue=new re,$=new re,U={dist:0,point:new re,normal:new re,ref:null},be=new Je(3.4,.7,1.4),Ce=new Je(2,1.2,4),Be=new Je(1.3,3.4,.8),at=()=>typeof i.rng=="function"?i.rng():Math.random(),ot=(Y,de)=>{i.audio&&i.audio.play&&i.audio.play(Y,de)};function It(Y){let de=Fo[Y],Oe=i.player;if(!de||!Oe||!Oe.pw)return null;let ae=Oe.pw,Ve=!o&&i.gear&&i.gear.pwdurK||1;switch(Y){case"net":ae.net=de.dur*Ve,ae.nets=Math.min(6,(ae.nets||0)+de.charges);break;case"infinity":ae.infinity=de.dur*Ve,Oe.energy=1;break;case"emp":o||P(Oe.position,!0);break;case"nano":ae.nano=de.dur*Ve;break;default:ae[Y]=Math.max(ae[Y]||0,de.dur*Ve)}return ot("upgrade"),i.fx&&i.fx.shockwave&&i.fx.shockwave(Oe.position,.7,Xe.set(de.glow[0],de.glow[1],de.glow[2])),de}let Xe=new Je,Wt=!1,yt=0,Xt=0,Ze=0;function ce(Y,de,Oe,ae,Ve){let ke=Y.mesh;ke.position.copy(de),ke.quaternion.setFromUnitVectors(mc,Oe),ke.scale.set(Ve,Ve,Math.max(1,ae)),ke.visible=!0}function nt(Y,de,Oe,ae){if(!de)return;Wt=!0;let Ve=i.enemies,ke=i.world,M=As,S=null;ke&&ke.raycast&&ke.raycast(de,Oe,As,U)&&(M=U.dist,S=U.ref);let w=Ve&&Ve.nearestInCone?Ve.nearestInCone(de,Oe,Ap,M):null,I=Rp*(ae||1)*Y;w&&w.alive!==!1?(M=Math.max(1,de.distanceTo(w.position)-(w.radius||2)*.5),Ve.damage&&Ve.damage(w,I,w.position,"player")):S&&ke.hitObstacle&&ke.hitObstacle(S,I,U.point),ce(n[0],de,Oe,M,.55+.12*Math.sin(i.time.now*60)),n[0].life=.05,Ze-=Y,Ze<=0&&M<As-1&&i.fx&&i.fx.sparks&&(Ze=.06,ue.copy(de).addScaledVector(Oe,M),i.fx.sparks(ue,$.copy(Oe).negate(),be,5)),yt-=Y,yt<=0&&(yt=.11,ot("laser",{volume:.45,pitch:.55})),Xt-=Y,Xt<=0&&t.onBeam&&(Xt=.1,t.onBeam(de,Oe,M))}let ft=1;function Ht(Y,de,Oe){let ae=n[ft];ft=ft+1>=hc?1:ft+1,ce(ae,Y,de,Oe,.6),ae.life=.14}function k(Y,de,Oe,ae,Ve){let ke=null;for(let M of x)if(!M.alive){ke=M;break}ke&&(ke.alive=!0,ke.visual=!!Ve,ke.pos.copy(Y),ke.dir.copy(de).normalize(),ke.target=Oe||null,ke.speed=yp+(ae||0),ke.life=uc,ke.spin=at()*6,ke.mesh.visible=!0,Ve||(ot("missile",{pitch:1.5}),t.onNetShot&&t.onNetShot(Y,ke.dir,Oe&&Oe.id?Oe.id:0)))}function te(Y){!Y||Y.alive===!1||(Y.isRemote?t.onNetHit&&t.onNetHit(Y):Y.netT=Math.max(Y.netT||0,Y.type==="carrier"||Y.type==="generator"?1.5:dc),i.fx&&i.fx.sparks&&i.fx.sparks(Y.position,$.set(0,1,0),Be,16),ot("lock",{pitch:.7}))}function _e(Y){let de=i.enemies,Oe=de&&de.list?de.list:[];for(let ae of x){if(!ae.alive)continue;ae.life-=Y;let Ve=ae.target&&ae.target.alive!==!1&&ae.target.position?ae.target:null;if(Ve){ue.subVectors(Ve.position,ae.pos).normalize();let S=Math.acos(kt(ue.dot(ae.dir),-1,1));if(S>1e-4){let w=Math.min(1,wp*Y/S);ae.dir.lerp(ue,w).normalize()}}ae.pos.addScaledVector(ae.dir,ae.speed*Y);let ke=null;if(Ve&&ae.pos.distanceTo(Ve.position)<(Ve.radius||3)+3.5)ke=Ve;else if(!ae.visual)for(let S=0;S<Oe.length;S++){let w=Oe[S];if(w.alive!==!1&&ae.pos.distanceToSquared(w.position)<((w.radius||3)+3)**2){ke=w;break}}if(ke||ae.life<=0){ae.alive=!1,ae.mesh.visible=!1,ke&&!ae.visual&&te(ke);continue}ae.spin+=Y*7;let M=.9+1.6*kt(1-ae.life/uc,0,1)*1.5;ae.mesh.position.copy(ae.pos),ae.mesh.quaternion.setFromUnitVectors(mc,ae.dir),ae.mesh.rotateZ(ae.spin),ae.mesh.scale.setScalar(Math.min(3.2,M))}}function P(Y,de){let Oe=i.fx;if(Oe&&(Oe.shockwave&&(Oe.shockwave(Y,6,Ce),Oe.shockwave(Y,3.2,Ce)),Oe.explosion&&Oe.explosion(Y,1.4,Ce),Oe.shake&&i.player&&i.player.position.distanceTo(Y)<600&&Oe.shake(.6)),ot("explosionL",{pitch:.6}),!de||o)return;let ae=i.enemies,Ve=ae&&ae.list?ae.list.slice():[];for(let ke of Ve){if(!ke.alive)continue;let M=ke.position.distanceTo(Y);M>pc||(ke.netT=Math.max(ke.netT||0,Pp),ae.damage&&ae.damage(ke,Cp*(1-.5*M/pc)*(i.player.pw.damage>0?2:1),Y,"player"))}}function Le(){let Y=i.time.now,de=i.player,Oe=0,ae=0,Ve=(S,w)=>{if(Oe>=ys)return;let I=a[Oe++];I.visible=!0,I.position.copy(S),I.rotation.set(Y*.7,Y*1.1,0),I.scale.setScalar(w*1.55)},ke=(S,w)=>{if(ae>=ws)return;let I=X[ae++];I.visible=!0,I.position.copy(S),I.scale.setScalar(w*(1.75+.06*Math.sin(Y*6)))};de&&de.alive!==!1&&de.pw&&(de.pw.aegis>0&&(de.pw.aegis>1.5||Math.sin(Y*20)>0)&&ke(de.position,de.radius||2.6),de.pw.netted>0&&Ve(de.position,de.radius||2.6));let M=i.enemies&&i.enemies.list?i.enemies.list:[];for(let S=0;S<M.length;S++){let w=M[S];w.alive!==!1&&((w.netT>0||w.flags&8)&&Ve(w.position,w.radius||3),w.flags&4&&ke(w.position,w.radius||2.8))}for(let S=Oe;S<ys;S++)a[S].visible=!1;for(let S=ae;S<ws;S++)X[S].visible=!1}let oe=.5,Mt=null,Ke=[];function Ye(Y){let de=i.world,Oe=i.pickups;if(o||!de||!Oe||!de.spawnPoints||!i.player||i.player.alive===!1||(de!==Mt&&(Mt=de,oe=.6),oe-=Y,oe>0))return;let ae=0;for(let S=0;S<Oe.list.length;S++)Oe.list[S].kind==="power"&&ae++;let Ve=de.kind==="surface";if(ae>=(Ve?5:7)){oe=2;return}let M=Ve||at()<.5?"crate":"air";if(de.spawnPoints(M,1,Ke),Ke.length){let S=Pa(at,de.envId,Ve?"surface":"space");Oe.spawn("power",Ke[0],{power:S,life:90})}oe=ae<3?.5:5+at()*4}function Ge(Y){!Wt&&n[0].life<=0&&(n[0].mesh.visible=!1),Wt=!1;for(let de of n)de.life>0&&(de.life-=Y,de.life<=0&&(de.mesh.visible=!1));_e(Y),Le(),Ye(Y)}let Re=[],Kt=[],Qe=[],wt=[],rt={x:0,y:0,behind:!1};function Et(Y,de,Oe,ae){Re.length=0,Qe.length=0;let Ve=i.player;if(Ve&&Ve.pw&&Ve.alive!==!1){for(let S of Ca){let w=S.id==="net"?Ve.pw.nets:Ve.pw[S.id];if(!(w>0)||S.id==="emp")continue;let I=Kt[Re.length];I||(I={name:"",color:"",frac:0,text:""},Kt.push(I)),I.name=S.short,I.color=S.color,S.id==="net"?(I.text="\xD7"+w,I.frac=kt(Ve.pw.net/S.dur,0,1)):(I.text=w>=60?Math.floor(w/60)+":"+String(Math.floor(w%60)).padStart(2,"0"):Math.ceil(w)+"s",I.frac=kt(w/S.dur,0,1)),Re.push(I)}if(Ve.pw.netted>0){let S=Kt[Re.length];S||(S={name:"",color:"",frac:0,text:""},Kt.push(S)),S.name="NETTED",S.color="#ff6a6a",S.text=Math.ceil(Ve.pw.netted)+"s",S.frac=kt(Ve.pw.netted/dc,0,1),Re.push(S)}let M=i.pickups?i.pickups.list:[];for(let S=0;S<M.length&&Qe.length<10;S++){let w=M[S];if(w.kind!=="power"||w.claimT>0)continue;let I=w.position.distanceTo(Ve.position);if(I>1600||(de(w.position,rt),rt.behind||rt.x<0||rt.x>Oe||rt.y<0||rt.y>ae))continue;let G=Fo[w.power];if(!G)continue;let z=wt[Qe.length];z||(z={x:0,y:0,color:"",label:"",dist:0},wt.push(z)),z.x=rt.x,z.y=rt.y,z.color=G.color,z.label=G.short,z.dist=I,Qe.push(z)}}Y.powers=Re,Y.items=Qe;let ke=Ve&&Ve.weaponName||"";Ve&&Ve.pw&&(Ve.pw.laser>0&&(ke="LASER BEAM"),Ve.pw.nets>0?ke+=" \xB7 NETS \xD7"+Ve.pw.nets:Ve.pw.storm>0&&(ke+=" \xB7 MISSILE STORM")),Y.weaponName=ke}function bt(){for(let Y of n)Y.life=0,Y.mesh.visible=!1;for(let Y of x)Y.alive=!1,Y.mesh.visible=!1;for(let Y of a)Y.visible=!1;for(let Y of X)Y.visible=!1;Mt=null}return{activate:It,laser:nt,remoteBeam:Ht,launchNet:k,emp:P,update:Ge,hud:Et,clear:bt}}var ln="#5fe3ff",on="#ffd25a",zo="#ff4a5a",Lr="#ff9a3c",fa="#ff4fd8",Vo="#6dff9a",Up="#58b6ff",gc="#a8dcff",aa='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',en=Math.PI*2,_c={space:1,surface:1,transition:1,foot:1},Op={planet:0,pickup:1,gate:2,enemy:3,objective:4,story:4,derelict:5},Fp=["rgba(95,227,255,0.55)",on,ln,zo,fa,"#7dffb0"],Cs=[zo,fa,on],vc=["upgrade0","upgrade1","upgrade2"],Ps=["toggleTilt","toggleInvert","toggleAutoFire"],Ec=["TILT STEERING","INVERT Y","AUTO-FIRE"],Hp=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],xc=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2","campaign","newCampaign","map","hangar","respawn","use"],Wo=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause","map","hangar"],Dr={};for(let i=0;i<Wo.length;i++)Dr[Wo[i]]=["f:"+Wo[i]+":0","f:"+Wo[i]+":1"];for(let i of["thrust","slow","use","land","exit"])Dr[i]=["f:"+i+":0","f:"+i+":1"];var Mc=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],Bp=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Gp=/HYPER|JUMP|WARP/i,kp=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,Vp=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,zp={brake:!0,jump:!1},Ls={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},Ir=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],rn=(i,t,o)=>i<t?t:i>o?o:i,Sc=[];function Ro(i){return i=Math.round(i),i>=0&&i<5e3?Sc[i]||(Sc[i]=""+i):""+i}var Tc=[],bc=[];function sa(i){if(!(i>0))return"";if(i<995){let o=Math.round(i/10);return Tc[o]||(Tc[o]=o*10+" m")}let t=Math.min(9999,Math.round(i/100));return bc[t]||(bc[t]=(t/10).toFixed(1)+" km")}var la=i=>Math.round(i||0).toLocaleString("en-US"),Rc=new Map;function ca(i,t){if(typeof i=="string")return i||t;let o;if(typeof i=="number")o=i&16777215;else if(i&&typeof i.r=="number")o=rn(Math.round(i.r*255),0,255)<<16|rn(Math.round(i.g*255),0,255)<<8|rn(Math.round(i.b*255),0,255);else return t;let l=Rc.get(o);return l===void 0&&(l="#"+o.toString(16).padStart(6,"0"),Rc.set(o,l)),l}function Ao(i,t){let o=i.charAt(0)==="#"?i.slice(1):i;o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let l=parseInt(o,16);return o.length!==6||isNaN(l)?i:"rgba("+(l>>16&255)+","+(l>>8&255)+","+(l&255)+","+t+")"}function Gi(i,t,o,l,s,f){f=Math.max(0,Math.min(f,l/2,s/2)),i.beginPath(),i.roundRect?i.roundRect(t,o,l,s,f):(i.moveTo(t+f,o),i.arcTo(t+l,o,t+l,o+s,f),i.arcTo(t+l,o+s,t,o+s,f),i.arcTo(t,o+s,t,o,f),i.arcTo(t,o,t+l,o,f),i.closePath())}var ua=44,Is=new Float32Array(ua),Ac=new Float32Array(ua),yc=new Float32Array(ua);{let i=1234567,t=()=>(i=i*1103515245+12345&2147483647)/2147483647;for(let o=0;o<ua;o++)Is[o]=t()*en,Ac[o]=.7+t()*1.1,yc[o]=t()}function yv(i){let t=i.getContext("2d"),o=document.createElement("canvas");o.width=o.height=4;let l=o.getContext("2d"),s="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,c=1,r=1,m=1,n=1,_=0,x=0,y=!1,a={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},L=new Map,le={};for(let e=0;e<xc.length;e++)le[xc[e]]=0;let X={resize:rt,draw:Lo,hit:Kt,setCampaign:ue,mode:"",W:1,H:1,pressed:le,focus:-1,screenAge:0,drawMs:0};function ue(e){if(e=!!e,e!==y&&(y=e,x>0)){x++,L.clear(),lt.clear(),dt=null;for(let u=0;u<3;u++)Pt[u].gen=-1;wt(),Et()}}function $(e,u,p,g,h,d,v){return{size:e,weight:u,color:p,spacing:g||0,outline:!!h,upper:!!d,font:"",cache:new Map,max:v||48}}let U={title:$(50,900,"#ffffff",11),eyebrow:$(10.5,800,ln,5,!1,!0),sub:$(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:$(12.5,800,on,2.5),newBest:$(16,900,on,4),h1:$(30,900,"#ffffff",8,!0,!0),h2:$(20,900,"#ffffff",6,!1,!0),h2red:$(20,900,"#ff5a6e",6,!1,!0),big:$(46,900,"#ffffff",1),label:$(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:$(9,800,ln,3,!1,!0),obj:$(12.5,800,"#ffffff",.5,!1,!0),objS:$(10.5,800,"#ffffff",.3,!1,!0),hint:$(10.5,600,"rgba(225,240,255,0.9)",.3),notice:$(11,700,"#ffffff",.4),weapon:$(9,800,ln,1.4,!1,!0),locked:$(8.5,900,on,3,!0),tag:$(7.5,900,on,1.5),alt:$(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:$(19,900,"#ffffff",1),steer:$(9,800,"rgba(200,240,255,0.85)",3,!0),trans:$(26,900,"#ffffff",9,!0,!0),transSub:$(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:$(8,700,"rgba(160,230,255,0.8)",1)},be=[];for(let e in U)be.push(U[e]);let Ce={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},Be=(e,u)=>e+" "+Math.round(u*n*10)/10+"px "+aa;function at(){Ce.fps=Be(800,15),Ce.perf=Be(600,9.5),Ce.perfS=Be(600,9),Ce.score=Be(800,16),Ce.credits=Be(700,11),Ce.val=Be(700,10),Ce.num=Be(800,15),Ce.tiny=Be(700,8.5),Ce.btnNum=Be(900,12.5);for(let e=0;e<be.length;e++){let u=be[e];u.font=Be(u.weight,u.size),u.cache.clear()}}let ot=e=>Math.round(e*m)/m;function It(e,u){let p=document.createElement("canvas");p.width=Math.max(1,Math.ceil(e*m)),p.height=Math.max(1,Math.ceil(u*m));let g=p.getContext("2d");return g.setTransform(m,0,0,m,0,0),{c:p,g,w:p.width/m,h:p.height/m,tw:0,pad:0,used:0}}function Xe(e,u,p,g,h,d){let v=L.get(e);return v===void 0&&(v=It(u,p),g(v.g,u,p,h,d),L.set(e,v)),v}function Wt(e,u){e.font=u.font,s&&(e.letterSpacing=(u.spacing*n).toFixed(2)+"px")}function yt(e,u){let p=e.cache.get(u);if(p===void 0){let g=e.upper?u.toUpperCase():u;Wt(l,e);let h=s?e.spacing*n:0,d=Math.max(1,l.measureText(g).width-h),v=Math.ceil((e.outline?3:1.5)*n),R=Math.ceil(e.size*n*1.45)+v*2;p=It(d+v*2+h,R);let H=p.g;Wt(H,e),H.textBaseline="middle",H.textAlign="left",e.outline&&(H.lineJoin="round",H.lineWidth=3*n,H.strokeStyle="rgba(0,0,0,0.5)",H.strokeText(g,v,R/2)),H.fillStyle=e.color,H.fillText(g,v,R/2),p.tw=d,p.pad=v,e.cache.size>=e.max&&Xt(e.cache),e.cache.set(u,p)}return p.used=_,p}function Xt(e){for(let[u,p]of e)_-p.used>60&&e.delete(u);e.size>120&&e.clear()}function Ze(e,u,p,g,h,d){if(!u)return 0;let v=yt(e,u);return t.globalAlpha=d,t.drawImage(v.c,ot(p-v.pad-v.tw*h),ot(g-v.h/2),v.w,v.h),v.tw}function ce(e,u,p,g,h,d,v){if(!u)return 0;let R=yt(e,u),H=R.tw>v?v/R.tw:1;return t.globalAlpha=d,t.drawImage(R.c,ot(p-(R.pad+R.tw*h)*H),ot(g-R.h/2),R.w*H,R.h),R.tw*H}let nt="",ft=null,Ht=null,k="",te=-1;function _e(){nt="",ft=null,Ht=null,k="",te=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function P(e){e!==ft&&(t.fillStyle=e,ft=e)}function Le(e){e!==Ht&&(t.strokeStyle=e,Ht=e)}function oe(e){e!==te&&(t.lineWidth=e,te=e)}function Mt(e,u,p,g,h,d){g!==nt&&(t.font=g,nt=g),d!==k&&(t.textAlign=d,k=d),P(h),t.fillText(e,u,p)}let Ke=[];for(let e=0;e<32;e++)Ke.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Ye=0;function Ge(e,u,p,g,h){if(Ye>=Ke.length)return;let d=Ke[Ye++];d.id=e,d.x=u,d.y=p,d.w=g,d.h=h,d.cx=u+g/2,d.cy=p+h/2,d.r=0}function Re(e,u,p,g){if(Ye>=Ke.length)return;let h=Ke[Ye++];h.id=e,h.cx=u,h.cy=p,h.r=g,h.x=u-g,h.y=p-g,h.w=h.h=2*g}function Kt(e,u){let p=null,g=1e9,h=10*n,d=5*n;for(let v=Ye-1;v>=0;v--){let R=Ke[v],H;if(R.r>0){let q=e-R.cx,he=u-R.cy;H=Math.sqrt(q*q+he*he)/(R.r+h)}else H=Math.max(Math.abs(e-R.cx)/(R.w/2+d),Math.abs(u-R.cy)/(R.h/2+d));H<=1&&H<g&&(g=H,p=R.id)}return p}function Qe(e,u,p){let g=u*Math.PI/180;e.x=a.fx+Math.cos(g)*p,e.y=a.fy+Math.sin(g)*p}function wt(){let e=n;a.perfX=6*e,a.perfY=6*e,a.perfW=160*e,a.tb=38*e,a.tbY=10*e,a.pauseX=c-10*e-a.tb,a.muteX=a.pauseX-a.tb-7*e,a.camX=a.muteX-a.tb-7*e,a.mapX=a.camX-a.tb-7*e,a.hangarX=a.mapX-a.tb-7*e,a.scW=124*e,a.scH=a.tb,a.scR=(y?a.hangarX:a.camX)-10*e,a.scX=a.scR-a.scW,a.scY=a.tbY;let u=a.perfX+a.perfW+10*e,p=a.scX-10*e;a.obW=Math.max(150*e,Math.min(310*e,p-u)),a.obH=66*e,a.obY=4*e;let g=c/2;g-a.obW/2<u&&(g=u+a.obW/2),g+a.obW/2>p&&(g=p-a.obW/2),a.obCx=g,a.obX=g-a.obW/2,a.obBarX=a.obX+a.obW*.12,a.obBarW=a.obW*.76,a.obBarY=42*e,a.fr=46*e,a.sr=30*e,a.fx=c-82*e,a.fy=r-78*e,Qe(a.boost,180,92*e),Qe(a.missile,228,92*e),Qe(a.sit,276,92*e),Qe(a.sit2,230,170*e),a.radR=46*e,a.wingW=150*e,a.wingH=58*e;let h=a.radR+8*e+a.wingW;a.dcx=Math.min(c/2,a.boost.x-a.sr-14*e-h),a.dashB=r-8*e,a.radCx=a.dcx,a.radCy=a.dashB-a.radR,a.lwX=a.dcx-h,a.rwX=a.dcx+a.radR+8*e,a.wY=a.dashB-a.wingH,a.segGap=2*e,a.segH=7*e,a.segW=(a.wingW-24*e-9*a.segGap)/10,a.dmgR=Math.min(c,r)*.31,a.arrL=c*.4,a.arrR=rn(a.missile.x-a.sr-18*e-c/2,c*.2,c*.4),a.arrU=rn(r/2-a.obY-a.obH-10*e,r*.2,r*.4),a.arrD=rn(a.radCy-a.radR-12*e-r/2,r*.15,r*.4),a.noteX=a.perfX,a.noteW=250*e,a.noteH=20*e,a.warnY=a.obY+a.obH+15*e,a.ghostX=Math.max(96*e,c*.15),a.ghostY=r-112*e,a.wide=c/r>=1.5,a.wide?(a.mCardW=Math.min(360*e,c*.42),a.mCardX=c-16*e-a.mCardW,a.mCardH=300*e,a.mCardY=Math.max(a.tbY+a.tb+8*e,(r-a.mCardH)/2+12*e),a.mCardY+a.mCardH>r-8*e&&(a.mCardH=r-8*e-a.mCardY),a.mLX=a.mCardX/2+4*e,a.mY=Math.max(96*e,r*.27)):(a.mLX=c/2,a.mY=Math.max(92*e,r*.16)),a.mStartW=240*e,a.mStartH=52*e,a.mStartY=a.mY+116*e,a.upY0=26*e,a.upCardY=90*e,a.obGrad=t.createLinearGradient(a.obBarX,0,a.obBarX+a.obBarW,0),a.obGrad.addColorStop(0,fa),a.obGrad.addColorStop(1,ln),a.noteGrad=t.createLinearGradient(a.noteX,0,a.noteX+a.noteW,0),a.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),a.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),a.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let d=Math.min(c,r),v=Math.hypot(c,r);a.vig=t.createRadialGradient(c/2,r/2,d*.32,c/2,r/2,v*.58),a.vig.addColorStop(0,"rgba(255,30,50,0)"),a.vig.addColorStop(1,"rgba(255,30,50,0.7)"),a.trGrad=[];let R=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let H=0;H<3;H++){let q=t.createRadialGradient(c/2,r/2,0,c/2,r/2,v*.6);q.addColorStop(0,R[H]+"0.42)"),q.addColorStop(.5,R[H]+"0.14)"),q.addColorStop(1,R[H]+"0)"),a.trGrad.push(q)}a.menuGrad=t.createLinearGradient(0,0,0,r),a.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),a.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),a.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function rt(e,u,p){let g=Math.max(1,e),h=Math.max(1,u),d=Math.min(p||1,f?1.5:2);if(!(g===c&&h===r&&d===m&&x>0)){c=g,r=h,m=d,i.width=Math.round(c*m),i.height=Math.round(r*m),n=rn(Math.min(r/393,c/800),.7,1.7),X.W=c,X.H=r,x++,L.clear(),lt.clear(),dt=null,we=-1,K=-1;for(let v=0;v<3;v++)Pt[v].gen=-1;at(),wt(),Et()}}function Et(){Xe(Mc[3],a.perfW,72*n,ae),Xe("obj",a.obW,a.obH,Ve),Xe("score",a.scW,a.scH,ke),Xe("wingL",a.wingW,a.wingH,Ie),Xe("wingR",a.wingW,a.wingH,Ct),Xe("radar",2*a.radR+4*n,2*a.radR+4*n,z),Xe("ret",48*n,48*n,xe),Xe("glowG",96*n,96*n,G,on),Xe("glowC",96*n,96*n,G,ln);for(let u=0;u<2;u++){for(let p=7;p<Wo.length;p++)Xe(Dr[Wo[p]][u],a.tb,a.tb,S,Wo[p],u);for(let p=0;p<7;p++){let g=Wo[p],h=2*(p<2?a.fr:a.sr)+16*n;Xe(Dr[g][u],h,h,I,g,u)}}let e=Math.min(70,r*.16);we=K=e,Xe("stickB",2*e+8*n,2*e+8*n,De,e),Xe("stickG",2*e+8*n,2*e+8*n,De,e),Xe("stickK",e*.84+6*n,e*.84+6*n,St,e),yt(U.locked,"LOCKED"),yt(U.tag,"LOCK"),yt(U.alt,"ALT"),yt(U.steer,"DRAG TO STEER")}function bt(e,u,p,g,h,d,v,R){let H=e.createLinearGradient(0,p,0,p+h);if(H.addColorStop(0,R?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),H.addColorStop(1,R?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Gi(e,u,p,g,h,d),e.fillStyle=H,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(u+d,p+1.5),e.lineTo(u+g-d,p+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),v){let q=Math.min(12*n,g*.25,h*.45),he=.75;e.strokeStyle=v,e.lineWidth=1.6*n,e.lineCap="round",e.beginPath(),e.moveTo(u+he,p+d+q),e.lineTo(u+he,p+d),e.arcTo(u+he,p+he,u+d,p+he,d-he),e.lineTo(u+d+q,p+he),e.moveTo(u+g-he,p+h-d-q),e.lineTo(u+g-he,p+h-d),e.arcTo(u+g-he,p+h-he,u+g-d,p+h-he,d-he),e.lineTo(u+g-d-q,p+h-he),e.stroke()}}function Y(e,u,p,g,h,d,v,R,H){e.font=d+" "+h*n+"px "+aa;let q=s&&H?H*n:0;s&&(e.letterSpacing=q+"px"),e.fillStyle=v,e.textAlign=R,e.textBaseline="middle",e.fillText(u,p+(R==="center"?q/2:R==="right"?q:0),g),s&&(e.letterSpacing="0px")}function de(e,u,p,g,h){e.font=g+" "+p*n+"px "+aa;let d=s&&h?h*n:0;s&&(e.letterSpacing=d+"px");let v=e.measureText(u).width-d;return s&&(e.letterSpacing="0px"),v}function Oe(e,u,p,g){e.beginPath(),e.moveTo(u,p-g),e.lineTo(u+g,p),e.lineTo(u,p+g),e.lineTo(u-g,p),e.closePath()}function ae(e,u,p){Gi(e,0,0,u,p,8*n),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*n,2*n,p-18*n)}function Ve(e,u,p){bt(e,.5,.5,u-1,p-1,11*n,"rgba(95,227,255,0.55)"),Gi(e,u*.12,a.obBarY,u*.76,4*n,2*n),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function ke(e,u,p){bt(e,.5,.5,u-1,p-1,10*n,null),Y(e,"SCORE",9*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6);let g=de(e,"CREDITS",8,800,1.6);Y(e,"CREDITS",9*n,28*n,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=on,Oe(e,9*n+g+7*n,28*n,3*n),e.fill()}function M(e,u,p,g,h,d){if(e.save(),e.translate(p,g),e.scale(h,h),e.strokeStyle=d,e.fillStyle=d,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),u==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,en),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,en),e.fill();else if(u==="up2"||u==="down2"){let v=u==="up2"?1:-1;e.lineWidth=2.6;for(let R=0;R<2;R++){let H=(R*7-3.5)*v;e.moveTo(-7,H+4*v),e.lineTo(0,H-3*v),e.lineTo(7,H+4*v)}e.stroke()}else if(u==="rocket")e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill();else if(u==="jump")e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke();else if(u==="cam")Gi(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,en),e.stroke(),e.fillRect(-4,-9.5,8,3.5);else if(u==="pause")e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17);else if(u==="use")e.lineWidth=2.2,e.moveTo(-6,9),e.lineTo(-6,-3),e.moveTo(-2,9),e.lineTo(-2,-8),e.moveTo(2,9),e.lineTo(2,-7),e.moveTo(6,9),e.lineTo(6,-4),e.moveTo(-9,2),e.lineTo(-6,6),e.stroke(),e.beginPath(),e.moveTo(-7,10),e.lineTo(7,10),e.stroke();else if(u==="map")e.lineWidth=1.9,e.arc(-1,1,6,0,en),e.stroke(),e.beginPath(),e.ellipse(-1,1,11,3.6,-.35,0,en),e.stroke(),e.beginPath(),e.moveTo(8,-10),e.lineTo(9.2,-7.2),e.lineTo(12,-6),e.lineTo(9.2,-4.8),e.lineTo(8,-2),e.lineTo(6.8,-4.8),e.lineTo(4,-6),e.lineTo(6.8,-7.2),e.closePath(),e.fill();else if(u==="hangar"){e.lineWidth=2,e.beginPath();for(let v=0;v<6;v++){let R=v*Math.PI/3+Math.PI/6;e[v?"lineTo":"moveTo"](Math.cos(R)*9,Math.sin(R)*9)}e.closePath(),e.stroke(),e.beginPath(),e.arc(0,0,3.2,0,en),e.fill()}else(u==="mute"||u==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),u==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function S(e,u,p,g,h){Gi(e,.5,.5,u-1,p-1,11*n),e.fillStyle=h?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),M(e,g==="muted"?"muted":g,u/2,p/2,n*.95,h?"#ffffff":"rgba(235,248,255,0.9)")}let w={fire:{col:ln,ic:"cross",label:"FIRE"},fireA:{col:ln,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:on,ic:"up2",label:"BOOST",track:!0},missile:{col:Lr,ic:"rocket",label:"",track:!0},missileE:{col:Lr,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:gc,ic:"down2",label:"BRAKE"},jump:{col:Vo,ic:"jump",label:"JUMP"},thrust:{col:on,ic:"up2",label:"THRUST",track:!0},slow:{col:gc,ic:"down2",label:"SLOW"},use:{col:ln,ic:"use",label:"USE"},land:{col:Vo,ic:"down2",label:"LAND"},exit:{col:Vo,ic:"up2",label:"EXIT"}};function I(e,u,p,g,h){let d=w[g],v=u/2,R=p/2,H=g==="fire"||g==="fireA",q=H?a.fr:a.sr,he=d.col;d.dim&&(e.globalAlpha=.5);let ye=e.createRadialGradient(v,R-q*.35,q*.1,v,R,q);if(ye.addColorStop(0,h?Ao(he,.5):"rgba(34,54,84,0.6)"),ye.addColorStop(1,h?Ao(he,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(v,R,q,0,en),e.fillStyle=ye,e.fill(),e.lineWidth=(h?2.4:1.7)*n,e.strokeStyle=Ao(he,h?1:.75),e.beginPath(),e.arc(v,R,q-e.lineWidth/2,0,en),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,q-5*n,0,en),e.stroke(),d.track&&(e.lineWidth=3*n,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,q+4.5*n,0,en),e.stroke()),H){e.strokeStyle=Ao(he,.6),e.lineWidth=2*n,e.beginPath();for(let qe=0;qe<4;qe++){let gt=qe*Math.PI/2+Math.PI/4;e.moveTo(v+Math.cos(gt)*(q-1*n),R+Math.sin(gt)*(q-1*n)),e.lineTo(v+Math.cos(gt)*(q-6*n),R+Math.sin(gt)*(q-6*n))}e.stroke()}let ze=h?"#ffffff":Ao(he===ln?"#e8fbff":he,.95);H?(M(e,d.ic,v,R-6*n,n*1.2,ze),Y(e,d.label,v,R+22*n,10,900,h?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),d.tag&&Y(e,d.tag,v,R-31*n,7.5,900,on,"center",1.5)):d.label?(M(e,d.ic,v,R-5*n,n*.95,ze),Y(e,d.label,v,R+15*n,7.5,900,h?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):M(e,d.ic,v,R-6*n,n*.85,ze),e.globalAlpha=1}function G(e,u,p,g){let h=u/2,d=e.createRadialGradient(h,h,0,h,h,h);d.addColorStop(0,Ao(g,.5)),d.addColorStop(.5,Ao(g,.18)),d.addColorStop(1,Ao(g,0)),e.fillStyle=d,e.fillRect(0,0,u,p)}function z(e,u,p){let g=u/2,h=p/2,d=a.radR,v=e.createRadialGradient(g,h,0,g,h,d);v.addColorStop(0,"rgba(10,30,50,0.72)"),v.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(g,h,d,0,en),e.fillStyle=v,e.fill(),e.beginPath(),e.moveTo(g,h),e.arc(g,h,d-2*n,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(g,h,d*.5,0,en),e.stroke(),e.beginPath(),e.moveTo(g-d+3*n,h),e.lineTo(g+d-3*n,h),e.moveTo(g,h-d+3*n),e.lineTo(g,h+d-3*n),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*n,e.beginPath(),e.arc(g,h,d-.75*n,0,en),e.stroke(),e.lineWidth=1.2*n,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let R=0;R<12;R++){let H=R*en/12,q=R%3===0?6:3;e.moveTo(g+Math.cos(H)*(d-1.5*n),h+Math.sin(H)*(d-1.5*n)),e.lineTo(g+Math.cos(H)*(d-q*n),h+Math.sin(H)*(d-q*n))}e.stroke(),e.fillStyle=ln,e.beginPath(),e.moveTo(g,h-6*n),e.lineTo(g+4.5*n,h+4.5*n),e.lineTo(g,h+2*n),e.lineTo(g-4.5*n,h+4.5*n),e.closePath(),e.fill()}function Pe(e,u,p){e.fillStyle="rgba(255,255,255,0.1)";for(let g=0;g<10;g++)e.fillRect(u+g*(a.segW+a.segGap),p,a.segW,a.segH)}function Ie(e,u,p){bt(e,.5,.5,u-1,p-1,10*n,"rgba(95,227,255,0.5)"),Y(e,"SHIELD",12*n,11*n,8,800,"rgba(170,215,255,0.75)","left",1.6),Y(e,"HULL",12*n,33*n,8,800,"rgba(190,255,205,0.7)","left",1.6),Pe(e,12*n,17*n),Pe(e,12*n,39*n)}function Ct(e,u,p){bt(e,.5,.5,u-1,p-1,10*n,"rgba(95,227,255,0.5)"),Y(e,"SPD",12*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6),Y(e,"m/s",69*n,14*n,8,700,"rgba(255,255,255,0.45)","left",.5),Y(e,"BOOST",12*n,30*n,8,800,"rgba(255,225,150,0.7)","left",1.6),Gi(e,50*n,27*n,u-62*n,6*n,3*n),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function xe(e,u,p){let g=u/2,h=p/2,d=10*n;for(let v=0;v<2;v++)e.lineCap="round",e.strokeStyle=v?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(v?1.5:3.5)*n,e.beginPath(),e.arc(g,h,d,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(g,h,d,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(g-d-9*n,h),e.lineTo(g-d-3*n,h),e.moveTo(g+d+3*n,h),e.lineTo(g+d+9*n,h),e.moveTo(g,h+d+3*n),e.lineTo(g,h+d+7*n),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(g,h,1.4*n,0,en),e.fill()}function De(e,u,p,g){let h=u/2,d=p/2,v=e.createRadialGradient(h,d,g*.2,h,d,g);v.addColorStop(0,"rgba(95,227,255,0.03)"),v.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(h,d,g,0,en),e.fillStyle=v,e.fill(),e.lineWidth=1.6*n,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let R=0;R<4;R++){let H=R*Math.PI/2,q=Math.cos(H),he=Math.sin(H),ye=g-9*n;e.beginPath(),e.moveTo(h+q*(ye+4*n),d+he*(ye+4*n)),e.lineTo(h+q*ye-he*4*n,d+he*ye+q*4*n),e.lineTo(h+q*ye+he*4*n,d+he*ye-q*4*n),e.closePath(),e.fill()}}function St(e,u,p,g){let h=u/2,d=p/2,v=g*.42,R=e.createRadialGradient(h,d-v*.4,v*.1,h,d,v);R.addColorStop(0,"rgba(200,250,255,0.75)"),R.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(h,d,v,0,en),e.fillStyle=R,e.fill(),e.lineWidth=1.5*n,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function Bt(e,u,p,g,h,d){let v=Math.min(p/2,14*n);if(h>0){let R=e.createLinearGradient(0,0,u,p);R.addColorStop(0,d?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),R.addColorStop(1,d?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Gi(e,1,1,u-2,p-2,v),e.fillStyle=R,e.fill(),e.strokeStyle=d?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*n,e.stroke(),e.save(),Gi(e,1,1,u-2,p-2,v),e.clip();let H=e.createLinearGradient(0,0,0,p*.55);H.addColorStop(0,"rgba(255,255,255,0.18)"),H.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=H,e.fillRect(0,0,u,p*.55),e.restore()}else Gi(e,1,1,u-2,p-2,v),e.fillStyle=d?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=d?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();h===2?Y(e,g,u/2,p/2+1,19,900,"#ffffff","center",6):h===1?Y(e,g,u/2,p/2+1,16,900,"#ffffff","center",4):Y(e,g,u/2,p/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function E(e,u,p,g){let h=42*n,d=22*n;Gi(e,u,p,h,d,d/2),e.fillStyle=g?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=g?ln:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(g?u+h-d/2:u+d/2,p+d/2,d/2-3.5*n,0,en),e.fillStyle=g?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),Y(e,g?"ON":"OFF",u-8*n,p+d/2,9,900,g?ln:"rgba(255,255,255,0.4)","right",1.5)}function jt(e){return 36*n+e*42*n}function Gt(e,u,p,g){bt(e,.5,.5,u-1,p-1,16*n,"rgba(95,227,255,0.6)",!0),Y(e,"PILOT SETTINGS",18*n,20*n,9.5,800,ln,"left",4);for(let v=0;v<3;v++){let R=jt(v),H=!!(g&1<<v);v&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*n,R-3*n,u-32*n,1)),Y(e,Ec[v],18*n,R+12*n,12,800,"#ffffff","left",1.5),Y(e,Hp[v],18*n,R+27*n,9,600,"rgba(220,235,255,0.55)","left",.2),E(e,u-18*n-42*n,R+9*n,H)}let h=jt(3)+6*n;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*n,h-8*n,u-32*n,1),Y(e,"CONTROLS",18*n,h+6*n,9.5,800,ln,"left",4);let d=112*n;for(let v=0;v<Ir.length;v++){let R=h+24*n+v*15*n;if(R>p-8*n)break;Ir[v][0]&&Y(e,Ir[v][0],18*n,R,8.5,900,"rgba(160,235,255,0.95)","left",1.2),Y(e,Ir[v][1],Ir[v][0]==="KEYS"||!Ir[v][0]?54*n:d,R,9,600,"rgba(230,240,255,0.78)","left",.2)}}function an(e,u,p){let g=u/2;e.save(),e.translate(g,p*.5),e.scale(1,p*.5/(u*.5));let h=e.createRadialGradient(0,0,0,0,0,u*.5);h.addColorStop(0,"rgba(95,227,255,0.16)"),h.addColorStop(.6,"rgba(95,227,255,0.06)"),h.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=h,e.fillRect(-u*.5,-u*.5,u,u),e.restore(),Y(e,"ORBIT DASH",g,12*n,10.5,800,ln,"center",6);let d=de(e,"ORBIT DASH",10.5,800,6)/2+12*n;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(g-d-40*n,12*n,40*n,1),e.fillRect(g+d,12*n,40*n,1),Y(e,"FRONTIER",g,48*n,50,900,"#ffffff","center",11),Y(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",g,84*n,10,700,"rgba(230,242,255,0.75)","center",2.6)}function Yn(e,u,p,g,h){let d=h?"#ff5a6e":on;Gi(e,1,1,u-2,p-2,p/2),e.fillStyle=h?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=Ao(d,.85),e.stroke();let v=14*n,R=p/2;e.fillStyle=d,e.beginPath(),e.moveTo(v,R-6*n),e.lineTo(v+7*n,R+6*n),e.lineTo(v-7*n,R+6*n),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(v-.9*n,R-2.5*n,1.8*n,4.6*n),e.fillRect(v-.9*n,R+3*n,1.8*n,1.6*n),Y(e,g,26*n,p/2+.5,11.5,900,d,"left",2.5)}function Ei(e,u,p,g,h){let d=u/2;if(h){Y(e,h,d,11*n,11,800,ln,"center",6);let H=de(e,h,11,800,6)/2+14*n,q=e.createLinearGradient(d-H-70*n,0,d-H,0);q.addColorStop(0,"rgba(95,227,255,0)"),q.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=q,e.fillRect(d-H-70*n,11*n,70*n,1.2*n);let he=e.createLinearGradient(d+H,0,d+H+70*n,0);he.addColorStop(0,"rgba(95,227,255,0.8)"),he.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=he,e.fillRect(d+H,11*n,70*n,1.2*n)}e.font="900 "+30*n+"px "+aa;let v=s?8*n:0;s&&(e.letterSpacing=v+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*n,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(g,d+v/2,38*n),e.fillStyle="#ffffff",e.fillText(g,d+v/2,38*n),s&&(e.letterSpacing="0px");let R=e.createLinearGradient(d-80*n,0,d+80*n,0);R.addColorStop(0,"rgba(95,227,255,0)"),R.addColorStop(.5,"rgba(95,227,255,0.9)"),R.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=R,e.fillRect(d-80*n,58*n,160*n,2*n)}function ii(e,u,p,g){bt(e,.5,.5,u-1,p-1,10*n,null,!0),Y(e,g,u/2,12*n,8,800,"rgba(255,255,255,0.55)","center",2)}function zn(e,u,p,g,h,d){switch(e.save(),e.translate(p,g),e.scale(h,h),e.strokeStyle=d,e.fillStyle=d,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),u){case"rapid":for(let v=-1;v<=1;v++)e.moveTo(v*6-2.5,9),e.lineTo(v*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,en),e.arc(4.5,-11,2.2,0,en),e.fill();break;case"spread":for(let v=-1;v<=1;v++)e.moveTo(0,10),e.lineTo(v*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,en),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,en),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),M(e,"rocket",p,g,h*1.05,d);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),u==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let v=0;v<6;v++){let R=v*Math.PI/3+Math.PI/6;v?e.lineTo(Math.cos(R)*11,Math.sin(R)*11):e.moveTo(Math.cos(R)*11,Math.sin(R)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let v=0;v<3;v++){let R=8-v*7;e.moveTo(-8,R+3),e.lineTo(0,R-4),e.lineTo(8,R+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function Qn(e,u,p,g){g.length=0;let h=String(u||"").split(/\s+/),d="";for(let v=0;v<h.length;v++){let R=d?d+" "+h[v]:h[v];d&&e.measureText(R).width>p?(g.push(d),d=h[v]):d=R}return d&&g.push(d),g}let In=[];function Rn(e,u,p,g){let h=ca(g.color,ln),d=14*n;bt(e,.5,.5,u-1,p-1,d,null,!0),e.save(),Gi(e,.5,.5,u-1,p-1,d),e.clip();let v=e.createLinearGradient(0,0,0,p*.62);v.addColorStop(0,h),v.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=v,e.fillRect(0,0,u,p*.62),e.globalAlpha=1,e.fillStyle=h,e.fillRect(0,0,u,4*n),e.restore(),e.globalAlpha=.5,e.strokeStyle=h,e.lineWidth=1.2*n,Gi(e,.5,.5,u-1,p-1,d),e.stroke(),e.globalAlpha=1;let R=u/2,H=46*n,q=23*n;e.beginPath(),e.arc(R,H,q,0,en),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*n,e.strokeStyle=h,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*n,e.beginPath(),e.arc(R,H,q+5*n,0,en),e.stroke(),e.globalAlpha=1,zn(e,String(g.id||""),R,H,n*1.05,h);let he=String(g.name||g.id||"").toUpperCase(),ye=16.5;for(;ye>10&&de(e,he,ye,900,1.2)>u-22*n;)ye-=.5;Y(e,he,u/2,88*n,ye,900,"#ffffff","center",1.2),e.font="500 "+11.5*n+"px "+aa,s&&(e.letterSpacing="0px");let ze=Qn(e,g.desc,u-30*n,In);for(let Vt=0;Vt<ze.length&&Vt<4;Vt++)Y(e,ze[Vt],u/2,110*n+Vt*15*n,11.5,500,"rgba(230,240,255,0.82)","center",0);let qe=g.level|0,gt=g.maxLevel|0,Nt=qe>0?"LEVEL "+qe+"  \u2192  "+(qe+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*n,p-52*n,u-36*n,1),Y(e,Nt,u/2,p-37*n,9.5,900,h,"center",2),gt>0&&gt<=10){let Vt=14*n,dn=4*n,xn=gt*Vt+(gt-1)*dn;for(let zt=0;zt<gt;zt++){let $t=u/2-xn/2+zt*(Vt+dn);e.globalAlpha=zt<qe?1:zt===qe?.9:.25,e.fillStyle=zt<qe?h:zt===qe?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect($t,p-24*n,Vt,4*n)}e.globalAlpha=1}else Y(e,"TAP TO INSTALL",u/2,p-20*n,8,800,"rgba(255,255,255,0.42)","center",2)}let En=-1,$n="",W=null,Se=null,st="",_t="",ct=0,Dt=NaN,cn="0",N=NaN,Q="0",ne=NaN,ie="",ve=NaN,He=null,F=null,O=null,J=null,pe="",Ee=NaN,V="",Me=null,ut="",dt=null,A=null,D=null,C=null,b=0,we=-1,K=-1,Ae="",tt=0,je=-1e9,Ut=NaN,mt="",Tt=NaN,it="",lt=new Map,pt={},Pt=[];for(let e=0;e<3;e++)Pt.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function ht(e,u,p,g){t.globalAlpha=g,t.drawImage(e.c,ot(u),ot(p),e.w,e.h)}function Zt(e){let u=e.perfLines,p=u?Math.min(u.length,6):0,g=Xe(Mc[p],a.perfW,(36+p*12)*n,ae);ht(g,a.perfX,a.perfY,1);let h=e.fps|0;h!==En&&(En=h,$n=h+" FPS");let d=a.perfX+9*n;Mt($n,d,a.perfY+13*n,Ce.fps,h>=55?Vo:h>=40?on:zo,"left"),(e.backend!==W||e.quality!==Se||ct<=0)&&(W=e.backend,Se=e.quality,ct=30,_t=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+X.drawMs.toFixed(2)+" ms"),ct--,Mt(_t,d,a.perfY+27*n,Ce.perf,"rgba(255,255,255,0.62)","left");for(let v=0;v<p;v++)Mt(u[v],d,a.perfY+(40+v*12)*n,Ce.perfS,"rgba(200,230,255,0.78)","left");return a.perfY+(36+p*12)*n}function _n(e,u){ht(Xe("obj",a.obW,a.obH,Ve),a.obX,a.obY,1),(e.sector!==ve||e.sectorName!==He||e.envName!==F||e.mode!==O||e.sectorLine!==J)&&(ve=e.sector,He=e.sectorName,F=e.envName,O=e.mode,J=e.sectorLine,pe=e.sectorLine?e.sectorLine:"SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),ce(U.sector,pe,a.obCx,a.obY+13*n,.5,1,a.obW-20*n);let p=e.objective,g=p&&p.text?p.text:"";if(g){let h=a.obW-36*n,d=yt(U.obj,g).tw>h?U.objS:U.obj,v=Math.min(yt(d,g).tw,h),R=a.obCx-(v+13*n)/2,H=a.obY+28*n;t.globalAlpha=1,P(fa),t.beginPath(),t.moveTo(R+4*n,H-4.5*n),t.lineTo(R+8.5*n,H),t.lineTo(R+4*n,H+4.5*n),t.lineTo(R-.5*n,H),t.closePath(),t.fill(),ce(d,g,R+13*n,H,0,1,h);let q=rn(p.progress||0,0,1);q>0&&(P(a.obGrad),t.fillRect(a.obBarX,a.obY+a.obBarY,a.obBarW*q,4*n))}if(e.hint){let h=.78+.22*Math.sin(u*3),d=yt(U.hint,e.hint),v=Math.min(d.tw,a.obW-30*n),R=a.obCx-(v+10*n)/2,H=a.obY+56*n;t.globalAlpha=h,oe(1.8*n),Le(ln),t.beginPath(),t.moveTo(R,H-3.5*n),t.lineTo(R+3.5*n,H),t.lineTo(R,H+3.5*n),t.stroke(),ce(U.hint,e.hint,R+10*n,H,0,h,a.obW-30*n)}ht(Xe("score",a.scW,a.scH,ke),a.scX,a.scY,1),e.score!==Dt&&(Dt=e.score,cn=la(e.score)),e.credits!==N&&(N=e.credits,Q=la(e.credits)),t.globalAlpha=1,Mt(cn,a.scR-9*n,a.scY+13.5*n,Ce.score,"#ffffff","right"),Mt(Q,a.scR-9*n,a.scY+28*n,Ce.credits,on,"right")}function un(e,u,p){let g=le[e]>0?1:0;ht(Xe(Dr[p][g],a.tb,a.tb,S,p,g),u,a.tbY,1),Ge(e,u,a.tbY,a.tb,a.tb)}function Fn(e,u,p,g,h,d){let v=d?1:0,R=2*h+16*n,H=Xe(Dr[u][v],R,R,I,u,v);ht(H,p-H.w/2,g-H.h/2,1),Re(e,p,g,h)}function oi(e,u,p,g,h){let d=Xe(e===on?"glowG":e===zo?"glowR":"glowC",96*n,96*n,G,e);t.globalAlpha=h,t.drawImage(d.c,u-g/2,p-g/2,g,g)}function po(e,u){let p=e.showControls||zp,g=e.settings||Ls;le.fire>0&&oi(ln,a.fx,a.fy,a.fr*3,.8),Fn("fire",g.autoFire?"fireA":"fire",a.fx,a.fy,a.fr,le.fire>0);let h=rn(e.energy||0,0,1),d=e.boosting!==void 0?!!e.boosting:le.boost>0&&h>.02,v=a.boost.x,R=a.boost.y;d&&oi(on,v,R,a.sr*3.4,.6+.4*Math.sin(u*14)),Fn("boost",e.throttleMode?"thrust":"boost",v,R,a.sr,d||le.boost>0),e.throttleMode&&Xo(e,v,R),h>.005&&(t.globalAlpha=.95,oe(3*n),Le(h<.2?"#ff7a4a":on),t.beginPath(),t.arc(v,R,a.sr+4.5*n,-Math.PI/2,-Math.PI/2+en*h),t.stroke());let H=e.missiles|0,q=e.lock,he=q?rn(q.progress||0,0,1):0,ye=he>=1&&H>0,ze=a.missile.x,qe=a.missile.y;ye&&oi(on,ze,qe,a.sr*3.4,.55+.35*Math.sin(u*10)),Fn("missile",H>0?"missile":"missileE",ze,qe,a.sr,le.missile>0),he>0&&H>0&&(t.globalAlpha=ye?1:.9,oe(3*n),Le(on),t.beginPath(),t.arc(ze,qe,a.sr+4.5*n,-Math.PI/2,-Math.PI/2+en*he),t.stroke()),t.globalAlpha=1,Mt(Ro(H),ze,qe+13*n,Ce.btnNum,H>0?"#ffffff":"rgba(255,255,255,0.4)","center"),ye&&Ze(U.tag,"LOCK",ze,qe-a.sr-11*n,.5,1);let gt=e.throttleMode?"slow":"brake";if(p.brake&&p.jump?(Fn("brake",gt,a.sit.x,a.sit.y,a.sr,le.brake>0),Fn("jump","jump",a.sit2.x,a.sit2.y,a.sr,le.jump>0)):p.jump?Fn("jump","jump",a.sit.x,a.sit.y,a.sr,le.jump>0):p.brake&&Fn("brake",gt,a.sit.x,a.sit.y,a.sr,le.brake>0),e.useLabel){let Nt=Math.max(132,34+e.useLabel.length*10.5)*n,Vt=38*n,dn=a.fx+a.fr-Nt,xn=a.sit.y-a.sr-Vt-16*n;oi(ln,dn+Nt/2,xn+Vt/2,Nt*1.3,.35+.2*Math.sin(u*5)),An("use",dn,xn,Nt,Vt,e.useLabel,1,1,!0)}}function Xo(e,u,p){let g=a.sr*3,h=7*n,d=u-a.sr-16*n,v=p+a.sr,R=v-g,H=rn(e.throttle||0,-.3,1),q=v-g*(.3/1.3),he=v-g*((H+.3)/1.3);t.globalAlpha=.8,P("rgba(4,10,22,0.7)"),t.fillRect(d-2*n,R-2*n,h+4*n,g+4*n),t.globalAlpha=1,P(H>=0?e.boosting?"#fff0b8":on:"#7fd0ff"),t.fillRect(d,Math.min(q,he),h,Math.abs(q-he)),P("#ffffff"),t.fillRect(d-3*n,q-.75*n,h+6*n,1.5*n),Mt(Ro(Math.round(H*100))+"%",d+h/2,R-9*n,Ce.tiny,"#ffffff","center")}function ir(e,u,p,g,h){if(p>0){t.globalAlpha=h,P(g),t.beginPath();for(let d=0;d<10;d++){let v=d/10;if(p<=v)break;t.rect(e+d*(a.segW+a.segGap),u,Math.min(1,(p-v)*10)*a.segW,a.segH)}t.fill()}}function Wn(e,u){let p=Xe("wingL",a.wingW,a.wingH,Ie),g=Xe("wingR",a.wingW,a.wingH,Ct);ht(p,a.lwX,a.wY,1),ht(g,a.rwX,a.wY,1);let h=e.maxShield>0?rn((e.shield||0)/e.maxShield,0,1):0,d=e.maxHull>0?rn((e.hull||0)/e.maxHull,0,1):0;ir(a.lwX+12*n,a.wY+17*n,h,Up,1);let v=d<=.28;ir(a.lwX+12*n,a.wY+39*n,d,d>.55?Vo:v?zo:on,v?.55+.45*Math.sin(u*9):1),t.globalAlpha=1;let R=a.lwX+a.wingW-12*n;Mt(Ro(Math.ceil(e.shield||0)),R,a.wY+11*n,Ce.val,h>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),Mt(Ro(Math.ceil(e.hull||0)),R,a.wY+33*n,Ce.val,v?"#ff8a96":"#e4ffe9","right");let H=a.rwX,q=a.wY;if(Mt(Ro(e.speed||0),H+66*n,q+13.5*n,Ce.num,"#ffffff","right"),e.altitude!=null){Ze(U.alt,"ALT",H+94*n,q+13*n,0,1),t.globalAlpha=1,Mt(Ro(Math.max(0,e.altitude)),H+a.wingW-12*n,q+13.5*n,Ce.val,"#ffffff","right");let gt=e.exitAltitude||420,Nt=rn(e.altitude/gt,0,1);P("rgba(255,255,255,0.12)"),t.fillRect(H+94*n,q+20*n,a.wingW-106*n,2*n),P(Nt>=1?Vo:ln),t.fillRect(H+94*n,q+20*n,(a.wingW-106*n)*Nt,2*n)}let he=rn(e.energy||0,0,1);if(he>0){let gt=e.boosting!==void 0?!!e.boosting:le.boost>0&&he>.02;t.globalAlpha=1,P(gt?"#fff0b8":he<.2?"#ff7a4a":on),t.fillRect(H+50*n,q+27*n,(a.wingW-62*n)*he,6*n)}let ye=e.maxMissiles|0,ze=e.missiles|0,qe=0;if(ye>0&&ye<=10){let gt=4*n,Nt=2.5*n,Vt=H+a.wingW-12*n;qe=ye*gt+(ye-1)*Nt;let dn=Vt-qe,xn=q+41.5*n;t.globalAlpha=1,P("rgba(255,255,255,0.15)"),t.beginPath();for(let zt=ze;zt<ye;zt++)t.rect(dn+zt*(gt+Nt),xn,gt,9*n);if(t.fill(),ze>0){P(Lr),t.beginPath();for(let zt=0;zt<ze&&zt<ye;zt++)t.rect(dn+zt*(gt+Nt),xn,gt,9*n);t.fill()}}else ye>0&&(t.globalAlpha=1,Mt(Ro(ze),H+a.wingW-12*n,q+46*n,Ce.val,Lr,"right"),qe=20*n);e.weaponName&&ce(U.weapon,e.weaponName,H+12*n,q+46*n,0,1,a.wingW-30*n-qe),ho(e)}function ho(e){let u=a.radR,p=a.radCx,g=a.radCy,h=Xe("radar",2*u+4*n,2*u+4*n,z);ht(h,p-h.w/2,g-h.h/2,1);let d=e.radar,v=d&&d.blips,R=v?v.length:0;if(R){let H=u-6*n,q=1.6*n,he=2.2*n,ye=4*n;for(let ze=0;ze<6;ze++){let qe=!1;t.beginPath();for(let gt=0;gt<R;gt++){let Nt=v[gt],Vt=Op[Nt.kind];if(Vt===void 0&&(Vt=1),Vt!==ze)continue;let dn=Nt.x||0,xn=Nt.y||0,zt=dn*dn+xn*xn;if(zt>1){let Xn=1/Math.sqrt(zt);dn*=Xn,xn*=Xn}let $t=p+dn*H,Sn=g-xn*H;ze===0?(t.moveTo($t+5*n,Sn),t.arc($t,Sn,5*n,0,en)):ze===1?t.rect($t-q,Sn-q,2*q,2*q):ze===2?(t.moveTo($t+3.5*n,Sn),t.arc($t,Sn,3.5*n,0,en)):ze===3?t.rect($t-he,Sn-he,2*he,2*he):ze===5?(t.moveTo($t,Sn-he*1.3),t.lineTo($t+he*1.3,Sn),t.lineTo($t,Sn+he*1.3),t.lineTo($t-he*1.3,Sn),t.closePath()):(t.moveTo($t,Sn-ye),t.lineTo($t+ye,Sn),t.lineTo($t,Sn+ye),t.lineTo($t-ye,Sn),t.closePath()),qe=!0}qe&&(t.globalAlpha=1,ze===2?(oe(1.6*n),Le(ln),t.stroke()):(P(Fp[ze]),t.fill()))}}d&&d.range!==Ee&&(Ee=d.range,V=sa(d.range)),V&&Ze(U.tiny,V,p,g+u-11*n,.5,.85)}function mo(e){return rn((e.size||10)+4*n,10*n,120*n)}function yo(e){let u=e.targets,p=u?u.length:0;if(!p)return;for(let h=0;h<3;h++){let d=!1;t.beginPath();for(let v=0;v<p;v++){let R=u[v];if(!R.onScreen)continue;let H=R.locked?2:R.isObjective?1:0;if(H!==h)continue;let q=mo(R),he=Math.max(4*n,q*.36),ye=R.x-q,ze=R.x+q,qe=R.y-q,gt=R.y+q;if(t.moveTo(ye,qe+he),t.lineTo(ye,qe),t.lineTo(ye+he,qe),t.moveTo(ze-he,qe),t.lineTo(ze,qe),t.lineTo(ze,qe+he),t.moveTo(ze,gt-he),t.lineTo(ze,gt),t.lineTo(ze-he,gt),t.moveTo(ye+he,gt),t.lineTo(ye,gt),t.lineTo(ye,gt-he),H===1){let Nt=qe-8*n;t.moveTo(R.x,Nt-4*n),t.lineTo(R.x+4*n,Nt),t.lineTo(R.x,Nt+4*n),t.lineTo(R.x-4*n,Nt),t.closePath()}d=!0}d&&(t.globalAlpha=1,oe(3.6*n),Le("rgba(0,0,0,0.38)"),t.stroke(),oe((h===2?2.2:1.6)*n),Le(Cs[h]),t.stroke(),h===1&&(P(fa),t.fill()))}let g=0;for(let h=0;h<p;h++){let d=u[h];if(!d.onScreen)continue;let v=mo(d),R=d.locked?2:d.isObjective?1:0,H=d.y+v+5*n,q=d.hpFrac;if(q>=0&&q<.999){let he=Math.max(20*n,v*1.3),ye=d.x-he/2;t.globalAlpha=.9,P("rgba(0,0,0,0.55)"),t.fillRect(ye-1,H-1,he+2,3.5*n+2),P(R===0?"#ff6a78":Cs[R]),t.fillRect(ye,H,he*q,3.5*n),H+=5*n}d.dist>0&&g<ki&&(v>11*n||R>0)&&(Vi[g]=d.x,go[g]=H+6*n,_o[g]=sa(d.dist),g++)}Nr(g)}let ki=16,Vi=new Float32Array(ki),go=new Float32Array(ki),_o=[];for(let e=0;e<ki;e++)_o.push("");function Nr(e){if(!e)return;let u=11*n,p=5.1*n,g=7*n;t.globalAlpha=1,t.beginPath();for(let h=0;h<e;h++){let d=_o[h].length*p+g,v=Vi[h]-d/2,R=go[h]-u/2;t.roundRect?t.roundRect(v,R,d,u,u/2):t.rect(v,R,d,u)}P("rgba(4,8,18,0.55)"),t.fill();for(let h=0;h<e;h++)Mt(_o[h],Vi[h],go[h]+.5,Ce.tiny,"rgba(255,240,250,0.95)","center")}function Ur(e){let u=e.targets,p=u?u.length:0;if(!p)return;let g=c/2,h=r/2,d=10*n,v=4*n,R=6.5*n;for(let q=0;q<3;q++){let he=!1;t.beginPath();for(let ye=0;ye<p;ye++){let ze=u[ye];if(ze.onScreen||(ze.locked?2:ze.isObjective?1:0)!==q)continue;let gt=ze.angle||0,Nt=Math.cos(gt),Vt=Math.sin(gt),dn=or(Nt,Vt),xn=g+Nt*dn,zt=h+Vt*dn;t.moveTo(xn+Nt*d,zt+Vt*d),t.lineTo(xn-Nt*v-Vt*R,zt-Vt*v+Nt*R),t.lineTo(xn-Nt*1*n,zt-Vt*1*n),t.lineTo(xn-Nt*v+Vt*R,zt-Vt*v-Nt*R),t.closePath(),he=!0}he&&(t.globalAlpha=.95,oe(3*n),Le("rgba(0,0,0,0.4)"),t.stroke(),P(Cs[q]),t.fill())}let H=0;for(let q=0;q<p&&H<ki;q++){let he=u[q];if(he.onScreen||!(he.isObjective||he.locked)||!(he.dist>0))continue;let ye=he.angle||0,ze=Math.cos(ye),qe=Math.sin(ye),gt=or(ze,qe)-18*n;Vi[H]=g+ze*gt,go[H]=h+qe*gt,_o[H]=sa(he.dist),H++}Nr(H)}function or(e,u){let p=e>=0?a.arrR:a.arrL,g=u>=0?a.arrD:a.arrU;return 1/Math.sqrt(e*e/(p*p)+u*u/(g*g))}function rr(e,u,p,g){let h=Math.cos(g)*p,d=Math.sin(g)*p;t.beginPath(),t.moveTo(e+d,u-h),t.lineTo(e+h,u+d),t.lineTo(e-d,u+h),t.lineTo(e-h,u-d),t.closePath()}function Jn(e,u){let p=e.lock;if(!p)return;let g=rn(p.progress||0,0,1),h=g>=1,d=p.x,v=p.y,R=h?(15+1.6*Math.sin(u*12))*n:(42-25*g)*n,H=h?0:(1-g)*2.6;rr(d,v,R,H),t.globalAlpha=h?1:.5+.5*g,oe(4.2*n),Le("rgba(0,0,0,0.35)"),t.stroke(),oe((h?2.4:1.7)*n),Le(on),t.stroke(),h?(rr(d,v,R*.42,0),t.globalAlpha=.45,P(on),t.fill(),Ze(U.locked,"LOCKED",d,v-R-9*n,.5,1)):(t.globalAlpha=.85,oe(2.2*n),Le(on),t.beginPath(),t.arc(d,v,R+6*n,-Math.PI/2,-Math.PI/2+en*g),t.stroke())}function vo(e){let u=e.damageDirs,p=u?u.length:0;if(!p)return;let g=c/2,h=r/2,d=a.dmgR;t.lineCap="butt";for(let v=0;v<p;v++){let R=u[v],H=rn(R.alpha||0,0,1);if(H<=.01)continue;let q=(R.angle||0)-Math.PI/2;t.beginPath(),t.arc(g,h,d,q-.34,q+.34),t.globalAlpha=H*.22,oe(9*n),Le(zo),t.stroke(),t.globalAlpha=H*.95,oe(2.6*n),Le("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(g,h,d,q-.15,q+.15),oe(5*n),t.stroke(),t.beginPath(),t.arc(g,h,d-5.5*n,q-.1,q+.1),t.globalAlpha=H*.9,oe(1.4*n),Le("#ffd6dc"),t.stroke()}t.lineCap="round"}function ao(e,u){let p=e.maxHull>0?(e.hull||0)/e.maxHull:1,g=0;p>0&&p<.3&&(g=.2+.6*(.3-p)+.14*Math.sin(u*6));let h=e.damageDirs;if(h)for(let d=0;d<h.length;d++){let v=h[d].alpha||0,R=v*v*.45;R>g&&(g=R)}g>.01&&(t.globalAlpha=rn(g,0,1),P(a.vig),t.fillRect(0,0,c,r))}function so(e,u){let p=e.joystick;if(p&&p.radius>0){let q=p.radius;Math.abs(q-we)>.5&&(we=q,L.delete("stickB"),L.delete("stickK"));let he=Xe("stickB",2*q+8*n,2*q+8*n,De,q),ye=Xe("stickK",q*.84+6*n,q*.84+6*n,St,q);ht(he,p.ox-he.w/2,p.oy-he.h/2,.95);let ze=p.x-p.ox,qe=p.y-p.oy,gt=Math.sqrt(ze*ze+qe*qe);if(gt>q&&(ze*=q/gt,qe*=q/gt),gt>3){let Nt=Math.atan2(qe,ze);t.globalAlpha=Math.min(1,gt/q)*.9,oe(3*n),Le(ln),t.beginPath(),t.arc(p.ox,p.oy,q,Nt-.45,Nt+.45),t.stroke()}ht(ye,p.ox+ze-ye.w/2,p.oy+qe-ye.h/2,1);return}let g=e.settings||Ls,h=(e.t||0)-je;if(g.tilt||h>8||e.mode==="transition")return;let d=h<6.5?1:(8-h)/1.5,v=Math.min(70,r*.16);Math.abs(v-K)>.5&&(K=v,L.delete("stickG"));let R=Xe("stickG",2*v+8*n,2*v+8*n,De,v),H=.3+.12*Math.sin(u*4);ht(R,a.ghostX-R.w/2,a.ghostY-R.h/2,H*d),Ze(U.steer,"DRAG TO STEER",a.ghostX,a.ghostY+v+14*n,.5,.85*d)}function xi(e,u){let p=e.notices,g=p?Math.min(p.length,5):0,h=u;for(let d=0;d<g;d++){let v=p[d],R=rn(v.alpha==null?1:v.alpha,0,1);R<=.01||!v.text||(t.globalAlpha=R,P(a.noteGrad),t.fillRect(a.noteX,h,a.noteW,a.noteH),P(ca(v.color,ln)),t.fillRect(a.noteX,h,3*n,a.noteH),ce(U.notice,v.text,a.noteX+11*n,h+a.noteH/2,0,R,a.noteW-24*n),h+=a.noteH+4*n)}}function qo(e){let u=lt.get(e);if(u===void 0){let p=Vp.test(e),g=de(l,e.toUpperCase(),11.5,900,2.5);u=It(g+40*n,24*n),Yn(u.g,g+40*n,24*n,e.toUpperCase(),p),lt.size>=24&&lt.clear(),lt.set(e,u)}return u}function wo(e,u){let p=e.warnings,g=e.banner,h=p?Math.min(p.length,g&&g.alpha>.01&&g.text?1:3):0;if(!h)return;let d=.62+.38*Math.sin(u*7);for(let v=0;v<h;v++){if(!p[v])continue;let R=qo(p[v]);ht(R,c/2-R.w/2,a.warnY+v*27*n-R.h/2,d)}}function Co(e){let u=e.banner;if(!u||!(u.alpha>.01)||!u.text)return;if(u.text!==dt||(u.sub||"")!==A||!D){dt=u.text,A=u.sub||"";let g=String(dt).toUpperCase(),h=String(A).toUpperCase(),d=Math.min(c-20*n,Math.max(de(l,g,30,900,8)+40*n,de(l,h,11,800,6)+200*n));D=It(d,64*n),Ei(D.g,d,64*n,g,h)}let p=e.warnings&&e.warnings.length?a.warnY+14*n:a.warnY-8*n;ht(D,c/2-D.w/2,p,rn(u.alpha,0,1))}function Yo(e){let u=Xe("ret",48*n,48*n,xe),p=e.aim&&e.aim.x>0?e.aim.x:c/2,g=e.aim&&e.aim.y>0?e.aim.y:r/2;ht(u,p-u.w/2,g-u.h/2,1)}function Ko(e){let u=e.transition,p=rn(u.alpha||0,0,1),g=e.t||0;if(!(p<=.003)){if(u.text!==C&&(C=u.text,b=C?Gp.test(C)?1:kp.test(C)?2:0:0),t.globalAlpha=p*.9,P("#02040b"),t.fillRect(0,0,c,r),t.globalAlpha=p,P(a.trGrad[b]),t.fillRect(0,0,c,r),b===1){let h=c/2,d=r/2,v=Math.sqrt(h*h+d*d);t.beginPath();for(let R=0;R<ua;R++){let H=(g*Ac[R]*.8+yc[R])%1,q=v*(.06+H*H*1.05),he=q+v*(.04+H*.32),ye=Math.cos(Is[R]),ze=Math.sin(Is[R]);t.moveTo(h+ye*q,d+ze*q),t.lineTo(h+ye*he,d+ze*he)}t.globalAlpha=p*.75,oe(1.6*n),Le("rgba(200,245,255,0.9)"),t.stroke()}if(u.text){let h=r*.46;Ze(U.trans,u.text,c/2,h,.5,p);let d=220*n*(.35+.65*p);t.globalAlpha=p*.85,P(b===2?Lr:ln),t.fillRect(c/2-d/2,h+22*n,d,2*n);let v=b===2?e.envName:b===0?e.sectorName:"";v&&Ze(U.transSub,v,c/2,h+38*n,.5,p*.9)}}}function An(e,u,p,g,h,d,v,R,H){let q=pt[e];q||(q=pt[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(q.label!==d||q.w!==g||q.h!==h||q.kind!==v||q.gen!==x)&&(q.label=d,q.w=g,q.h=h,q.kind=v,q.gen=x,q.s0=q.s1=null);let he=le[e]>0,ye=he?q.s1:q.s0;ye||(ye=It(g,h),Bt(ye.g,g,h,d,v,he),he?q.s1=ye:q.s0=ye),ht(ye,u,p,R),H&&Ge(e,u,p,g,h)}function pi(e){let u=e.settings||Ls;t.globalAlpha=1,P(a.menuGrad),t.fillRect(0,0,c,r);let p=a.mLX,g=Xe("title",440*n,100*n,an);ht(g,p-g.w/2,a.mY-12*n,1),e.best>0&&(e.best!==ne&&(ne=e.best,ie="BEST  "+la(e.best)),Ze(U.best,ie,p,a.mY+94*n,.5,1)),An("campaign",p-a.mStartW/2,a.mStartY,a.mStartW,a.mStartH,e.campaignLabel||"CAMPAIGN",2,1,!0);let h=a.mStartY+a.mStartH+10*n,d=38*n;if(e.hasSave){let v=(a.mStartW-10*n)/2;An("start",p-a.mStartW/2,h,v,d,"ENDLESS",0,1,!0),An("newCampaign",p-a.mStartW/2+v+10*n,h,v,d,"NEW GAME",0,1,!0)}else An("start",p-a.mStartW/2,h,a.mStartW,d,"ENDLESS RUN",0,1,!0);if(a.wide){let v=(u.tilt?1:0)|(u.invertY?2:0)|(u.autoFire?4:0);ht(Xe(Bp[v],a.mCardW,a.mCardH,Gt,v),a.mCardX,a.mCardY,1);for(let R=0;R<3;R++){let H=a.mCardY+jt(R)-2*n,q=a.mCardX+8*n,he=a.mCardW-16*n,ye=40*n;le[Ps[R]]>0&&(t.globalAlpha=1,P("rgba(95,227,255,0.16)"),t.fillRect(q,H,he,ye)),Ge(Ps[R],q,H,he,ye)}}else{let v=Math.min(260*n,c-40*n),R=34*n;for(let H=0;H<3;H++){let q=H===0?u.tilt:H===1?u.invertY:u.autoFire;An(Ps[H],c/2-v/2,a.mStartY+a.mStartH+62*n+H*(R+8*n),v,R,Ec[H]+(q?":  ON":":  OFF"),0,1,!0)}}An("home",12*n,r-48*n,108*n,36*n,"\u25C0 MENU",0,1,!0),un("mute",c-10*n-a.tb,e.muted?"muted":"mute")}function Or(e){t.globalAlpha=.66,P("#02040a"),t.fillRect(0,0,c,r),Ze(U.h1,"PAUSED",c/2,r*.27,.5,1),e.sector!==Me&&(Me=e.sector,ut="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),Ze(U.sub,ut,c/2,r*.27+30*n,.5,1);let u=230*n,p=r*.27+56*n;if(An("resume",c/2-u/2,p,u,50*n,"RESUME",1,1,!0),y){let g=(u-10*n)/2;An("map",c/2-u/2,p+60*n,g,40*n,"GALAXY MAP",0,1,!0),An("hangar",c/2-u/2+g+10*n,p+60*n,g,40*n,"HANGAR",0,1,!0),An("home",c/2-u/2,p+110*n,u,36*n,"SAVE & QUIT",0,1,!0)}else An("home",c/2-u/2,p+62*n,u,40*n,"\u25C0 MENU",0,1,!0);un("mute",c-10*n-a.tb,e.muted?"muted":"mute")}function zi(e){let u=e.over||e,p=e.t||0,g=X.screenAge,h=rn(g/.5,0,1),d=1-(1-h)*(1-h)*(1-h),v=(1-d)*16*n;t.globalAlpha=.64*d,P("#02030a"),t.fillRect(0,0,c,r);let R=Math.max(42*n,r*.14);if(Ze(U.h2red,"SHIP DESTROYED",c/2,R+v,.5,d),u.campaign){Ze(U.sub,u.campaign,c/2,R+34*n+v,.5,d);let zt=200*n,$t=48*n,Sn=14*n,Xn=R+70*n+v,Si=g>.7,jo=d*(Si?1:.55);An("respawn",c/2-zt-Sn/2,Xn,zt,$t,"RESPAWN",1,jo,Si),An("home",c/2+Sn/2,Xn,zt,$t,"SAVE & QUIT",0,jo,Si);return}u.score!==Ut&&(Ut=u.score,mt=la(u.score)),Ze(U.big,mt,c/2,R+44*n+v,.5,d),u.newBest?Ze(U.newBest,"NEW BEST!",c/2,R+82*n+v,.5,d*(.65+.35*Math.sin(p*6))):(u.best!==Tt&&(Tt=u.best,it="BEST  "+la(u.best)),Ze(U.best,it,c/2,R+82*n+v,.5,d*.95));let H=104*n,q=48*n,he=10*n,ye=R+102*n+v,ze=Wi;for(let zt=0;zt<3;zt++){let $t=c/2-(3*H+2*he)/2+zt*(H+he);ht(Xe(ze[zt],H,q,ii,ze[zt]),$t,ye,d);let Sn=zt===0?u.sector||e.sector||1:zt===1?u.kills!=null?u.kills:e.kills||0:e.credits||0;Ze(U.tileV,Ro(Sn),$t+H/2,ye+31*n,.5,d)}let qe=180*n,gt=48*n,Nt=14*n,Vt=Math.min(r-gt-14*n,ye+q+22*n),dn=g>.7,xn=d*(dn?1:.55);An("retry",c/2-qe-Nt/2,Vt,qe,gt,"RETRY",1,xn,dn),An("home",c/2+Nt/2,Vt,qe,gt,"\u25C0 MENU",0,xn,dn)}let Wi=["SECTOR","KILLS","CREDITS"];function Xi(e){let u=X.screenAge,p=rn(u/.3,0,1);t.globalAlpha=.6*p,P("#02040c"),t.fillRect(0,0,c,r),Ze(U.eyebrow,"HYPERSPACE JUMP COMPLETE",c/2,a.upY0,.5,p),Ze(U.h2,"CHOOSE AN UPGRADE",c/2,a.upY0+24*n,.5,p);let g=e.upgrade&&e.upgrade.offers,h=g?Math.min(3,g.length):0;if(!h)return;let d=16*n,v=Math.min(232*n,(c-40*n-d*(h-1))/h),R=Math.min(214*n,r-a.upCardY-34*n),H=h*v+(h-1)*d,q=c/2-H/2,he=u>.55;for(let ye=0;ye<h;ye++){let ze=g[ye],qe=Pt[ye];(qe.id!==ze.id||qe.name!==ze.name||qe.desc!==ze.desc||qe.color!==ze.color||qe.level!==(ze.level|0)||qe.maxLevel!==(ze.maxLevel|0)||qe.w!==v||qe.h!==R||qe.gen!==x)&&(qe.id=ze.id,qe.name=ze.name,qe.desc=ze.desc,qe.color=ze.color,qe.level=ze.level|0,qe.maxLevel=ze.maxLevel|0,qe.w=v,qe.h=R,qe.gen=x,qe.s=It(v,R),Rn(qe.s.g,v,R,ze));let gt=rn((u-.06-ye*.08)/.35,0,1),Nt=1-(1-gt)*(1-gt)*(1-gt),Vt=q+ye*(v+d),dn=a.upCardY+(1-Nt)*22*n,xn=le[vc[ye]]>0||X.focus===ye;xn&&oi(on,Vt+v/2,dn+R/2,R*1.5,.35*Nt),ht(qe.s,Vt,dn,Nt),xn&&(t.globalAlpha=Nt,oe(2.2*n),Le("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(Vt-2*n,dn-2*n,v+4*n,R+4*n,16*n):t.rect(Vt-2*n,dn-2*n,v+4*n,R+4*n),t.stroke()),he&&Ge(vc[ye],Vt,dn,v,R)}Ze(U.label,"TAP A CARD TO INSTALL",c/2,Math.min(r-12*n,a.upCardY+R+18*n),.5,he?.85:.4)}let Li=new Map;function ei(e){let u=Li.get(e);return u||(u=$(8.5,900,e,1.3,!0,!0),Li.set(e,u)),u}function Oi(e){let u=e.powers,p=u?Math.min(u.length,4):0;if(!p)return;let g=128*n,h=20*n,d=c-10*n-g,v=a.tbY+a.tb+8*n;for(let R=0;R<p;R++){let H=u[R],q=ca(H.color,ln);t.globalAlpha=.72,P("rgba(4,10,22,0.78)"),t.fillRect(d,v,g,h),t.globalAlpha=.35,P(q),t.fillRect(d,v,g*rn(H.frac,0,1),h),t.globalAlpha=1,P(q),t.fillRect(d,v,3*n,h),ce(ei(q),H.name,d+9*n,v+h/2,0,1,g-52*n),Ze(U.notice,H.text,d+g-6*n,v+h/2,1,1),v+=h+4*n}}function ri(e){let u=e.items,p=u?u.length:0;for(let g=0;g<p;g++){let h=u[g],d=ca(h.color,on),v=(h.dist<300?9:7)*n;t.globalAlpha=.9,oe(1.8*n),Le(d),t.beginPath(),t.moveTo(h.x,h.y-v),t.lineTo(h.x+v,h.y),t.lineTo(h.x,h.y+v),t.lineTo(h.x-v,h.y),t.closePath(),t.stroke(),h.dist<900&&Ze(ei(d),h.label,h.x,h.y-v-8*n,.5,rn(1.4-h.dist/900,.35,1))}}function Mi(e,u){let p=e.markers,g=p?p.length:0;for(let h=0;h<g;h++){let d=p[h],v=ca(d.color,Vo),R=(d.dist<200?11:8)*n,H=d.onScreen?.95:.6+.3*Math.sin(u*5);t.globalAlpha=H,oe(1.8*n),Le(v),t.beginPath();for(let q=0;q<6;q++){let he=q*Math.PI/3;t[q?"lineTo":"moveTo"](d.x+Math.cos(he)*R,d.y+Math.sin(he)*R)}t.closePath(),t.stroke(),d.progress>0&&(oe(3.2*n),Le(d.salvaging?"#ffffff":v),t.beginPath(),t.arc(d.x,d.y,R+5*n,-Math.PI/2,-Math.PI/2+en*rn(d.progress,0,1)),t.stroke()),(d.dist<650||d.story||d.salvaging)&&(Ze(ei(v),d.label,d.x,d.y-R-9*n,.5,H),d.salvaging?Ze(U.locked,"SALVAGING "+Ro(d.progress*100)+"%",d.x,d.y+R+13*n,.5,1):Ze(U.tiny,sa(d.dist),d.x,d.y+R+10*n,.5,H*.9))}}function pa(e){let u=e.boss;if(!u)return;let p=Math.min(420*n,c*.5),g=7*n,h=c/2-p/2,d=a.obY+a.obH+26*n;Ze(ei(on),u.name,c/2,d-9*n,.5,1),t.globalAlpha=.8,P("rgba(10,6,4,0.75)"),t.fillRect(h-2*n,d-2*n,p+4*n,g+4*n),t.globalAlpha=1,P("#ff5a3c"),t.fillRect(h,d,p*rn(u.frac,0,1),g)}function Po(e,u){ao(e,u),e.markers&&Mi(e,u);let p=e.shipMarker;if(p){let ye=p.onScreen?.9:.55+.3*Math.sin(u*4);t.globalAlpha=ye,oe(2*n),Le(ln),t.beginPath(),t.moveTo(p.x,p.y-9*n),t.lineTo(p.x+8*n,p.y+6*n),t.lineTo(p.x-8*n,p.y+6*n),t.closePath(),t.stroke(),Ze(ei(ln),"YOUR SHIP",p.x,p.y-18*n,.5,ye),Ze(U.tiny,sa(p.dist),p.x,p.y+16*n,.5,ye)}let g=c/2,h=r/2,d=!!e.focusLabel;t.globalAlpha=.9,oe(1.6*n),Le(d?on:"rgba(220,245,255,0.8)"),t.beginPath(),t.arc(g,h,d?7*n:3*n,0,en),t.stroke(),d&&Ze(ei(on),e.focusLabel,g,h+22*n,.5,1),so(e,u);let v=170*n,R=c/2-v/2,H=r-34*n;t.globalAlpha=.75,P("rgba(4,10,22,0.7)"),t.fillRect(R-8*n,H-16*n,v+16*n,42*n);let q=rn((e.suit||0)/100,0,1),he=rn(e.o2||0,0,1);if(t.globalAlpha=1,Ze(U.label,"SUIT",R,H-8*n,0,1),Ze(U.label,"OXYGEN",R,H+9*n,0,1),P("rgba(255,255,255,0.12)"),t.fillRect(R+52*n,H-11*n,v-52*n,6*n),t.fillRect(R+52*n,H+6*n,v-52*n,6*n),P(q<.3?zo:Vo),t.fillRect(R+52*n,H-11*n,(v-52*n)*q,6*n),P(he<.25?Math.sin(u*8)>0?zo:Lr:ln),t.fillRect(R+52*n,H+6*n,(v-52*n)*he,6*n),he<.25&&Ze(U.h2red,"LOW OXYGEN",c/2,r*.3,.5,.6+.4*Math.sin(u*6)),Fn("jump","jump",a.sit.x,a.sit.y,a.sr,le.jump>0),e.useLabel){let ye=170*n,ze=46*n,qe=a.fx+a.fr-ye,gt=a.fy-ze/2;oi(on,qe+ye/2,gt+ze/2,ye*1.2,.35+.2*Math.sin(u*5)),An("use",qe,gt,ye,ze,e.useLabel,1,1,!0)}un("mute",a.muteX,e.muted?"muted":"mute"),un("pause",a.pauseX,"pause"),y&&(un("map",a.mapX,"map"),un("hangar",a.hangarX,"hangar")),_n(e,u),wo(e,u),Co(e)}function ar(e,u){ao(e,u),ri(e),e.markers&&Mi(e,u),yo(e),Jn(e,u),Yo(e),vo(e),so(e,u),Wn(e,u),Ur(e),po(e,u),un("cam",a.camX,"cam"),un("mute",a.muteX,e.muted?"muted":"mute"),un("pause",a.pauseX,"pause"),y&&(un("map",a.mapX,"map"),un("hangar",a.hangarX,"hangar")),_n(e,u),Oi(e),pa(e),wo(e,u),Co(e)}function sr(e){let u=e.t||0,p=e.mode||"menu";if(p!==Ae){let g=Ae;Ae=p,tt=u,_c[p]&&(g===""||g==="menu"||g==="over")&&(je=u),p==="upgrade"&&(X.focus=-1)}X.mode=Ae,X.screenAge=u-tt}function Lo(e){let u=performance.now();_++,sr(e),Ye=0,t.setTransform(m,0,0,m,0,0),t.clearRect(0,0,c,r),_e();let p=e.t||0,g=Ae;g==="menu"?pi(e):g==="paused"?(ar(e,p),Ye=0,Or(e)):g==="over"?zi(e):g==="upgrade"?Xi(e):g==="foot"?Po(e,p):ar(e,p),e.transition&&Ko(e);let h=Zt(e);_c[g]&&xi(e,h+8*n),t.globalAlpha=1;let d=performance.now()-u;X.drawMs=X.drawMs?X.drawMs*.95+d*.05:d}return X}var Wp={fire:1,boost:1,brake:1},Xp={missile:1,jump:1,cam:1,pause:1},qp={space:1,surface:1,transition:1,foot:1},wc=["upgrade0","upgrade1","upgrade2"],Yp={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},Kp={invertY:!1,tilt:!1,autoFire:!1},jp=600,Zp=.08,Qp=.35,$p=.15,Jp=.35,eh=.06,th=.3,nh=7,ih=12,oh=Math.PI/180,da=(i,t,o)=>i<t?t:i>o?o:i;function Ds(i,t,o){if(i<=t)return 0;let l=Math.min(1,(i-t)/(1-t));return(1-o)*l+o*l*l*l}var Cc=()=>(typeof performance<"u"?performance.now():Date.now())||1;function Cv(i,t,o){let l={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},s=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,c=typeof document<"u"?document:null,r=typeof navigator<"u"?navigator:null,m=[];for(let W=0;W<12;W++)m.push({pid:-1,id:"",kind:0,sx:0,sy:0});let n={fire:0,boost:0,brake:0},_={missile:0,jump:0,cam:0,pause:0},x=[],y={ox:0,oy:0,x:0,y:0,radius:60},a=-1,L=-1,le=0,X=0,ue=0,$=0,U=Object.create(null),be={fire:!1,boost:!1,brake:!1},Ce=0,Be=0,at=!1,ot=0,It=0,Xe=0,Wt=new Uint8Array(20),yt={fire:!1,boost:!1,brake:!1},Xt=!1,Ze=!1,ce=0,nt=0,ft=0,Ht=4.9,k=!1,te=!1,_e=0,P=0,Le=()=>i.settings||Kp,oe=()=>t&&t.mode||"",Mt=()=>t&&t.W||(f?f.innerWidth:800),Ke=()=>t&&t.H||(f?f.innerHeight:400),Ye=W=>!(t&&t.screenAge<W);function Ge(W,Se){if(s&&s[W]!==void 0){let st=s[W]+Se;s[W]=st>0?st:0}}function Re(W){_[W]=Cc()}function Kt(W,Se){let st=_[W];return st?(_[W]=0,Se-st<jp):!1}function Qe(W){for(let Se=0;Se<x.length;Se++)if(x[Se]===W)return;x.length<16&&x.push(W)}function wt(W){t&&(t.focus=W)}function rt(W){let Se=t&&t.focus>=0?t.focus:-1;wt(Se<0?W>0?0:2:da(Se+W,0,2))}function Et(){let W=t&&t.focus>=0?t.focus:-1;W<0?wt(1):Qe(wc[W])}function bt(){let W=oe();W==="menu"?Qe("campaign"):W==="over"?Ye(.7)&&Qe("retry"):W==="paused"?Qe("resume"):W==="upgrade"&&Ye(.55)&&Et()}function Y(){if(o&&o.getBoundingClientRect){let W=o.getBoundingClientRect();_e=W.left||0,P=W.top||0}}function de(W){try{o.setPointerCapture&&o.setPointerCapture(W.pointerId)}catch{}}function Oe(W){if(W.cancelable&&W.preventDefault(),W.pointerType==="mouse"&&W.button!==0)return;Y(),Gt();let Se=W.clientX-_e,st=W.clientY-P,_t=t&&t.hit?t.hit(Se,st):null;if(_t){let ct=null;for(let Dt=0;Dt<m.length;Dt++)if(m[Dt].pid===-1){ct=m[Dt];break}if(!ct)return;ct.pid=W.pointerId,ct.id=_t,ct.sx=Se,ct.sy=st,Wp[_t]?(ct.kind=1,n[_t]++):Xp[_t]?(ct.kind=2,Re(_t)):ct.kind=3,Ge(_t,1),de(W);return}a<0&&qp[oe()]&&Se<Mt()*.45?(a=W.pointerId,y.radius=Math.min(70,Ke()*.16),y.ox=y.x=Se,y.oy=y.y=st,de(W)):L<0&&oe()==="foot"&&Se>=Mt()*.45&&(L=W.pointerId,le=Se,X=st,de(W))}function ae(W){if(W.pointerId===L){let N=W.clientX-_e,Q=W.clientY-P;ue+=N-le,$+=Q-X,le=N,X=Q;return}if(W.pointerId!==a)return;let Se=W.clientX-_e,st=W.clientY-P;y.x=Se,y.y=st;let _t=Se-y.ox,ct=st-y.oy,Dt=Math.sqrt(_t*_t+ct*ct),cn=y.radius*1.15;if(Dt>cn){let N=(Dt-cn)/Dt;y.ox+=_t*N,y.oy+=ct*N}}function Ve(W,Se){let st=W.pointerId;if(st===a){a=-1;return}if(st===L){L=-1;return}for(let _t=0;_t<m.length;_t++){let ct=m[_t];if(ct.pid===st){if(Ge(ct.id,-1),ct.kind===1)n[ct.id]=Math.max(0,n[ct.id]-1);else if(ct.kind===3&&Se){let Dt=W.clientX-_e,cn=W.clientY-P,N=Dt-ct.sx,Q=cn-ct.sy;(t&&t.hit&&t.hit(Dt,cn)===ct.id||N*N+Q*Q<400)&&Qe(ct.id)}ct.pid=-1,ct.id="",ct.kind=0}}}let ke=W=>Ve(W,!0),M=W=>Ve(W,!1);function S(W,Se){be[W]!==Se&&(be[W]=Se,Ge(W,Se?1:-1))}function w(){S("fire",!!U.Space),S("boost",!!(U.ShiftLeft||U.ShiftRight)),S("brake",!!U.KeyX)}function I(W){if(W.ctrlKey||W.metaKey||W.altKey)return;let Se=W.code;Yp[Se]&&W.cancelable&&W.preventDefault();let st=!U[Se]&&!W.repeat;if(U[Se]=!0,st){let _t=oe();switch(Se){case"KeyE":Re("missile"),Ge("missile",1);break;case"KeyQ":Re("jump"),Ge("jump",1);break;case"KeyC":Re("cam"),Ge("cam",1);break;case"KeyP":case"Escape":Re("pause");break;case"Enter":case"NumpadEnter":bt();break;case"KeyM":Qe("mute");break;case"KeyF":Qe("use");break;case"KeyG":Qe("map");break;case"KeyH":Qe("hangar");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":_t==="upgrade"&&Ye(.55)&&Qe(wc[Se.charCodeAt(Se.length-1)-49]);break;case"ArrowLeft":case"KeyA":_t==="upgrade"&&rt(-1);break;case"ArrowRight":case"KeyD":_t==="upgrade"&&rt(1);break}}w()}function G(W){let Se=W.code;U[Se]&&(U[Se]=!1,Se==="KeyE"?Ge("missile",-1):Se==="KeyQ"?Ge("jump",-1):Se==="KeyC"&&Ge("cam",-1),w())}function z(W,Se,st){if(Se===0){let Dt=ih*st;return Math.abs(W)<=Dt?0:W-(W>0?Dt:-Dt)}W*Se<0&&(W=0);let _t=nh*st,ct=Se-W;return Math.abs(ct)<=_t?Se:W+(ct>0?_t:-_t)}function Pe(){if(!r||!r.getGamepads)return!1;let W=r.getGamepads();if(W){for(let Se=0;Se<W.length;Se++)if(W[Se]&&W[Se].connected!==!1)return!0}return!1}let Ie=(W,Se)=>{let st=W[Se];return!!st&&(st.pressed||st.value>.5)};function Ct(W,Se){yt[W]!==Se&&(yt[W]=Se,Ge(W,Se?1:-1))}let xe=["jump","missile","","cam","","missile","","","","pause"];function De(W){let Se=oe();if(Se==="menu"||Se==="over"||Se==="paused"||Se==="upgrade"){W===0||W===9?Se==="paused"&&W===9?Re("pause"):bt():Se==="upgrade"&&(W===14||W===15)&&rt(W===14?-1:1);return}if(W===8){Qe("use");return}let st=xe[W];st&&(Re(st),Ge(st,1))}function St(W){let Se=W<xe.length?xe[W]:"";Se&&s&&s[Se]>0&&Ge(Se,-1)}function Bt(){if(ot=0,It=0,!at||!r||!r.getGamepads)return;let W=r.getGamepads(),Se=null;if(W){for(let Q=0;Q<W.length;Q++)if(W[Q]&&W[Q].connected!==!1){Se=W[Q];break}}if(!Se){Ct("fire",!1),Ct("boost",!1),Ct("brake",!1);return}let st=Se.buttons||[],_t=Se.axes||[],ct=_t.length>0?_t[0]:0,Dt=_t.length>1?_t[1]:0;Ie(st,14)?ct=-1:Ie(st,15)&&(ct=1),Ie(st,12)?Dt=-1:Ie(st,13)&&(Dt=1);let cn=Math.sqrt(ct*ct+Dt*Dt);if(cn>0){let Q=Ds(Math.min(1,cn),$p,Jp)/cn;ot=ct*Q,It=-Dt*Q}let N=Math.min(st.length,Wt.length);for(let Q=0;Q<N;Q++){let ne=Ie(st,Q)?1:0,ie=Wt[Q];Wt[Q]=ne,ne&&!ie?De(Q):!ne&&ie&&St(Q)}oe()==="upgrade"&&Math.abs(ct)>.6&&Math.abs(Xe)<=.6&&rt(ct>0?1:-1),Xe=ct,Ct("fire",Ie(st,7)),Ct("boost",Ie(st,4)),Ct("brake",Ie(st,2)||Ie(st,6))}function E(W){let Se=W.accelerationIncludingGravity;if(!Se||Se.x==null)return;let st=typeof screen<"u"?screen.orientation:null,_t=(st&&st.angle||f&&f.orientation||0)*oh,ct=Math.cos(_t),Dt=Math.sin(_t),cn=Se.x*ct-Se.y*Dt,N=Se.z||0;Ze?(ce+=(cn-ce)*.35,nt+=(N-nt)*.35):(ce=cn,nt=N,Ze=!0),k&&(k=!1,ft=da(ce,-3,3),Ht=nt)}function jt(W){W===Xt||!f||(Xt=W,W?f.addEventListener("devicemotion",E):(f.removeEventListener("devicemotion",E),Ze=!1))}function Gt(){if(te||!Le().tilt)return;let W=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;W&&typeof W.requestPermission=="function"&&(te=!0,W.requestPermission().catch(()=>{}))}function an(){Ze?(ft=da(ce,-3,3),Ht=nt):k=!0}function Yn(){for(let W=0;W<m.length;W++){let Se=m[W];Se.pid=-1,Se.id="",Se.kind=0}n.fire=n.boost=n.brake=0,a=-1,L=-1,ue=$=0;for(let W in U)U[W]=!1;if(be.fire=be.boost=be.brake=!1,yt.fire=yt.boost=yt.brake=!1,Ce=Be=0,s)for(let W in s)s[W]=0}function Ei(){Yn(),_.missile=_.jump=_.cam=_.pause=0,x.length=0,l.taps.length=0,l.steerX=l.steerY=0,l.fire=l.boost=l.brake=l.missile=l.jump=l.cam=l.pause=!1}function ii(){let W=Cc(),Se=Le();jt(!!Se.tilt),Bt();let st=0,_t=0,ct=i.time&&i.time.dt>0?Math.min(i.time.dt,.1):1/60,Dt=oe()==="foot",cn=(U.KeyD||!Dt&&U.ArrowRight?1:0)-(U.KeyA||!Dt&&U.ArrowLeft?1:0),N=(U.KeyW||!Dt&&U.ArrowUp?1:0)-(U.KeyS||!Dt&&U.ArrowDown?1:0);if(l.lookX=ue+(Dt?((U.ArrowRight?1:0)-(U.ArrowLeft?1:0))*260*ct:0),l.lookY=$+(Dt?((U.ArrowDown?1:0)-(U.ArrowUp?1:0))*200*ct:0),ue=0,$=0,Ce=z(Ce,cn,ct),Be=z(Be,N,ct),a>=0){let ne=y.radius>0?y.radius:60,ie=(y.x-y.ox)/ne,ve=-(y.y-y.oy)/ne,He=Math.sqrt(ie*ie+ve*ve);if(He>1e-6){let F=Ds(Math.min(1,He),Zp,Qp)/He;st=ie*F,_t=ve*F}}else if(Ce!==0||Be!==0)st=Ce,_t=Be;else if(ot!==0||It!==0)st=ot,_t=It;else if(Se.tilt&&Ze){let ne=-(ce-ft)/4.1202,ie=-(nt-Ht)/(9.81*.35),ve=Math.sqrt(ne*ne+ie*ie);if(ve>1e-6){let He=Ds(Math.min(1,ve),eh,th)/ve;st=ne*He,_t=ie*He}}Se.invertY&&(_t=-_t),l.steerX=da(st,-1,1),l.steerY=da(_t,-1,1),l.fire=n.fire>0||be.fire||yt.fire,l.boost=n.boost>0||be.boost||yt.boost,l.brake=n.brake>0||be.brake||yt.brake,l.missile=Kt("missile",W),l.jump=Kt("jump",W),l.cam=Kt("cam",W),l.pause=Kt("pause",W);let Q=l.taps;Q.length=0;for(let ne=0;ne<x.length;ne++)Q.push(x[ne]);return x.length=0,l}let zn=()=>Yn(),Qn=()=>{c&&c.hidden&&Yn()},In=()=>{at=!0},Rn=()=>{at=Pe()},En=W=>{W.cancelable&&W.preventDefault()};o&&(o.style&&(o.style.touchAction="none"),o.addEventListener("pointerdown",Oe,{passive:!1}),o.addEventListener("pointermove",ae),o.addEventListener("pointerup",ke),o.addEventListener("pointercancel",M),o.addEventListener("contextmenu",En)),f&&(f.addEventListener("keydown",I),f.addEventListener("keyup",G),f.addEventListener("blur",zn),f.addEventListener("resize",Y),f.addEventListener("gamepadconnected",In),f.addEventListener("gamepaddisconnected",Rn)),c&&c.addEventListener("visibilitychange",Qn),at=Pe(),Y();function $n(){jt(!1),o&&(o.removeEventListener("pointerdown",Oe),o.removeEventListener("pointermove",ae),o.removeEventListener("pointerup",ke),o.removeEventListener("pointercancel",M),o.removeEventListener("contextmenu",En)),f&&(f.removeEventListener("keydown",I),f.removeEventListener("keyup",G),f.removeEventListener("blur",zn),f.removeEventListener("resize",Y),f.removeEventListener("gamepadconnected",In),f.removeEventListener("gamepaddisconnected",Rn)),c&&c.removeEventListener("visibilitychange",Qn)}return{read:ii,calibrateTilt:an,reset:Ei,dispose:$n,get joystick(){return a>=0?y:null}}}function Iv(i,t){let o=i.camera,l=new re,s=new re,f=new re,c=new re,r=new re,m=new re(0,1,0),n=new Nn,_=!0,x=66,y=0,a=!1,L=1;function le(ue){ue!==a&&(a=ue,t&&(ue?o.add(t.group):o.remove(t.group)),i.player&&i.player.setVisible&&i.player.setVisible(!ue))}function X(ue,$){x=_?$:Hi(x,$,4,ue),Math.abs(o.fov-x)>.05&&(o.fov=x,o.updateProjectionMatrix())}return{snap(){_=!0},setAspect(ue){L=ue},get cockpit(){return a},update(ue,$){let U=i.player;if(!U)return;U.forward(c),U.up(r);let be=i.astronaut&&i.astronaut.active,Ce=!be&&(i.settings.cameraMode==="cockpit"||!!i.forceCockpit)&&$!=="menu"&&$!=="over"&&U.alive!==!1;if(le(Ce),be){i.player.setVisible&&i.player.setVisible(!0),i.astronaut.placeCamera(o),X(ue,72),_=!1;return}if($==="menu")y+=ue*.1,o.position.set(U.position.x+Math.cos(y)*15,U.position.y+4+Math.sin(y*.7)*2,U.position.z+Math.sin(y)*15),o.up.set(0,1,0),o.lookAt(U.position.x-c.x*6,U.position.y+1,U.position.z-c.z*6);else if(a)l.set(0,.62,-.9).applyQuaternion(U.quaternion),o.position.copy(U.position).add(l),o.quaternion.copy(U.quaternion),U.object&&U.object.userData&&U.object.userData.bank&&o.rotateZ(U.object.userData.bank*.6);else{let ot=U.mode==="hover",It=(ot?14:12.5)+(U.boosting?4:0)+kt((U.speed||0)/150,0,1)*2;if(s.set(0,ot?4.4:3.4,It).applyQuaternion(U.quaternion),ot&&(s.y=Math.max(s.y,3.6)),_?l.copy(s):l.lerp(s,1-Math.exp(-ue*(ot?6:7))),o.position.copy(U.position).add(l),ot&&i.world&&i.world.heightAt){let Xe=i.world.heightAt(o.position.x,o.position.z)+2.5;o.position.y<Xe&&(o.position.y=Xe)}ot?m.set(0,1,0):(m.lerp(r,_?1:1-Math.exp(-ue*3)),m.lengthSq()<1e-6&&m.set(0,1,0),m.normalize()),f.copy(U.position).addScaledVector(c,24).addScaledVector(r,1.8),o.up.copy(m),o.lookAt(f)}let Be=(a?74:66)+(U.boosting?9:0)+kt(((U.speed||70)-70)/80,-.5,1)*4;L<1&&(Be=Math.min(100,Be/Math.max(.55,L)*.75)),x=_?Be:Hi(x,Be,4,ue),Math.abs(o.fov-x)>.05&&(o.fov=x,o.updateProjectionMatrix());let at=i.fx;at&&at.shakeOffset&&(o.position.add(at.shakeOffset),at.shakeRoll&&o.rotateZ(at.shakeRoll)),_=!1}}}export{Zi as a,rh as b,ml as c,Er as d,ah as e,kt as f,Hi as g,as as h,hl as i,ss as j,sh as k,Ta as l,fh as m,gi as n,mh as o,bn as p,B_ as q,yl as r,Cl as s,Fo as t,K_ as u,Z_ as v,Q_ as w,fo as x,iv as y,ec as z,nc as A,ic as B,oc as C,lv as D,cv as E,Ev as F,Rv as G,yv as H,Cv as I,Iv as J};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

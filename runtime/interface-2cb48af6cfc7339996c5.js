var no=Object.defineProperty;var Le=(e,o,r)=>()=>{if(r)throw r[0];try{return e&&(o=e(e=0)),o}catch(t){throw r=[t],t}};var ro=(e,o)=>{for(var r in o)no(e,r,{get:o[r],enumerable:!0})};function ae(e,o){if(e instanceof URL&&e.origin===location.origin){let r=e.pathname.split("/").pop();if(r.endsWith(".wasm")||r==="stars.bin")return window.salamRuntime.open(r)}return globalThis.fetch(e,o)}var V=Le(()=>{});function Ye(e,o,r){let t=e.createProgram();for(let[a,i]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,r]]){let s=e.createShader(a);e.shaderSource(s,`#version 300 es
precision highp float;
`+i),e.compileShader(s),e.attachShader(t,s),e.deleteShader(s)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getAttachedShaders(t).map(a=>e.getShaderInfoLog(a)).join(`
`)+e.getProgramInfoLog(t));let n={};for(let a=0;a<e.getProgramParameter(t,e.ACTIVE_UNIFORMS);a++){let{name:i}=e.getActiveUniform(t,a);n[i.replace(/\[0\]$/,"")]=e.getUniformLocation(t,i)}return{use(){return e.useProgram(t),n}}}function Ue(e,o,r,t=0){for(let[n,a,i]of r)e.vertexAttribPointer(n,a,e.FLOAT,!1,o*4,i*4),e.enableVertexAttribArray(n),e.vertexAttribDivisor(n,t)}var Ve,De=Le(()=>{V();Ve=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`});var pe,lt=Le(()=>{V();pe={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5}});var Gt,qt,Wt,Yt=Le(()=>{V();Gt=`
in vec2 uv;
uniform vec2 viewport;
uniform vec4 clouds[16];
uniform bool dark;
out vec4 color;
void main(){
  vec3 low=dark?vec3(25,45,121):vec3(52,87,206);
  vec3 mid=dark?vec3(50,37,132):vec3(82,74,214);
  vec3 high=dark?vec3(81,34,149):vec3(118,54,223);
  vec3 sky=uv.x<.5?mix(low,mid,uv.x*2.):mix(mid,high,uv.x*2.-1.);
  for(int i=0;i<16;i++){
    vec4 c=clouds[i];
    if(c.w==0.)continue;
    vec2 d=(uv*viewport-c.xy)*vec2(1.,1./.9)*c.z;
    vec3 hue=(i%2==0)?vec3(129,200,255):vec3(214,155,255);
    sky=mix(sky,hue,c.w*max(0.,1.-length(d)));
  }
  color=vec4(sky/255.,1.);
}
`,qt=`
layout(location=0) in vec4 point;
layout(location=1) in vec4 tail;
layout(location=2) in vec2 visibility;
uniform vec2 viewport;
out vec2 shape;
flat out vec4 params;
flat out vec2 mask;
void main(){
  vec2 dir=tail.xy;
  vec2 q=vec2(gl_VertexID%2,gl_VertexID/2);
  float reach=tail.w>1.5?5.:tail.w>.5?3.4:1.45;
  shape=vec2(mix(-max(tail.z,reach),max(.55*tail.z,reach),q.x),mix(-reach,reach,q.y));
  vec2 p=point.xy+point.z*(shape.x*dir+shape.y*vec2(-dir.y,dir.x));
  params=vec4(point.w,tail.z,tail.w,point.z);
  mask=visibility;
  gl_Position=vec4(p/viewport*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,Wt=`
in vec2 shape;
flat in vec4 params;
flat in vec2 mask;
out vec4 color;
vec4 gradient(float t){
  vec4 a=vec4(193,229,255,0),b=vec4(220,234,255,55);
  vec4 c=vec4(241,247,255,164),d=vec4(255.);
  return (t<.48?mix(a,b,t/.48):t<.86?mix(b,c,(t-.48)/.38):mix(c,d,(t-.86)/.14))/255.;
}
vec4 over(vec4 dst,vec3 rgb,float a){return mix(dst,vec4(rgb,1.),a);}
void main(){
  float d=length(shape);
  float alpha=params.x,extent=params.y;
  bool meteor=params.z>1.5;
  vec4 result=vec4(0.);
  vec3 bloom=vec3(244,251,255)/255.;
  float aa=max(.001,fwidth(d)*.5);
  if(meteor&&extent>.0){
    vec2 p=vec2((shape.x+.13*extent)/(.67*extent),shape.y/2.1);
    result=over(result,bloom,max(0.,1.-length(p))*mask.y*alpha*63./255.);
  }
  // Invert the quadratic Bezier x(t) of ListeningTimeCard.taper.
  if(extent>.0&&shape.x<=0.&&shape.x>=-extent){
    float t=1.+shape.x/extent;
    float u=(1.24-sqrt(max(0.,1.5376-.96*t)))/.48;
    float halfWidth=(.7*u+.15*u*u)*(meteor?1.:.79);
    float edge=1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(shape.y));
    vec4 hue=gradient(t);
    result=over(result,hue.rgb,hue.a*edge*alpha*mask.x);
  }
  if(params.z>.5){
    float a=meteor?118./255.:72./255.;
    result=over(result,bloom,max(0.,1.-d/(meteor?5.:3.4))*alpha*a);
  }
  color=over(result,vec3(1.),alpha*(1.-smoothstep(1.-aa,1.+aa,d)));
}`});var Kt={};ro(Kt,{create:()=>zo});function He(e,o){e.childElementCount!==o.length&&e.replaceChildren(...Array.from(o,r=>{let t=document.createElement("span");return/[0-9]/.test(r)&&(t.className="digit"),t}));for(let r=0;r<o.length;r++){let t=e.children[r];t.textContent!==o[r]&&(t.textContent=o[r])}}function So(e){let o=e.querySelectorAll(".hours b"),r=e.querySelector(".plays b"),t=e.querySelector(".distance b"),n=e.querySelector(".years"),a=n.querySelector("span"),i=n.querySelector("sup"),s=-1,M=-1,v="";return u=>{let y=1e3*(45378+u),x=Math.trunc(y/1e3);if(s!==x){s=x;let C=Math.floor(y/21e4)+(y%21e4>=pe.COUNT_MS?1:0);He(r,Ht.format(C)),[Math.trunc(x/3600),Math.trunc(x/60)%60,x%60].forEach((L,X)=>{let E=String(L).padStart(2,"0");He(o[X],E)})}let b=Math.trunc(y*go/1e3);if(M===b)return;M=M<0||b<M||b-M>To?b:M+1,He(t,Ht.format(M));let h=M/Ao;if(n.hidden=h<Ro,n.hidden)return;let A=Math.floor(Math.log10(h)),S=Math.floor(h/Math.pow(10,A)*1e3);v!==S+","+A&&(v=S+","+A,He(a,(S/1e3).toFixed(3)),i.textContent=String(A).replace("-","−"))}}function jt(e,o,r,t,n,a){let i=[],s=[],M=-1;return(v,u,y,x,b,h,A)=>{let S=Math.floor((e+v)/o),C=(e+v)%o/r;if(C>=1)return;if(S!==M){M=S;let R=t+.085*Math.sin(S*2.4);for(let F=0;F<3;F++)i[F]=b[F+6]-b[F]*.37*u/x+b[F+3]*(R-.5)*y/x,s[F]=b[F]*.97*u/x-b[F+3]*n*y/x}let K=C*(1.34-.34*C),L=(R,F)=>b[R]*F[0]+b[R+1]*F[1]+b[R+2]*F[2],X=L(6,i)+L(6,s)*K;if(X<.05)return;let E=(L(0,i)+L(0,s)*K)/X,B=(L(3,i)+L(3,s)*K)/X,T=L(0,s)-E*L(6,s),k=L(3,s)-B*L(6,s),j=Math.max(1e-4,Math.hypot(T,k)),z=Se(C/.14)*Se((1-C)/.24),Z=A*(1.15+.66*z),Q=Math.min(a*A,u*.22)/Math.hypot(.97*u,n*y)*z*(1.18-.36*C),te=Math.min(a*A*1.45,u*.32,x*Q*j/Math.max(.05,X-Q*L(6,s)));h(u*.5+x*E,y*.5+x*B,Z,z,T/j,k/j,te/Z,2,1)}}async function zo({gl:e,wasm:o,section:r,link:t}){let n=await ae(new URL("stars.bin",import.meta.url));if(!n.ok)throw Error("stars "+n.status);let a=new Float32Array(await n.arrayBuffer()),i=o.sky_buffer(ye);new Float32Array(o.memory.buffer,i+144,ye*4).set(a.subarray(0,ye*4));let s=t(e,Ve,Gt),M=t(e,qt,Wt),v=So(r);v(0);let u=new Float32Array(64),y=new Float32Array((ye+2)*10),x=e.createVertexArray(),b=e.createBuffer();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,y.byteLength,e.DYNAMIC_DRAW),Ue(e,10,[[0,4,0],[1,4,4],[2,2,8]],1),e.bindVertexArray(null);let h,A,S,C,K,L,X,E=0,B=0,T=0;function k(F,Y){h=F,A=Y,S=Math.max(h,A)*.69,C=Math.max(1,Math.min(2.5,Math.min(h,A)/408)),K=jt(.91,4.67,1.85,.38,.31,66),L=jt(3.95,6.13,2.16,1.02,.29,48),X=null}function j(F,Y){let D=17*C,c=D*D;for(let p of X){let l=Math.max(0,p.x-F,F-p.right),f=Math.max(0,p.y-Y,Y-p.bottom);c=Math.min(c,l*l+f*f)}return Se(Math.sqrt(c)/D)}function z(F,Y,D,c,p,l,f,w,H){let I=j(F,Y),G=w===2?j(F-.54*f*D*p,Y-.54*f*D*l):1;c*=w===2?I:.065+.935*I,!(c<.035)&&(y[T++]=F,y[T++]=Y,y[T++]=D,y[T++]=c,y[T++]=p,y[T++]=l,y[T++]=f,y[T++]=w,y[T++]=w===2?(.1+.9*G)*232/255:145/255*H,y[T++]=G)}let Z=0,Q=.68,te=0;function R(F,Y,D,c,p){if(v(F),!X){let d=r.getBoundingClientRect();X=[];let P=new Range;for(let m of r.querySelectorAll(".journey-copy>*,.sample")){P.selectNodeContents(m);for(let g of P.getClientRects()){if(!g.width||!g.height)continue;let U=X.at(-1);U&&g.top-d.top<U.bottom&&g.bottom-d.top>U.y?(U.x=Math.min(U.x,g.left-d.left),U.right=Math.max(U.right,g.right-d.left),U.y=Math.min(U.y,g.top-d.top),U.bottom=Math.max(U.bottom,g.bottom-d.top)):X.push({x:g.left-d.left,y:g.top-d.top,right:g.right-d.left,bottom:g.bottom-d.top})}}}let l=c?0:Math.min(.05,Y),f=Math.max(1,Math.ceil(l*240));for(let d=0;d<f;d++)te+=(5.8*5.8*(1-Q)-11.6*te)*l/f,Q+=te*l/f;Z+=Q*l;let w=1-Math.exp(-l*8);E=c?0:E+(p.x-E)*w,B=c?0:B+(p.y-B)*w;let H=.23*E,I=.18*B,G=Math.cos(H),N=Math.sin(H),$=Math.cos(I),O=Math.sin(I),_=new Float32Array(o.memory.buffer,i,36+8*ye);for(let d=0;d<Vt.length;d++){let P=Z*Vt[d],m=G*Math.cos(P)-N*Math.sin(P),g=N*Math.cos(P)+G*Math.sin(P);_.set([m,0,-g,g*O,-$,m*O,-g*$,-O,-m*$],d*9)}let q=o.project(h,A,S);T=0;for(let d=36+4*ye;d<36+4*(ye+q);d+=4){let P=_[d],m=_[d+1],g=_[d+2],U=a[4*ye+P],oe=Se(Math.min(m,h-m,g,A-g)/(12*C)),J=.79+.21*Math.sin(a[5*ye+P]+a[6*ye+P]*Z),ue=C*(.49+.96*U*U)*(1+.29*(_[d+3]-1)),le=(m-h*.5)/S,fe=(g-A*.5)/S,_e=_[4]*le-_[1]*fe,be=_[7]*fe-_[4]-le*_e,we=_[1]-_[7]*le-fe*_e,Ee=Math.max(1e-4,Math.hypot(be,we)),ne=U>.82?Se((J-.68)/.32)*Se(Ee*Ee*2):0;z(m,g,ue,oe*J*(.46+.53*U),be/Ee,we/Ee,ne>.02?2+5*ne*Q:0,U>.82?1:0,ne)}K(Z,h,A,S,_,z,C),L(Z,h,A,S,_,z,C);for(let d=0;d<16;d++){let P=7*ye+3*d,m=a[P],g=a[P+1],U=a[P+2],oe=_[6]*m+_[7]*g+_[8]*U;if(oe<=.4){u[4*d+3]=0;continue}let J=S/oe,ue=Math.sin(Z*.39+d*3),le=Se((oe-.4)/.36)*(.91+.09*ue);u[4*d]=h*.5+J*(_[0]*m+_[1]*g+_[2]*U),u[4*d+1]=A*.5+J*(_[3]*m+_[4]*g+_[5]*U),u[4*d+2]=1/(J*((d<2?.79:.61)+.055*ue)),u[4*d+3]=le*(d<2?D?75:110:D?44:62)/255}e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clear(e.DEPTH_BUFFER_BIT);let ee=s.use();e.uniform2f(ee.viewport,h,A),e.uniform1i(ee.dark,+D),e.uniform4fv(ee.clouds,u),e.drawArrays(e.TRIANGLES,0,3);let W=M.use();return e.uniform2f(W.viewport,h,A),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferSubData(e.ARRAY_BUFFER,0,y,0,T),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,T/10),e.bindVertexArray(null),e.disable(e.BLEND),!0}return{paint:R,resize:k}}var ye,Vt,go,Ao,Ro,To,Se,Ht,Zt=Le(()=>{V();lt();De();Yt();({count:ye,drift:Vt,VOYAGER_KM_PER_SECOND:go,KM_PER_LIGHT_YEAR:Ao,LIGHT_YEAR_FROM:Ro,CATCH_UP_KM:To}=pe),Se=e=>(e=Math.min(1,Math.max(e,0)),e*e*(3-2*e)),Ht=new Intl.NumberFormat("en-US")});V();V();V();async function xt(){let e=await ae(new URL("colors.wasm",import.meta.url));if(!e.ok)throw Error("IColor "+e.status);let{instance:{exports:o}}=await WebAssembly.instantiate(await e.arrayBuffer()),r=document.createElement("canvas");r.width=r.height=48;let t=r.getContext("2d",{willReadFrequently:!0}),n=({sheet:i,x:s,y:M,edge:v})=>{t.drawImage(i,s,M,v,v,0,0,48,48);let u=t.getImageData(0,0,48,48).data,y=new Uint32Array(o.memory.buffer,o.pixels(),2304);for(let h=0,A=0;h<u.length;h+=4)y[A++]=4278190080|u[h]<<16|u[h+1]<<8|u[h+2];let x=o.palette(),b=new Float32Array(o.memory.buffer,x,21).slice();return{light:vt(b,!1),dark:vt(b,!0),accent:b.slice(18)}};n.bands=i=>{let s=o.sample(i);return new Float32Array(o.memory.buffer,s,3)};let a;return n.wall=(i,s,M,v,u)=>{let y=o.wall(i,s,M,v,u);if(!a||a.buffer!==o.memory.buffer||a.byteOffset!==y){let x=new Float32Array(o.memory.buffer,y,8)[6];a=new Float32Array(o.memory.buffer,y,8+x*4)}return a},n}var ie=(e,o=0,r=1)=>Math.min(r,Math.max(o,e)),ve=(e,o,r)=>e.map((t,n)=>Math.round(t+(o[n]-t)*r));function Je([e,o,r]){let t=Math.max(e,o,r),n=t-Math.min(e,o,r);return[((n?t===e?(o-r)/n:t===o?2+(r-e)/n:4+(e-o)/n:0)*60+360)%360,t?n/t:0,t/255]}function Qe(e,o,r){return[5,3,1].map(t=>{let n=(t+e/60)%6;return Math.round(r*(1-o*ie(Math.min(n,4-n)))*255)})}function ao(e,o,r){let[t,n,a]=Je(e),i=()=>n<.18&&a>.18&&a<.82;return t>=14&&t<=42&&n>=.18&&n<=.66&&a<=.6?(t+=(22-t)*.78,n=ie(Math.max(n,.38)+.05,.26,.82),a=ie(a+(o?.16:.1),o?.64:.42,.92)):t>=34&&t<=76&&n>=.14&&n<=.62&&a>=.16&&a<=.84?(t+=t<54?(28-t)*.72:(94-t)*.62,n=ie(Math.max(n,o?.38:.3)+.04,.24,.82),a=ie(a+(o?.12:.08),o?.56:.34,.92)):i()&&(n=ie(Math.max(n,.18)+.03,0,.72)),n=ie(n,(o?[.28,.24,.2,.14]:[.24,.2,.18,.1])[r],r===3?o?.54:.48:o?.82:.76),a=ie(a,(o?[.3,.26,.22,.16]:[.46,.4,.36,.3])[r],(o?[.88,.82,.76,.6]:[.96,.92,.88,.82])[r]),i()&&(n=ie(Math.max(n,o?.22:.18)+.04),a=ie(a+(o?.04:.06))),Qe(t,n,a)}var io=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],so=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function co(e,o,r){let t=o?[27,31,38]:[243,246,250],[n,a,i,s,M,v,u]=(o?io:so)[r],[y,x,b]=Je(ve(t,e,n));x=ie(x*a,i,s),b=ie(Math.pow(b,o?.93:.97)+M,v,u),!o&&y>=28&&y<=78&&x<.22&&(y+=10,x=ie(x+.04,i,s));let h=ie(((Math.max(...e)-Math.min(...e))/255-.04)/.1);return ve(t,Qe(y,x,b),h*h*(3-2*h)).map(A=>A/255)}function vt(e,o){let r=[],t=[],n=[0,0,0],a=[255,255,255];for(let v=0;v<3;v++){let[u,y,x,...b]=e.slice(6*v,6*v+6);r.push(ie(u,.14,.86),ie(y,.08,.84),ie(x*(1.55-v*.05),.28-v*.02,.6-v*.02)*[1.06,1.03,1.02][v]),t.push(b)}let i=ve(ve(t[0],t[1],.35),t[2],.28),s=o?ve(ve(i,n,.44),n,.1):ve(ve(i,t[2],.2),n,.12),M=t.map((v,u)=>{let[y,x,b]=Je(v),h=Qe(y,ie(x*(o?[1.1,1.04,.98]:[1.18,1.1,1.04])[u]),ie(b*(o?[1.06,1.02,.98]:[1.12,1.06,1.02])[u]));return o?ve(ve(h,v,.18),n,.03):ve(ve(h,v,.2),a,.04)});return M.push(s),new Float32Array([...r,...M.flatMap((v,u)=>co(ao(v,o,u),o,u))])}V();V();var et=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],ge=[0,.18,.46,.72,.88,.97,1],yt=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,bt=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,wt=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
  vec2 signEdge=sign((v_uv-.5)*v_size);
  vec2 corner=max(q,0.0);
  vec2 edge=dot(corner,corner)>.0001?normalize(corner)*signEdge:
   (q.x>q.y?vec2(signEdge.x,0.0):vec2(0.0,signEdge.y));
  vec3 bevel=normalize(v_normal*.72+vec3(edge*.70,0.0));
  float spec=max(0.0,dot(bevel,vec3(-.325,-.557,.764)));
  spec*=spec;spec*=spec;spec*=spec;
  float rim=1.0-smoothstep(.25,1.6,abs(d+.70));
  float detail=v_material.a*u_mode*rim;
  float shadow=max(0.0,dot(edge,vec2(.50,.866)))*.055;
  rgb*=1.0-shadow*detail;
  rgb=mix(rgb,vec3(1.0),spec*detail*mix(.09,.19,u_dark));
 }
`,Et=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",xe={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};V();var tt=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var rt=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],he=rt.concat(tt),lo=rt.length;function ot(e){for(let o=e.length-1;o>0;o--){let r=Math.floor(Math.random()*(o+1));[e[o],e[r]]=[e[r],e[o]]}return e}function fo(){let e=ot(rt.map((n,a)=>a)),o=[],r=[];tt.forEach(([,n],a)=>(n==="塞壬唱片-MSR"?o:r).push(lo+a)),ot(o),ot(r);let t=[];for(let n=0;n<o.length;n++)t.push(o[n],r[n],e.pop()),n%3===2&&e.length&&t.push(e.pop());return t.concat(e)}var Oe=fo(),uo=[6,4,3,1,2,5,0,7];function ze(e,o){let r=(e<8?uo[e]:e)%o.length;return o[r]}var Xe=Oe.map((e,o)=>{let r=Oe.map((a,i)=>Oe[(5*o+i)%Oe.length]),t=r.slice(2,5),n=new Set(t.map(a=>he[a][1]));for(let a of[r[1],r[0],...r.slice(5)]){let i=he[a][1];if(!n.has(i)&&(n.add(i),t.length===3?t.unshift(a):t.push(a),t.length===9))break}return{songs:r,index:t}}),Te=e=>Math.max(0,Math.min(1,e)),re=(e,o,r)=>e+(o-e)*r;function se(e){return e=Te(e),e*e*(3-2*e)}var ke=new Float64Array(et.length);function de(e,o,r,t=et){let n=(e-o)/r;if(n<=0)return 0;if(n>=1)return 1;ke.set(t);for(let a=t.length-1;a>0;a--)for(let i=0;i<a;i++)ke[i]+=(ke[i+1]-ke[i])*n;return ke[0]}var nt=13.6;function Mt(e,o,r,t,n){let a=Math.floor(r/nt),i=r-a*nt,s=e<o*1.02,{songs:M,index:v}=Xe[a%Xe.length],u=Xe[(a+1)%Xe.length].songs,y=de(i,.54,.78),x=de(i,2.28,.72),b=de(i,3.8,.92),h=de(i,7.96,.74),A=1+de(i,5.19,.72,ge)+de(i,6.53,.72,ge),S=Math.min(2,Math.floor(A)-1),C=v[S+1],K=v[S+2],L=de(i,7.94,.81,ge),X=de(i,7.99,.6,ge),E=de(i,8.39,.72),B=de(i,11.26,.44,ge),T=de(i,11.43,.81),k=1-de(i,11.95,.59,ge),j=de(i,12.54,.85),z=L===1,Z=z?6:x>0?3:6,Q=z?6:x>0?4:3,te=z?0:x>0?x:y,R=z?6:4,F=z?1-j:b,Y=z?1-de(i,11.56,1.08,ge):de(i,3.8,.68,ge),D=A-Math.round(A),p=Math.min(s?e*.52:e*.352,o*(s?.335:.65))*(1-.063*se(2*Math.abs(D))),l=e*(s?.671:.728),f=o*(s?.315:.492),w=l-p*.5,H=f-p*.5-o*.016*Math.sin(2*Math.PI*A),I=Math.min(o*.68,e*.82),G=z?[.5*(e-I),.5*(o-I),I,I]:[w,H,p,p],N=[G[0]*T,re(-n,G[1],T),re(e,I,T),re(o+n,I,T)],$=z?I*.055:p*.046,O=(z?i-nt:i)*Math.PI/8,_=-.144-.052*Math.sin(O+.32)+.044*t,q=o/Math.min(590,Math.max(382,360*o/e)),ee=(Math.cos(O*2)*.043+Math.sin(O)*.024)*e,W=o*(.037*Math.sin(O*2+.46)+.12*t);return{w:e,h:o,scale:q,t:i,portrait:s,from:Z,to:Q,progress:te,roll:_,driftX:ee,driftY:W,lead:R,focus:C,next:K,pos:A,frame:G,window:N,corner:$,retreat:Y,lift:F,home:z,artists:v,vista:u[0],tracks:z?u:M,typeIn:b,typeOut:h,sky:L,gather:T,reveal:E,leave:B,cut:se((A-1-S-.03)/.94),end:X,seal:k,hills:L>0&&k>0,map:b<1||T>0,index:b>0&&h<1,landscapeX:2.3+(i-7.99)*.85,parallax:t*.065*o*(1-T)}}V();var Ge=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,qe=`#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform vec2 viewport;
uniform float u_dark;
out vec4 result;
float outline(vec2 uv,vec2 size,float radius){
  vec2 d=abs(uv-.5)*size-size*.5+radius;
  return min(max(d.x,d.y),0.)+length(max(d,0.))-radius;
}
float inside(float d){return 1.-smoothstep(-.61,.61,d/max(.00001,fwidth(d)));}
vec3 paper(){return vec3(1.-u_dark);}
vec3 printAt(sampler2DArray art, vec2 uv, float layer,float bias){
  // Skip the rounded white corners of the original thumbnail crops.
  return texture(art,vec3((uv-.5)*.928+.5,layer),bias).rgb;
}
`,_t=[Ge+`
out vec2 uv;
uniform vec4 box;
void main(){uv=quad(gl_VertexID);gl_Position=clip(box.xy+uv*box.zw,1.);}
`,qe+`
in vec2 uv;
uniform vec3 centers[3],tones[4];
uniform vec4 box;
uniform float daylight,sky,sunX,horizon,radius,collect;
void main(){
  vec3 field=tones[3];
  vec2 p=uv;
  for(int i=2;i>=0;i--){
    float d=distance(p,centers[i].xy);
    float power=1.-smoothstep(0.,centers[i].z*1.24,d);
    field=mix(field,tones[i],power*(226.-12.*float(i)+12.*u_dark)/255.);
  }
  field=mix(field,paper(),mix(.25,.46,u_dark)+.22*(1.-daylight));
  vec3 color=mix(paper(),field,.15+.85*daylight);
  if(sky>0.){
    // Android JournalScenePainter.explore: identical four sky stops and sun.
    vec3 base=mix(vec3(240,236,228),vec3(24,32,33),u_dark)/255.;
    vec4 a=vec4(48,70,106,0)/255., b=vec4(86,105,146,180)/255.;
    vec4 c=vec4(233,173,130,255)/255., e=vec4(52,58,81,0)/255.;
    float y=uv.y;
    vec4 g=y<.24?mix(a,b,y/.24):y<.58?mix(b,c,(y-.24)/.34):mix(c,e,(y-.58)/.42);
    vec3 day=mix(base,g.rgb,g.a*.98);
    float r=min(.122*box.z,.12*box.w);
    float d=length((uv-vec2(sunX,horizon))*box.zw)/r;
    day=mix(day,vec3(1.,.913,.67),.72*max(0.,1.-d/2.9));
    day=mix(day,vec3(1.,.957,.824),inside(d-1.));
    // The sky advances from behind the departing artwork.
    float front=smoothstep(.0,.46,sky*1.46+uv.x-1.+.08*sin(uv.y*3.14159));
    color=mix(color,day,front);
  }
  vec3 stock=mix(vec3(.965,.962,.949),vec3(.037,.041,.047),u_dark);
  color=mix(color,stock,collect);
  result=vec4(color,radius>.0?inside(outline(uv,box.zw,radius)):1.);
}
`],gt=[Ge+`
layout(location=0) in vec2 a_uv;
layout(location=1) in vec4 a_rect;
layout(location=2) in vec4 info;
uniform vec2 u_pan,u_radius,u_center,drift;
uniform float u_zoom,roll,unit,depart,raised,radius;
uniform vec4 target;
out vec2 v_uv,v_size;
out vec3 v_normal;
out float v_shade,angle;
flat out vec4 mark;
flat out float liftAmount;
void main(){
`+yt+`
  float lift=info.y*raised;
  vec2 delta=(curved-u_center)*unit;
  vec2 focus=(a_rect.xy+a_rect.zw*.5+u_pan)*unit;
  float turn=roll;
  mat2 R=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
  // Leave the target through the same curved projection it arrived in.
  float open=depart*(1.-info.y);
  vec2 away=normalize(focus+vec2(.001));
  vec2 point=viewport*.5+drift+R*(delta+away*open*(viewport+.4*viewport.y));
  point=mix(point,target.xy+a_uv*target.zw,lift);
  angle=length((point/viewport-.5)*vec2(1.2,1.85));
  gl_Position=clip(point,mix(cameraW,1.,lift));
  v_uv=a_uv;
  v_size=mix(a_rect.zw,target.zw/unit,lift);
  mark=info;liftAmount=lift;
`+bt+`}
`,qe+`
in vec2 v_uv,v_size;
in vec3 v_normal;
in float v_shade,angle;
flat in vec4 mark;
flat in float liftAmount;
uniform float radius,unit,depart;
uniform sampler2DArray covers;
uniform sampler2D labels;
uniform vec2 labelGrid;
uniform vec3 bands;
void main(){
  float lift=liftAmount;
  float rad=mix(6.,radius/unit,lift);
  vec2 q=abs((v_uv-.5)*v_size)-(v_size*.5-vec2(rad));
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;
  float alpha=inside(d);
  if(alpha<.001)discard;
  float u_mode=1.-lift;
  vec4 v_material=vec4(0.,0.,0.,1.);
  float edge=smoothstep(.42,1.02,angle)*u_mode;
  vec2 crop=(v_uv-.5)*v_size/max(v_size.x,v_size.y)+.5;
  vec3 rgb=printAt(covers,crop,mark.x,edge*3.4)*v_shade;
  float luma=dot(rgb,vec3(.2126,.7152,.0722));
  float far=(1.-mark.z)*u_mode;
  rgb=mix(rgb,vec3(luma),(.20+.38*edge)*far);
  rgb=mix(rgb,paper(),far*(.135+.25*u_dark+edge*.31));
  float veil=smoothstep(.5,1.,v_uv.y);
  rgb=mix(rgb,vec3(.012,.016,.022),(.77-.14*far)*veil*u_mode);
  // Glyphs occupy a separate high-resolution atlas. They always use an
  // isotropic scale, including on the non-square neighbours of the target.
  float span=min(v_size.x,v_size.y);
  float em=span*(.090-.009*far);
  vec2 pos=(v_uv*vec2(1.,-1.)+vec2(0.,1.))*v_size;
  vec2 caption=(pos-vec2(.075,.054)*span)/em;
  vec2 at=vec2(caption.x/10.,1.-caption.y/2.5);
  float mask=step(0.,min(at.x,at.y))*step(max(at.x,at.y),1.);
  vec2 cell=vec2(mod(mark.x,labelGrid.x),floor(mark.x/labelGrid.x));
  vec2 atlas=(cell+clamp(at,vec2(.001),vec2(.999)))/labelGrid;
  float text=textureLod(labels,atlas,0.).a*mask;
  rgb=mix(rgb,vec3(1.),text*u_mode*(1.-.5*edge));
  if(mark.z>.001){
    vec2 p=v_uv*v_size/span;
    float indicator=0.;
    for(int i=0;i<3;i++){
      vec2 v=abs(p-vec2(.095+.033*float(i),.128));
      v.y=max(0.,v.y-.013-.048*bands[i]);
      indicator=max(indicator,inside(length(v)-.010));
    }
    float shadow=(1.-smoothstep(.0,.46,length(p)))*.62;
    rgb=mix(rgb,vec3(.02),shadow*mark.z*u_mode);
    rgb=mix(rgb,vec3(1.),indicator*mark.z*u_mode);
  }
`+wt+`
  result=vec4(rgb,alpha);
}
`],At=xe.COLS-1,mo=At+(xe.LANES-1)*xe.RELEASE_GAP+xe.LIFE,Rt=[Ge+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+At.toFixed(1)+"-"+mo.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+xe.RELEASE_GAP+")/"+xe.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,qe+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Tt=[Ge+`
uniform float phase,opening,horizon,segments;
uniform vec4 rect;
out float distTop;
out vec2 point;
flat out float layer;
void main(){
  float u=float(gl_VertexID/2)/segments;
  layer=float(gl_InstanceID);
  float far=layer*.091;
  float v=u*3.45+phase*(.31+far)+layer*4.16;
  float ridge=`+Et+`;
  float enter=smoothstep(.0,1.,clamp(opening*1.45-layer*.09,0.,1.));
  float top=horizon+ridge+far+.046+(1.-enter)*1.12;
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(u,y);gl_Position=clip(rect.xy+point*rect.zw,1.);
}
`,qe+`
flat in float layer;
in float distTop;
in vec2 point;
uniform float radius;
uniform vec4 rect;
void main(){
  vec3 c=mix(vec3(206.,156.,133.),vec3(27.,38.,53.),(layer+1.)/6.)/255.;
  float mask=radius>.0?inside(outline(point,rect.zw,radius)):1.;
  result=vec4(c,mask*smoothstep(-.6,.6,distTop/max(.05,fwidth(distTop))));
}
`];var at;function po(e){return at??(at=vo(e).catch(o=>{throw at=null,o}))}async function vo(e){let o="catalog.webp";for(let r=0;r<2;r++)try{let t;if(e)t=await e;else{let a=new URL(o+"?sheet",import.meta.url),i=await ae(a,{cache:r?"reload":"default"});if(!i.ok)throw Error(o+" "+i.status);t=await i.blob()}let n=URL.createObjectURL(t);try{let a=new Image;return a.src=n,await a.decode(),a}finally{URL.revokeObjectURL(n)}}catch(t){if(e||r)throw Object.assign(new Error("Unable to load "+o),{cause:t,asset:o})}}function St(e){let o=e.naturalWidth/6;return he.map((r,t)=>({sheet:e,x:t%6*o,y:Math.floor(t/6)*o,edge:o}))}async function zt(e,o){let r=po(e).then(St).catch(M=>(console.warn("SalamPlayer cover quality",M),null)),t=await xt(),n=await Promise.race([r,o]),a=n?null:r;if(!n){let M=new Image;M.src="data:image/webp;base64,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";try{await M.decode(),n=St(M)}catch(v){if(n=await r,!n)throw Object.assign(v,{asset:"catalog.webp"})}}let i=[],s=!1;o.then(()=>{s=!0});for(let M of n)i.push(t(M)),!s&&i.length%8===0&&await new Promise(requestAnimationFrame);return{native:t,images:n,tones:i,upgrade:a}}var Ie=3,Ft=Math.ceil(he.length/Ie);function xo(){let e=document.createElement("canvas");e.width=640*Ie,e.height=160*Ft;let o=e.getContext("2d");o.textBaseline="alphabetic";function r(t,n,a,i){o.font=i+" "+a+'px Inter, "PingFang SC", "Segoe UI", sans-serif',o.letterSpacing=a*-.027+"px";let s=t.length;for(;s>1&&o.measureText(t.slice(0,s)+(s<t.length?"…":"")).width>599;)s--;o.fillText(t.slice(0,s)+(s<t.length?"…":""),0,n)}return he.forEach(([t,n],a)=>{o.setTransform(1,0,0,1,a%Ie*640,Math.floor(a/Ie)*160),o.fillStyle="white",r(t,73,64,670),o.fillStyle="rgba(255,255,255,.81)",r(n,132,43,470)}),e}function yo(){let{COLS:e,LANES:o}=xe,r=new Float32Array(e*e*3),t=xe.seed;for(let n=0;n<e*e;n++)t^=t<<13,t^=t>>>17,t^=t<<5,r.set([n%e,Math.floor(n/e),(t>>>1)%o],n*3);return r}function bo(e,o){let r=new Float32Array(e*o*12);for(let t=0;t<e*o;t++){let n=t%e/e,a=Math.floor(t/e)/o,i=n+1/e,s=a+1/o;r.set([n,a,n,s,i,s,n,a,i,s,i,a],12*t)}return r}function Pt(e,{native:o,tones:r}){let t=e.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!t)throw Error("WebGL 2");let n=0,a=[],i=(c,p)=>(a.push(()=>p.call(t,c)),c);function s([c,p]){let l=i(t.createProgram(),t.deleteProgram);for(let[I,G]of[[t.VERTEX_SHADER,c],[t.FRAGMENT_SHADER,p]]){let N=t.createShader(I);t.shaderSource(N,G),t.compileShader(N),t.attachShader(l,N),t.deleteShader(N)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)){let I=t.getAttachedShaders(l).map(G=>t.getShaderInfoLog(G)).join(" ");throw Error(t.getProgramInfoLog(l)+" "+I)}let f={};for(let I=0;I<t.getProgramParameter(l,t.ACTIVE_UNIFORMS);I++){let G=t.getActiveUniform(l,I).name;f[G.replace("[0]","")]=t.getUniformLocation(l,G)}let w=i(t.createVertexArray(),t.deleteVertexArray);function H(I,G){return t.useProgram(l),t.bindVertexArray(w),t.uniform2f(f.viewport,I,G),t.uniform1f(f.insetTop,n),f}return H}let M=s(_t),v=s(gt),u=s(Rt),y=s(Tt);function x(c,p=t.STATIC_DRAW){let l=i(t.createBuffer(),t.deleteBuffer);return t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,c,p),l}function b(c,p,l,f,w){t.enableVertexAttribArray(c),t.vertexAttribPointer(c,p,t.FLOAT,!1,l*4,f*4),t.vertexAttribDivisor(c,w?1:0)}let h=v(1,1);t.uniform1i(h.covers,0),t.uniform1i(h.labels,1),t.uniform2f(h.labelGrid,Ie,Ft);let A=bo(14,14);x(A),b(0,2,2,0,!1);let S=new Float32Array(1600),C=x(S,t.DYNAMIC_DRAW);b(1,4,8,0,!0),b(2,4,8,4,!0);let K=u(1,1);t.uniform1i(K.covers,0),x(yo()),b(0,3,3,0,!0);function L(c,p,l){t.activeTexture(t.TEXTURE0+c);let f=i(t.createTexture(),t.deleteTexture);return t.bindTexture(p,f),t.texParameteri(p,t.TEXTURE_MIN_FILTER,l),t.texParameteri(p,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(p,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(p,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),f}let X=t.TEXTURE_2D_ARRAY,E,B=!1;async function T(c,p){let l=c[0].edge,f=L(0,X,t.LINEAR_MIPMAP_LINEAR);t.texStorage3D(X,1+Math.floor(Math.log2(l)),t.RGBA8,l,l,c.length);let w=document.createElement("canvas");w.width=w.height=l;let H=w.getContext("2d");for(let I=0;I<c.length;I++){if(l>48&&I&&I%6===0&&(E||!p?.())){if(t.bindTexture(X,E??null),await new Promise(requestAnimationFrame),B||t.isContextLost())return;t.activeTexture(t.TEXTURE0),t.bindTexture(X,f)}let{sheet:G,x:N,y:$}=c[I];H.drawImage(G,N,$,l,l,0,0,l,l),t.texSubImage3D(X,0,0,0,I,l,l,1,t.RGBA,t.UNSIGNED_BYTE,w)}t.generateMipmap(X),E&&t.deleteTexture(E),E=f}L(1,t.TEXTURE_2D,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,xo()),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA);let k=new Float32Array(21),j=k.subarray(0,9),z=k.subarray(9),Z=()=>document.documentElement.dataset.theme==="dark";function Q(c,p){let{w:l,h:f,sky:w,pos:H,focus:I,next:G,tracks:N,typeIn:$,window:O,home:_}=c,q=Z()?"dark":"light",ee=_?0:$,W=r[ze(c.from,N)][q],d=r[ze(c.to,N)][q],P=r[I][q],m=r[G][q];for(let fe=0;fe<21;fe++){let _e=re(W[fe],d[fe],c.progress);k[fe]=re(_e,re(P[fe],m[fe],H-Math.floor(H)),ee)}let g=M(l,f),U=p?c.gather*c.corner:0;p?t.uniform4fv(g.box,O):t.uniform4f(g.box,0,-n,l,f+n),t.uniform3fv(g.centers,j),t.uniform3fv(g.tones,z),t.uniform1f(g.u_dark,+Z()),t.uniform1f(g.daylight,ee),t.uniform1f(g.radius,U),t.uniform1f(g.sky,p?w:0),t.uniform1f(g.collect,p?0:c.collect||0);let oe=n*(1-c.gather),J=(c.portrait?.337:.411)+.034*(1-w)+c.parallax/f,ue=J+(1-J)*oe/O[3];if(t.uniform1f(g.sunX,(c.portrait?.716:.52)+.067*Math.sin(.8*c.landscapeX)),t.uniform1f(g.horizon,ue),t.drawArrays(t.TRIANGLE_STRIP,0,4),!p)return;let le=y(l,f);t.uniform4fv(le.rect,O),t.uniform1f(le.radius,U),t.uniform1f(le.phase,c.landscapeX),t.uniform1f(le.horizon,ue),t.uniform1f(le.opening,c.sky),t.uniform1f(le.segments,512),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,1026,6)}function te(c,p){let{w:l,h:f,scale:w,driftX:H,driftY:I,from:G,to:N,progress:$,lead:O}=c,_=o.wall(l/w,f/w,G,N,$),q=v(l,f);t.uniform2f(q.u_center,_[0],_[1]),t.uniform2f(q.u_radius,_[2],_[3]),t.uniform2f(q.u_pan,_[4],_[5]),t.uniform1f(q.u_zoom,1),t.uniform1f(q.unit,w),t.uniform1f(q.roll,c.roll),t.uniform1f(q.depart,c.retreat),t.uniform1f(q.raised,c.lift),t.uniform1f(q.radius,c.corner),t.uniform2f(q.drift,H,I),t.uniform4fv(q.target,c.frame),t.uniform1f(q.u_dark,+Z()),t.uniform3fv(q.bands,p);let ee=0;function W(d){let P=8+4*d,m=_[P],g=_[P+1],U=_[P+2],oe=_[P+3];if(d!==O&&(Math.abs(m+.5*U+_[4])>l/w*.91+oe*.5+70||Math.abs(g+.5*oe+_[5])>f/w*.89+U*.5+75))return;let J=8*ee++;S[J]=m,S[J+1]=g,S[J+2]=U,S[J+3]=oe,S[J+4]=ze(d,c.tracks),S[J+5]=+(d===O),S[J+6]=+(d===G)*(1-$)+ +(d===N)*$}for(let d=0;d<_[6];d++)d!==O&&W(d);W(O),t.bindBuffer(t.ARRAY_BUFFER,C),t.bufferSubData(t.ARRAY_BUFFER,0,S,0,ee*8),t.drawArraysInstanced(t.TRIANGLES,0,A.length/2,ee)}function R(c,p,l=0){if(l>=1)return;let f=u(c.w,c.h);t.uniform1f(f.scan,l===0?-1:l),t.uniform1f(f.index,p),t.uniform4fv(f.rect,c.frame),t.uniform1f(f.radius,c.corner),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,l>0?xe.COLS**2:1)}function F(c,p){t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND);let l=o.bands(p%144),f=c.gather>0;return(!c.hills||f)&&Q(c,!1),c.map&&te(c,l),c.hills&&Q(c,!0),!c.home&&c.typeIn===1&&c.end<1&&(c.cut>0&&R(c,c.next),R(c,c.focus,Math.max(c.end,c.cut))),f&&c.seal<1&&(c.seal>0||c.hills)&&R(c,c.vista,c.seal),l}function Y(c,p,l){n=l;let f=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(c*p)),t.getParameter(t.MAX_RENDERBUFFER_SIZE)/Math.max(c,p));e.width=Math.max(1,Math.round(c*f)),e.height=Math.max(1,Math.round(p*f)),t.viewport(0,0,e.width,e.height)}function D(){B=!0,a.splice(0).reverse().forEach(c=>c())}return{gl:t,draw:F,resize:Y,upload:T,dispose:D}}V();var Fe=.38;function Lt(e){return e.hills?e.vista:!e.home&&e.lift===1?e.cut>.5?e.next:e.focus:ze(e.lift?e.lead:e.progress>.5?e.to:e.from,e.tracks)}function it(e,o){let r=Math.min(e*.56,o*.45);return{x:e*.5,y:o*.505,side:r}}function kt(e,o,r){if(r<=0)return;let t=Math.min(1,r/Fe),n=1-(1-t)**2.35,{x:a,y:i,side:s}=it(e.w,e.h+o),M=[a-s*.5,i-s*.5-o,s,s];if(!e.lift&&!e.hills&&(e.lead=e.progress>.5?e.to:e.from),e.frame=e.frame.map((v,u)=>re(v,M[u],n)),e.corner=re(e.corner,s*.105,n),e.retreat=re(e.retreat,1,se(t*1.38)),e.lift=re(e.lift,1,n),e.typeOut=re(e.typeOut,1,se(t*1.56)),e.leave=re(e.leave,1,se(t*1.78)),e.collect=se(t),e.hills){let v=1-(1-Math.min(1,t*1.23))**2;e.window=e.window.map((u,y)=>re(u,M[y],v)),e.gather=re(e.gather,1,v),e.sky=re(e.sky,1,se(t*2.5)),e.end=re(e.end,1,se(t*2.8)),e.seal*=1-se((t-.26)/.73)}else!e.home&&e.typeIn===1&&(e.cut=re(e.cut,e.cut>.5?1:0,se(t*1.95)))}V();De();V();V();var It=`float archiveAccent(vec3 n){
 if(n.z<.92)return 0.;
 vec2 point=vec2(.6+local.x,.6-local.y);
 vec2 aa=max(fwidth(point),vec2(.00001));
 float left=smoothstep(.03-aa.x*.5,.03+aa.x*.5,point.x);
 vec2 rightBottom=vec2(1.)-smoothstep(-aa*.5,aa*.5,point-vec2(.075,.09));
 return left*rightBottom.x*rightBottom.y;
}
`;var st=`
uniform vec2 viewport,focus;
precision highp sampler2DArray;
uniform float zoom,dark,tall,unit,progress,spread;
uniform vec3 tint;
vec3 paper(vec2 uv){
  vec2 d=(uv-focus)*vec2(1.,.82);
  float light=exp(-dot(d,d)*4.);
  vec3 base=mix(vec3(.965,.962,.949),vec3(.037,.041,.047),dark);
  vec3 colour=mix(vec3(.91,.89,.86),tint,.42);
  if(dark>.5)colour=.052+tint*.32;
  return mix(base,colour,smoothstep(.0,.84,spread)*(.04+mix(.12,.64,smoothstep(.32,.8,progress))*light));
}
`,Ut=st+`
in vec2 uv;
out vec4 color;
uniform sampler2D letters;
uniform sampler2DArray atlas;
uniform float feature;
uniform vec4 titlePose;
uniform vec2 drift;
void main(){
  vec3 base=paper(uv);
  vec2 xy=(uv-titlePose.xy)*viewport;
  float rot=.105*smoothstep(.016,.27,progress);
  xy=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*xy/max(vec2(.0001),titlePose.zw)+.5;
  // Derivatives must be evaluated before divergent control flow at the edge
  // of the type mask. Otherwise a corner can sample the last 1x1 mip.
  vec2 dx=dFdx(xy),dy=dFdy(xy);
  if(titlePose.z>1.&&all(lessThan(abs(xy-.5),vec2(.49)))){
    float glyph=textureGrad(letters,xy,dx,dy).a;
    vec2 pos=vec2(.093,.32)+vec2(.81,.285)*xy+drift;
    vec3 artwork=textureLod(atlas,vec3(pos,feature),0.).rgb;
    vec3 ink=mix(artwork*vec3(.51,.5,.53)+.012,artwork*.72+vec3(.29,.29,.31),dark);
    base=mix(base,ink,glyph);
  }
  color=vec4(base,1.);
}
`,ct=st+`
layout(location=0)in vec3 position;
layout(location=1)in vec3 normal;
layout(location=2)in mat4 pose;
layout(location=6)in vec4 record;
uniform bool shadowPass;
out vec3 local,norm,shade,world;
out vec2 screen;
flat out vec3 info;
const vec3 sun=vec3(.41,-.76,-.51);
void main(){
  vec3 compact=vec3(position.x/1.2,(position.y+.066666667)*.75,position.z*.19);
  vec3 point=mix(compact,position,record.w);
  vec3 p=(pose*vec4(point,1.)).xyz;
  world=(p-vec3(viewport*.5,0.))/unit;
  vec3 forward=normalize(-sun);
  vec3 right=normalize(cross(vec3(0.,1.,0.),forward)), up=cross(forward,right);
  vec3 light=vec3(dot(world,right)/3.6,dot(world,up)/3.6,dot(world,forward)/14.);
  shade=light*.5+.5;
  screen=focus+(p.xy/viewport-.5)*zoom;
  gl_Position=shadowPass?vec4(light,1.):vec4((screen-.5)*vec2(2.,-2.),clamp(world.z/18.,-.999,.999),1.);
  local=point;
  norm=mat3(pose)*normal/record.z;
  info=vec3(record.xy,record.w);
}`,Dt=`
in vec3 local;
flat in vec3 info;
float roundedCut(){
  float dock=info.z;
  float radius=mix(.105,.0,dock);
  vec2 halfSize=vec2(.5)+dock*vec2(.1,1./6.);
  vec2 corner=abs(local.xy+vec2(0.,dock/15.))-halfSize+radius;
  return length(max(corner,0.))-radius;
}
`,Ct=Dt+`
void main(){if(info.z<1. && roundedCut()>.0)discard;}`,Bt=st+`
uniform sampler2DArray atlas;
uniform highp sampler2DShadow shadow;
${Dt}
in vec3 norm,shade,world;
in vec2 screen;
uniform vec3 activeTone;
${It}
out vec4 color;
float sunVisibility(vec3 p){
  vec2 delta=1./vec2(textureSize(shadow,0));
  if(min(p.x,p.y)<.005||max(p.x,p.y)>.995)return 1.;
  float weight=0.;
  for(int i=-1;i<=1;i++){
    for(int j=-1;j<=1;j++){
      weight+=texture(shadow,vec3(p.xy+1.18*delta*vec2(i,j),p.z-.00046));
    }
  }
  return weight/9.;
}
void main(){
  vec3 L=normalize(vec3(.41,-.76,-.51));
  vec3 N=normalize(norm);
  float ndl=max(0.,dot(N,L));
  float tilt=smoothstep(-.5,.97,-N.y);
  float lit=ndl>.0?sunVisibility(shade):0.;
  float dock=info.z;
  if(dock<1. && roundedCut()>.0)discard;
  float height=clamp(.11+local.y*.8+.46,0.,1.);
  float lift=info.y;
  float ambient=.52+.4*height+.08*lift;
  vec3 stone=mix(vec3(.88,.875,.85),vec3(.235,.247,.26),dark);
  vec3 shell=stone*(ambient*.79+ndl*.43*lit+tilt*.16);
  shell=mix(shell,tint*.33+stone*.77,.28);
  float glint=pow(max(0.,dot(N,normalize(L-vec3(0.,0.,1.)))),21.);
  shell+=glint*(.06+.20*lit);
  float tag=archiveAccent(vec3(0.,0.,1.));
  shell=mix(shell,activeTone*(.74+.22*lit),tag*lift);
  // Light scattered from the raised print is local to the front receivers.
  vec3 delta=world-vec3(.0,-.13,-.36);
  float nearPrint=exp(-1.81*dot(delta,delta));
  shell+=activeTone*nearPrint*dark*(.17+.32*tilt);
  float edge=.5-max(abs(local.x),abs(local.y));
  float aa=max(.0001,fwidth(edge)*.55);
  float print=smoothstep(-aa,aa,edge);
  vec2 uv=vec2(.5)+vec2(local.x,-local.y)*mix(.928,1.,smoothstep(.03,.85,spread));
  vec3 pigment=texture(atlas,vec3(uv,info.x)).rgb;
  vec3 ink=pigment;
  ink*=mix(.77,.91,lift)+.14*lit;
  ink=mix(ink,ink*vec3(.77,.8,.85),1.-height);
  vec3 loose=pigment*(.76+.24*lit);
  loose+=pow(max(dot(N,normalize(vec3(.6,-.22,-1.))),0.),14.)*.064;
  loose=mix(pigment,loose,smoothstep(.0,.64,spread));
  vec3 rgb=mix(shell,mix(loose,ink,dock),print);
  float atBack=smoothstep(1.,4.,world.z);
  float nearEdge=smoothstep(1.1,5.5,-world.z);
  rgb*=1.-nearEdge*mix(.045,.25,dark);
  float fog=atBack*mix(.89,.84,dark);
  float side=1.-smoothstep(.26,.54,screen.x+.065*(screen.y-.5));
  float top=1.-smoothstep(.31,.50,screen.y);
  float cover=mix(side*(1.-.74*smoothstep(.56,.93,screen.y)),top,tall);
  fog=1.-(1.-cover)*(1.-fog);
  rgb=mix(rgb,paper(screen),fog*smoothstep(.54,.712,progress));
  color=vec4(rgb,1.);
}`;V();lt();var Ce=Math.PI/180,ce=(e,o,r)=>e+(o-e)*r;function me(e,o,r){let t=Math.max(0,Math.min(1,(r-e)/(o-e)));return t*t*(3-2*t)}var Be=new Map([[0,0]]);for(let e=1;e<=16;e++){let o=(2*e-1)**2;Be.set(o+3*e-1,e),Be.set(o+7*e-1,-e)}function Nt(e){let o=new Float32Array(Be.size*20),r=0;for(let t=0;t<e.length;t+=20)Be.has(e[t+19])&&(o.set(e.subarray(t,t+20),r),r+=20);return r===o.length?o:null}function wo(e,o,r,t,n,a,i,s,M){let v=Math.cos(i),u=Math.sin(i),y=Math.cos(s),x=Math.sin(s),b=Math.cos(M),h=Math.sin(M);e[o]=(v*b+u*x*h)*a,e[o+1]=(v*h-u*x*b)*a,e[o+2]=u*y*a,e[o+4]=h*y*a,e[o+5]=-b*y*a,e[o+6]=-x*a,e[o+8]=(u*b-v*x*h)*a,e[o+9]=(u*h+v*x*b)*a,e[o+10]=-v*y*a,e[o+12]=r,e[o+13]=t,e[o+14]=n}function Ot(e,o,r,t){let{p:n,spread:a,w:i,h:s,focusX:M,focusY:v,zoom:u,tall:y,px:x,py:b}=r,h=it(i,s),A=y?6:1,S=Math.min(i/1.75,s/3.5),C=y?5:7,K=Ce*ce(-10,7,me(.11,.58,n)),L=Math.max(i/(y?3.05:4.57),s/(y?5.45:2.94)),X=ce(-.63,.46,me(.15,.52,n)),E=L+Math.max(7,L*.052),B=Math.max(i*1.05,L*3.7),T=me(.425,.535,n),k=me(.492,.667,n),j=Ce*pe.yaw,z=Ce*pe.pitch,Z=Math.tan(j)/Math.cos(z),Q=Math.tan(z),te=0;for(let R=0;R<o*20;R+=20){let F=Be.get(e[R+19]),Y=e[R+12],D=e[R+13],c=e[R+14];if(F===void 0||n>=.745){if(n<=.455)continue;let p=(Y-i*.5)/S,l=(D-s*.5)/S;if(Math.abs(p)>i/(S*u)*.74+1.24||Math.abs(c)>S*7.5||Math.abs(l)>s/(S*u)*.74+1.24)continue;if(n<.737){let f=.53+.024*Math.sin(p*.85)+.036*Math.min(1,Math.abs(c)/S/4),H=(1-me(f,.732,n))*(s*1.7/u+S*1.45);e[R+13]+=H,e[R+14]+=H*Q}e[R+19]=1}else{let p=Math.round(F/C),l=F-C*p,f=.013*Math.abs(p)+.009*Math.abs(l),w=me(.012+f,.339+f,n),H=me(.444+f,.687+f*.73,n),I=me(.461+f,.698+f*.61,n),G=F===0?A:F===A?0:F,N=Math.round(G/C),$=G-C*N,O=Math.sign(y?N:$)||1,_=F===0,q,ee,W,d,P,m;if(y){m=$,P=Math.min(i*.458,s*.234);let Pe=P*pe.gap/pe.size;W=Ce*(-7+O*3+m*pe.tilt),q=i*.5+m*Pe+O*i*.035+x*12,ee=s*.51+O*(Math.min(s*.158,i*.245)+P*.52+(Math.abs(N)-1)*P*1.14)-m*Pe*.125+b*14,N||(ee=s*($<0?-.53:1.53)),d=-(m+3)*.083*P}else{m=(2-Math.abs($))*-O,P=Math.min(.195*i,s*.345);let Pe=P*pe.gap/pe.size;W=Ce*(-6+N*2+m*pe.tilt),q=i*(.5+O*.483)+m*Pe+N*P*.14+x*18,ee=s*.519+N*P*1.19-m*Pe*.084-O*.035*s+b*15,$||(q=i*.5,ee=s*(N<0?-.53:1.53)),d=-(m+2.1)*P*.097}_&&(d=-.72*P,y?q-=i*.105:q+=i*.009);let g=_?0:.135-.012*Math.abs(m)+.012*Math.abs(N),U=me(g,.88+g*.68,a),oe=4*U*(1-U)*h.side;q=ce(h.x,q,U)+(y?O*oe*.11:0),ee=ce(h.y,ee,U)-(y?0:O*oe*.145),W=W*U+O*oe/h.side*.135,P=ce(h.side*(_?1:.72),P,U);let ue=(l+X+Math.sin(p*2.45)*.21)*E/B,le=Math.asinh(ue)*B,fe=(p+.047*Math.sin(1.63*l))*E,_e=Math.cos(K),be=Math.sin(K),we=i*.5+le*_e-fe*be+x*20,Ee=s*.516+le*be+fe*_e+b*16,ne=(-.07+.46*ue*ue-.17*Math.exp(-2*(l*l+p*p)))*L,Re=.991+.045*Math.exp(-1.4*(p*p+l*l)),Ne=pe.lift*L*4*w*(1-w),je=ce(q,we,w),Ke=ce(ee,Ee,w)-Ne,Ze=ce(P,L*Re,w),$t=(Y-i*.5)*u+i*M,Jt=(D-s*.5)*u+s*v;je=ce(je,$t,H),Ke=ce(Ke,Jt,I)-Math.sin(Math.PI*I)*s*.104,Ze=ce(Ze,S*u,H);let mt=ce(ce(-O*.085*U,Math.atan(ue)*.87,w)*(1-T),j,k),$e=ce(ce((y?O*.095:-.042)*U,.058*p,w)*(1-T),z,k),Qt=ce(W,K,w)*(1-T),ht=(je-i*M)/u,pt=(Ke-s*v)/u,eo=c-(Y-i*.5)*Z-(D-s*.5)*Q,to=ht*Math.tan(mt)/Math.cos($e)+pt*Math.tan($e),oo=ce(ce(d,ne,w)/u,to+eo*(.36+.64*k),T);wo(e,R,ht+i*.5,pt+s*.5,oo,Ze/u,mt,$e,Qt),e[R+19]=me(.44+f,.675+f*.8,n)}e[R+16]=t[e[R+16]],te!==R&&e.copyWithin(te,R,R+20),te+=20}return te}var Ae=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],ft=new Date,Eo=Math.floor(Date.UTC(ft.getFullYear(),ft.getMonth(),ft.getDate())/864e5);for(let e of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let o=e[0],r=e[Eo%e.length];[Ae[o],Ae[r]]=[Ae[r],Ae[o]]}function Mo(e){let o=e.querySelector(".song-slot p"),r=e.querySelector(".artist-slot p");function t(){for(let a of[o,r])a.style.fontSize="",a.scrollWidth>a.clientWidth&&(a.style.fontSize=parseFloat(getComputedStyle(a).fontSize)*a.clientWidth/a.scrollWidth*.99+"px")}function n(a,i){let[s,M]=he[a];for(let[v,u]of[o,r].entries()){let y=v?M:s;if(u.textContent!==y){for(let x of u.getAnimations())x.cancel();u.textContent=y,i&&u.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*v,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}t()}return{write:n,fit:t}}function _o(e){e.activeTexture(e.TEXTURE3);let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,1536,1536);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let t=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,r,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return e.bindFramebuffer(e.FRAMEBUFFER,null),{size:1536,fbo:t}}function Xt({gl:e,wasm:o,section:r,tones:t,link:n}){let a=Ae.slice(),i=Mo(r),s=-1;function M(W){if(s!==W){s=W;for(let d=0;d<Ae.length;d++)a[d]=Ae[d];a[Ae.indexOf(W)]=Ae[0],a[0]=W}}let v=n(e,Ve,Ut),u=n(e,ct,Ct),y=n(e,ct,Bt),x=_o(e);e.activeTexture(e.TEXTURE0);let b=o.start(he.length),h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(o.memory.buffer,o.vertices(),b*6),e.STATIC_DRAW),Ue(e,6,[[0,3,0],[1,3,3]]);let A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),Ue(e,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let S=e.createTexture(),C=r.querySelector("h2"),K=r.querySelector(".journey-copy"),L=Array.from(r.querySelectorAll(".selection>div")),X=20,E,B,T,k,j,z,Z=!0,Q=0,te,R=0,F=0,Y,D,c=0,p=0,l=0,f=0,w=new Float32Array(3),H=0,I=0,G=null,N=null,$=new Float32Array(a.length*20),O=new Float32Array(3);function _(W,d,P){E=W,B=d,z=W<=d*1.02,T=z?.53:.69,k=z?.652:.494;let m=Math.min(E/1.75,B/3.5);j=Math.min(z?W*.82:W*.44,z?d*.373:d*.51)/m,te=m,N=null;let g=document.createElement("canvas"),U=Math.min(W*(z?.194:.114),d*(z?.143:.225));Y=4.23*U,D=1.33*U;let oe=Math.min(3,P*1.2,3072/Y);g.width=Math.ceil(Y*oe),g.height=Math.ceil(D*oe);let J=g.getContext("2d");J.scale(oe,oe),J.font="900 "+U+"px "+getComputedStyle(C).fontFamily,J.textAlign="center",J.textBaseline="middle",J.lineJoin="round",J.lineWidth=.023*U,J.fillText(C.textContent,Y*.5,D*.535),J.strokeText(C.textContent,Y*.5,D*.535),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,S),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),Z||o.command(14,0,0,0),i.fit()}function q(W,d,P=!1){let m=W.use();if(m.viewport&&e.uniform2f(m.viewport,E,B),m.zoom&&e.uniform1f(m.zoom,j),m.focus&&e.uniform2f(m.focus,T,k),m.dark&&e.uniform1f(m.dark,+d),m.tall&&e.uniform1f(m.tall,+z),m.tint&&e.uniform3fv(m.tint,O),m.progress&&e.uniform1f(m.progress,R),m.spread&&e.uniform1f(m.spread,F),m.feature&&e.uniform1f(m.feature,s),m.unit&&e.uniform1f(m.unit,te),m.activeTone&&e.uniform3fv(m.activeTone,w),m.letters){let g=me(.01,.28,R),U=me(.37,.91,F)*(1-g);e.uniform1i(m.letters,2),e.uniform1i(m.atlas,0),e.uniform4f(m.titlePose,.5,.505+.037*g,U*Y,U*D),e.uniform2f(m.drift,.041*Math.sin(l*.36)+.038*c,.075*Math.sin(l*.48)+.046*p)}m.shadowPass&&e.uniform1i(m.shadowPass,+P),m.shadow&&(e.uniform1i(m.shadow,3),e.uniform1i(m.atlas,0))}function ee(W,d,P,m,g,U,oe,J){if(e.disable(e.BLEND),F=oe,J!==s&&(M(J),i.write(a[H],!1)),R=m?U<.25?0:U<.63?.4:1:U,K.style.visibility=R>.606?"visible":"hidden",L.forEach((ne,Re)=>{let Ne=me(.606+.017*Re,.705+.018*Re,R);ne.style.transform="translateY("+(1-Ne)*22+"px) scale("+Ne+")"}),R<.47&&!m){l+=d;let ne=1-Math.exp(-d*7);c+=(g.x-c)*ne,p+=(g.y-p)*ne}if(Z)for(let ne=0;ne<15;ne++)o.update(.084,E,B);P!==G&&(G=P,o.command(31,P?0:1,0,0),f=W+.54);let ue=m||R<.791?0:R<.856?4:R<.922?8:12;ue!==Q&&(Q=ue,o.command(2,Q,1,0),o.command(14,0,0,0),I=W,f=W+1.74),H!==Q&&(W-I>.105||R<.6||m)&&(H=Q,i.write(a[Q],!m&&R>.61));let le=a[H],fe=t[le],_e=fe[P?"dark":"light"];for(let ne=0;ne<3;ne++){let Re=Z||m?1:1-Math.exp(-d*7);O[ne]+=(_e[9+ne]-O[ne])*Re,w[ne]+=(fe.accent[ne]/255-w[ne])*Re}Z=!1;let be,we;(!N||R>.45||W<f)&&(be=o.update(m?0:d,E,B),we=new Float32Array(o.memory.buffer,o.instances(),be*X),!N&&Q===0&&(N=Nt(we))),R<=.45&&N&&($.set(N),we=$,be=N.length/X);let Ee=Ot(we,be,{p:R,spread:F,w:E,h:B,focusX:T,focusY:k,zoom:j,tall:z,px:c+.43*Math.sin(l*.37),py:p+.42*Math.cos(l*.51)},a);return e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,we,e.DYNAMIC_DRAW,0,Ee),e.bindFramebuffer(e.FRAMEBUFFER,x.fbo),e.viewport(0,0,x.size,x.size),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.clear(e.DEPTH_BUFFER_BIT),q(u,P,!0),e.drawArraysInstanced(e.TRIANGLES,0,b,Ee/X),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(null),q(v,P),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.bindVertexArray(h),q(y,P),e.drawArraysInstanced(e.TRIANGLES,0,b,Ee/X),F>.3&&R<.47||W<f}return{resize:_,paint:ee}}V();De();var ut;function dt(){return ut??(ut=Fo().catch(e=>{throw ut=null,e}))}async function Fo(){let e=await ae(new URL("journey.wasm",import.meta.url));if(!e.ok)throw Error("journey.wasm "+e.status);let{instance:o}=await WebAssembly.instantiate(await e.arrayBuffer());return o.exports}async function Po(e){let[o,r]=await Promise.all([dt(),Promise.resolve().then(()=>(Zt(),Kt))]),t=e.querySelector("canvas"),n=t.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power"});if(!n)throw Error("WebGL 2 unavailable");let a=matchMedia("(prefers-reduced-motion:reduce)"),i=document.documentElement,s,M=!1,v=0,u=0,y=0,x=!0,b=0,h=0,A={x:0,y:0};function S(k){console.warn("SalamPlayer scene",k);let j=e.querySelector(".render-error");j.hidden=!1,e.classList.remove("ready")}function C(k){try{K(k)}catch(j){S(j)}}function K(k){if(v=0,!M||document.hidden||!s||n.isContextLost()){u=0;return}let j=u?Math.min(Math.max(k-u,0)*.001,.07):0;if(u=k,a.matches||(y+=j),x){if(b=t.clientWidth,h=t.clientHeight,!b||!h)return;let Z=Math.min(devicePixelRatio,n.getParameter(n.MAX_RENDERBUFFER_SIZE)/Math.max(b,h),Math.sqrt(38e5/(b*h)));t.width=Math.round(b*Z),t.height=Math.round(h*Z),x=!1,s.resize(b,h,Z)}let z=s.paint(y,j,i.dataset.theme==="dark",a.matches,A);e.classList.contains("ready")||e.classList.add("ready"),!a.matches&&z?L():u=0}function L(){!v&&M&&!document.hidden&&s&&(v=requestAnimationFrame(C))}function X(){x=!0,L()}function E(){cancelAnimationFrame(v),u=v=0}function B(){let k=e.getBoundingClientRect();M=k.bottom>0&&k.top<innerHeight,M?L():E()}let T=async()=>{e.classList.remove("ready"),s=await r.create({gl:n,wasm:o,section:e,link:Ye,wake:L}),e.querySelector(".render-error").hidden=!0,x=!0,B(),!M&&!document.hidden&&(M=!0,C(performance.now()),M=!1,E())};t.addEventListener("webglcontextlost",k=>{k.preventDefault(),E(),s=null}),t.addEventListener("webglcontextrestored",()=>T().catch(k=>{console.warn(k),e.querySelector(".render-error").hidden=!1})),await T(),new ResizeObserver(X).observe(t),new MutationObserver(L).observe(i,{attributes:!0,attributeFilter:["data-theme"]}),new IntersectionObserver(B,{threshold:[0,.001,.5,1]}).observe(e),addEventListener("scrollend",B),t.addEventListener("pointermove",k=>{k.pointerType==="touch"||a.matches||(A.x=k.offsetX/b-.5,A.y=k.offsetY/h-.5,L())},{passive:!0}),t.addEventListener("pointerleave",()=>{A.x=A.y=0,L()}),a.addEventListener("change",L),document.addEventListener("visibilitychange",()=>document.hidden?E():L()),addEventListener("pageshow",L)}De();function Me(e,o,r,t="div"){let n=document.createElement(t);return n.className=o,r&&(n.textContent=r),e.appendChild(n),n}function Lo(e){let o=Me(e,"composition");o.setAttribute("aria-hidden","true");let r=Me(o,"names"),t=he.map(([E,B])=>{let T=Me(r,"name",B),k=Me(T,"",E,"small");return T.style.opacity=0,{node:T,credit:k}}),n=Me(o,"vista"),a=document.createTextNode(""),i=document.createTextNode("");n.append(a);let s=Me(n,"",null,"small"),M=Me(s,"signal",null,"span"),v=[0,1,2].map(()=>Me(M,"",null,"i"));s.append(i);let u=Me(o,"edge"),y=Me(o,"edge-floor"),x,b,h,A,S=-1,C;function K(){n.hidden=!1,b=n.offsetHeight,h=Math.max(1,n.offsetWidth),A=Math.max(1,s.offsetWidth)}function L(){r.hidden=!1,x=t[0].node.offsetHeight;for(let E of t)E.width=Math.max(E.node.offsetWidth,1),E.subtitle=Math.max(E.credit.offsetWidth,1);K()}function X(E,B){let{w:T,h:k,pos:j,portrait:z,typeIn:Z,typeOut:Q,parallax:te,reveal:R,leave:F}=E;if(S!==E.vista&&(S=E.vista,a.data=he[S][0],i.data=he[S][1],K()),C!==E.artists){if(C)for(let Y of C)t[Y].node.style.opacity=0;C=E.artists}if(r.hidden=!E.index,E.index){let Y=k*(z?.582:.476)+te,D=Math.min(k*.14,x*(z?1.58:1.28)),c=T*(z?.073:.092),p=T*(z?.86:.4),l=E.frame[0]-c-.046*T,f=E.frame[1]+E.frame[3]+x*.52;for(let w=0;w<E.artists.length;w++){let{node:H,credit:I,width:G,subtitle:N}=t[E.artists[w]],$=w-j,O=Math.abs($),_=1-se(O),q=se((Z-.17-.033*w)/.68),ee=se((Q-.031*Math.abs(w-3))/.825),W=z?re(l,p,se((Y+D*$-f)/(.58*x))):p,d=Math.min(re(30/53,1,_),W/G),P=c-(1-q)*(c+G*.64)-ee*(c+G+20),m=Y+D*$+Math.sign($)*(1-_)*Math.min(.28*D,32)-x*.5,g=(.43+.57*_)*q*(1-ee)*se((4.3-O)*1.25);H.style.opacity=g,!(g<.001)&&(H.style.transform="translate3d("+P+"px,"+m+"px,0) scale("+d+")",I.style.opacity=.82*se((_-.15)/.85),I.style.transform="scale("+Math.min(1,p/N)/d+")")}}if(n.hidden=!(R>0&&F<1),!n.hidden){let Y=T*(z?.86:.83),D=Math.min(1,Y/h);s.style.transform="scale("+Math.min(1,Y/A)/D+")";let c=T*(z?.066:.083)+T*(.033*(1-R)+.13*F),p=k*(z?.682:.663)+te+k*(.15*(1-R)+.17*F)-b*.5;n.style.transform="translate3d("+c+"px,"+p+"px,0) scale("+D+")",n.style.clipPath="inset(-10% -100% "+((1-R+F)*260-160)+"% -5%)",n.style.opacity=1-F;for(let l=0;l<3;l++)v[l].style.transform="scaleY("+(.21+.79*B[l])+")"}u.style.opacity=Te(1-E.retreat),y.style.opacity=1-(E.collect||0)}return{body:o,resize:L,draw:X}}async function Cn(e,o,r){let t=e.querySelector(".artwork"),n=e.querySelector(".need-gl"),a=matchMedia("(prefers-reduced-motion: reduce)"),i=dt();i.catch(()=>{});let s=await zt(o,r),M=e.querySelector(".interface-stage"),v=e.querySelector("#daily"),u=v.querySelector(".render-error"),y=v.querySelector(".journey-copy"),x={x:0,y:0},b=Lo(M),h,A,S=!1,C=!1,K=!1,L=!0,X=!0,E=0,B=0,T=0,k=0,j=0,z=0,Z=0,Q=0,te=0,R=0,F=0;function Y(f){if(z=0,!S||!K&&!C||document.hidden)return;if(L||k!==devicePixelRatio){if(E=t.clientWidth,B=t.clientHeight,!E||!B)return;T=document.querySelector("header").offsetHeight,k=devicePixelRatio,h.resize(E,B,T),b.body.hidden=!1,b.resize(),A?.resize(E,B,k),L=!1,X=!0}if(X){let _=v.getBoundingClientRect();te=Te((_.top-B)/B+.5)-.5,R=Te((.968-_.top/B)/.935),F=Te(-_.top/Math.max(1,_.height-B)),X=!1}let w=a.matches,H=j&&!w?Math.min(.065,(f-j)*.001):0;Q+=H;let I=w?+(R>=.5):R;I||(Z+=H);let G=w?2.02:Z,N=Mt(E,B-T,G,w?0:te,T),$=A&&I>=Fe;b.body.hidden!==!!$&&(b.body.hidden=!!$);let O=!1;if($){let _=Te((I-Fe)/(1-Fe));O=A.paint(Q,H,document.documentElement.dataset.theme==="dark",w,x,F,_,Lt(N)),v.classList.contains("ready")||v.classList.add("ready")}else kt(N,T,I),b.draw(N,h.draw(N,G)),y.style.visibility==="visible"&&(y.style.visibility="hidden"),O=!I;C=!1,j=K&&O&&!w?f:0,j&&D()}function D(){if(!S||!K&&!C||document.hidden){cancelAnimationFrame(z),z=j=0;return}z||(z=requestAnimationFrame(Y))}async function c(f){try{let w=await i;if(h!==f)return;A=Xt({gl:f.gl,wasm:w,section:v,tones:s.tones,link:Ye}),u.hidden=!0,E&&A.resize(E,B,k),D()}catch(w){if(h!==f)return;console.warn("SalamPlayer daily",w),u.hidden=!1}}async function p(){let f=Pt(t,s);if(h=f,await f.upload(s.images,()=>K),h!==f||(S=C=L=!0,n.hidden=!0,D(),c(f),!s.upgrade))return;let w=await s.upgrade;!w||h!==f||w===s.images||(await f.upload(w,()=>K),h===f&&(s.images=w,s.upgrade=null,C=!0,D()))}function l(){L=!0,D()}new ResizeObserver(l).observe(t),new IntersectionObserver(([f])=>{K=f.isIntersecting,X=!0,D()}).observe(M),new MutationObserver(D).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{X=!0,K&&D()},{passive:!0}),addEventListener("resize",l),M.addEventListener("pointermove",f=>{f.pointerType==="touch"||!K||a.matches||R<Fe||F>=.47||(x.x=f.clientX/E-.5,x.y=f.clientY/B-.5,D())},{passive:!0}),M.addEventListener("pointerleave",()=>{x.x=x.y=0}),document.fonts.ready.then(l),document.addEventListener("visibilitychange",D),addEventListener("pageshow",l),a.addEventListener("change",D),t.addEventListener("webglcontextlost",f=>{f.preventDefault(),S=!1,h?.dispose(),h=A=null,D()}),t.addEventListener("webglcontextrestored",()=>{p().catch(f=>{console.warn("SalamPlayer interface",f),n.hidden=!1})}),await p()}export{Cn as mount,Po as mountSky};

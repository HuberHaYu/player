function oe(o,t){return o instanceof URL&&o.origin===location.origin&&o.pathname.endsWith(".wasm")?window.salamRuntime.open(o.pathname.split("/").pop()):globalThis.fetch(o,t)}async function Fe(){let o=await oe(new URL("colors.wasm",import.meta.url));if(!o.ok)throw Error("IColor "+o.status);let{instance:{exports:t}}=await WebAssembly.instantiate(await o.arrayBuffer()),a=document.createElement("canvas");a.width=a.height=48;let n=a.getContext("2d",{willReadFrequently:!0}),e=({sheet:s,x:l,y:A,edge:m})=>{n.drawImage(s,l,A,m,m,0,0,48,48);let h=n.getImageData(0,0,48,48).data,v=new Uint32Array(t.memory.buffer,t.pixels(),2304);for(let g=0,M=0;g<h.length;g+=4)v[M++]=4278190080|h[g]<<16|h[g+1]<<8|h[g+2];let x=t.palette(),y=new Float32Array(t.memory.buffer,x,21).slice();return{light:Pe(y,!1),dark:Pe(y,!0),accent:y.slice(18)}};e.bands=s=>{let l=t.sample(s);return new Float32Array(t.memory.buffer,l,3)};let i;return e.wall=(s,l,A,m,h)=>{let v=t.wall(s,l,A,m,h);if(!i||i.buffer!==t.memory.buffer||i.byteOffset!==v){let x=new Float32Array(t.memory.buffer,v,8)[6];i=new Float32Array(t.memory.buffer,v,8+x*4)}return i},e}var T=(o,t=0,a=1)=>Math.min(a,Math.max(t,o)),O=(o,t,a)=>o.map((n,e)=>Math.round(n+(t[e]-n)*a));function we([o,t,a]){let n=Math.max(o,t,a),e=n-Math.min(o,t,a);return[((e?n===o?(t-a)/e:n===t?2+(a-o)/e:4+(o-t)/e:0)*60+360)%360,n?e/n:0,n/255]}function Ae(o,t,a){return[5,3,1].map(n=>{let e=(n+o/60)%6;return Math.round(a*(1-t*T(Math.min(e,4-e)))*255)})}function He(o,t,a){let[n,e,i]=we(o),s=()=>e<.18&&i>.18&&i<.82;return n>=14&&n<=42&&e>=.18&&e<=.66&&i<=.6?(n+=(22-n)*.78,e=T(Math.max(e,.38)+.05,.26,.82),i=T(i+(t?.16:.1),t?.64:.42,.92)):n>=34&&n<=76&&e>=.14&&e<=.62&&i>=.16&&i<=.84?(n+=n<54?(28-n)*.72:(94-n)*.62,e=T(Math.max(e,t?.38:.3)+.04,.24,.82),i=T(i+(t?.12:.08),t?.56:.34,.92)):s()&&(e=T(Math.max(e,.18)+.03,0,.72)),e=T(e,(t?[.28,.24,.2,.14]:[.24,.2,.18,.1])[a],a===3?t?.54:.48:t?.82:.76),i=T(i,(t?[.3,.26,.22,.16]:[.46,.4,.36,.3])[a],(t?[.88,.82,.76,.6]:[.96,.92,.88,.82])[a]),s()&&(e=T(Math.max(e,t?.22:.18)+.04),i=T(i+(t?.04:.06))),Ae(n,e,i)}var je=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],Ke=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function Ze(o,t,a){let n=t?[27,31,38]:[243,246,250],[e,i,s,l,A,m,h]=(t?je:Ke)[a],[v,x,y]=we(O(n,o,e));x=T(x*i,s,l),y=T(Math.pow(y,t?.93:.97)+A,m,h),!t&&v>=28&&v<=78&&x<.22&&(v+=10,x=T(x+.04,s,l));let g=T(((Math.max(...o)-Math.min(...o))/255-.04)/.1);return O(n,Ae(v,x,y),g*g*(3-2*g)).map(M=>M/255)}function Pe(o,t){let a=[],n=[],e=[0,0,0],i=[255,255,255];for(let m=0;m<3;m++){let[h,v,x,...y]=o.slice(6*m,6*m+6);a.push(T(h,.14,.86),T(v,.08,.84),T(x*(1.55-m*.05),.28-m*.02,.6-m*.02)*[1.06,1.03,1.02][m]),n.push(y)}let s=O(O(n[0],n[1],.35),n[2],.28),l=t?O(O(s,e,.44),e,.1):O(O(s,n[2],.2),e,.12),A=n.map((m,h)=>{let[v,x,y]=we(m),g=Ae(v,T(x*(t?[1.1,1.04,.98]:[1.18,1.1,1.04])[h]),T(y*(t?[1.06,1.02,.98]:[1.12,1.06,1.02])[h]));return t?O(O(g,m,.18),e,.03):O(O(g,m,.2),i,.04)});return A.push(l),new Float32Array([...a,...A.flatMap((m,h)=>Ze(He(m,t,h),t,h))])}var Me=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],ne=[0,.18,.46,.72,.88,.97,1],ke=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,De=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,Ue=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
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
`,Ge=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",q={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var Ee=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var Te=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],K=Te.concat(Ee),Je=Te.length;function Re(o){for(let t=o.length-1;t>0;t--){let a=Math.floor(Math.random()*(t+1));[o[t],o[a]]=[o[a],o[t]]}return o}function Qe(){let o=Re(Te.map((e,i)=>i)),t=[],a=[];Ee.forEach(([,e],i)=>(e==="塞壬唱片-MSR"?t:a).push(Je+i)),Re(t),Re(a);let n=[];for(let e=0;e<t.length;e++)n.push(t[e],a[e],o.pop()),e%3===2&&o.length&&n.push(o.pop());return n.concat(o)}var ve=Qe(),$e=[6,4,3,1,2,5,0,7];function xe(o,t){let a=(o<8?$e[o]:o)%t.length;return t[a]}var ge=ve.map((o,t)=>{let a=ve.map((i,s)=>ve[(5*t+s)%ve.length]),n=a.slice(2,5),e=new Set(n.map(i=>K[i][1]));for(let i of[a[1],a[0],...a.slice(5)]){let s=K[i][1];if(!e.has(s)&&(e.add(s),n.length===3?n.unshift(i):n.push(i),n.length===9))break}return{songs:a,index:n}}),ye=o=>Math.max(0,Math.min(1,o)),j=(o,t,a)=>o+(t-o)*a;function ae(o){return o=ye(o),o*o*(3-2*o)}var pe=new Float64Array(Me.length);function U(o,t,a,n=Me){let e=(o-t)/a;if(e<=0)return 0;if(e>=1)return 1;pe.set(n);for(let i=n.length-1;i>0;i--)for(let s=0;s<i;s++)pe[s]+=(pe[s+1]-pe[s])*e;return pe[0]}var ze=13.6;function Ne(o,t,a,n,e){let i=Math.floor(a/ze),s=a-i*ze,l=o<t*1.02,{songs:A,index:m}=ge[i%ge.length],h=ge[(i+1)%ge.length].songs,v=U(s,.54,.78),x=U(s,2.28,.72),y=U(s,3.8,.92),g=U(s,7.96,.74),M=1+U(s,5.19,.72,ne)+U(s,6.53,.72,ne),G=Math.min(2,Math.floor(M)-1),E=m[G+1],re=m[G+2],J=U(s,7.94,.81,ne),d=U(s,7.99,.6,ne),F=U(s,8.39,.72),p=U(s,11.26,.44,ne),b=U(s,11.43,.81),Q=1-U(s,11.95,.59,ne),I=U(s,12.54,.85),k=J===1,me=k?6:x>0?3:6,ie=k?6:x>0?4:3,$=k?0:x>0?x:v,ee=k?6:4,N=k?1-I:y,B=k?1-U(s,11.56,1.08,ne):U(s,3.8,.68,ne),X=M-Math.round(M),c=Math.min(l?o*.52:o*.352,t*(l?.335:.65))*(1-.063*ae(2*Math.abs(X))),f=o*(l?.671:.728),u=t*(l?.315:.492),L=f-c*.5,W=u-c*.5-t*.016*Math.sin(2*Math.PI*M),_=Math.min(t*.68,o*.82),z=k?[.5*(o-_),.5*(t-_),_,_]:[L,W,c,c],P=[z[0]*b,j(-e,z[1],b),j(o,_,b),j(t+e,_,b)],Y=k?_*.055:c*.046,S=(k?s-ze:s)*Math.PI/8,R=-.144-.052*Math.sin(S+.32)+.044*n,w=t/Math.min(590,Math.max(382,360*t/o)),V=(Math.cos(S*2)*.043+Math.sin(S)*.024)*o,te=t*(.037*Math.sin(S*2+.46)+.12*n);return{w:o,h:t,scale:w,t:s,portrait:l,from:me,to:ie,progress:$,roll:R,driftX:V,driftY:te,lead:ee,focus:E,next:re,pos:M,frame:z,window:P,corner:Y,retreat:B,lift:N,home:k,artists:m,vista:h[0],tracks:k?h:A,typeIn:y,typeOut:g,sky:J,gather:b,reveal:F,leave:p,cut:ae((M-1-G-.03)/.94),end:d,seal:Q,hills:J>0&&Q>0,map:y<1||b>0,index:y>0&&g<1,landscapeX:2.3+(s-7.99)*.85,parallax:n*.065*t*(1-b)}}var be=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,_e=`#version 300 es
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
`,Ce=[be+`
out vec2 uv;
uniform vec4 box;
void main(){uv=quad(gl_VertexID);gl_Position=clip(box.xy+uv*box.zw,1.);}
`,_e+`
in vec2 uv;
uniform vec3 centers[3],tones[4];
uniform vec4 box;
uniform float daylight,sky,sunX,horizon,radius;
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
  result=vec4(color,radius>.0?inside(outline(uv,box.zw,radius)):1.);
}
`],Oe=[be+`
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
`+ke+`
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
`+De+`}
`,_e+`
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
  float far=1.-mark.z;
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
`+Ue+`
  result=vec4(rgb,alpha);
}
`],We=q.COLS-1,et=We+(q.LANES-1)*q.RELEASE_GAP+q.LIFE,qe=[be+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+We.toFixed(1)+"-"+et.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+q.RELEASE_GAP+")/"+q.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,_e+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Be=[be+`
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
  float ridge=`+Ge+`;
  float enter=smoothstep(.0,1.,clamp(opening*1.45-layer*.09,0.,1.));
  float top=horizon+ridge+far+.046+(1.-enter)*1.12;
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(u,y);gl_Position=clip(rect.xy+point*rect.zw,1.);
}
`,_e+`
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
`];async function ot(o){let t="catalog.webp";for(let a=0;a<2;a++)try{let n;if(o)n=await o;else{let i=new URL(t+"?sheet",import.meta.url),s=await oe(i,{cache:a?"reload":"default"});if(!s.ok)throw Error(t+" "+s.status);n=await s.blob()}let e=URL.createObjectURL(n);try{let i=new Image;return i.src=e,await i.decode(),i}finally{URL.revokeObjectURL(e)}}catch(n){if(o||a)throw Object.assign(new Error("Unable to load "+t),{cause:n,asset:t})}}async function Xe(o){let[t,a]=await Promise.all([Fe(),ot(o)]),n=a.naturalWidth/6,e=K.map((i,s)=>({sheet:a,x:s%6*n,y:Math.floor(s/6)*n,edge:n}));return{native:t,images:e,tones:e.map(t)}}var he=3,Ye=Math.ceil(K.length/he);function nt(){let o=document.createElement("canvas");o.width=640*he,o.height=160*Ye;let t=o.getContext("2d");t.textBaseline="alphabetic";function a(n,e,i,s){t.font=s+" "+i+'px Inter, "PingFang SC", "Segoe UI", sans-serif',t.letterSpacing=i*-.027+"px";let l=n.length;for(;l>1&&t.measureText(n.slice(0,l)+(l<n.length?"…":"")).width>599;)l--;t.fillText(n.slice(0,l)+(l<n.length?"…":""),0,e)}return K.forEach(([n,e],i)=>{t.setTransform(1,0,0,1,i%he*640,Math.floor(i/he)*160),t.fillStyle="white",a(n,73,64,670),t.fillStyle="rgba(255,255,255,.81)",a(e,132,43,470)}),o}function at(){let{COLS:o,LANES:t}=q,a=new Float32Array(o*o*3),n=q.seed;for(let e=0;e<o*o;e++)n^=n<<13,n^=n>>>17,n^=n<<5,a.set([e%o,Math.floor(e/o),(n>>>1)%t],e*3);return a}function rt(o,t){let a=new Float32Array(o*t*12);for(let n=0;n<o*t;n++){let e=n%o/o,i=Math.floor(n/o)/t,s=e+1/o,l=i+1/t;a.set([e,i,e,l,s,l,e,i,s,l,s,i],12*n)}return a}function Ie(o,{native:t,images:a,tones:n}){let e=o.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,powerPreference:"low-power"});if(!e)throw Error("WebGL 2");let i=0,s=[],l=(r,c)=>(s.push(()=>c.call(e,r)),r);function A([r,c]){let f=l(e.createProgram(),e.deleteProgram);for(let[_,z]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,c]]){let P=e.createShader(_);e.shaderSource(P,z),e.compileShader(P),e.attachShader(f,P),e.deleteShader(P)}if(e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){let _=e.getAttachedShaders(f).map(z=>e.getShaderInfoLog(z)).join(" ");throw Error(e.getProgramInfoLog(f)+" "+_)}let u={};for(let _=0;_<e.getProgramParameter(f,e.ACTIVE_UNIFORMS);_++){let z=e.getActiveUniform(f,_).name;u[z.replace("[0]","")]=e.getUniformLocation(f,z)}let L=l(e.createVertexArray(),e.deleteVertexArray);function W(_,z){return e.useProgram(f),e.bindVertexArray(L),e.uniform2f(u.viewport,_,z),e.uniform1f(u.insetTop,i),u}return W}let m=A(Ce),h=A(Oe),v=A(qe),x=A(Be);function y(r,c=e.STATIC_DRAW){let f=l(e.createBuffer(),e.deleteBuffer);return e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,r,c),f}function g(r,c,f,u,L){e.enableVertexAttribArray(r),e.vertexAttribPointer(r,c,e.FLOAT,!1,f*4,u*4),e.vertexAttribDivisor(r,L?1:0)}let M=h(1,1);e.uniform1i(M.covers,0),e.uniform1i(M.labels,1),e.uniform2f(M.labelGrid,he,Ye);let G=rt(14,14);y(G),g(0,2,2,0,!1);let E=new Float32Array(1600),re=y(E,e.DYNAMIC_DRAW);g(1,4,8,0,!0),g(2,4,8,4,!0);let J=v(1,1);e.uniform1i(J.covers,0),y(at()),g(0,3,3,0,!0);function d(r,c,f){e.activeTexture(e.TEXTURE0+r),e.bindTexture(c,l(e.createTexture(),e.deleteTexture)),e.texParameteri(c,e.TEXTURE_MIN_FILTER,f),e.texParameteri(c,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(c,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(c,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}let F=e.TEXTURE_2D_ARRAY,p=a[0].edge;d(0,F,e.LINEAR_MIPMAP_LINEAR),e.texStorage3D(F,1+Math.floor(Math.log2(p)),e.RGBA8,p,p,a.length);let b=document.createElement("canvas");b.width=b.height=p;let Q=b.getContext("2d");a.forEach(({sheet:r,x:c,y:f},u)=>{Q.drawImage(r,c,f,p,p,0,0,p,p),e.texSubImage3D(F,0,0,0,u,p,p,1,e.RGBA,e.UNSIGNED_BYTE,b)}),e.generateMipmap(F),d(1,e.TEXTURE_2D,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,nt()),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let I=new Float32Array(21),k=I.subarray(0,9),me=I.subarray(9),ie=()=>document.documentElement.dataset.theme==="dark";function $(r,c){let{w:f,h:u,sky:L,pos:W,focus:_,next:z,tracks:P,typeIn:Y,window:S,home:R}=r,w=ie()?"dark":"light",V=R?0:Y,te=n[xe(r.from,P)][w],D=n[xe(r.to,P)][w],se=n[_][w],ce=n[z][w];for(let le=0;le<21;le++){let Ve=j(te[le],D[le],r.progress);I[le]=j(Ve,j(se[le],ce[le],W-Math.floor(W)),V)}let C=m(f,u),fe=c?r.gather*r.corner:0;c?e.uniform4fv(C.box,S):e.uniform4f(C.box,0,-i,f,u+i),e.uniform3fv(C.centers,k),e.uniform3fv(C.tones,me),e.uniform1f(C.u_dark,+ie()),e.uniform1f(C.daylight,V),e.uniform1f(C.radius,fe),e.uniform1f(C.sky,c?L:0);let de=i*(1-r.gather),H=(r.portrait?.337:.411)+.034*(1-L)+r.parallax/u,Le=H+(1-H)*de/S[3];if(e.uniform1f(C.sunX,(r.portrait?.716:.52)+.067*Math.sin(.8*r.landscapeX)),e.uniform1f(C.horizon,Le),e.drawArrays(e.TRIANGLE_STRIP,0,4),!c)return;let ue=x(f,u);e.uniform4fv(ue.rect,S),e.uniform1f(ue.radius,fe),e.uniform1f(ue.phase,r.landscapeX),e.uniform1f(ue.horizon,Le),e.uniform1f(ue.opening,r.sky),e.uniform1f(ue.segments,512),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,1026,6)}function ee(r,c){let{w:f,h:u,scale:L,driftX:W,driftY:_,from:z,to:P,progress:Y,lead:S}=r,R=t.wall(f/L,u/L,z,P,Y),w=h(f,u);e.uniform2f(w.u_center,R[0],R[1]),e.uniform2f(w.u_radius,R[2],R[3]),e.uniform2f(w.u_pan,R[4],R[5]),e.uniform1f(w.u_zoom,1),e.uniform1f(w.unit,L),e.uniform1f(w.roll,r.roll),e.uniform1f(w.depart,r.retreat),e.uniform1f(w.raised,r.lift),e.uniform1f(w.radius,r.corner),e.uniform2f(w.drift,W,_),e.uniform4fv(w.target,r.frame),e.uniform1f(w.u_dark,+ie()),e.uniform3fv(w.bands,c);let V=0;function te(D){let se=8+4*D,ce=R[se],C=R[se+1],fe=R[se+2],de=R[se+3];if(D!==S&&(Math.abs(ce+.5*fe+R[4])>f/L*.91+de*.5+70||Math.abs(C+.5*de+R[5])>u/L*.89+fe*.5+75))return;let H=8*V++;E[H]=ce,E[H+1]=C,E[H+2]=fe,E[H+3]=de,E[H+4]=xe(D,r.tracks),E[H+5]=+(D===S),E[H+6]=+(D===z)*(1-Y)+ +(D===P)*Y}for(let D=0;D<R[6];D++)D!==S&&te(D);te(S),e.bindBuffer(e.ARRAY_BUFFER,re),e.bufferSubData(e.ARRAY_BUFFER,0,E,0,V*8),e.drawArraysInstanced(e.TRIANGLES,0,G.length/2,V)}function N(r,c,f=0){if(f>=1)return;let u=v(r.w,r.h);e.uniform1f(u.scan,f===0?-1:f),e.uniform1f(u.index,c),e.uniform4fv(u.rect,r.frame),e.uniform1f(u.radius,r.corner),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,f>0?q.COLS**2:1)}function B(r,c){let f=t.bands(c%144),u=r.gather>0;return(!r.hills||u)&&$(r,!1),r.map&&ee(r,f),r.hills&&$(r,!0),!r.home&&r.lift>=1&&r.end<1&&(r.cut>0&&N(r,r.next),N(r,r.focus,Math.max(r.end,r.cut))),u&&r.seal<1&&r.seal>0&&N(r,r.vista,r.seal),f}function X(r,c,f){i=f;let u=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(r*c)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(r,c));o.width=Math.max(1,Math.round(r*u)),o.height=Math.max(1,Math.round(c*u)),e.viewport(0,0,o.width,o.height)}return{draw:B,resize:X,dispose:()=>s.splice(0).reverse().forEach(r=>r())}}function Z(o,t,a,n="div"){let e=document.createElement(n);return e.className=t,a&&(e.textContent=a),o.appendChild(e),e}function it(o){let t=Z(o,"composition");t.setAttribute("aria-hidden","true");let a=Z(t,"names"),n=K.map(([d,F])=>{let p=Z(a,"name",F),b=Z(p,"",d,"small");return p.style.opacity=0,{node:p,credit:b}}),e=Z(t,"vista"),i=document.createTextNode(""),s=document.createTextNode("");e.append(i);let l=Z(e,"",null,"small"),A=Z(l,"signal",null,"span"),m=[0,1,2].map(()=>Z(A,"",null,"i"));l.append(s);let h=Z(t,"edge");Z(t,"edge-floor");let v,x,y,g,M=-1,G;function E(){e.hidden=!1,x=e.offsetHeight,y=Math.max(1,e.offsetWidth),g=Math.max(1,l.offsetWidth)}function re(){a.hidden=!1,v=n[0].node.offsetHeight;for(let d of n)d.width=Math.max(d.node.offsetWidth,1),d.subtitle=Math.max(d.credit.offsetWidth,1);E()}function J(d,F){let{w:p,h:b,pos:Q,portrait:I,typeIn:k,typeOut:me,parallax:ie,reveal:$,leave:ee}=d;if(M!==d.vista&&(M=d.vista,i.data=K[M][0],s.data=K[M][1],E()),G!==d.artists){if(G)for(let N of G)n[N].node.style.opacity=0;G=d.artists}if(a.hidden=!d.index,d.index){let N=b*(I?.582:.476)+ie,B=Math.min(b*.14,v*(I?1.58:1.28)),X=p*(I?.073:.092),r=p*(I?.86:.4),c=d.frame[0]-X-.046*p,f=d.frame[1]+d.frame[3]+v*.52;for(let u=0;u<d.artists.length;u++){let{node:L,credit:W,width:_,subtitle:z}=n[d.artists[u]],P=u-Q,Y=Math.abs(P),S=1-ae(Y),R=ae((k-.17-.033*u)/.68),w=ae((me-.031*Math.abs(u-3))/.825),V=I?j(c,r,ae((N+B*P-f)/(.58*v))):r,te=Math.min(j(30/53,1,S),V/_),D=X-(1-R)*(X+_*.64)-w*(X+_+20),se=N+B*P+Math.sign(P)*(1-S)*Math.min(.28*B,32)-v*.5,ce=(.43+.57*S)*R*(1-w)*ae((4.3-Y)*1.25);L.style.opacity=ce,!(ce<.001)&&(L.style.transform="translate3d("+D+"px,"+se+"px,0) scale("+te+")",W.style.opacity=.82*ae((S-.15)/.85),W.style.transform="scale("+Math.min(1,r/z)/te+")")}}if(e.hidden=!($>0&&ee<1),!e.hidden){let N=p*(I?.86:.83),B=Math.min(1,N/y);l.style.transform="scale("+Math.min(1,N/g)/B+")";let X=p*(I?.066:.083)+p*(.033*(1-$)+.13*ee),r=b*(I?.682:.663)+ie+b*(.15*(1-$)+.17*ee)-x*.5;e.style.transform="translate3d("+X+"px,"+r+"px,0) scale("+B+")",e.style.clipPath="inset(-10% -100% "+((1-$+ee)*260-160)+"% -5%)",e.style.opacity=1-ee;for(let c=0;c<3;c++)m[c].style.transform="scaleY("+(.21+.79*F[c])+")"}h.style.opacity=ye(1-d.retreat)}return{resize:re,draw:J}}async function Tt(o,t){let a=o.querySelector(".artwork"),n=o.querySelector(".need-gl"),e=matchMedia("(prefers-reduced-motion: reduce)"),i=await Xe(t),s=Ie(a,i),l=it(o),A=0,m=0,h=0,v=!1,x=!0,y=0,g=0,M=0,G=0,E=!0,re=0;function J(p){if(g=0,!v||!s||document.hidden)return;if(x||re!==devicePixelRatio){if(m=a.clientWidth,h=a.clientHeight,!m||!h)return;A=document.querySelector("header").offsetHeight,s.resize(m,h,A),l.resize(),x=!1,E=!0,re=devicePixelRatio}E&&(G=ye((a.getBoundingClientRect().bottom-innerHeight)/h+.5)-.5,E=!1);let b=e.matches;y&&!b&&(M+=Math.min(.065,(p-y)*.001)),y=b?0:p;let Q=b?2.02:M,I=Ne(m,h-A,Q,b?0:G,A);l.draw(I,s.draw(I,Q)),b||d()}function d(){if(!v||document.hidden||!s){cancelAnimationFrame(g),g=y=0;return}g||(g=requestAnimationFrame(J))}function F(){x=!0,d()}new ResizeObserver(F).observe(a),new IntersectionObserver(([p])=>{v=p.isIntersecting,E=!0,d()}).observe(o),new MutationObserver(d).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{E=!0},{passive:!0}),addEventListener("resize",F),document.fonts.ready.then(F),document.addEventListener("visibilitychange",d),e.addEventListener("change",d),a.addEventListener("webglcontextlost",p=>{p.preventDefault(),s=null,d()}),a.addEventListener("webglcontextrestored",()=>{try{s=Ie(a,i),n.hidden=!0,F()}catch(p){console.warn("SalamPlayer interface",p),n.hidden=!1}})}export{Tt as mount};

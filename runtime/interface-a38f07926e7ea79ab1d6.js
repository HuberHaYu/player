function ht(t,o){if(t instanceof URL&&t.origin===location.origin){let r=t.pathname.split("/").pop();if(r.endsWith(".wasm")||r==="stars.bin")return window.salamRuntime.open(r)}return globalThis.fetch(t,o)}async function Ie(){let t=await ht(new URL("colors.wasm",import.meta.url));if(!t.ok)throw Error("IColor "+t.status);let{instance:{exports:o}}=await WebAssembly.instantiate(await t.arrayBuffer()),r=document.createElement("canvas");r.width=r.height=48;let e=r.getContext("2d",{willReadFrequently:!0}),n=({sheet:i,x:s,y:S,edge:m})=>{e.drawImage(i,s,S,m,m,0,0,48,48);let d=e.getImageData(0,0,48,48).data,b=new Uint32Array(o.memory.buffer,o.pixels(),2304);for(let B=0,U=0;B<d.length;B+=4)b[U++]=4278190080|d[B]<<16|d[B+1]<<8|d[B+2];let p=o.palette(),F=new Float32Array(o.memory.buffer,p,21).slice();return{light:Le(F,!1),dark:Le(F,!0),accent:F.slice(18)}};n.bands=i=>{let s=o.sample(i);return new Float32Array(o.memory.buffer,s,3)};let a;return n.wall=(i,s,S,m,d)=>{let b=o.wall(i,s,S,m,d);if(!a||a.buffer!==o.memory.buffer||a.byteOffset!==b){let p=new Float32Array(o.memory.buffer,b,8)[6];a=new Float32Array(o.memory.buffer,b,8+p*4)}return a},n}var xt=(t,o=0,r=1)=>Math.min(r,Math.max(o,t)),Pt=(t,o,r)=>t.map((e,n)=>Math.round(e+(o[n]-e)*r));function fe([t,o,r]){let e=Math.max(t,o,r),n=e-Math.min(t,o,r);return[((n?e===t?(o-r)/n:e===o?2+(r-t)/n:4+(t-o)/n:0)*60+360)%360,e?n/e:0,e/255]}function le(t,o,r){return[5,3,1].map(e=>{let n=(e+t/60)%6;return Math.round(r*(1-o*xt(Math.min(n,4-n)))*255)})}function bo(t,o,r){let[e,n,a]=fe(t),i=()=>n<.18&&a>.18&&a<.82;return e>=14&&e<=42&&n>=.18&&n<=.66&&a<=.6?(e+=(22-e)*.78,n=xt(Math.max(n,.38)+.05,.26,.82),a=xt(a+(o?.16:.1),o?.64:.42,.92)):e>=34&&e<=76&&n>=.14&&n<=.62&&a>=.16&&a<=.84?(e+=e<54?(28-e)*.72:(94-e)*.62,n=xt(Math.max(n,o?.38:.3)+.04,.24,.82),a=xt(a+(o?.12:.08),o?.56:.34,.92)):i()&&(n=xt(Math.max(n,.18)+.03,0,.72)),n=xt(n,(o?[.28,.24,.2,.14]:[.24,.2,.18,.1])[r],r===3?o?.54:.48:o?.82:.76),a=xt(a,(o?[.3,.26,.22,.16]:[.46,.4,.36,.3])[r],(o?[.88,.82,.76,.6]:[.96,.92,.88,.82])[r]),i()&&(n=xt(Math.max(n,o?.22:.18)+.04),a=xt(a+(o?.04:.06))),le(e,n,a)}var Eo=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],wo=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function Ao(t,o,r){let e=o?[27,31,38]:[243,246,250],[n,a,i,s,S,m,d]=(o?Eo:wo)[r],[b,p,F]=fe(Pt(e,t,n));p=xt(p*a,i,s),F=xt(Math.pow(F,o?.93:.97)+S,m,d),!o&&b>=28&&b<=78&&p<.22&&(b+=10,p=xt(p+.04,i,s));let B=xt(((Math.max(...t)-Math.min(...t))/255-.04)/.1);return Pt(e,le(b,p,F),B*B*(3-2*B)).map(U=>U/255)}function Le(t,o){let r=[],e=[],n=[0,0,0],a=[255,255,255];for(let m=0;m<3;m++){let[d,b,p,...F]=t.slice(6*m,6*m+6);r.push(xt(d,.14,.86),xt(b,.08,.84),xt(p*(1.55-m*.05),.28-m*.02,.6-m*.02)*[1.06,1.03,1.02][m]),e.push(F)}let i=Pt(Pt(e[0],e[1],.35),e[2],.28),s=o?Pt(Pt(i,n,.44),n,.1):Pt(Pt(i,e[2],.2),n,.12),S=e.map((m,d)=>{let[b,p,F]=fe(m),B=le(b,xt(p*(o?[1.1,1.04,.98]:[1.18,1.1,1.04])[d]),xt(F*(o?[1.06,1.02,.98]:[1.12,1.06,1.02])[d]));return o?Pt(Pt(B,m,.18),n,.03):Pt(Pt(B,m,.2),a,.04)});return S.push(s),new Float32Array([...r,...S.flatMap((m,d)=>Ao(bo(m,o,d),o,d))])}var ue=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],Bt=[0,.18,.46,.72,.88,.97,1],ke=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,Ue=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,De=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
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
`,Ce=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",kt={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var de=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var pe=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],Tt=pe.concat(de),_o=pe.length;function me(t){for(let o=t.length-1;o>0;o--){let r=Math.floor(Math.random()*(o+1));[t[o],t[r]]=[t[r],t[o]]}return t}function Mo(){let t=me(pe.map((n,a)=>a)),o=[],r=[];de.forEach(([,n],a)=>(n==="塞壬唱片-MSR"?o:r).push(_o+a)),me(o),me(r);let e=[];for(let n=0;n<o.length;n++)e.push(o[n],r[n],t.pop()),n%3===2&&t.length&&e.push(t.pop());return e.concat(t)}var oe=Mo(),Ro=[6,4,3,1,2,5,0,7];function Ht(t,o){let r=(t<8?Ro[t]:t)%o.length;return o[r]}var ne=oe.map((t,o)=>{let r=oe.map((a,i)=>oe[(5*o+i)%oe.length]),e=r.slice(2,5),n=new Set(e.map(a=>Tt[a][1]));for(let a of[r[1],r[0],...r.slice(5)]){let i=Tt[a][1];if(!n.has(i)&&(n.add(i),e.length===3?e.unshift(a):e.push(a),e.length===9))break}return{songs:r,index:e}}),Nt=t=>Math.max(0,Math.min(1,t)),pt=(t,o,r)=>t+(o-t)*r;function Et(t){return t=Nt(t),t*t*(3-2*t)}var Zt=new Float64Array(ue.length);function Rt(t,o,r,e=ue){let n=(t-o)/r;if(n<=0)return 0;if(n>=1)return 1;Zt.set(e);for(let a=e.length-1;a>0;a--)for(let i=0;i<a;i++)Zt[i]+=(Zt[i+1]-Zt[i])*n;return Zt[0]}var he=13.6;function Be(t,o,r,e,n){let a=Math.floor(r/he),i=r-a*he,s=t<o*1.02,{songs:S,index:m}=ne[a%ne.length],d=ne[(a+1)%ne.length].songs,b=Rt(i,.54,.78),p=Rt(i,2.28,.72),F=Rt(i,3.8,.92),B=Rt(i,7.96,.74),U=1+Rt(i,5.19,.72,Bt)+Rt(i,6.53,.72,Bt),P=Math.min(2,Math.floor(U)-1),q=m[P+1],Q=m[P+2],H=Rt(i,7.94,.81,Bt),tt=Rt(i,7.99,.6,Bt),L=Rt(i,8.39,.72),dt=Rt(i,11.26,.44,Bt),k=Rt(i,11.43,.81),Z=1-Rt(i,11.95,.59,Bt),V=Rt(i,12.54,.85),D=H===1,at=D?6:p>0?3:6,W=D?6:p>0?4:3,$=D?0:p>0?p:b,et=D?6:4,I=D?1-V:F,N=D?1-Rt(i,11.56,1.08,Bt):Rt(i,3.8,.68,Bt),x=U-Math.round(U),w=Math.min(s?t*.52:t*.352,o*(s?.335:.65))*(1-.063*Et(2*Math.abs(x))),f=t*(s?.671:.728),g=o*(s?.315:.492),A=f-w*.5,X=g-w*.5-o*.016*Math.sin(2*Math.PI*U),h=Math.min(o*.68,t*.82),u=D?[.5*(t-h),.5*(o-h),h,h]:[A,X,w,w],v=[u[0]*k,pt(-n,u[1],k),pt(t,h,k),pt(o+n,h,k)],z=D?h*.055:w*.046,T=(D?i-he:i)*Math.PI/8,y=-.144-.052*Math.sin(T+.32)+.044*e,_=o/Math.min(590,Math.max(382,360*o/t)),j=(Math.cos(T*2)*.043+Math.sin(T)*.024)*t,C=o*(.037*Math.sin(T*2+.46)+.12*e);return{w:t,h:o,scale:_,t:i,portrait:s,from:at,to:W,progress:$,roll:y,driftX:j,driftY:C,lead:et,focus:q,next:Q,pos:U,frame:u,window:v,corner:z,retreat:N,lift:I,home:D,artists:m,vista:d[0],tracks:D?d:S,typeIn:F,typeOut:B,sky:H,gather:k,reveal:L,leave:dt,cut:Et((U-1-P-.03)/.94),end:tt,seal:Z,hills:H>0&&Z>0,map:F<1||k>0,index:F>0&&B<1,landscapeX:2.3+(i-7.99)*.85,parallax:e*.065*o*(1-k)}}var re=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,ae=`#version 300 es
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
`,Ne=[re+`
out vec2 uv;
uniform vec4 box;
void main(){uv=quad(gl_VertexID);gl_Position=clip(box.xy+uv*box.zw,1.);}
`,ae+`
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
`],Oe=[re+`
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
`+Ue+`}
`,ae+`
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
`+De+`
  result=vec4(rgb,alpha);
}
`],Xe=kt.COLS-1,go=Xe+(kt.LANES-1)*kt.RELEASE_GAP+kt.LIFE,Ye=[re+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+Xe.toFixed(1)+"-"+go.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+kt.RELEASE_GAP+")/"+kt.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,ae+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Ge=[re+`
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
  float ridge=`+Ce+`;
  float enter=smoothstep(.0,1.,clamp(opening*1.45-layer*.09,0.,1.));
  float top=horizon+ridge+far+.046+(1.-enter)*1.12;
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(u,y);gl_Position=clip(rect.xy+point*rect.zw,1.);
}
`,ae+`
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
`];var ve;function So(t){return ve??(ve=Fo(t).catch(o=>{throw ve=null,o}))}async function Fo(t){let o="catalog.webp";for(let r=0;r<2;r++)try{let e;if(t)e=await t;else{let a=new URL(o+"?sheet",import.meta.url),i=await ht(a,{cache:r?"reload":"default"});if(!i.ok)throw Error(o+" "+i.status);e=await i.blob()}let n=URL.createObjectURL(e);try{let a=new Image;return a.src=n,await a.decode(),a}finally{URL.revokeObjectURL(n)}}catch(e){if(t||r)throw Object.assign(new Error("Unable to load "+o),{cause:e,asset:o})}}function qe(t){let o=t.naturalWidth/6;return Tt.map((r,e)=>({sheet:t,x:e%6*o,y:Math.floor(e/6)*o,edge:o}))}async function Ve(t,o){let r=So(t).then(qe).catch(S=>(console.warn("SalamPlayer cover quality",S),null)),e=await Ie(),n=await Promise.race([r,o]),a=n?null:r;if(!n){let S=new Image;S.src="data:image/webp;base64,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";try{await S.decode(),n=qe(S)}catch(m){if(n=await r,!n)throw Object.assign(m,{asset:"catalog.webp"})}}let i=[],s=!1;o.then(()=>{s=!0});for(let S of n)i.push(e(S)),!s&&i.length%8===0&&await new Promise(requestAnimationFrame);return{native:e,images:n,tones:i,upgrade:a}}var $t=3,We=Math.ceil(Tt.length/$t);function zo(){let t=document.createElement("canvas");t.width=640*$t,t.height=160*We;let o=t.getContext("2d");o.textBaseline="alphabetic";function r(e,n,a,i){o.font=i+" "+a+'px Inter, "PingFang SC", "Segoe UI", sans-serif',o.letterSpacing=a*-.027+"px";let s=e.length;for(;s>1&&o.measureText(e.slice(0,s)+(s<e.length?"…":"")).width>599;)s--;o.fillText(e.slice(0,s)+(s<e.length?"…":""),0,n)}return Tt.forEach(([e,n],a)=>{o.setTransform(1,0,0,1,a%$t*640,Math.floor(a/$t)*160),o.fillStyle="white",r(e,73,64,670),o.fillStyle="rgba(255,255,255,.81)",r(n,132,43,470)}),t}function Po(){let{COLS:t,LANES:o}=kt,r=new Float32Array(t*t*3),e=kt.seed;for(let n=0;n<t*t;n++)e^=e<<13,e^=e>>>17,e^=e<<5,r.set([n%t,Math.floor(n/t),(e>>>1)%o],n*3);return r}function Lo(t,o){let r=new Float32Array(t*o*12);for(let e=0;e<t*o;e++){let n=e%t/t,a=Math.floor(e/t)/o,i=n+1/t,s=a+1/o;r.set([n,a,n,s,i,s,n,a,i,s,i,a],12*e)}return r}function He(t,{native:o,tones:r}){let e=t.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!e)throw Error("WebGL 2");let n=0,a=[],i=(c,w)=>(a.push(()=>w.call(e,c)),c);function s([c,w]){let f=i(e.createProgram(),e.deleteProgram);for(let[h,u]of[[e.VERTEX_SHADER,c],[e.FRAGMENT_SHADER,w]]){let v=e.createShader(h);e.shaderSource(v,u),e.compileShader(v),e.attachShader(f,v),e.deleteShader(v)}if(e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){let h=e.getAttachedShaders(f).map(u=>e.getShaderInfoLog(u)).join(" ");throw Error(e.getProgramInfoLog(f)+" "+h)}let g={};for(let h=0;h<e.getProgramParameter(f,e.ACTIVE_UNIFORMS);h++){let u=e.getActiveUniform(f,h).name;g[u.replace("[0]","")]=e.getUniformLocation(f,u)}let A=i(e.createVertexArray(),e.deleteVertexArray);function X(h,u){return e.useProgram(f),e.bindVertexArray(A),e.uniform2f(g.viewport,h,u),e.uniform1f(g.insetTop,n),g}return X}let S=s(Ne),m=s(Oe),d=s(Ye),b=s(Ge);function p(c,w=e.STATIC_DRAW){let f=i(e.createBuffer(),e.deleteBuffer);return e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,c,w),f}function F(c,w,f,g,A){e.enableVertexAttribArray(c),e.vertexAttribPointer(c,w,e.FLOAT,!1,f*4,g*4),e.vertexAttribDivisor(c,A?1:0)}let B=m(1,1);e.uniform1i(B.covers,0),e.uniform1i(B.labels,1),e.uniform2f(B.labelGrid,$t,We);let U=Lo(14,14);p(U),F(0,2,2,0,!1);let P=new Float32Array(1600),q=p(P,e.DYNAMIC_DRAW);F(1,4,8,0,!0),F(2,4,8,4,!0);let Q=d(1,1);e.uniform1i(Q.covers,0),p(Po()),F(0,3,3,0,!0);function H(c,w,f){e.activeTexture(e.TEXTURE0+c);let g=i(e.createTexture(),e.deleteTexture);return e.bindTexture(w,g),e.texParameteri(w,e.TEXTURE_MIN_FILTER,f),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(w,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(w,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g}let tt=e.TEXTURE_2D_ARRAY,L,dt=!1;async function k(c,w){let f=c[0].edge,g=H(0,tt,e.LINEAR_MIPMAP_LINEAR);e.texStorage3D(tt,1+Math.floor(Math.log2(f)),e.RGBA8,f,f,c.length);let A=document.createElement("canvas");A.width=A.height=f;let X=A.getContext("2d");for(let h=0;h<c.length;h++){if(f>48&&h&&h%6===0&&(L||!w?.())){if(e.bindTexture(tt,L??null),await new Promise(requestAnimationFrame),dt||e.isContextLost())return;e.activeTexture(e.TEXTURE0),e.bindTexture(tt,g)}let{sheet:u,x:v,y:z}=c[h];X.drawImage(u,v,z,f,f,0,0,f,f),e.texSubImage3D(tt,0,0,0,h,f,f,1,e.RGBA,e.UNSIGNED_BYTE,A)}e.generateMipmap(tt),L&&e.deleteTexture(L),L=g}H(1,e.TEXTURE_2D,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,zo()),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let Z=new Float32Array(21),V=Z.subarray(0,9),D=Z.subarray(9),at=()=>document.documentElement.dataset.theme==="dark";function W(c,w){let{w:f,h:g,sky:A,pos:X,focus:h,next:u,tracks:v,typeIn:z,window:T,home:y}=c,_=at()?"dark":"light",j=y?0:z,C=r[Ht(c.from,v)][_],l=r[Ht(c.to,v)][_],R=r[h][_],st=r[u][_];for(let bt=0;bt<21;bt++){let J=pt(C[bt],l[bt],c.progress);Z[bt]=pt(J,pt(R[bt],st[bt],X-Math.floor(X)),j)}let Y=S(f,g),ot=w?c.gather*c.corner:0;w?e.uniform4fv(Y.box,T):e.uniform4f(Y.box,0,-n,f,g+n),e.uniform3fv(Y.centers,V),e.uniform3fv(Y.tones,D),e.uniform1f(Y.u_dark,+at()),e.uniform1f(Y.daylight,j),e.uniform1f(Y.radius,ot),e.uniform1f(Y.sky,w?A:0),e.uniform1f(Y.collect,w?0:c.collect||0);let nt=n*(1-c.gather),ut=(c.portrait?.337:.411)+.034*(1-A)+c.parallax/g,lt=ut+(1-ut)*nt/T[3];if(e.uniform1f(Y.sunX,(c.portrait?.716:.52)+.067*Math.sin(.8*c.landscapeX)),e.uniform1f(Y.horizon,lt),e.drawArrays(e.TRIANGLE_STRIP,0,4),!w)return;let G=b(f,g);e.uniform4fv(G.rect,T),e.uniform1f(G.radius,ot),e.uniform1f(G.phase,c.landscapeX),e.uniform1f(G.horizon,lt),e.uniform1f(G.opening,c.sky),e.uniform1f(G.segments,512),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,1026,6)}function $(c,w){let{w:f,h:g,scale:A,driftX:X,driftY:h,from:u,to:v,progress:z,lead:T}=c,y=o.wall(f/A,g/A,u,v,z),_=m(f,g);e.uniform2f(_.u_center,y[0],y[1]),e.uniform2f(_.u_radius,y[2],y[3]),e.uniform2f(_.u_pan,y[4],y[5]),e.uniform1f(_.u_zoom,1),e.uniform1f(_.unit,A),e.uniform1f(_.roll,c.roll),e.uniform1f(_.depart,c.retreat),e.uniform1f(_.raised,c.lift),e.uniform1f(_.radius,c.corner),e.uniform2f(_.drift,X,h),e.uniform4fv(_.target,c.frame),e.uniform1f(_.u_dark,+at()),e.uniform3fv(_.bands,w);let j=0;function C(l){let R=8+4*l,st=y[R],Y=y[R+1],ot=y[R+2],nt=y[R+3];if(l!==T&&(Math.abs(st+.5*ot+y[4])>f/A*.91+nt*.5+70||Math.abs(Y+.5*nt+y[5])>g/A*.89+ot*.5+75))return;let ut=8*j++;P[ut]=st,P[ut+1]=Y,P[ut+2]=ot,P[ut+3]=nt,P[ut+4]=Ht(l,c.tracks),P[ut+5]=+(l===T),P[ut+6]=+(l===u)*(1-z)+ +(l===v)*z}for(let l=0;l<y[6];l++)l!==T&&C(l);C(T),e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferSubData(e.ARRAY_BUFFER,0,P,0,j*8),e.drawArraysInstanced(e.TRIANGLES,0,U.length/2,j)}function et(c,w,f=0){if(f>=1)return;let g=d(c.w,c.h);e.uniform1f(g.scan,f===0?-1:f),e.uniform1f(g.index,w),e.uniform4fv(g.rect,c.frame),e.uniform1f(g.radius,c.corner),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,f>0?kt.COLS**2:1)}function I(c,w){e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND);let f=o.bands(w%144),g=c.gather>0;return(!c.hills||g)&&W(c,!1),c.map&&$(c,f),c.hills&&W(c,!0),!c.home&&c.typeIn===1&&c.end<1&&(c.cut>0&&et(c,c.next),et(c,c.focus,Math.max(c.end,c.cut))),g&&c.seal<1&&(c.seal>0||c.hills)&&et(c,c.vista,c.seal),f}function N(c,w,f){n=f;let g=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(c*w)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(c,w));t.width=Math.max(1,Math.round(c*g)),t.height=Math.max(1,Math.round(w*g)),e.viewport(0,0,t.width,t.height)}function x(){dt=!0,a.splice(0).reverse().forEach(c=>c())}return{gl:e,draw:I,resize:N,upload:k,dispose:x}}var jt=.38;function je(t){return t.hills?t.vista:!t.home&&t.lift===1?t.cut>.5?t.next:t.focus:Ht(t.lift?t.lead:t.progress>.5?t.to:t.from,t.tracks)}function xe(t,o){let r=Math.min(t*.56,o*.45);return{x:t*.5,y:o*.505,side:r}}function Ke(t,o,r){if(r<=0)return;let e=Math.min(1,r/jt),n=1-(1-e)**2.35,{x:a,y:i,side:s}=xe(t.w,t.h+o),S=[a-s*.5,i-s*.5-o,s,s];if(!t.lift&&!t.hills&&(t.lead=t.progress>.5?t.to:t.from),t.frame=t.frame.map((m,d)=>pt(m,S[d],n)),t.corner=pt(t.corner,s*.105,n),t.retreat=pt(t.retreat,1,Et(e*1.38)),t.lift=pt(t.lift,1,n),t.typeOut=pt(t.typeOut,1,Et(e*1.56)),t.leave=pt(t.leave,1,Et(e*1.78)),t.collect=Et(e),t.hills){let m=1-(1-Math.min(1,e*1.23))**2;t.window=t.window.map((d,b)=>pt(d,S[b],m)),t.gather=pt(t.gather,1,m),t.sky=pt(t.sky,1,Et(e*2.5)),t.end=pt(t.end,1,Et(e*2.8)),t.seal*=1-Et((e-.26)/.73)}else!t.home&&t.typeIn===1&&(t.cut=pt(t.cut,t.cut>.5?1:0,Et(e*1.95)))}function ye(t,o,r){let e=t.createProgram();for(let[a,i]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let s=t.createShader(a);t.shaderSource(s,`#version 300 es
precision highp float;
`+i),t.compileShader(s),t.attachShader(e,s),t.deleteShader(s)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getAttachedShaders(e).map(a=>t.getShaderInfoLog(a)).join(`
`)+t.getProgramInfoLog(e));let n={};for(let a=0;a<t.getProgramParameter(e,t.ACTIVE_UNIFORMS);a++){let{name:i}=t.getActiveUniform(e,a);n[i.replace(/\[0\]$/,"")]=t.getUniformLocation(e,i)}return{use(){return t.useProgram(e),n}}}var Jt=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;function qt(t,o,r,e=0){for(let[n,a,i]of r)t.vertexAttribPointer(n,a,t.FLOAT,!1,o*4,i*4),t.enableVertexAttribArray(n),t.vertexAttribDivisor(n,e)}var Ze=`float archiveAccent(vec3 n){
 if(n.z<.92)return 0.;
 vec2 point=vec2(.6+local.x,.6-local.y);
 vec2 aa=max(fwidth(point),vec2(.00001));
 float left=smoothstep(.03-aa.x*.5,.03+aa.x*.5,point.x);
 vec2 rightBottom=vec2(1.)-smoothstep(-aa*.5,aa*.5,point-vec2(.075,.09));
 return left*rightBottom.x*rightBottom.y;
}
`;var be=`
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
`,$e=be+`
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
`,Ee=be+`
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
}`,Je=`
in vec3 local;
flat in vec3 info;
float roundedCut(){
  float dock=info.z;
  float radius=mix(.105,.0,dock);
  vec2 halfSize=vec2(.5)+dock*vec2(.1,1./6.);
  vec2 corner=abs(local.xy+vec2(0.,dock/15.))-halfSize+radius;
  return length(max(corner,0.))-radius;
}
`,Qe=Je+`
void main(){if(info.z<1. && roundedCut()>.0)discard;}`,to=be+`
uniform sampler2DArray atlas;
uniform highp sampler2DShadow shadow;
${Je}
in vec3 norm,shade,world;
in vec2 screen;
uniform vec3 activeTone;
uniform float night;
${Ze}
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
  rgb=mix(rgb,paper(screen),fog*smoothstep(.54,.712,progress)*(1.-smoothstep(.008,.24,night)));
  if(night>0.){
    float dusk=smoothstep(.02,.42,night);
    float gloss=smoothstep(.04,.25,night)*(1.-smoothstep(.31,.55,night));
    vec3 reflection=mix(vec3(.23,.52,1.),activeTone,.38);
    rgb=mix(rgb,rgb*vec3(.12,.18,.39)+vec3(.012,.018,.045),dusk*(1.-.6*lift));
    rgb+=reflection*gloss*(.07+.4*tilt+.65*lift*tilt);
  }
  color=vec4(rgb,1.);
}`;var gt={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5};var Qt=Math.PI/180,wt=(t,o,r)=>t+(o-t)*r;function O(t,o,r){let e=Math.max(0,Math.min(1,(r-t)/(o-t)));return e*e*(3-2*e)}var te=new Map([[0,0]]);for(let t=1;t<=16;t++){let o=(2*t-1)**2;te.set(o+3*t-1,t),te.set(o+7*t-1,-t)}function eo(t){let o=new Float32Array(te.size*20),r=0;for(let e=0;e<t.length;e+=20)te.has(t[e+19])&&(o.set(t.subarray(e,e+20),r),r+=20);return r===o.length?o:null}function Io(t,o,r,e,n,a,i,s,S){let m=Math.cos(i),d=Math.sin(i),b=Math.cos(s),p=Math.sin(s),F=Math.cos(S),B=Math.sin(S);t[o]=(m*F+d*p*B)*a,t[o+1]=(m*B-d*p*F)*a,t[o+2]=d*b*a,t[o+4]=B*b*a,t[o+5]=-F*b*a,t[o+6]=-p*a,t[o+8]=(d*F-m*p*B)*a,t[o+9]=(d*B+m*p*F)*a,t[o+10]=-m*b*a,t[o+12]=r,t[o+13]=e,t[o+14]=n}function oo(t,o,r,e){let{p:n,spread:a,w:i,h:s,focusX:S,focusY:m,zoom:d,tall:b,px:p,py:F,night:B,ridge:U}=r,P=xe(i,s),q=b?6:1,Q=Math.min(i/1.75,s/3.5),H=b?5:7,tt=Qt*wt(-10,7,O(.11,.58,n)),L=Math.max(i/(b?3.05:4.57),s/(b?5.45:2.94)),dt=wt(-.63,.46,O(.15,.52,n)),k=L+Math.max(7,L*.052),Z=Math.max(i*1.05,L*3.7),V=O(.425,.535,n),D=O(.492,.667,n),at=Qt*gt.yaw,W=Qt*gt.pitch,$=Math.tan(at)/Math.cos(W),et=Math.tan(W),I=0,N=-1/0;for(let x=0;x<o*20;x+=20){let c=te.get(t[x+19]),w=t[x+12],f=t[x+13],g=t[x+14];if(c===void 0||n>=.745){if(n<=.455)continue;let A=(w-i*.5)/Q,X=(f-s*.5)/Q;if(Math.abs(A)>i/(Q*d)*.74+1.24||Math.abs(g)>Q*7.5||Math.abs(X)>s/(Q*d)*.74+1.24)continue;if(n<.737){let h=.53+.024*Math.sin(A*.85)+.036*Math.min(1,Math.abs(g)/Q/4),v=(1-O(h,.732,n))*(s*1.7/d+Q*1.45);t[x+13]+=v,t[x+14]+=v*et}if(B>0){let h=t[x+17],u=.034+.043*Math.max(0,Math.min(1,.5-A*.46))+.179*h,z=O(u,u+.395,B)*(s*(1-m)/d+.97*Q-(f-s*.5));t[x+13]+=z,t[x+14]+=z*et;let T=h*5-A*A-X*X;if(T>N){N=T;for(let y=0;y<2;y++){let _=y?.589:-.589;U[2*y]=i*S+d*(w-i*.5+_*t[x]+.6*t[x+4]),U[2*y+1]=s*m+d*(t[x+13]-s*.5+_*t[x+1]+.6*t[x+5])}}}t[x+19]=1}else{let A=Math.round(c/H),X=c-H*A,h=.013*Math.abs(A)+.009*Math.abs(X),u=O(.012+h,.339+h,n),v=O(.444+h,.687+h*.73,n),z=O(.461+h,.698+h*.61,n),T=c===0?q:c===q?0:c,y=Math.round(T/H),_=T-H*y,j=Math.sign(b?y:_)||1,C=c===0,l,R,st,Y,ot,nt;if(b){nt=_,ot=Math.min(i*.458,s*.234);let It=ot*gt.gap/gt.size;st=Qt*(-7+j*3+nt*gt.tilt),l=i*.5+nt*It+j*i*.035+p*12,R=s*.51+j*(Math.min(s*.196,i*.31)+ot*.52+(Math.abs(y)-1)*ot*1.14)-nt*It*.125+F*14,y||(R=s*(_<0?-.53:1.53)),Y=-(nt+3)*.083*ot}else{nt=(2-Math.abs(_))*-j,ot=Math.min(.195*i,s*.345);let It=ot*gt.gap/gt.size;st=Qt*(-6+y*2+nt*gt.tilt),l=i*(.5+j*.483)+nt*It+y*ot*.14+p*18,R=s*.519+y*ot*1.19-nt*It*.084-j*.035*s+F*15,_||(l=i*.5,R=s*(y<0?-.53:1.53)),Y=-(nt+2.1)*ot*.097}C&&(Y=-.72*ot,b?l-=i*.105:l+=i*.009);let ut=C?0:.135-.012*Math.abs(nt)+.012*Math.abs(y),lt=O(ut,.88+ut*.68,a),G=4*lt*(1-lt)*P.side;l=wt(P.x,l,lt)+(b?j*G*.11:0),R=wt(P.y,R,lt)-(b?0:j*G*.145),st=st*lt+j*G/P.side*.135,ot=wt(P.side*(C?1:.72),ot,lt);let J=(X+dt+Math.sin(A*2.45)*.21)*k/Z,K=Math.asinh(J)*Z,ft=(A+.047*Math.sin(1.63*X))*k,M=Math.cos(tt),E=Math.sin(tt),rt=i*.5+K*M-ft*E+p*20,ct=s*.516+K*E+ft*M+F*16,it=(-.07+.46*J*J-.17*Math.exp(-2*(X*X+A*A)))*L,vt=.991+.045*Math.exp(-1.4*(A*A+X*X)),St=gt.lift*L*4*u*(1-u),At=wt(l,rt,u),Ft=wt(R,ct,u)-St,zt=wt(ot,L*vt,u),Gt=(w-i*.5)*d+i*S,Ct=(f-s*.5)*d+s*m;At=wt(At,Gt,v),Ft=wt(Ft,Ct,z)-Math.sin(Math.PI*z)*s*.104,zt=wt(zt,Q*d,v);let Lt=wt(wt(-j*.085*lt,Math.atan(J)*.87,u)*(1-V),at,D),Ut=wt(wt((b?j*.095:-.042)*lt,.058*A,u)*(1-V),W,D),mt=wt(st,tt,u)*(1-V),_t=(At-i*S)/d,Mt=(Ft-s*m)/d,Kt=g-(w-i*.5)*$-(f-s*.5)*et,Wt=_t*Math.tan(Lt)/Math.cos(Ut)+Mt*Math.tan(Ut),ee=wt(wt(Y,it,u)/d,Wt+Kt*(.36+.64*D),V);Io(t,x,_t+i*.5,Mt+s*.5,ee,zt/d,Lt,Ut,mt),t[x+19]=O(.44+h,.675+h*.8,n)}t[x+16]=e[t[x+16]],I!==x&&t.copyWithin(I,x,x+20),I+=20}return I}var Ot=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],we=new Date,ko=Math.floor(Date.UTC(we.getFullYear(),we.getMonth(),we.getDate())/864e5);for(let t of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let o=t[0],r=t[ko%t.length];[Ot[o],Ot[r]]=[Ot[r],Ot[o]]}function Uo(t){let o=t.querySelector(".song-slot p"),r=t.querySelector(".artist-slot p");function e(){for(let a of[o,r])a.style.fontSize="",a.scrollWidth>a.clientWidth&&(a.style.fontSize=parseFloat(getComputedStyle(a).fontSize)*a.clientWidth/a.scrollWidth*.99+"px")}function n(a,i){let[s,S]=Tt[a];for(let[m,d]of[o,r].entries()){let b=m?S:s;if(d.textContent!==b){for(let p of d.getAnimations())p.cancel();d.textContent=b,i&&d.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*m,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}e()}return{write:n,fit:e}}function Do(t){t.activeTexture(t.TEXTURE3);let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,1536,1536);for(let n of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,n,t.CLAMP_TO_EDGE);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL);let e=t.createFramebuffer();if(t.bindFramebuffer(t.FRAMEBUFFER,e),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return t.bindFramebuffer(t.FRAMEBUFFER,null),{size:1536,fbo:e}}function no({gl:t,wasm:o,section:r,tones:e,link:n}){let a=Ot.slice(),i=Uo(r),s=-1;function S(J){if(s!==J){s=J;for(let K=0;K<Ot.length;K++)a[K]=Ot[K];a[Ot.indexOf(J)]=Ot[0],a[0]=J}}let m=n(t,Jt,$e),d=n(t,Ee,Qe),b=n(t,Ee,to),p=Do(t);t.activeTexture(t.TEXTURE0);let F=o.start(Tt.length),B=t.createVertexArray();t.bindVertexArray(B),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(o.memory.buffer,o.vertices(),F*6),t.STATIC_DRAW),qt(t,6,[[0,3,0],[1,3,3]]);let U=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,U),qt(t,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let P=t.createTexture(),q=r.querySelector("h2"),Q=r.querySelector(".taste-intro"),H=Array.from(Q.children),tt=Array.from(r.querySelectorAll(".taste-notes p")),L=tt.map(J=>Array.from(J.children)),dt=r.querySelector(".journey-copy"),k=Array.from(r.querySelectorAll(".selection>div")),Z=20,V=new Float32Array(4),D,at,W,$,et,I,N=!0,x=0,c=0,w,f=0,g=0,A,X,h,u=0,v=0,z=0,T=0,y=-1,_=-1,j=-1,C=new Float32Array(3),l=0,R=0,st=null,Y=null,ot=new Float32Array(a.length*20),nt=new Float32Array(3);function ut(J,K,ft){D=J,at=K,I=J<=K*1.02,W=I?.53:.69,$=I?.652:.494;let M=Math.min(D/1.75,at/3.5);et=Math.min(I?J*.82:J*.44,I?K*.373:K*.51)/M,w=M,Y=null;let E=document.createElement("canvas"),rt=Math.min(J*(I?.186:.113),K*(I?.14:.218));h=I?.462:.445,Q.style.top=Math.round(h*K+rt*.645+.017*K)+"px",A=4.23*rt,X=1.33*rt;let ct=Math.min(3,ft*1.2,3072/A);E.width=Math.ceil(A*ct),E.height=Math.ceil(X*ct);let it=E.getContext("2d");it.scale(ct,ct),it.font="900 "+rt+"px "+getComputedStyle(q).fontFamily,it.textAlign="center",it.textBaseline="middle",it.lineJoin="round",it.lineWidth=.023*rt,it.fillText(q.textContent,A*.5,X*.535),it.strokeText(q.textContent,A*.5,X*.535),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,P),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,E),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.generateMipmap(t.TEXTURE_2D),t.activeTexture(t.TEXTURE0),N||o.command(14,0,0,0),i.fit()}function lt(J,K,ft=!1){let M=J.use();if(M.viewport&&t.uniform2f(M.viewport,D,at),M.zoom&&t.uniform1f(M.zoom,et),M.focus&&t.uniform2f(M.focus,W,$),M.dark&&t.uniform1f(M.dark,+K),M.tall&&t.uniform1f(M.tall,+I),M.tint&&t.uniform3fv(M.tint,nt),M.progress&&t.uniform1f(M.progress,f),M.night&&t.uniform1f(M.night,c),M.spread&&t.uniform1f(M.spread,g),M.feature&&t.uniform1f(M.feature,s),M.unit&&t.uniform1f(M.unit,w),M.activeTone&&t.uniform3fv(M.activeTone,C),M.letters){let E=O(.01,.28,f),rt=O(.37,.91,g)*(1-E);t.uniform1i(M.letters,2),t.uniform1i(M.atlas,0),t.uniform4f(M.titlePose,.5,h+.037*E,rt*A,rt*X),t.uniform2f(M.drift,.041*Math.sin(z*.36)+.038*u,.075*Math.sin(z*.48)+.046*v)}M.shadowPass&&t.uniform1i(M.shadowPass,+ft),M.shadow&&(t.uniform1i(M.shadow,3),t.uniform1i(M.atlas,0))}function G(J,K){let ft=O(.77,.985,g),M=Math.min(.14,f);(ft!==_||M!==y)&&(H.forEach((rt,ct)=>{let it=O(.034+.01*ct,.121+.011*ct,f);rt.style.opacity=.86*ft*(1-it),rt.style.transform="translateY("+((1-ft)*(76+ct*20)-it*68)+"%)"}),_=ft,y=M);let E=K?+(J>=.84):O(.826,.883,J);E!==j&&(tt.forEach((rt,ct)=>{(j<0||j>=.5!=E>=.5)&&rt.setAttribute("aria-hidden",ct===0?E>=.5:E<.5),L[ct].forEach((it,vt)=>{let St=O(.105*vt,.895+.105*vt,E),At=ct?1-St:-St;it.style.transform="translateY("+At*112+"%)",it.style.opacity=.83*(1-O(.02,.53,Math.abs(At)))})}),j=E)}function bt(J,K,ft,M,E,rt,ct,it,vt,St){if(c=vt,t.disable(t.BLEND),g=ct,it!==s&&(S(it),i.write(a[l],!1)),f=M?rt<.25?0:rt<.63?.4:1:rt,G(rt,M),dt.style.visibility=f>.606&&c<.216?"visible":"hidden",k.forEach((mt,_t)=>{let Mt=mt.classList.contains("taste-notes")?O(.641,.718,f):O(.606+.017*_t,.705+.018*_t,f),Wt=-O(.012*_t,.163+.013*_t,c)*D*(I?1.01:.57);mt.style.transform="translate3d("+Wt+"px,"+(c*at+(1-Mt)*22)+"px,0) scale("+Mt+")"}),f<.47&&!M){z+=K;let mt=1-Math.exp(-K*7);u+=(E.x-u)*mt,v+=(E.y-v)*mt}if(N)for(let mt=0;mt<15;mt++)o.update(.084,D,at);ft!==st&&(st=ft,o.command(31,ft?0:1,0,0),T=J+.54);let At=M||f<.791?0:f<.856?4:f<.922?8:12;At!==x&&(x=At,o.command(2,x,1,0),o.command(14,0,0,0),R=J,T=J+1.74),l!==x&&(J-R>.105||f<.6||M)&&(l=x,i.write(a[x],!M&&f>.61));let Ft=a[l],zt=e[Ft],Gt=zt[ft?"dark":"light"];for(let mt=0;mt<3;mt++){let _t=N||M?1:1-Math.exp(-K*7);nt[mt]+=(Gt[9+mt]-nt[mt])*_t,C[mt]+=(zt.accent[mt]/255-C[mt])*_t}N=!1;let Ct,Lt;(!Y||f>.45||J<T)&&(Ct=o.update(M?0:K,D,at),Lt=new Float32Array(o.memory.buffer,o.instances(),Ct*Z),!Y&&x===0&&(Y=eo(Lt))),f<=.45&&Y&&(ot.set(Y),Lt=ot,Ct=Y.length/Z);let Ut=oo(Lt,Ct,{p:f,spread:g,w:D,h:at,focusX:W,focusY:$,zoom:et,tall:I,night:c,ridge:V,px:u+.43*Math.sin(z*.37),py:v+.42*Math.cos(z*.51)},a);return t.bindVertexArray(B),t.bindBuffer(t.ARRAY_BUFFER,U),t.bufferData(t.ARRAY_BUFFER,Lt,t.DYNAMIC_DRAW,0,Ut),t.bindFramebuffer(t.FRAMEBUFFER,p.fbo),t.viewport(0,0,p.size,p.size),t.enable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.clear(t.DEPTH_BUFFER_BIT),lt(d,ft,!0),t.drawArraysInstanced(t.TRIANGLES,0,F,Ut/Z),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.disable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),t.bindVertexArray(null),lt(m,ft),t.drawArrays(t.TRIANGLES,0,3),c>0&&St(V,C),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),t.bindVertexArray(B),lt(b,ft),t.drawArraysInstanced(t.TRIANGLES,0,F,Ut/Z),g>.3&&f<.47||J<T}return{resize:ut,paint:bt}}var Ae;function ro(){return Ae??(Ae=Co().catch(t=>{throw Ae=null,t}))}async function Co(){let t=await ht(new URL("journey.wasm",import.meta.url));if(!t.ok)throw Error("journey.wasm "+t.status);let{instance:o}=await WebAssembly.instantiate(await t.arrayBuffer());return o.exports}var _e;function ao(){return _e??(_e=ht(new URL("stars.bin",import.meta.url)).then(async t=>{if(!t.ok)throw Error("stars "+t.status);return new Float32Array(await t.arrayBuffer())}).catch(t=>{throw _e=null,t}))}var io=`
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
}`,so=`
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
}`,co=`
in vec2 uv;
uniform sampler2D seed;
out vec4 color;
float octave(vec2 p){return texture(seed,(p+.5)/32.).r;}
void main(){
  const mat2 R=mat2(2.,1.,-1.,2.);
  vec2 p=uv*32.;
  float a=octave(p)*.48;
  p=R*p+17.;a+=octave(p)*.26;
  p=R*p+37.;a+=octave(p)*.14;
  p=R*p-11.;a+=octave(p)*.077;
  color=vec4(a+.043*octave(R*p),0.,0.,1.);
}
`,fo=`
in vec2 uv;
uniform vec2 viewport,pole;
uniform vec4 clouds[16];
uniform vec3 pigment;
uniform sampler2D grain;
uniform float entry,turn,phase;
uniform bool dark;
out vec4 color;
float haze(vec2 p){return texture(grain,p/32.).r;}
void main(){
  float aspect=viewport.x/viewport.y;
  vec2 ratio=vec2(aspect,1.);
  vec2 unit=(uv-.5)*viewport/min(viewport.x,viewport.y);
  float diagonal=uv.y+.358*(uv.x-.5)*aspect;
  float margin=.19*aspect+.21;
  float front=mix(-margin,1.+margin,smoothstep(0.,.55,entry))-diagonal;
  if(front<-.07)discard;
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
  sky/=255.;
  vec2 p=unit+vec2(.025*sin(phase)+turn*.22,.031*cos(phase));
  float n=haze(p*4.2);
  vec2 warp=p+vec2(.14*n,.08*haze(p*7.1));
  float wisps=haze(warp*17.);
  float grit=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  // Lift the exposure diagonally along the shelves. The colour reflected
  // by the last album is brightest on the travelling edge of the light.
  float latitude=uv.y+.57*(uv.x-.5)*min(aspect,1.6)+turn*.19;
  float band=latitude-.82-.33*(n-.47)-.065*(wisps-.5);
  float cloud=exp(-19.*band*band);
  float dust=exp(-105.*band*band)*smoothstep(.22,.83,.25*n+.75*wisps+grit*.14);
  float shoulder=smoothstep(.15,.97,uv.x-.27*(uv.y-.6));
  vec2 d=(uv-pole)*ratio;
  float north=exp(-dot(d,d)*3.7);
  vec3 ink=dark?vec3(.013,.022,.075):vec3(.055,.11,.274);
  vec3 rgb=ink+sky*mix(.086,.40,shoulder)*(.55+n*.75);
  rgb+=sky*cloud*(.04+.21*wisps);
  rgb+=vec3(.34,.38,.56)*dust*(.38+.62*shoulder);
  rgb+=vec3(.032,.13,.25)*north*(.61+.59*n);
  rgb+=vec3(.255,.111,.12)*smoothstep(.84,1.28,latitude)*(.55+n*.65);
  rgb+=mix(vec3(.42,.61,1.),pigment,.46)*.64*exp(-22.*abs(front))*(1.-smoothstep(.32,.54,entry));
  rgb+=grit*.012;
  color=vec4(rgb,smoothstep(-.07,.015,front));
}
`,lo=`
layout(location=0) in vec4 bearing;
layout(location=1) in vec3 properties;
uniform vec2 viewport;
uniform float focal,spread,exposure;
uniform mat3 shells[4];
uniform vec3 axis;
uniform int perLayer;
out vec3 trace;
flat out float warmth;
void main(){
  int layer=gl_InstanceID/perLayer;
  vec3 v=bearing.xyz*shells[layer];
  float u=float(gl_VertexID/2)/40.;
  float side=float(gl_VertexID%2)*2.-1.;
  float depth=properties.x;
  float seed=.5+.5*sin(properties.y*39.5+properties.z);
  float span=(.042+seed*seed*.59+.16*depth)*exposure;
  float a=-span*u;
  float c=cos(a),s=sin(a);
  vec3 ray=v*c+cross(axis,v)*s+axis*dot(axis,v)*(1.-c);
  vec3 tangent=cross(axis,ray);
  float z=ray.z-bearing.w;
  vec2 slope=tangent.xy*z-tangent.z*ray.xy;
  vec2 normal=normalize(vec2(-slope.y,slope.x)+vec2(.000001));
  float size=(.39+.36*depth*depth)*spread;
  vec2 point=ray.xy*focal+side*normal*size*3.7*z;
  gl_Position=vec4(2.*point/viewport*vec2(1.,-1.),0.,z);
  trace=vec3(side*3.7,u,(.126+.32*seed+.25*depth)*smoothstep(.08,.44,z));
  warmth=fract(properties.y*4.23);
}
`,uo=`
in vec3 trace;
flat in float warmth;
uniform vec2 frameSize;
uniform float strength;
out vec4 color;
void main(){
  vec2 uv=gl_FragCoord.xy/frameSize;
  float side=trace.x*trace.x;
  float tail=1.-smoothstep(.01,1.,trace.y);
  float aperture=frameSize.x>frameSize.y*1.02?
    .095+.905*smoothstep(.32,.77,uv.x+.25*(uv.y-.5)):
    .39+.61*smoothstep(.59,.84,uv.y);
  float sharp=exp(-1.64*side),glow=.12*exp(-.235*side);
  float amount=(sharp+glow)*strength*trace.z*tail*aperture;
  vec3 ink=mix(vec3(.44,.73,1.),vec3(.98,.89,1.),warmth);
  color=vec4(ink*amount,0.);
}
`;var{VOYAGER_KM_PER_SECOND:Bo,KM_PER_LIGHT_YEAR:No,LIGHT_YEAR_FROM:Oo,CATCH_UP_KM:Xo,COUNT_MS:Yo}=gt,Me=new Intl.NumberFormat("en-US"),Xt=(t,o,r)=>t+(o-t)*r,Re=t=>String(t).padStart(2,"0");function Yt(t,o){let r=document.createElement("span");return o&&(r.className=o),t.appendChild(r),r}function mo(t,o){if(t.childElementCount!==o.length){t.replaceChildren();for(let r of o)Yt(t,r===","?"comma":"digit")}for(let r=0;r<o.length;r++)t.children[r].textContent!==o[r]&&(t.children[r].textContent=o[r])}function ho(t){let o=t.querySelector(".sky-frame"),r=h=>o.querySelector(h),e=r(".listening"),n=r(".voyage"),a=r(".hours"),i=a.querySelectorAll("b"),s=r(".distance"),S=r(".distance b"),m=r(".plays b"),d=r(".years"),b=r(".years span"),p=r(".years sup"),F=o.querySelectorAll("h2 span"),B=a.querySelectorAll(".unit"),U=r(".flight"),P=r(".distance .unit"),q=r(".plays"),Q=r(".sample"),H=r(".numerals")||Yt(o,"numerals");H.setAttribute("aria-hidden","true"),H.replaceChildren();let tt=[],L=[],dt=[],k,Z,V=!1,D=[],at=[],W=-1,$=-1,et=-1,I=-1,N="";function x(){let h=Yt(H,"reel"),u=Yt(h),v=Yt(u,"tick"),z=Yt(v);tt.unshift({box:h,roll:u,pair:z,old:Yt(z),from:Yt(z),to:Yt(u)})}function c(h,u){let v=45378+h,z=Math.floor(v),T=Math.trunc(v*Bo);if(z===W&&T===$)return;if(z!==W){let C=Math.floor(v/210)+(v%210>=Yo/1e3?1:0);m.textContent!==Me.format(C)&&(m.textContent=Me.format(C));let l=[Re(Math.trunc(z/3600)),Re(Math.trunc(z/60)%60),Re(z%60)];l.forEach((st,Y)=>mo(i[Y],st)),a.setAttribute("aria-label",l[0]+"小时"+l[1]+"分"+l[2]+"秒");let R=l.join("");N.length!==R.length&&(V=!1),N=R}$=$<0||T<=$||T-$>Xo?T:$+1;let y=$/No;if(d.hidden=y<Oo,!d.hidden){let C=Math.floor(Math.log10(y)),l=(Math.floor(y/10**C*1e3)/1e3).toFixed(3);b.textContent!==l&&(b.textContent=l);let R=String(C).replace("-","−");p.textContent!==R&&(p.textContent=R)}let _=String($),j=Me.format($);if(mo(S,j),s.setAttribute("aria-label",j+"公里"),_.length!==tt.length){for(;tt.length<_.length;)x();at=S.querySelectorAll(".comma"),s.style.setProperty("--fit",6/_.length),V=!1}tt.forEach((C,l)=>{if(C.to.textContent!==_[l]&&(C.to.textContent=_[l]),z===W&&V)return;let R=N[l+N.length-tt.length]||"";C.from.textContent!==R&&(C.old.textContent=C.from.textContent,C.from.textContent=R,u&&W>=0&&z===W+1&&C.old.textContent&&C.pair.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],{duration:325,easing:"cubic-bezier(.19,.75,.2,1)"}))}),W=z}function w(){let h=o.getBoundingClientRect(),u=y=>{let _=y.getBoundingClientRect();return{x:_.left-h.left,y:_.top-h.top,w:_.width,h:_.height}};for(let y of[q,d,U])y.style.transform="none";let v=Array.from(a.querySelectorAll(".digit"),u),z=Array.from(S.querySelectorAll(".digit"),u),T=getComputedStyle(i[0]).fontSize;L.length=dt.length=0;for(let y of[r("h2"),a,q])L.push(u(y));for(let y of[U,s,d])dt.push(u(y));tt.forEach((y,_)=>{y.a=v[_+v.length-z.length],y.b=z[_],Object.assign(y.box.style,{width:v[0].w+"px",height:v[0].h+"px",fontSize:T})});for(let y of o.querySelectorAll(".sky-copy"))y.style.visibility="visible";V=!0,et=I=-1}function f(h,u,v=!1){h.style.visibility=u>0?"visible":"hidden",u&&(h.style.opacity=O(.07,.87,u),h.style.transform=u===1?"none":"translateY("+(v?-58:58)*(1-u)+"%) scale("+(1-.1*(1-u))+")")}function g(h,u,v,z){if(c(h,u>=.95&&v<.13),V||w(),et===u&&I===v&&(u<.383||u>=.675))return;(I<0||I>.45!=v>.45)&&(e.setAttribute("aria-hidden",v>.45),n.setAttribute("aria-hidden",v<=.45)),et=u,I=v;let y=k<=Z*1.02?.35:.255;F.forEach((C,l)=>{let R=O(.14+.028*l,.345+.028*l,v);f(C,O(y+l*.051,y+.206+l*.051,u)*(1-R),R>0)}),B.forEach((C,l)=>f(C,O(.674+.045*l,.772+.046*l,u)*(1-O(.095+.035*l,.207+.035*l,v)),v>.095)),f(q,O(.77,.94,u)*(1-O(.076,.245,v)),v>.076),f(U,O(.505,.706,v)),f(P,O(.705,.842,v));for(let C of at)f(C,O(.631,.737,v));f(d,O(.695,.873,v)),f(Q,O(.751,.983,u)),D=v>.45?dt:L;let _=Math.min(Z*.079,k*.047),j=O(.436,.675,u);tt.forEach(({box:C,roll:l,a:R,b:st},Y)=>{let ot=Y/(tt.length-1),nt=O(.383+.142*ot,.697+.142*ot,u),ut=O(.195+.173*ot,.604+.173*ot,v),lt=R||L[1],G=Xt(Xt(z[0],z[2],.08+.84*ot),lt.x,j),bt=Xt(Xt(z[1],z[3],.08+.84*ot),lt.y+Z*.14,j),J=Xt(G,Xt(lt.x,st.x,ut),nt),K=Xt(bt,Xt(lt.y,st.y,ut),nt)-Math.sin(ut*Math.PI)*_,ft=Xt(R?1:0,st.h/lt.h,ut)*nt;C.style.transform="translate3d("+J+"px,"+K+"px,0) scale("+ft+")",l.style.transform="translateY("+-50*O(.07,.93,ut)+"%)"})}function A(h,u,v){let z=v*v;for(let T of D){let y=Math.max(0,T.x-h,h-T.x-T.w),_=Math.max(0,T.y-u,u-T.y-T.h);z=Math.min(z,y*y+_*_)}return O(0,v,Math.sqrt(z))}function X(h,u){k=h,Z=u,V=!1}return{paint:g,clearance:A,resize:X}}var{count:yt,drift:ge}=gt,Vt=t=>O(0,1,t),se=(t,o,r)=>t+(o-t)*r;function po(t,o,r,e,n,a){let i=[],s=[],S=-1;return(m,d,b,p,F,B,U)=>{let P=Math.floor((t+m)/o),q=(t+m)%o/r;if(q>=1)return;if(P!==S){S=P;let et=e+.085*Math.sin(P*2.4);for(let I=0;I<3;I++)i[I]=F[I+6]-F[I]*.37*d/p+F[I+3]*(et-.5)*b/p,s[I]=F[I]*.97*d/p-F[I+3]*n*b/p}let Q=q*(1.34-.34*q),H=(et,I)=>F[et]*I[0]+F[et+1]*I[1]+F[et+2]*I[2],tt=H(6,i)+H(6,s)*Q;if(tt<.05)return;let L=(H(0,i)+H(0,s)*Q)/tt,dt=(H(3,i)+H(3,s)*Q)/tt,k=H(0,s)-L*H(6,s),Z=H(3,s)-dt*H(6,s),V=Math.max(1e-4,Math.hypot(k,Z)),D=Vt(q/.14)*Vt((1-q)/.24),at=U*(1.15+.66*D),W=Math.min(a*U,d*.22)/Math.hypot(.97*d,n*b)*D*(1.18-.36*q),$=Math.min(a*U*1.45,d*.32,p*W*V/Math.max(.05,tt-W*H(6,s)));B(d*.5+p*L,b*.5+p*dt,at,D,k/V,Z/V,$/at,2,1)}}function Go(t,o,r,e,n){let a=Math.cos(n),i=Math.sin(n),s=1-a;for(let S=0;S<36;S+=9)for(let m=S;m<S+3;m++){let d=t[m],b=t[m+3],p=t[m+6],F=s*(d*o+b*r+p*e);t[m]=d*a+(r*p-e*b)*i+o*F,t[m+3]=b*a+(e*d-o*p)*i+r*F,t[m+6]=p*a+(o*b-r*d)*i+e*F}}function qo(t,o){let r=t.createVertexArray();t.bindVertexArray(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),qt(t,4,[[0,4,0]],1);let e=new Float32Array(yt*3);for(let n=0;n<yt;n++)e[n*3]=o[4*yt+n],e[n*3+1]=o[5*yt+n],e[n*3+2]=o[6*yt+n];return t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),qt(t,3,[[1,3,0]],1),t.bindVertexArray(null),r}function Vo(t,o){let r=o(t,Jt,co),e=new Uint8Array(1024),n=5599820;for(let m=0;m<e.length;m++)n^=n<<13,n^=n>>>17,n^=n<<5,e[m]=n>>>24;function a(m,d,b){let p=t.createTexture();return t.activeTexture(t.TEXTURE0+m),t.bindTexture(t.TEXTURE_2D,p),t.texImage2D(t.TEXTURE_2D,0,t.R8,d,d,0,t.RED,t.UNSIGNED_BYTE,b),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),p}let i=a(4,1024,null),s=a(5,32,e),S=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,S),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.viewport(0,0,1024,1024),t.uniform1i(r.use().seed,5),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.deleteFramebuffer(S),t.deleteTexture(s),t.activeTexture(t.TEXTURE0)}function vo({gl:t,wasm:o,section:r,link:e,stars:n}){let a=o.sky_buffer(yt);new Float32Array(o.memory.buffer,a+144,yt*4).set(n.subarray(0,yt*4));let i=e(t,Jt,fo),s=e(t,io,so),S=e(t,lo,uo),m=qo(t,n);Vo(t,e);let d=ho(r),b=new Float32Array(64),p=new Float32Array((yt+2)*10),F=t.createVertexArray(),B=t.createBuffer();t.bindVertexArray(F),t.bindBuffer(t.ARRAY_BUFFER,B),t.bufferData(t.ARRAY_BUFFER,p.byteLength,t.DYNAMIC_DRAW),qt(t,10,[[0,4,0],[1,4,4],[2,2,8]],1),t.bindVertexArray(null);let U,P,q,Q,H,tt,L=0,dt=0,k=0,Z=0;function V(N,x){U=N,P=x,q=Math.max(U,P)*.69,Q=Math.max(1,Math.min(2.5,Math.min(U,P)/408)),H=po(.91,4.67,1.85,.38,.31,66),tt=po(3.95,6.13,2.16,1.02,.29,48),d.resize(U,P)}let D=(N,x)=>d.clearance(N,x,17*Q);function at(N,x,c,w,f,g,A,X,h){let u=D(N,x),v=X===2?D(N-.54*A*c*f,x-.54*A*c*g):1;w*=X===2?u:.065+.935*u,!(w<.035)&&(p[k++]=N,p[k++]=x,p[k++]=c,p[k++]=w,p[k++]=f,p[k++]=g,p[k++]=A,p[k++]=X,p[k++]=X===2?(.1+.9*v)*232/255:145/255*h,p[k++]=v)}let W=0,$=.68,et=0;function I(N,x,c,w,f,g,A,X){Z+=N,d.paint(Z,f,g,A);let h=O(.09,.87,g),u=U<=P*1.02,v=(u?.697:.801)-h*(u?.39:.126),z=(u?.244:.36)-h*.078,T=(v-.5)*U/q,y=(z-.5)*P/q,_=Math.hypot(T,y,1),j=O(.04,.78,f),C=c?0:Math.min(.05,N),l=Math.max(1,Math.ceil(C*240));for(let E=0;E<l;E++)et+=(5.8*5.8*(1-$)-11.6*et)*C/l,$+=et*C/l;W+=$*C;let R=1-Math.exp(-C*8);L=c?0:L+(w.x-L)*R,dt=c?0:dt+(w.y-dt)*R;let st=.23*L,Y=.18*dt,ot=Math.cos(st),nt=Math.sin(st),ut=Math.cos(Y),lt=Math.sin(Y),G=new Float32Array(o.memory.buffer,a,36+8*yt);for(let E=0;E<ge.length;E++){let rt=W*ge[E],ct=ot*Math.cos(rt)-nt*Math.sin(rt),it=nt*Math.cos(rt)+ot*Math.sin(rt);G.set([ct,0,-it,it*lt,-ut,ct*lt,-it*ut,-lt,-ct*ut],E*9)}let bt=-.57*(1-j)+h*.985+.031*W;Go(G,T/_,y/_,1/_,bt);let J=o.project(U,P,q);k=0;for(let E=36+4*yt;E<36+4*(yt+J);E+=4){let rt=G[E],ct=G[E+1],it=G[E+2],vt=n[4*yt+rt],St=Vt(Math.min(ct,U-ct,it,P-it)/(12*Q)),At=.79+.21*Math.sin(n[5*yt+rt]+n[6*yt+rt]*W),Ft=Q*(.49+.96*vt*vt)*(1+.29*(G[E+3]-1)),zt=(ct-U*.5)/q,Gt=(it-P*.5)/q,Ct=G[4]*zt-G[1]*Gt,Lt=G[7]*Gt-G[4]-zt*Ct,Ut=G[1]-G[7]*zt-Gt*Ct,mt=Math.max(1e-4,Math.hypot(Lt,Ut)),_t=vt>.82?Vt((At-.68)/.32)*Vt(mt*mt*2):0,Mt=O(.06+.145*vt,.48+.248*vt,f);if(!Mt)continue;let Kt=.5+.475*Math.sin(n[5*yt+rt]*7.3),Wt=se(A[0],A[2],Kt),ee=se(A[1],A[3],Kt),It=4*Mt*(1-Mt),Te=P*(.11+.19*vt),xo=se(Wt,ct,Mt)+It*U*(.12-.046*vt),yo=se(ee,it,Mt)-It*Te,Se=ct-Wt+(4-8*Mt)*U*(.12-.046*vt),Fe=it-ee-(4-8*Mt)*Te,ce=Math.max(.01,Math.hypot(Se,Fe)),ze=_t>.02?2+5*_t*$:0,Pe=St*At*(.46+.53*vt)*Vt(Mt*5);Mt<1?at(xo,yo,Ft*(1+.24*It),Pe,Se/ce,Fe/ce,ze+It*Math.min(36,ce*.036/Ft),1,Math.max(_t,It)):at(ct,it,Ft,Pe,Lt/mt,Ut/mt,ze,vt>.82?1:0,_t)}f>=.73&&(H(W,U,P,q,G,at,Q),tt(W,U,P,q,G,at,Q));for(let E=0;E<16;E++){let rt=7*yt+3*E,ct=n[rt],it=n[rt+1],vt=n[rt+2],St=G[6]*ct+G[7]*it+G[8]*vt;if(St<=.4){b[4*E+3]=0;continue}let At=q/St,Ft=Math.sin(W*.39+E*3),zt=Vt((St-.4)/.36)*(.91+.09*Ft);b[4*E]=U*.5+At*(G[0]*ct+G[1]*it+G[2]*vt),b[4*E+1]=P*.5+At*(G[3]*ct+G[4]*it+G[5]*vt),b[4*E+2]=1/(At*((E<2?.79:.61)+.055*Ft)),b[4*E+3]=zt*(E<2?x?75:110:x?44:62)/255}t.bindVertexArray(null),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),f<.55?(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)):t.disable(t.BLEND);let K=i.use();t.uniform2f(K.viewport,U,P),t.uniform2f(K.pole,v,z),t.uniform1i(K.dark,+x),t.uniform1i(K.grain,4),t.uniform1f(K.entry,f),t.uniform1f(K.turn,h),t.uniform1f(K.phase,W*.076),t.uniform3fv(K.pigment,X),t.uniform4fv(K.clouds,b),t.drawArrays(t.TRIANGLES,0,3),t.enable(t.BLEND);let ft=O(.32,.91,f);if(ft>0){t.blendFunc(t.ONE,t.ONE);let E=S.use();t.uniform2f(E.viewport,U,P),t.uniform2f(E.frameSize,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1f(E.focal,q),t.uniform1f(E.exposure,ft*(1.06+h*.76+.1*Math.sin(.37*W))),t.uniform1f(E.strength,ft*(x?1.08:.86)),t.uniform1f(E.spread,Math.max(1.04,Q*.735)),t.uniform3f(E.axis,T/_,y/_,1/_),t.uniform1i(E.perLayer,yt/ge.length),t.uniformMatrix3fv(E.shells,!1,G,0,36),t.bindVertexArray(m),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,82,yt)}let M=s.use();t.uniform2f(M.viewport,U,P),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.bindVertexArray(F),t.bindBuffer(t.ARRAY_BUFFER,B),t.bufferSubData(t.ARRAY_BUFFER,0,p,0,k),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,k/10),t.bindVertexArray(null),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.disable(t.BLEND)}return{paint:I,resize:V}}function Dt(t,o,r,e="div"){let n=document.createElement(e);return n.className=o,r&&(n.textContent=r),t.appendChild(n),n}function Wo(t){let o=Dt(t,"composition");o.setAttribute("aria-hidden","true");let r=Dt(o,"names"),e=Tt.map(([L,dt])=>{let k=Dt(r,"name",dt),Z=Dt(k,"",L,"small");return k.style.opacity=0,{node:k,credit:Z}}),n=Dt(o,"vista"),a=document.createTextNode(""),i=document.createTextNode("");n.append(a);let s=Dt(n,"",null,"small"),S=Dt(s,"signal",null,"span"),m=[0,1,2].map(()=>Dt(S,"",null,"i"));s.append(i);let d=Dt(o,"edge"),b=Dt(o,"edge-floor"),p,F,B,U,P=-1,q;function Q(){n.hidden=!1,F=n.offsetHeight,B=Math.max(1,n.offsetWidth),U=Math.max(1,s.offsetWidth)}function H(){r.hidden=!1,p=e[0].node.offsetHeight;for(let L of e)L.width=Math.max(L.node.offsetWidth,1),L.subtitle=Math.max(L.credit.offsetWidth,1);Q()}function tt(L,dt){let{w:k,h:Z,pos:V,portrait:D,typeIn:at,typeOut:W,parallax:$,reveal:et,leave:I}=L;if(P!==L.vista&&(P=L.vista,a.data=Tt[P][0],i.data=Tt[P][1],Q()),q!==L.artists){if(q)for(let N of q)e[N].node.style.opacity=0;q=L.artists}if(r.hidden=!L.index,L.index){let N=Z*(D?.582:.476)+$,x=Math.min(Z*.14,p*(D?1.58:1.28)),c=k*(D?.073:.092),w=k*(D?.86:.4),f=L.frame[0]-c-.046*k,g=L.frame[1]+L.frame[3]+p*.52;for(let A=0;A<L.artists.length;A++){let{node:X,credit:h,width:u,subtitle:v}=e[L.artists[A]],z=A-V,T=Math.abs(z),y=1-Et(T),_=Et((at-.17-.033*A)/.68),j=Et((W-.031*Math.abs(A-3))/.825),C=D?pt(f,w,Et((N+x*z-g)/(.58*p))):w,l=Math.min(pt(30/53,1,y),C/u),R=c-(1-_)*(c+u*.64)-j*(c+u+20),st=N+x*z+Math.sign(z)*(1-y)*Math.min(.28*x,32)-p*.5,Y=(.43+.57*y)*_*(1-j)*Et((4.3-T)*1.25);X.style.opacity=Y,!(Y<.001)&&(X.style.transform="translate3d("+R+"px,"+st+"px,0) scale("+l+")",h.style.opacity=.82*Et((y-.15)/.85),h.style.transform="scale("+Math.min(1,w/v)/l+")")}}if(n.hidden=!(et>0&&I<1),!n.hidden){let N=k*(D?.86:.83),x=Math.min(1,N/B);s.style.transform="scale("+Math.min(1,N/U)/x+")";let c=k*(D?.066:.083)+k*(.033*(1-et)+.13*I),w=Z*(D?.682:.663)+$+Z*(.15*(1-et)+.17*I)-F*.5;n.style.transform="translate3d("+c+"px,"+w+"px,0) scale("+x+")",n.style.clipPath="inset(-10% -100% "+((1-et+I)*260-160)+"% -5%)",n.style.opacity=1-I;for(let f=0;f<3;f++)m[f].style.transform="scaleY("+(.21+.79*dt[f])+")"}d.style.opacity=Nt(1-L.retreat),b.style.opacity=1-(L.collect||0)}return{body:o,resize:H,draw:tt}}async function nr(t,o,r){let e=t.querySelector(".artwork"),n=t.querySelector(".need-gl"),a=matchMedia("(prefers-reduced-motion: reduce)"),i=ro();i.catch(()=>{});let s=await Ve(o,r),S=t.querySelector(".interface-stage"),m=t.querySelector("#daily"),d=t.querySelector("#statistics"),b=d.querySelector(".render-error"),p=new Float32Array(4),F=new Float32Array(3),B,U=!1,P,q=0,Q=0,H=!1,tt=m.querySelector(".render-error"),L=m.querySelector(".journey-copy"),dt=m.querySelector(".taste-intro"),k={x:0,y:0},Z=Wo(S),V,D,at=!1,W=!1,$=!1,et=!0,I=!0,N=0,x=0,c=0,w=0,f=0,g=0,A=0,X=0,h=0,u=0,v=0;function z(l){if(g=0,!at||!$&&!W||document.hidden)return;if(et||w!==devicePixelRatio){if(N=e.clientWidth,x=e.clientHeight,!N||!x)return;c=document.querySelector("header").offsetHeight,w=devicePixelRatio,V.resize(N,x,c),Z.body.hidden=!1,Z.resize(),D?.resize(N,x,w),B?.resize(N,x),et=!1,I=!0}if(I){let M=m.getBoundingClientRect();h=Nt((M.top-x)/x+.5)-.5,u=Nt((.968-M.top/x)/.935),v=Nt(-M.top/Math.max(1,M.height-x));let E=d.getBoundingClientRect();q=Nt(1-E.top/x),Q=Nt(-E.top/Math.max(1,E.height-x)),I=!1}let R=a.matches,st=f&&!R?Math.min(.065,(l-f)*.001):0;X+=st;let Y=R?+(u>=.5):u,ot=document.documentElement.dataset.theme==="dark",nt=B?R?+(q>=.5):q:0;H!==nt>0&&(H=nt>0,d.classList.toggle("showing",H));let ut=(M,E)=>B.paint(st,ot,R,k,nt,R?+(Q>.5):Q,M,E);Y||(A+=st);let lt=D&&Y>=jt,G=nt>=.735,bt=R?v:v+1.46*v*(1-v)*(v-.47),J=!!lt&&nt===0&&(R?bt<.25:bt<.14);dt.hidden===J&&(dt.hidden=!J);let K=!!lt||G;Z.body.hidden!==K&&(Z.body.hidden=K);let ft=!1;if(G)L.style.visibility="hidden",ut(p,F),ft=!0;else{let M=R?2.02:A,E=Be(N,x-c,M,R?0:h,c);if(lt){let rt=Nt((Y-jt)/(1-jt));ft=D.paint(X,st,ot,R,k,bt,rt,je(E),nt,ut)||nt>0,m.classList.contains("ready")||m.classList.add("ready")}else Ke(E,c,Y),Z.draw(E,V.draw(E,M)),L.style.visibility==="visible"&&(L.style.visibility="hidden"),ft=!Y}W=!1,f=$&&ft&&!R?l:0,f&&T()}function T(){if(!at||!$&&!W||document.hidden){cancelAnimationFrame(g),g=f=0;return}g||(g=requestAnimationFrame(z))}async function y(l){try{let R=await i;if(V!==l)return;D=no({gl:l.gl,wasm:R,section:m,tones:s.tones,link:ye}),tt.hidden=!0,N&&D.resize(N,x,w),T()}catch(R){if(V!==l)return;console.warn("SalamPlayer daily",R),tt.hidden=!1}}async function _(){if(!V||!U||B||P)return;let l=P=V;try{let[R,st]=await Promise.all([i,ao()]);if(V!==l)return;B=vo({gl:l.gl,wasm:R,stars:st,section:d,link:ye}),N&&B.resize(N,x),b.hidden=!0,T()}catch(R){if(V!==l)return;console.warn("SalamPlayer sky",R),b.hidden=!1}finally{P===l&&(P=null)}}new IntersectionObserver(([l])=>{U=l.isIntersecting,U&&_()},{rootMargin:Math.ceil(innerHeight*2.35)+"px 0px"}).observe(d);async function j(){let l=He(e,s);if(V=l,await l.upload(s.images,()=>$),V!==l||(at=W=et=!0,n.hidden=!0,T(),y(l),_(),!s.upgrade))return;let R=await s.upgrade;!R||V!==l||R===s.images||(await l.upload(R,()=>$),V===l&&(s.images=R,s.upgrade=null,W=!0,T()))}function C(){et=!0,T()}new ResizeObserver(C).observe(e),new IntersectionObserver(([l])=>{$=l.isIntersecting,I=!0,T()}).observe(S),new MutationObserver(T).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{I=!0,$&&T()},{passive:!0}),addEventListener("resize",C),S.addEventListener("pointermove",l=>{l.pointerType==="touch"||!$||a.matches||u<jt||v>=.47&&!H||(k.x=l.clientX/N-.5,k.y=l.clientY/x-.5,T())},{passive:!0}),S.addEventListener("pointerleave",()=>{k.x=k.y=0}),document.fonts.ready.then(C),document.addEventListener("visibilitychange",T),addEventListener("pageshow",C),a.addEventListener("change",T),e.addEventListener("webglcontextlost",l=>{l.preventDefault(),at=!1,V?.dispose(),V=D=B=P=null,T()}),e.addEventListener("webglcontextrestored",()=>{j().catch(l=>{console.warn("SalamPlayer interface",l),n.hidden=!1})}),await j()}export{nr as mount};

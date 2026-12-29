function dt(t,o){if(t instanceof URL&&t.origin===location.origin){let r=t.pathname.split("/").pop();if(r.endsWith(".wasm")||r==="stars.bin")return window.salamRuntime.open(r)}return globalThis.fetch(t,o)}async function ge(){let t=await dt(new URL("colors.wasm",import.meta.url));if(!t.ok)throw Error("IColor "+t.status);let{instance:{exports:o}}=await WebAssembly.instantiate(await t.arrayBuffer()),r=document.createElement("canvas");r.width=r.height=48;let e=r.getContext("2d",{willReadFrequently:!0}),n=({sheet:i,x:c,y:U,edge:m})=>{e.drawImage(i,c,U,m,m,0,0,48,48);let u=e.getImageData(0,0,48,48).data,P=new Uint32Array(o.memory.buffer,o.pixels(),2304);for(let M=0,$=0;M<u.length;M+=4)P[$++]=4278190080|u[M]<<16|u[M+1]<<8|u[M+2];let _=o.palette(),w=new Float32Array(o.memory.buffer,_,21).slice();return{light:_e(w,!1),dark:_e(w,!0),accent:w.slice(18)}};n.bands=i=>{let c=o.sample(i);return new Float32Array(o.memory.buffer,c,3)};let a;return n.wall=(i,c,U,m,u)=>{let P=o.wall(i,c,U,m,u);if(!a||a.buffer!==o.memory.buffer||a.byteOffset!==P){let _=new Float32Array(o.memory.buffer,P,8)[6];a=new Float32Array(o.memory.buffer,P,8+_*4)}return a},n}var pt=(t,o=0,r=1)=>Math.min(r,Math.max(o,t)),gt=(t,o,r)=>t.map((e,n)=>Math.round(e+(o[n]-e)*r));function ie([t,o,r]){let e=Math.max(t,o,r),n=e-Math.min(t,o,r);return[((n?e===t?(o-r)/n:e===o?2+(r-t)/n:4+(t-o)/n:0)*60+360)%360,e?n/e:0,e/255]}function se(t,o,r){return[5,3,1].map(e=>{let n=(e+t/60)%6;return Math.round(r*(1-o*pt(Math.min(n,4-n)))*255)})}function so(t,o,r){let[e,n,a]=ie(t),i=()=>n<.18&&a>.18&&a<.82;return e>=14&&e<=42&&n>=.18&&n<=.66&&a<=.6?(e+=(22-e)*.78,n=pt(Math.max(n,.38)+.05,.26,.82),a=pt(a+(o?.16:.1),o?.64:.42,.92)):e>=34&&e<=76&&n>=.14&&n<=.62&&a>=.16&&a<=.84?(e+=e<54?(28-e)*.72:(94-e)*.62,n=pt(Math.max(n,o?.38:.3)+.04,.24,.82),a=pt(a+(o?.12:.08),o?.56:.34,.92)):i()&&(n=pt(Math.max(n,.18)+.03,0,.72)),n=pt(n,(o?[.28,.24,.2,.14]:[.24,.2,.18,.1])[r],r===3?o?.54:.48:o?.82:.76),a=pt(a,(o?[.3,.26,.22,.16]:[.46,.4,.36,.3])[r],(o?[.88,.82,.76,.6]:[.96,.92,.88,.82])[r]),i()&&(n=pt(Math.max(n,o?.22:.18)+.04),a=pt(a+(o?.04:.06))),se(e,n,a)}var co=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],fo=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function lo(t,o,r){let e=o?[27,31,38]:[243,246,250],[n,a,i,c,U,m,u]=(o?co:fo)[r],[P,_,w]=ie(gt(e,t,n));_=pt(_*a,i,c),w=pt(Math.pow(w,o?.93:.97)+U,m,u),!o&&P>=28&&P<=78&&_<.22&&(P+=10,_=pt(_+.04,i,c));let M=pt(((Math.max(...t)-Math.min(...t))/255-.04)/.1);return gt(e,se(P,_,w),M*M*(3-2*M)).map($=>$/255)}function _e(t,o){let r=[],e=[],n=[0,0,0],a=[255,255,255];for(let m=0;m<3;m++){let[u,P,_,...w]=t.slice(6*m,6*m+6);r.push(pt(u,.14,.86),pt(P,.08,.84),pt(_*(1.55-m*.05),.28-m*.02,.6-m*.02)*[1.06,1.03,1.02][m]),e.push(w)}let i=gt(gt(e[0],e[1],.35),e[2],.28),c=o?gt(gt(i,n,.44),n,.1):gt(gt(i,e[2],.2),n,.12),U=e.map((m,u)=>{let[P,_,w]=ie(m),M=se(P,pt(_*(o?[1.1,1.04,.98]:[1.18,1.1,1.04])[u]),pt(w*(o?[1.06,1.02,.98]:[1.12,1.06,1.02])[u]));return o?gt(gt(M,m,.18),n,.03):gt(gt(M,m,.2),a,.04)});return U.push(c),new Float32Array([...r,...U.flatMap((m,u)=>lo(so(m,o,u),o,u))])}var ce=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],Pt=[0,.18,.46,.72,.88,.97,1],Me=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,Re=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,Te=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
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
`,Se=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",St={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var fe=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var de=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],_t=de.concat(fe),uo=de.length;function le(t){for(let o=t.length-1;o>0;o--){let r=Math.floor(Math.random()*(o+1));[t[o],t[r]]=[t[r],t[o]]}return t}function mo(){let t=le(de.map((n,a)=>a)),o=[],r=[];fe.forEach(([,n],a)=>(n==="塞壬唱片-MSR"?o:r).push(uo+a)),le(o),le(r);let e=[];for(let n=0;n<o.length;n++)e.push(o[n],r[n],t.pop()),n%3===2&&t.length&&e.push(t.pop());return e.concat(t)}var Jt=mo(),ho=[6,4,3,1,2,5,0,7];function Xt(t,o){let r=(t<8?ho[t]:t)%o.length;return o[r]}var Qt=Jt.map((t,o)=>{let r=Jt.map((a,i)=>Jt[(5*o+i)%Jt.length]),e=r.slice(2,5),n=new Set(e.map(a=>_t[a][1]));for(let a of[r[1],r[0],...r.slice(5)]){let i=_t[a][1];if(!n.has(i)&&(n.add(i),e.length===3?e.unshift(a):e.push(a),e.length===9))break}return{songs:r,index:e}}),Lt=t=>Math.max(0,Math.min(1,t)),mt=(t,o,r)=>t+(o-t)*r;function xt(t){return t=Lt(t),t*t*(3-2*t)}var Wt=new Float64Array(ce.length);function wt(t,o,r,e=ce){let n=(t-o)/r;if(n<=0)return 0;if(n>=1)return 1;Wt.set(e);for(let a=e.length-1;a>0;a--)for(let i=0;i<a;i++)Wt[i]+=(Wt[i+1]-Wt[i])*n;return Wt[0]}var ue=13.6;function Fe(t,o,r,e,n){let a=Math.floor(r/ue),i=r-a*ue,c=t<o*1.02,{songs:U,index:m}=Qt[a%Qt.length],u=Qt[(a+1)%Qt.length].songs,P=wt(i,.54,.78),_=wt(i,2.28,.72),w=wt(i,3.8,.92),M=wt(i,7.96,.74),$=1+wt(i,5.19,.72,Pt)+wt(i,6.53,.72,Pt),X=Math.min(2,Math.floor($)-1),nt=m[X+1],H=m[X+2],B=wt(i,7.94,.81,Pt),et=wt(i,7.99,.6,Pt),R=wt(i,8.39,.72),ct=wt(i,11.26,.44,Pt),Y=wt(i,11.43,.81),j=1-wt(i,11.95,.59,Pt),K=wt(i,12.54,.85),k=B===1,J=k?6:_>0?3:6,Q=k?6:_>0?4:3,at=k?0:_>0?_:P,N=k?6:4,g=k?1-K:w,V=k?1-wt(i,11.56,1.08,Pt):wt(i,3.8,.68,Pt),x=$-Math.round($),p=Math.min(c?t*.52:t*.352,o*(c?.335:.65))*(1-.063*xt(2*Math.abs(x))),f=t*(c?.671:.728),z=o*(c?.315:.492),I=f-p*.5,T=z-p*.5-o*.016*Math.sin(2*Math.PI*$),l=Math.min(o*.68,t*.82),d=k?[.5*(t-l),.5*(o-l),l,l]:[I,T,p,p],A=[d[0]*Y,mt(-n,d[1],Y),mt(t,l,Y),mt(o+n,l,Y)],O=k?l*.055:p*.046,y=(k?i-ue:i)*Math.PI/8,b=-.144-.052*Math.sin(y+.32)+.044*e,D=o/Math.min(590,Math.max(382,360*o/t)),S=(Math.cos(y*2)*.043+Math.sin(y)*.024)*t,F=o*(.037*Math.sin(y*2+.46)+.12*e);return{w:t,h:o,scale:D,t:i,portrait:c,from:J,to:Q,progress:at,roll:b,driftX:S,driftY:F,lead:N,focus:nt,next:H,pos:$,frame:d,window:A,corner:O,retreat:V,lift:g,home:k,artists:m,vista:u[0],tracks:k?u:U,typeIn:w,typeOut:M,sky:B,gather:Y,reveal:R,leave:ct,cut:xt(($-1-X-.03)/.94),end:et,seal:j,hills:B>0&&j>0,map:w<1||Y>0,index:w>0&&M<1,landscapeX:2.3+(i-7.99)*.85,parallax:e*.065*o*(1-Y)}}var te=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,ee=`#version 300 es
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
`,ze=[te+`
out vec2 uv;
uniform vec4 box;
void main(){uv=quad(gl_VertexID);gl_Position=clip(box.xy+uv*box.zw,1.);}
`,ee+`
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
`],Pe=[te+`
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
`+Me+`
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
`+Re+`}
`,ee+`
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
`+Te+`
  result=vec4(rgb,alpha);
}
`],Le=St.COLS-1,po=Le+(St.LANES-1)*St.RELEASE_GAP+St.LIFE,ke=[te+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+Le.toFixed(1)+"-"+po.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+St.RELEASE_GAP+")/"+St.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,ee+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Ie=[te+`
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
  float ridge=`+Se+`;
  float enter=smoothstep(.0,1.,clamp(opening*1.45-layer*.09,0.,1.));
  float top=horizon+ridge+far+.046+(1.-enter)*1.12;
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(u,y);gl_Position=clip(rect.xy+point*rect.zw,1.);
}
`,ee+`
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
`];var me;function xo(t){return me??(me=yo(t).catch(o=>{throw me=null,o}))}async function yo(t){let o="catalog.webp";for(let r=0;r<2;r++)try{let e;if(t)e=await t;else{let a=new URL(o+"?sheet",import.meta.url),i=await dt(a,{cache:r?"reload":"default"});if(!i.ok)throw Error(o+" "+i.status);e=await i.blob()}let n=URL.createObjectURL(e);try{let a=new Image;return a.src=n,await a.decode(),a}finally{URL.revokeObjectURL(n)}}catch(e){if(t||r)throw Object.assign(new Error("Unable to load "+o),{cause:e,asset:o})}}function Ue(t){let o=t.naturalWidth/6;return _t.map((r,e)=>({sheet:t,x:e%6*o,y:Math.floor(e/6)*o,edge:o}))}async function De(t,o){let r=xo(t).then(Ue).catch(U=>(console.warn("SalamPlayer cover quality",U),null)),e=await ge(),n=await Promise.race([r,o]),a=n?null:r;if(!n){let U=new Image;U.src="data:image/webp;base64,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";try{await U.decode(),n=Ue(U)}catch(m){if(n=await r,!n)throw Object.assign(m,{asset:"catalog.webp"})}}let i=[],c=!1;o.then(()=>{c=!0});for(let U of n)i.push(e(U)),!c&&i.length%8===0&&await new Promise(requestAnimationFrame);return{native:e,images:n,tones:i,upgrade:a}}var Ht=3,Ce=Math.ceil(_t.length/Ht);function bo(){let t=document.createElement("canvas");t.width=640*Ht,t.height=160*Ce;let o=t.getContext("2d");o.textBaseline="alphabetic";function r(e,n,a,i){o.font=i+" "+a+'px Inter, "PingFang SC", "Segoe UI", sans-serif',o.letterSpacing=a*-.027+"px";let c=e.length;for(;c>1&&o.measureText(e.slice(0,c)+(c<e.length?"…":"")).width>599;)c--;o.fillText(e.slice(0,c)+(c<e.length?"…":""),0,n)}return _t.forEach(([e,n],a)=>{o.setTransform(1,0,0,1,a%Ht*640,Math.floor(a/Ht)*160),o.fillStyle="white",r(e,73,64,670),o.fillStyle="rgba(255,255,255,.81)",r(n,132,43,470)}),t}function Eo(){let{COLS:t,LANES:o}=St,r=new Float32Array(t*t*3),e=St.seed;for(let n=0;n<t*t;n++)e^=e<<13,e^=e>>>17,e^=e<<5,r.set([n%t,Math.floor(n/t),(e>>>1)%o],n*3);return r}function wo(t,o){let r=new Float32Array(t*o*12);for(let e=0;e<t*o;e++){let n=e%t/t,a=Math.floor(e/t)/o,i=n+1/t,c=a+1/o;r.set([n,a,n,c,i,c,n,a,i,c,i,a],12*e)}return r}function Be(t,{native:o,tones:r}){let e=t.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!e)throw Error("WebGL 2");let n=0,a=[],i=(s,p)=>(a.push(()=>p.call(e,s)),s);function c([s,p]){let f=i(e.createProgram(),e.deleteProgram);for(let[l,d]of[[e.VERTEX_SHADER,s],[e.FRAGMENT_SHADER,p]]){let A=e.createShader(l);e.shaderSource(A,d),e.compileShader(A),e.attachShader(f,A),e.deleteShader(A)}if(e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){let l=e.getAttachedShaders(f).map(d=>e.getShaderInfoLog(d)).join(" ");throw Error(e.getProgramInfoLog(f)+" "+l)}let z={};for(let l=0;l<e.getProgramParameter(f,e.ACTIVE_UNIFORMS);l++){let d=e.getActiveUniform(f,l).name;z[d.replace("[0]","")]=e.getUniformLocation(f,d)}let I=i(e.createVertexArray(),e.deleteVertexArray);function T(l,d){return e.useProgram(f),e.bindVertexArray(I),e.uniform2f(z.viewport,l,d),e.uniform1f(z.insetTop,n),z}return T}let U=c(ze),m=c(Pe),u=c(ke),P=c(Ie);function _(s,p=e.STATIC_DRAW){let f=i(e.createBuffer(),e.deleteBuffer);return e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,s,p),f}function w(s,p,f,z,I){e.enableVertexAttribArray(s),e.vertexAttribPointer(s,p,e.FLOAT,!1,f*4,z*4),e.vertexAttribDivisor(s,I?1:0)}let M=m(1,1);e.uniform1i(M.covers,0),e.uniform1i(M.labels,1),e.uniform2f(M.labelGrid,Ht,Ce);let $=wo(14,14);_($),w(0,2,2,0,!1);let X=new Float32Array(1600),nt=_(X,e.DYNAMIC_DRAW);w(1,4,8,0,!0),w(2,4,8,4,!0);let H=u(1,1);e.uniform1i(H.covers,0),_(Eo()),w(0,3,3,0,!0);function B(s,p,f){e.activeTexture(e.TEXTURE0+s);let z=i(e.createTexture(),e.deleteTexture);return e.bindTexture(p,z),e.texParameteri(p,e.TEXTURE_MIN_FILTER,f),e.texParameteri(p,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(p,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(p,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),z}let et=e.TEXTURE_2D_ARRAY,R,ct=!1;async function Y(s,p){let f=s[0].edge,z=B(0,et,e.LINEAR_MIPMAP_LINEAR);e.texStorage3D(et,1+Math.floor(Math.log2(f)),e.RGBA8,f,f,s.length);let I=document.createElement("canvas");I.width=I.height=f;let T=I.getContext("2d");for(let l=0;l<s.length;l++){if(f>48&&l&&l%6===0&&(R||!p?.())){if(e.bindTexture(et,R??null),await new Promise(requestAnimationFrame),ct||e.isContextLost())return;e.activeTexture(e.TEXTURE0),e.bindTexture(et,z)}let{sheet:d,x:A,y:O}=s[l];T.drawImage(d,A,O,f,f,0,0,f,f),e.texSubImage3D(et,0,0,0,l,f,f,1,e.RGBA,e.UNSIGNED_BYTE,I)}e.generateMipmap(et),R&&e.deleteTexture(R),R=z}B(1,e.TEXTURE_2D,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,bo()),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let j=new Float32Array(21),K=j.subarray(0,9),k=j.subarray(9),J=()=>document.documentElement.dataset.theme==="dark";function Q(s,p){let{w:f,h:z,sky:I,pos:T,focus:l,next:d,tracks:A,typeIn:O,window:y,home:b}=s,D=J()?"dark":"light",S=b?0:O,F=r[Xt(s.from,A)][D],h=r[Xt(s.to,A)][D],L=r[l][D],st=r[d][D];for(let ut=0;ut<21;ut++){let W=mt(F[ut],h[ut],s.progress);j[ut]=mt(W,mt(L[ut],st[ut],T-Math.floor(T)),S)}let v=U(f,z),q=p?s.gather*s.corner:0;p?e.uniform4fv(v.box,y):e.uniform4f(v.box,0,-n,f,z+n),e.uniform3fv(v.centers,K),e.uniform3fv(v.tones,k),e.uniform1f(v.u_dark,+J()),e.uniform1f(v.daylight,S),e.uniform1f(v.radius,q),e.uniform1f(v.sky,p?I:0),e.uniform1f(v.collect,p?0:s.collect||0);let C=n*(1-s.gather),tt=(s.portrait?.337:.411)+.034*(1-I)+s.parallax/z,rt=tt+(1-tt)*C/y[3];if(e.uniform1f(v.sunX,(s.portrait?.716:.52)+.067*Math.sin(.8*s.landscapeX)),e.uniform1f(v.horizon,rt),e.drawArrays(e.TRIANGLE_STRIP,0,4),!p)return;let lt=P(f,z);e.uniform4fv(lt.rect,y),e.uniform1f(lt.radius,q),e.uniform1f(lt.phase,s.landscapeX),e.uniform1f(lt.horizon,rt),e.uniform1f(lt.opening,s.sky),e.uniform1f(lt.segments,512),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,1026,6)}function at(s,p){let{w:f,h:z,scale:I,driftX:T,driftY:l,from:d,to:A,progress:O,lead:y}=s,b=o.wall(f/I,z/I,d,A,O),D=m(f,z);e.uniform2f(D.u_center,b[0],b[1]),e.uniform2f(D.u_radius,b[2],b[3]),e.uniform2f(D.u_pan,b[4],b[5]),e.uniform1f(D.u_zoom,1),e.uniform1f(D.unit,I),e.uniform1f(D.roll,s.roll),e.uniform1f(D.depart,s.retreat),e.uniform1f(D.raised,s.lift),e.uniform1f(D.radius,s.corner),e.uniform2f(D.drift,T,l),e.uniform4fv(D.target,s.frame),e.uniform1f(D.u_dark,+J()),e.uniform3fv(D.bands,p);let S=0;function F(h){let L=8+4*h,st=b[L],v=b[L+1],q=b[L+2],C=b[L+3];if(h!==y&&(Math.abs(st+.5*q+b[4])>f/I*.91+C*.5+70||Math.abs(v+.5*C+b[5])>z/I*.89+q*.5+75))return;let tt=8*S++;X[tt]=st,X[tt+1]=v,X[tt+2]=q,X[tt+3]=C,X[tt+4]=Xt(h,s.tracks),X[tt+5]=+(h===y),X[tt+6]=+(h===d)*(1-O)+ +(h===A)*O}for(let h=0;h<b[6];h++)h!==y&&F(h);F(y),e.bindBuffer(e.ARRAY_BUFFER,nt),e.bufferSubData(e.ARRAY_BUFFER,0,X,0,S*8),e.drawArraysInstanced(e.TRIANGLES,0,$.length/2,S)}function N(s,p,f=0){if(f>=1)return;let z=u(s.w,s.h);e.uniform1f(z.scan,f===0?-1:f),e.uniform1f(z.index,p),e.uniform4fv(z.rect,s.frame),e.uniform1f(z.radius,s.corner),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,f>0?St.COLS**2:1)}function g(s,p){e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND);let f=o.bands(p%144),z=s.gather>0;return(!s.hills||z)&&Q(s,!1),s.map&&at(s,f),s.hills&&Q(s,!0),!s.home&&s.typeIn===1&&s.end<1&&(s.cut>0&&N(s,s.next),N(s,s.focus,Math.max(s.end,s.cut))),z&&s.seal<1&&(s.seal>0||s.hills)&&N(s,s.vista,s.seal),f}function V(s,p,f){n=f;let z=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(s*p)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(s,p));t.width=Math.max(1,Math.round(s*z)),t.height=Math.max(1,Math.round(p*z)),e.viewport(0,0,t.width,t.height)}function x(){ct=!0,a.splice(0).reverse().forEach(s=>s())}return{gl:e,draw:g,resize:V,upload:Y,dispose:x}}var qt=.38;function Ne(t){return t.hills?t.vista:!t.home&&t.lift===1?t.cut>.5?t.next:t.focus:Xt(t.lift?t.lead:t.progress>.5?t.to:t.from,t.tracks)}function he(t,o){let r=Math.min(t*.56,o*.45);return{x:t*.5,y:o*.505,side:r}}function Oe(t,o,r){if(r<=0)return;let e=Math.min(1,r/qt),n=1-(1-e)**2.35,{x:a,y:i,side:c}=he(t.w,t.h+o),U=[a-c*.5,i-c*.5-o,c,c];if(!t.lift&&!t.hills&&(t.lead=t.progress>.5?t.to:t.from),t.frame=t.frame.map((m,u)=>mt(m,U[u],n)),t.corner=mt(t.corner,c*.105,n),t.retreat=mt(t.retreat,1,xt(e*1.38)),t.lift=mt(t.lift,1,n),t.typeOut=mt(t.typeOut,1,xt(e*1.56)),t.leave=mt(t.leave,1,xt(e*1.78)),t.collect=xt(e),t.hills){let m=1-(1-Math.min(1,e*1.23))**2;t.window=t.window.map((u,P)=>mt(u,U[P],m)),t.gather=mt(t.gather,1,m),t.sky=mt(t.sky,1,xt(e*2.5)),t.end=mt(t.end,1,xt(e*2.8)),t.seal*=1-xt((e-.26)/.73)}else!t.home&&t.typeIn===1&&(t.cut=mt(t.cut,t.cut>.5?1:0,xt(e*1.95)))}function pe(t,o,r){let e=t.createProgram();for(let[a,i]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let c=t.createShader(a);t.shaderSource(c,`#version 300 es
precision highp float;
`+i),t.compileShader(c),t.attachShader(e,c),t.deleteShader(c)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getAttachedShaders(e).map(a=>t.getShaderInfoLog(a)).join(`
`)+t.getProgramInfoLog(e));let n={};for(let a=0;a<t.getProgramParameter(e,t.ACTIVE_UNIFORMS);a++){let{name:i}=t.getActiveUniform(e,a);n[i.replace(/\[0\]$/,"")]=t.getUniformLocation(e,i)}return{use(){return t.useProgram(e),n}}}var Vt=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;function jt(t,o,r,e=0){for(let[n,a,i]of r)t.vertexAttribPointer(n,a,t.FLOAT,!1,o*4,i*4),t.enableVertexAttribArray(n),t.vertexAttribDivisor(n,e)}var Xe=`float archiveAccent(vec3 n){
 if(n.z<.92)return 0.;
 vec2 point=vec2(.6+local.x,.6-local.y);
 vec2 aa=max(fwidth(point),vec2(.00001));
 float left=smoothstep(.03-aa.x*.5,.03+aa.x*.5,point.x);
 vec2 rightBottom=vec2(1.)-smoothstep(-aa*.5,aa*.5,point-vec2(.075,.09));
 return left*rightBottom.x*rightBottom.y;
}
`;var ve=`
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
`,qe=ve+`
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
`,xe=ve+`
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
}`,Ge=`
in vec3 local;
flat in vec3 info;
float roundedCut(){
  float dock=info.z;
  float radius=mix(.105,.0,dock);
  vec2 halfSize=vec2(.5)+dock*vec2(.1,1./6.);
  vec2 corner=abs(local.xy+vec2(0.,dock/15.))-halfSize+radius;
  return length(max(corner,0.))-radius;
}
`,Ye=Ge+`
void main(){if(info.z<1. && roundedCut()>.0)discard;}`,We=ve+`
uniform sampler2DArray atlas;
uniform highp sampler2DShadow shadow;
${Ge}
in vec3 norm,shade,world;
in vec2 screen;
uniform vec3 activeTone;
uniform float night;
${Xe}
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
}`;var At={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5};var Kt=Math.PI/180,yt=(t,o,r)=>t+(o-t)*r;function G(t,o,r){let e=Math.max(0,Math.min(1,(r-t)/(o-t)));return e*e*(3-2*e)}var Zt=new Map([[0,0]]);for(let t=1;t<=16;t++){let o=(2*t-1)**2;Zt.set(o+3*t-1,t),Zt.set(o+7*t-1,-t)}function He(t){let o=new Float32Array(Zt.size*20),r=0;for(let e=0;e<t.length;e+=20)Zt.has(t[e+19])&&(o.set(t.subarray(e,e+20),r),r+=20);return r===o.length?o:null}function Ao(t,o,r,e,n,a,i,c,U){let m=Math.cos(i),u=Math.sin(i),P=Math.cos(c),_=Math.sin(c),w=Math.cos(U),M=Math.sin(U);t[o]=(m*w+u*_*M)*a,t[o+1]=(m*M-u*_*w)*a,t[o+2]=u*P*a,t[o+4]=M*P*a,t[o+5]=-w*P*a,t[o+6]=-_*a,t[o+8]=(u*w-m*_*M)*a,t[o+9]=(u*M+m*_*w)*a,t[o+10]=-m*P*a,t[o+12]=r,t[o+13]=e,t[o+14]=n}function Ve(t,o,r,e){let{p:n,spread:a,w:i,h:c,focusX:U,focusY:m,zoom:u,tall:P,px:_,py:w,night:M,ridge:$}=r,X=he(i,c),nt=P?6:1,H=Math.min(i/1.75,c/3.5),B=P?5:7,et=Kt*yt(-10,7,G(.11,.58,n)),R=Math.max(i/(P?3.05:4.57),c/(P?5.45:2.94)),ct=yt(-.63,.46,G(.15,.52,n)),Y=R+Math.max(7,R*.052),j=Math.max(i*1.05,R*3.7),K=G(.425,.535,n),k=G(.492,.667,n),J=Kt*At.yaw,Q=Kt*At.pitch,at=Math.tan(J)/Math.cos(Q),N=Math.tan(Q),g=0,V=-1/0;for(let x=0;x<o*20;x+=20){let s=Zt.get(t[x+19]),p=t[x+12],f=t[x+13],z=t[x+14];if(s===void 0||n>=.745){if(n<=.455)continue;let I=(p-i*.5)/H,T=(f-c*.5)/H;if(Math.abs(I)>i/(H*u)*.74+1.24||Math.abs(z)>H*7.5||Math.abs(T)>c/(H*u)*.74+1.24)continue;if(n<.737){let l=.53+.024*Math.sin(I*.85)+.036*Math.min(1,Math.abs(z)/H/4),A=(1-G(l,.732,n))*(c*1.7/u+H*1.45);t[x+13]+=A,t[x+14]+=A*N}if(M>0){let l=t[x+17],d=.034+.043*Math.max(0,Math.min(1,.5-I*.46))+.179*l,O=G(d,d+.395,M)*(c*(1-m)/u+.97*H-(f-c*.5));t[x+13]+=O,t[x+14]+=O*N;let y=l*5-I*I-T*T;if(y>V){V=y;for(let b=0;b<2;b++){let D=b?.589:-.589;$[2*b]=i*U+u*(p-i*.5+D*t[x]+.6*t[x+4]),$[2*b+1]=c*m+u*(t[x+13]-c*.5+D*t[x+1]+.6*t[x+5])}}}t[x+19]=1}else{let I=Math.round(s/B),T=s-B*I,l=.013*Math.abs(I)+.009*Math.abs(T),d=G(.012+l,.339+l,n),A=G(.444+l,.687+l*.73,n),O=G(.461+l,.698+l*.61,n),y=s===0?nt:s===nt?0:s,b=Math.round(y/B),D=y-B*b,S=Math.sign(P?b:D)||1,F=s===0,h,L,st,v,q,C;if(P){C=D,q=Math.min(i*.458,c*.234);let Yt=q*At.gap/At.size;st=Kt*(-7+S*3+C*At.tilt),h=i*.5+C*Yt+S*i*.035+_*12,L=c*.51+S*(Math.min(c*.196,i*.31)+q*.52+(Math.abs(b)-1)*q*1.14)-C*Yt*.125+w*14,b||(L=c*(D<0?-.53:1.53)),v=-(C+3)*.083*q}else{C=(2-Math.abs(D))*-S,q=Math.min(.195*i,c*.345);let Yt=q*At.gap/At.size;st=Kt*(-6+b*2+C*At.tilt),h=i*(.5+S*.483)+C*Yt+b*q*.14+_*18,L=c*.519+b*q*1.19-C*Yt*.084-S*.035*c+w*15,D||(h=i*.5,L=c*(b<0?-.53:1.53)),v=-(C+2.1)*q*.097}F&&(v=-.72*q,P?h-=i*.105:h+=i*.009);let tt=F?0:.135-.012*Math.abs(C)+.012*Math.abs(b),rt=G(tt,.88+tt*.68,a),lt=4*rt*(1-rt)*X.side;h=yt(X.x,h,rt)+(P?S*lt*.11:0),L=yt(X.y,L,rt)-(P?0:S*lt*.145),st=st*rt+S*lt/X.side*.135,q=yt(X.side*(F?1:.72),q,rt);let W=(T+ct+Math.sin(I*2.45)*.21)*Y/j,Z=Math.asinh(W)*j,it=(I+.047*Math.sin(1.63*T))*Y,E=Math.cos(et),ot=Math.sin(et),ft=i*.5+Z*E-it*ot+_*20,bt=c*.516+Z*ot+it*E+w*16,Et=(-.07+.46*W*W-.17*Math.exp(-2*(T*T+I*I)))*R,Rt=.991+.045*Math.exp(-1.4*(I*I+T*T)),Tt=At.lift*R*4*d*(1-d),vt=yt(h,ft,d),Ct=yt(L,bt,d)-Tt,Nt=yt(q,R*Rt,d),re=(p-i*.5)*u+i*U,Ot=(f-c*.5)*u+c*m;vt=yt(vt,re,A),Ct=yt(Ct,Ot,O)-Math.sin(Math.PI*O)*c*.104,Nt=yt(Nt,H*u,A);let Dt=yt(yt(-S*.085*rt,Math.atan(W)*.87,d)*(1-K),J,k),Bt=yt(yt((P?S*.095:-.042)*rt,.058*I,d)*(1-K),Q,k),ht=yt(st,et,d)*(1-K),Ft=(vt-i*U)/u,Gt=(Ct-c*m)/u,Ae=z-(p-i*.5)*at-(f-c*.5)*N,ae=Ft*Math.tan(Dt)/Math.cos(Bt)+Gt*Math.tan(Bt),io=yt(yt(v,Et,d)/u,ae+Ae*(.36+.64*k),K);Ao(t,x,Ft+i*.5,Gt+c*.5,io,Nt/u,Dt,Bt,ht),t[x+19]=G(.44+l,.675+l*.8,n)}t[x+16]=e[t[x+16]],g!==x&&t.copyWithin(g,x,x+20),g+=20}return g}var kt=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],ye=new Date,_o=Math.floor(Date.UTC(ye.getFullYear(),ye.getMonth(),ye.getDate())/864e5);for(let t of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let o=t[0],r=t[_o%t.length];[kt[o],kt[r]]=[kt[r],kt[o]]}function go(t){let o=t.querySelector(".song-slot p"),r=t.querySelector(".artist-slot p");function e(){for(let a of[o,r])a.style.fontSize="",a.scrollWidth>a.clientWidth&&(a.style.fontSize=parseFloat(getComputedStyle(a).fontSize)*a.clientWidth/a.scrollWidth*.99+"px")}function n(a,i){let[c,U]=_t[a];for(let[m,u]of[o,r].entries()){let P=m?U:c;if(u.textContent!==P){for(let _ of u.getAnimations())_.cancel();u.textContent=P,i&&u.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*m,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}e()}return{write:n,fit:e}}function Mo(t){t.activeTexture(t.TEXTURE3);let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,1536,1536);for(let n of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,n,t.CLAMP_TO_EDGE);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL);let e=t.createFramebuffer();if(t.bindFramebuffer(t.FRAMEBUFFER,e),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return t.bindFramebuffer(t.FRAMEBUFFER,null),{size:1536,fbo:e}}function je({gl:t,wasm:o,section:r,tones:e,link:n}){let a=kt.slice(),i=go(r),c=-1;function U(W){if(c!==W){c=W;for(let Z=0;Z<kt.length;Z++)a[Z]=kt[Z];a[kt.indexOf(W)]=kt[0],a[0]=W}}let m=n(t,Vt,qe),u=n(t,xe,Ye),P=n(t,xe,We),_=Mo(t);t.activeTexture(t.TEXTURE0);let w=o.start(_t.length),M=t.createVertexArray();t.bindVertexArray(M),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(o.memory.buffer,o.vertices(),w*6),t.STATIC_DRAW),jt(t,6,[[0,3,0],[1,3,3]]);let $=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,$),jt(t,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let X=t.createTexture(),nt=r.querySelector("h2"),H=r.querySelector(".taste-intro"),B=Array.from(H.children),et=Array.from(r.querySelectorAll(".taste-notes p")),R=et.map(W=>Array.from(W.children)),ct=r.querySelector(".journey-copy"),Y=Array.from(r.querySelectorAll(".selection>div")),j=20,K=new Float32Array(4),k,J,Q,at,N,g,V=!0,x=0,s=0,p,f=0,z=0,I,T,l,d=0,A=0,O=0,y=0,b=-1,D=-1,S=-1,F=new Float32Array(3),h=0,L=0,st=null,v=null,q=new Float32Array(a.length*20),C=new Float32Array(3);function tt(W,Z,it){k=W,J=Z,g=W<=Z*1.02,Q=g?.53:.69,at=g?.652:.494;let E=Math.min(k/1.75,J/3.5);N=Math.min(g?W*.82:W*.44,g?Z*.373:Z*.51)/E,p=E,v=null;let ot=document.createElement("canvas"),ft=Math.min(W*(g?.186:.113),Z*(g?.14:.218));l=g?.462:.445,H.style.top=Math.round(l*Z+ft*.645+.017*Z)+"px";let bt=H.hidden;H.hidden=!1,H.style.fontSize="";let Et=H.clientWidth,Rt=Math.max(...B.map(Ct=>Ct.getBoundingClientRect().width));Et>0&&Rt>Et&&(H.style.fontSize=parseFloat(getComputedStyle(H).fontSize)*Et/Rt*.99+"px"),H.hidden=bt,I=4.23*ft,T=1.33*ft;let Tt=Math.min(3,it*1.2,3072/I);ot.width=Math.ceil(I*Tt),ot.height=Math.ceil(T*Tt);let vt=ot.getContext("2d");vt.scale(Tt,Tt),vt.font="900 "+ft+"px "+getComputedStyle(nt).fontFamily,vt.textAlign="center",vt.textBaseline="middle",vt.lineJoin="round",vt.lineWidth=.023*ft,vt.fillText(nt.textContent,I*.5,T*.535),vt.strokeText(nt.textContent,I*.5,T*.535),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,X),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,ot),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.generateMipmap(t.TEXTURE_2D),t.activeTexture(t.TEXTURE0),V||o.command(14,0,0,0),i.fit()}function rt(W,Z,it=!1){let E=W.use();if(E.viewport&&t.uniform2f(E.viewport,k,J),E.zoom&&t.uniform1f(E.zoom,N),E.focus&&t.uniform2f(E.focus,Q,at),E.dark&&t.uniform1f(E.dark,+Z),E.tall&&t.uniform1f(E.tall,+g),E.tint&&t.uniform3fv(E.tint,C),E.progress&&t.uniform1f(E.progress,f),E.night&&t.uniform1f(E.night,s),E.spread&&t.uniform1f(E.spread,z),E.feature&&t.uniform1f(E.feature,c),E.unit&&t.uniform1f(E.unit,p),E.activeTone&&t.uniform3fv(E.activeTone,F),E.letters){let ot=G(.01,.28,f),ft=G(.37,.91,z)*(1-ot);t.uniform1i(E.letters,2),t.uniform1i(E.atlas,0),t.uniform4f(E.titlePose,.5,l+.037*ot,ft*I,ft*T),t.uniform2f(E.drift,.041*Math.sin(O*.36)+.038*d,.075*Math.sin(O*.48)+.046*A)}E.shadowPass&&t.uniform1i(E.shadowPass,+it),E.shadow&&(t.uniform1i(E.shadow,3),t.uniform1i(E.atlas,0))}function lt(W,Z){let it=G(.77,.985,z),E=Math.min(.14,f);(it!==D||E!==b)&&(B.forEach((ft,bt)=>{let Et=G(.034+.01*bt,.121+.011*bt,f);ft.style.opacity=.86*it*(1-Et),ft.style.transform="translateY("+((1-it)*(76+bt*20)-Et*68)+"%)"}),D=it,b=E);let ot=Z?+(W>=.84):G(.826,.883,W);ot!==S&&(et.forEach((ft,bt)=>{(S<0||S>=.5!=ot>=.5)&&ft.setAttribute("aria-hidden",bt===0?ot>=.5:ot<.5),R[bt].forEach((Et,Rt)=>{let Tt=G(.105*Rt,.895+.105*Rt,ot),vt=bt?1-Tt:-Tt;Et.style.transform="translateY("+vt*112+"%)",Et.style.opacity=.83*(1-G(.02,.53,Math.abs(vt)))})}),S=ot)}function ut(W,Z,it,E,ot,ft,bt,Et,Rt,Tt){if(s=Rt,t.disable(t.BLEND),z=bt,Et!==c&&(U(Et),i.write(a[h],!1)),f=E?ft<.25?0:ft<.63?.4:1:ft,lt(ft,E),ct.style.visibility=f>.606&&s<.216?"visible":"hidden",Y.forEach((ht,Ft)=>{let Gt=ht.classList.contains("taste-notes")?G(.641,.718,f):G(.606+.017*Ft,.705+.018*Ft,f),ae=-G(.012*Ft,.163+.013*Ft,s)*k*(g?1.01:.57);ht.style.transform="translate3d("+ae+"px,"+(s*J+(1-Gt)*22)+"px,0) scale("+Gt+")"}),f<.47&&!E){O+=Z;let ht=1-Math.exp(-Z*7);d+=(ot.x-d)*ht,A+=(ot.y-A)*ht}if(V)for(let ht=0;ht<15;ht++)o.update(.084,k,J);it!==st&&(st=it,o.command(31,it?0:1,0,0),y=W+.54);let vt=E||f<.791?0:f<.856?4:f<.922?8:12;vt!==x&&(x=vt,o.command(2,x,1,0),o.command(14,0,0,0),L=W,y=W+1.74),h!==x&&(W-L>.105||f<.6||E)&&(h=x,i.write(a[x],!E&&f>.61));let Ct=a[h],Nt=e[Ct],re=Nt[it?"dark":"light"];for(let ht=0;ht<3;ht++){let Ft=V||E?1:1-Math.exp(-Z*7);C[ht]+=(re[9+ht]-C[ht])*Ft,F[ht]+=(Nt.accent[ht]/255-F[ht])*Ft}V=!1;let Ot,Dt;(!v||f>.45||W<y)&&(Ot=o.update(E?0:Z,k,J),Dt=new Float32Array(o.memory.buffer,o.instances(),Ot*j),!v&&x===0&&(v=He(Dt))),f<=.45&&v&&(q.set(v),Dt=q,Ot=v.length/j);let Bt=Ve(Dt,Ot,{p:f,spread:z,w:k,h:J,focusX:Q,focusY:at,zoom:N,tall:g,night:s,ridge:K,px:d+.43*Math.sin(O*.37),py:A+.42*Math.cos(O*.51)},a);return t.bindVertexArray(M),t.bindBuffer(t.ARRAY_BUFFER,$),t.bufferData(t.ARRAY_BUFFER,Dt,t.DYNAMIC_DRAW,0,Bt),t.bindFramebuffer(t.FRAMEBUFFER,_.fbo),t.viewport(0,0,_.size,_.size),t.enable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.clear(t.DEPTH_BUFFER_BIT),rt(u,it,!0),t.drawArraysInstanced(t.TRIANGLES,0,w,Bt/j),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.disable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),t.bindVertexArray(null),rt(m,it),t.drawArrays(t.TRIANGLES,0,3),s>0&&Tt(K,F),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),t.bindVertexArray(M),rt(P,it),t.drawArraysInstanced(t.TRIANGLES,0,w,Bt/j),z>.3&&f<.47||W<y}return{resize:tt,paint:ut}}var be;function Ke(){return be??(be=Ro().catch(t=>{throw be=null,t}))}async function Ro(){let t=await dt(new URL("journey.wasm",import.meta.url));if(!t.ok)throw Error("journey.wasm "+t.status);let{instance:o}=await WebAssembly.instantiate(await t.arrayBuffer());return o.exports}var Ee;function Ze(){return Ee??(Ee=dt(new URL("stars.bin",import.meta.url)).then(async t=>{if(!t.ok)throw Error("stars "+t.status);return new Float32Array(await t.arrayBuffer())}).catch(t=>{throw Ee=null,t}))}var $e=`
layout(location=0) in vec4 point;
layout(location=1) in vec4 tail;
uniform vec2 viewport;
out vec2 shape;
flat out vec3 params;
void main(){
  vec2 dir=tail.xy;
  vec2 q=vec2(gl_VertexID%2,gl_VertexID/2);
  float reach=tail.z>0.?3.:1.75;
  shape=vec2(mix(-max(tail.z,reach),reach,q.x),mix(-reach,reach,q.y));
  vec2 p=point.xy+point.z*(shape.x*dir+shape.y*vec2(-dir.y,dir.x));
  params=vec3(point.w,tail.zw);
  gl_Position=vec4(p/viewport*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,Je=`
in vec2 shape;
flat in vec3 params;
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
  float aa=max(.001,fwidth(d)*.5);
  vec4 result=vec4(0.);
  // Invert the quadratic Bezier x(t) of ListeningTimeCard.taper.
  if(extent>.0&&shape.x<=0.&&shape.x>=-extent){
    float t=1.+shape.x/extent;
    float u=(1.24-sqrt(max(0.,1.5376-.96*t)))/.48;
    float halfWidth=.7*u+.15*u*u;
    float edge=1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(shape.y));
    vec4 hue=gradient(t);
    result=over(result,hue.rgb,hue.a*edge*alpha*(.1+.9*params.z)*232./255.);
  }
  color=over(result,vec3(1.),alpha*(1.-smoothstep(1.-aa,1.+aa,d)));
}`,Qe=`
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
`,to=`
in vec2 uv;
uniform vec2 viewport;
uniform vec4 clouds[16];
uniform vec3 pigment;
uniform sampler2D grain;
uniform float entry,turn,phase;
uniform bool dark;
out vec4 color;
float haze(vec2 p){return texture(grain,p/32.).r;}
void main(){
  float aspect=viewport.x/viewport.y;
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
  vec3 ink=dark?vec3(.013,.022,.075):vec3(.055,.11,.274);
  vec3 rgb=ink+sky*mix(.086,.40,shoulder)*(.55+n*.75);
  rgb+=sky*cloud*(.04+.21*wisps);
  rgb+=vec3(.34,.38,.56)*dust*(.38+.62*shoulder);
  rgb+=vec3(.255,.111,.12)*smoothstep(.84,1.28,latitude)*(.55+n*.65);
  rgb+=mix(vec3(.42,.61,1.),pigment,.46)*.64*exp(-22.*abs(front))*(1.-smoothstep(.32,.54,entry));
  rgb+=grit*.012;
  color=vec4(rgb,smoothstep(-.07,.015,front));
}
`;var{VOYAGER_KM_PER_SECOND:To,KM_PER_LIGHT_YEAR:So,LIGHT_YEAR_FROM:Fo,CATCH_UP_KM:zo}=At,Po=new Intl.NumberFormat("en-US"),It=(t,o,r)=>t+(o-t)*r,we=t=>String(t).padStart(2,"0");function Ut(t,o){let r=document.createElement("span");return o&&(r.className=o),t.appendChild(r),r}function eo(t,o){if(t.childElementCount!==o.length){t.replaceChildren();for(let r of o)Ut(t,r===","?"comma":"digit")}for(let r=0;r<o.length;r++)t.children[r].textContent!==o[r]&&(t.children[r].textContent=o[r])}function oo(t){let o=t.querySelector(".sky-frame"),r=T=>o.querySelector(T),e=r(".listening"),n=r(".voyage"),a=r(".hours"),i=a.querySelectorAll("b"),c=r(".distance"),U=r(".distance b"),m=r(".years"),u=r(".years span"),P=r(".years sup"),_=o.querySelectorAll("h2 span"),w=a.querySelectorAll(".unit"),M=r(".flight"),$=r(".distance .unit"),X=r(".sample"),nt=r(".listening-note"),H=r(".numerals")||Ut(o,"numerals");H.setAttribute("aria-hidden","true"),H.replaceChildren();let B=[],et=[],R=[],ct,Y,j=!1,K=[],k=[],J=-1,Q=-1,at=-1,N=-1,g="";function V(){let T=Ut(H,"reel"),l=Ut(T),d=Ut(l,"tick"),A=Ut(d);B.unshift({box:T,roll:l,pair:A,old:Ut(A),from:Ut(A),to:Ut(l)})}function x(T,l){let d=45378+T,A=Math.floor(d),O=Math.trunc(d*To);if(A===J&&O===Q)return;if(A!==J){let S=[we(Math.trunc(A/3600)),we(Math.trunc(A/60)%60),we(A%60)];S.forEach((h,L)=>eo(i[L],h)),a.setAttribute("aria-label",S[0]+"小时"+S[1]+"分"+S[2]+"秒");let F=S.join("");g.length!==F.length&&(j=!1),g=F}Q=Q<0||O<=Q||O-Q>zo?O:Q+1;let y=Q/So;if(m.hidden=y<Fo,!m.hidden){let S=Math.floor(Math.log10(y)),F=(Math.floor(y/10**S*1e3)/1e3).toFixed(3);u.textContent!==F&&(u.textContent=F);let h=String(S).replace("-","−");P.textContent!==h&&(P.textContent=h)}let b=String(Q),D=Po.format(Q);if(eo(U,D),c.setAttribute("aria-label",D+"公里"),b.length!==B.length){for(;B.length<b.length;)V();k=U.querySelectorAll(".comma"),c.style.setProperty("--fit",6/b.length),j=!1}B.forEach((S,F)=>{if(S.to.textContent!==b[F]&&(S.to.textContent=b[F]),A===J&&j)return;let h=g[F+g.length-B.length]||"";S.from.textContent!==h&&(S.old.textContent=S.from.textContent,S.from.textContent=h,l&&J>=0&&A===J+1&&S.old.textContent&&S.pair.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],{duration:325,easing:"cubic-bezier(.19,.75,.2,1)"}))}),J=A}function s(){let T=o.getBoundingClientRect(),l=y=>{let b=y.getBoundingClientRect();return{x:b.left-T.left,y:b.top-T.top,w:b.width,h:b.height}};for(let y of[nt,m,M])y.style.transform="none";let d=Array.from(a.querySelectorAll(".digit"),l),A=Array.from(U.querySelectorAll(".digit"),l),O=getComputedStyle(i[0]).fontSize;et.length=R.length=0;for(let y of[r("h2"),a,nt])et.push(l(y));for(let y of[M,c,m])R.push(l(y));B.forEach((y,b)=>{y.a=d[b+d.length-A.length],y.b=A[b],Object.assign(y.box.style,{width:d[0].w+"px",height:d[0].h+"px",fontSize:O})});for(let y of o.querySelectorAll(".sky-copy"))y.style.visibility="visible";j=!0,at=N=-1}function p(T,l,d=!1){T.style.visibility=l>0?"visible":"hidden",l&&(T.style.opacity=G(.07,.87,l),T.style.transform=l===1?"none":"translateY("+(d?-58:58)*(1-l)+"%) scale("+(1-.1*(1-l))+")")}function f(T,l,d,A){if(x(T,l>=.95&&d<.13),j||s(),at===l&&N===d&&(l<.383||l>=.675))return;(N<0||N>.45!=d>.45)&&(e.setAttribute("aria-hidden",d>.45),n.setAttribute("aria-hidden",d<=.45)),at=l,N=d;let y=ct<=Y*1.02?.35:.255;_.forEach((S,F)=>{let h=G(.14+.028*F,.345+.028*F,d);p(S,G(y+F*.051,y+.206+F*.051,l)*(1-h),h>0)}),w.forEach((S,F)=>p(S,G(.674+.045*F,.772+.046*F,l)*(1-G(.095+.035*F,.207+.035*F,d)),d>.095)),p(nt,G(.77,.94,l)*(1-G(.076,.245,d)),d>.076),p(M,G(.505,.706,d)),p($,G(.705,.842,d));for(let S of k)p(S,G(.631,.737,d));p(m,G(.695,.873,d)),p(X,G(.751,.983,l)),K=d>.45?R:et;let b=Math.min(Y*.079,ct*.047),D=G(.436,.675,l);B.forEach(({box:S,roll:F,a:h,b:L},st)=>{let v=st/(B.length-1),q=G(.383+.142*v,.697+.142*v,l),C=G(.195+.173*v,.604+.173*v,d),tt=h||et[1],rt=It(It(A[0],A[2],.08+.84*v),tt.x,D),lt=It(It(A[1],A[3],.08+.84*v),tt.y+Y*.14,D),ut=It(rt,It(tt.x,L.x,C),q),W=It(lt,It(tt.y,L.y,C),q)-Math.sin(C*Math.PI)*b,Z=It(h?1:0,L.h/tt.h,C)*q;S.style.transform="translate3d("+ut+"px,"+W+"px,0) scale("+Z+")",F.style.transform="translateY("+-50*G(.07,.93,C)+"%)"})}function z(T,l,d){let A=d*d;for(let O of K){let y=Math.max(0,O.x-T,T-O.x-O.w),b=Math.max(0,O.y-l,l-O.y-O.h);A=Math.min(A,y*y+b*b)}return G(0,d,Math.sqrt(A))}function I(T,l){ct=T,Y=l,j=!1}return{paint:f,clearance:z,resize:I}}var{count:Mt,drift:no}=At,$t=t=>G(0,1,t),ne=(t,o,r)=>t+(o-t)*r;function ro(t,o,r,e,n,a){let i=[],c=[],U=-1;return(m,u,P,_,w,M,$)=>{let X=Math.floor((t+m)/o),nt=(t+m)%o/r;if(nt>=1)return;if(X!==U){U=X;let N=e+.085*Math.sin(X*2.4);for(let g=0;g<3;g++)i[g]=w[g+6]-w[g]*.37*u/_+w[g+3]*(N-.5)*P/_,c[g]=w[g]*.97*u/_-w[g+3]*n*P/_}let H=nt*(1.34-.34*nt),B=(N,g)=>w[N]*g[0]+w[N+1]*g[1]+w[N+2]*g[2],et=B(6,i)+B(6,c)*H;if(et<.05)return;let R=(B(0,i)+B(0,c)*H)/et,ct=(B(3,i)+B(3,c)*H)/et,Y=B(0,c)-R*B(6,c),j=B(3,c)-ct*B(6,c),K=Math.max(1e-4,Math.hypot(Y,j)),k=$t(nt/.14)*$t((1-nt)/.24),J=$*(1.15+.66*k),Q=Math.min(a*$,u*.22)/Math.hypot(.97*u,n*P)*k*(1.18-.36*nt),at=Math.min(a*$*1.45,u*.32,_*Q*K/Math.max(.05,et-Q*B(6,c)));M(u*.5+_*R,P*.5+_*ct,J,k,Y/K,j/K,at/J)}}function Lo(t,o){let r=o(t,Vt,Qe),e=new Uint8Array(1024),n=5599820;for(let m=0;m<e.length;m++)n^=n<<13,n^=n>>>17,n^=n<<5,e[m]=n>>>24;function a(m,u,P){let _=t.createTexture();return t.activeTexture(t.TEXTURE0+m),t.bindTexture(t.TEXTURE_2D,_),t.texImage2D(t.TEXTURE_2D,0,t.R8,u,u,0,t.RED,t.UNSIGNED_BYTE,P),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),_}let i=a(4,1024,null),c=a(5,32,e),U=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,U),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.viewport(0,0,1024,1024),t.uniform1i(r.use().seed,5),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.deleteFramebuffer(U),t.deleteTexture(c),t.activeTexture(t.TEXTURE0)}function ao({gl:t,wasm:o,section:r,link:e,stars:n}){let a=o.sky_buffer(Mt);new Float32Array(o.memory.buffer,a+144,Mt*4).set(n.subarray(0,Mt*4));let i=e(t,Vt,to),c=e(t,$e,Je);Lo(t,e);let U=oo(r),m=new Float32Array(64),u=new Float32Array((Mt+2)*8),P=t.createVertexArray(),_=t.createBuffer();t.bindVertexArray(P),t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,u.byteLength,t.DYNAMIC_DRAW),jt(t,8,[[0,4,0],[1,4,4]],1),t.bindVertexArray(null);let w,M,$,X,nt,H,B=0,et=0,R=0,ct=0;function Y(N,g){w=N,M=g,$=Math.max(w,M)*.69,X=Math.max(1,Math.min(2.5,Math.min(w,M)/408)),nt=ro(.91,4.67,1.85,.38,.31,66),H=ro(3.95,6.13,2.16,1.02,.29,48),U.resize(w,M)}let j=(N,g)=>U.clearance(N,g,17*X);function K(N,g,V,x,s=1,p=0,f=0){let z=j(N,g);x*=f>0?z:.065+.935*z,!(x<.035)&&(u[R++]=N,u[R++]=g,u[R++]=V,u[R++]=x,u[R++]=s,u[R++]=p,u[R++]=f,u[R++]=f>0?j(N-.54*f*V*s,g-.54*f*V*p):1)}let k=0,J=.68,Q=0;function at(N,g,V,x,s,p,f,z){ct+=N,U.paint(ct,s,p,f);let I=G(.09,.87,p),T=V?0:Math.min(.05,N),l=Math.max(1,Math.ceil(T*240));for(let v=0;v<l;v++)Q+=(5.8*5.8*(1-J)-11.6*Q)*T/l,J+=Q*T/l;k+=J*T;let d=1-Math.exp(-T*8);B=V?0:B+(x.x-B)*d,et=V?0:et+(x.y-et)*d;let A=.23*B,O=.18*et,y=Math.cos(A),b=Math.sin(A),D=Math.cos(O),S=Math.sin(O),F=new Float32Array(o.memory.buffer,a,36+8*Mt);for(let v=0;v<no.length;v++){let q=k*no[v],C=y*Math.cos(q)-b*Math.sin(q),tt=b*Math.cos(q)+y*Math.sin(q);F.set([C,0,-tt,tt*S,-D,C*S,-tt*D,-S,-C*D],v*9)}let h=o.project(w,M,$);R=0;for(let v=36+4*Mt;v<36+4*(Mt+h);v+=4){let q=F[v],C=F[v+1],tt=F[v+2],rt=n[4*Mt+q],lt=$t(Math.min(C,w-C,tt,M-tt)/(12*X)),ut=.79+.21*Math.sin(n[5*Mt+q]+n[6*Mt+q]*k),W=X*(.49+.96*rt*rt)*(1+.29*(F[v+3]-1)),Z=G(.06+.145*rt,.48+.248*rt,s);if(!Z)continue;let it=lt*ut*(.46+.53*rt)*$t(Z*5);if(Z===1){K(C,tt,W,it);continue}let E=.5+.475*Math.sin(n[5*Mt+q]*7.3),ot=ne(f[0],f[2],E),ft=ne(f[1],f[3],E),bt=4*Z*(1-Z),Et=ne(ot,C,Z)+bt*w*(.12-.046*rt),Rt=ne(ft,tt,Z)-bt*M*(.11+.19*rt);K(Et,Rt,W*(1+.24*bt),it)}s>=.73&&(nt(k,w,M,$,F,K,X),H(k,w,M,$,F,K,X));for(let v=0;v<16;v++){let q=7*Mt+3*v,C=n[q],tt=n[q+1],rt=n[q+2],lt=F[6]*C+F[7]*tt+F[8]*rt;if(lt<=.4){m[4*v+3]=0;continue}let ut=$/lt,W=Math.sin(k*.39+v*3),Z=$t((lt-.4)/.36)*(.91+.09*W);m[4*v]=w*.5+ut*(F[0]*C+F[1]*tt+F[2]*rt),m[4*v+1]=M*.5+ut*(F[3]*C+F[4]*tt+F[5]*rt),m[4*v+2]=1/(ut*((v<2?.79:.61)+.055*W)),m[4*v+3]=Z*(v<2?g?75:110:g?44:62)/255}t.bindVertexArray(null),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),s<.55?(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)):t.disable(t.BLEND);let L=i.use();t.uniform2f(L.viewport,w,M),t.uniform1i(L.dark,+g),t.uniform1i(L.grain,4),t.uniform1f(L.entry,s),t.uniform1f(L.turn,I),t.uniform1f(L.phase,k*.076),t.uniform3fv(L.pigment,z),t.uniform4fv(L.clouds,m),t.drawArrays(t.TRIANGLES,0,3),t.enable(t.BLEND);let st=c.use();t.uniform2f(st.viewport,w,M),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.bindVertexArray(P),t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferSubData(t.ARRAY_BUFFER,0,u,0,R),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,R/8),t.bindVertexArray(null),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.disable(t.BLEND)}return{paint:at,resize:Y}}function zt(t,o,r,e="div"){let n=document.createElement(e);return n.className=o,r&&(n.textContent=r),t.appendChild(n),n}function ko(t){let o=zt(t,"composition");o.setAttribute("aria-hidden","true");let r=zt(o,"names"),e=_t.map(([R,ct])=>{let Y=zt(r,"name",ct),j=zt(Y,"",R,"small");return Y.style.opacity=0,{node:Y,credit:j}}),n=zt(o,"vista"),a=document.createTextNode(""),i=document.createTextNode("");n.append(a);let c=zt(n,"",null,"small"),U=zt(c,"signal",null,"span"),m=[0,1,2].map(()=>zt(U,"",null,"i"));c.append(i);let u=zt(o,"edge"),P=zt(o,"edge-floor"),_,w,M,$,X=-1,nt;function H(){n.hidden=!1,w=n.offsetHeight,M=Math.max(1,n.offsetWidth),$=Math.max(1,c.offsetWidth)}function B(){r.hidden=!1,_=e[0].node.offsetHeight;for(let R of e)R.width=Math.max(R.node.offsetWidth,1),R.subtitle=Math.max(R.credit.offsetWidth,1);H()}function et(R,ct){let{w:Y,h:j,pos:K,portrait:k,typeIn:J,typeOut:Q,parallax:at,reveal:N,leave:g}=R;if(X!==R.vista&&(X=R.vista,a.data=_t[X][0],i.data=_t[X][1],H()),nt!==R.artists){if(nt)for(let V of nt)e[V].node.style.opacity=0;nt=R.artists}if(r.hidden=!R.index,R.index){let V=j*(k?.582:.476)+at,x=Math.min(j*.14,_*(k?1.58:1.28)),s=Y*(k?.073:.092),p=Y*(k?.86:.4),f=R.frame[0]-s-.046*Y,z=R.frame[1]+R.frame[3]+_*.52;for(let I=0;I<R.artists.length;I++){let{node:T,credit:l,width:d,subtitle:A}=e[R.artists[I]],O=I-K,y=Math.abs(O),b=1-xt(y),D=xt((J-.17-.033*I)/.68),S=xt((Q-.031*Math.abs(I-3))/.825),F=k?mt(f,p,xt((V+x*O-z)/(.58*_))):p,h=Math.min(mt(30/53,1,b),F/d),L=s-(1-D)*(s+d*.64)-S*(s+d+20),st=V+x*O+Math.sign(O)*(1-b)*Math.min(.28*x,32)-_*.5,v=(.43+.57*b)*D*(1-S)*xt((4.3-y)*1.25);T.style.opacity=v,!(v<.001)&&(T.style.transform="translate3d("+L+"px,"+st+"px,0) scale("+h+")",l.style.opacity=.82*xt((b-.15)/.85),l.style.transform="scale("+Math.min(1,p/A)/h+")")}}if(n.hidden=!(N>0&&g<1),!n.hidden){let V=Y*(k?.86:.83),x=Math.min(1,V/M);c.style.transform="scale("+Math.min(1,V/$)/x+")";let s=Y*(k?.066:.083)+Y*(.033*(1-N)+.13*g),p=j*(k?.682:.663)+at+j*(.15*(1-N)+.17*g)-w*.5;n.style.transform="translate3d("+s+"px,"+p+"px,0) scale("+x+")",n.style.clipPath="inset(-10% -100% "+((1-N+g)*260-160)+"% -5%)",n.style.opacity=1-g;for(let f=0;f<3;f++)m[f].style.transform="scaleY("+(.21+.79*ct[f])+")"}u.style.opacity=Lt(1-R.retreat),P.style.opacity=1-(R.collect||0)}return{body:o,resize:B,draw:et}}async function Yn(t,o,r){let e=t.querySelector(".artwork"),n=t.querySelector(".need-gl"),a=matchMedia("(prefers-reduced-motion: reduce)"),i=Ke();i.catch(()=>{});let c=await De(o,r),U=t.querySelector(".interface-stage"),m=t.querySelector("#daily"),u=t.querySelector("#statistics"),P=u.querySelector(".render-error"),_=new Float32Array(4),w=new Float32Array(3),M,$=!1,X,nt=0,H=0,B=!1,et=m.querySelector(".render-error"),R=m.querySelector(".journey-copy"),ct=m.querySelector(".taste-intro"),Y={x:0,y:0},j=ko(U),K,k,J=!1,Q=!1,at=!1,N=!0,g=!0,V=0,x=0,s=0,p=0,f=0,z=0,I=0,T=0,l=0,d=0,A=0;function O(h){if(z=0,!J||!at&&!Q||document.hidden)return;if(N||p!==devicePixelRatio){if(V=e.clientWidth,x=e.clientHeight,!V||!x)return;s=document.querySelector("header").offsetHeight,p=devicePixelRatio,K.resize(V,x,s),j.body.hidden=!1,j.resize(),k?.resize(V,x,p),M?.resize(V,x),N=!1,g=!0}if(g){let E=m.getBoundingClientRect();l=Lt((E.top-x)/x+.5)-.5,d=Lt((.968-E.top/x)/.935),A=Lt(-E.top/Math.max(1,E.height-x));let ot=u.getBoundingClientRect();nt=ot.top>=x-1?0:Lt(1-ot.top/x),H=Lt(-ot.top/Math.max(1,ot.height-x)),g=!1}let L=a.matches,st=f&&!L?Math.min(.065,(h-f)*.001):0;T+=st;let v=L?+(d>=.5):d,q=document.documentElement.dataset.theme==="dark",C=M?L?+(nt>=.5):nt:0;B!==C>0&&(B=C>0,u.classList.toggle("showing",B));let tt=(E,ot)=>M.paint(st,q,L,Y,C,L?+(H>.5):H,E,ot);v||(I+=st);let rt=k&&v>=qt,lt=C>=.735,ut=L?A:A+1.46*A*(1-A)*(A-.47),W=!!rt&&C===0&&(L?ut<.25:ut<.14);ct.hidden===W&&(ct.hidden=!W);let Z=!!rt||lt;j.body.hidden!==Z&&(j.body.hidden=Z);let it=!1;if(lt)R.style.visibility="hidden",tt(_,w),it=!0;else{let E=L?2.02:I,ot=Fe(V,x-s,E,L?0:l,s);if(rt){let ft=Lt((v-qt)/(1-qt));it=k.paint(T,st,q,L,Y,ut,ft,Ne(ot),C,tt)||C>0,m.classList.contains("ready")||m.classList.add("ready")}else Oe(ot,s,v),j.draw(ot,K.draw(ot,E)),R.style.visibility==="visible"&&(R.style.visibility="hidden"),it=!v}Q=!1,f=at&&it&&!L?h:0,f&&y()}function y(){if(!J||!at&&!Q||document.hidden){cancelAnimationFrame(z),z=f=0;return}z||(z=requestAnimationFrame(O))}async function b(h){try{let L=await i;if(K!==h)return;k=je({gl:h.gl,wasm:L,section:m,tones:c.tones,link:pe}),et.hidden=!0,V&&k.resize(V,x,p),y()}catch(L){if(K!==h)return;console.warn("SalamPlayer daily",L),et.hidden=!1}}async function D(){if(!K||!$||M||X)return;let h=X=K;try{let[L,st]=await Promise.all([i,Ze()]);if(K!==h)return;M=ao({gl:h.gl,wasm:L,stars:st,section:u,link:pe}),V&&M.resize(V,x),P.hidden=!0,y()}catch(L){if(K!==h)return;console.warn("SalamPlayer sky",L),P.hidden=!1}finally{X===h&&(X=null)}}new IntersectionObserver(([h])=>{$=h.isIntersecting,$&&D()},{rootMargin:Math.ceil(innerHeight*2.35)+"px 0px"}).observe(u);async function S(){let h=Be(e,c);if(K=h,await h.upload(c.images,()=>at),K!==h||(J=Q=N=!0,n.hidden=!0,y(),b(h),D(),!c.upgrade))return;let L=await c.upgrade;!L||K!==h||L===c.images||(await h.upload(L,()=>at),K===h&&(c.images=L,c.upgrade=null,Q=!0,y()))}function F(){N=!0,y()}new ResizeObserver(F).observe(e),new IntersectionObserver(([h])=>{at=h.isIntersecting,g=!0,y()}).observe(U),new MutationObserver(y).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{g=!0,at&&y()},{passive:!0}),addEventListener("resize",F),U.addEventListener("pointermove",h=>{h.pointerType==="touch"||!at||a.matches||d<qt||A>=.47&&!B||(Y.x=h.clientX/V-.5,Y.y=h.clientY/x-.5,y())},{passive:!0}),U.addEventListener("pointerleave",()=>{Y.x=Y.y=0}),document.fonts.ready.then(F),document.addEventListener("visibilitychange",y),addEventListener("pageshow",F),a.addEventListener("change",y),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),J=!1,K?.dispose(),K=k=M=X=null,y()}),e.addEventListener("webglcontextrestored",()=>{S().catch(h=>{console.warn("SalamPlayer interface",h),n.hidden=!1})}),await S()}export{Yn as mount};

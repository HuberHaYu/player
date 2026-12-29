function lt(t,o){if(t instanceof URL&&t.origin===location.origin){let r=t.pathname.split("/").pop();if(r.endsWith(".wasm")||r==="stars.bin")return window.salamRuntime.open(r)}return globalThis.fetch(t,o)}async function Ie(){let t=await lt(new URL("colors.wasm",import.meta.url));if(!t.ok)throw Error("IColor "+t.status);let{instance:{exports:o}}=await WebAssembly.instantiate(await t.arrayBuffer()),r=document.createElement("canvas");r.width=r.height=48;let e=r.getContext("2d",{willReadFrequently:!0}),n=({sheet:i,x:s,y:S,edge:h})=>{e.drawImage(i,s,S,h,h,0,0,48,48);let u=e.getImageData(0,0,48,48).data,w=new Uint32Array(o.memory.buffer,o.pixels(),2304);for(let B=0,L=0;B<u.length;B+=4)w[L++]=4278190080|u[B]<<16|u[B+1]<<8|u[B+2];let p=o.palette(),F=new Float32Array(o.memory.buffer,p,21).slice();return{light:ke(F,!1),dark:ke(F,!0),accent:F.slice(18)}};n.bands=i=>{let s=o.sample(i);return new Float32Array(o.memory.buffer,s,3)};let a;return n.wall=(i,s,S,h,u)=>{let w=o.wall(i,s,S,h,u);if(!a||a.buffer!==o.memory.buffer||a.byteOffset!==w){let p=new Float32Array(o.memory.buffer,w,8)[6];a=new Float32Array(o.memory.buffer,w,8+p*4)}return a},n}var pt=(t,o=0,r=1)=>Math.min(r,Math.max(o,t)),gt=(t,o,r)=>t.map((e,n)=>Math.round(e+(o[n]-e)*r));function fe([t,o,r]){let e=Math.max(t,o,r),n=e-Math.min(t,o,r);return[((n?e===t?(o-r)/n:e===o?2+(r-t)/n:4+(t-o)/n:0)*60+360)%360,e?n/e:0,e/255]}function le(t,o,r){return[5,3,1].map(e=>{let n=(e+t/60)%6;return Math.round(r*(1-o*pt(Math.min(n,4-n)))*255)})}function bo(t,o,r){let[e,n,a]=fe(t),i=()=>n<.18&&a>.18&&a<.82;return e>=14&&e<=42&&n>=.18&&n<=.66&&a<=.6?(e+=(22-e)*.78,n=pt(Math.max(n,.38)+.05,.26,.82),a=pt(a+(o?.16:.1),o?.64:.42,.92)):e>=34&&e<=76&&n>=.14&&n<=.62&&a>=.16&&a<=.84?(e+=e<54?(28-e)*.72:(94-e)*.62,n=pt(Math.max(n,o?.38:.3)+.04,.24,.82),a=pt(a+(o?.12:.08),o?.56:.34,.92)):i()&&(n=pt(Math.max(n,.18)+.03,0,.72)),n=pt(n,(o?[.28,.24,.2,.14]:[.24,.2,.18,.1])[r],r===3?o?.54:.48:o?.82:.76),a=pt(a,(o?[.3,.26,.22,.16]:[.46,.4,.36,.3])[r],(o?[.88,.82,.76,.6]:[.96,.92,.88,.82])[r]),i()&&(n=pt(Math.max(n,o?.22:.18)+.04),a=pt(a+(o?.04:.06))),le(e,n,a)}var Eo=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],wo=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function Ao(t,o,r){let e=o?[27,31,38]:[243,246,250],[n,a,i,s,S,h,u]=(o?Eo:wo)[r],[w,p,F]=fe(gt(e,t,n));p=pt(p*a,i,s),F=pt(Math.pow(F,o?.93:.97)+S,h,u),!o&&w>=28&&w<=78&&p<.22&&(w+=10,p=pt(p+.04,i,s));let B=pt(((Math.max(...t)-Math.min(...t))/255-.04)/.1);return gt(e,le(w,p,F),B*B*(3-2*B)).map(L=>L/255)}function ke(t,o){let r=[],e=[],n=[0,0,0],a=[255,255,255];for(let h=0;h<3;h++){let[u,w,p,...F]=t.slice(6*h,6*h+6);r.push(pt(u,.14,.86),pt(w,.08,.84),pt(p*(1.55-h*.05),.28-h*.02,.6-h*.02)*[1.06,1.03,1.02][h]),e.push(F)}let i=gt(gt(e[0],e[1],.35),e[2],.28),s=o?gt(gt(i,n,.44),n,.1):gt(gt(i,e[2],.2),n,.12),S=e.map((h,u)=>{let[w,p,F]=fe(h),B=le(w,pt(p*(o?[1.1,1.04,.98]:[1.18,1.1,1.04])[u]),pt(F*(o?[1.06,1.02,.98]:[1.12,1.06,1.02])[u]));return o?gt(gt(B,h,.18),n,.03):gt(gt(B,h,.2),a,.04)});return S.push(s),new Float32Array([...r,...S.flatMap((h,u)=>Ao(bo(h,o,u),o,u))])}var ue=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],kt=[0,.18,.46,.72,.88,.97,1],Le=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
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
`,Ce=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",zt={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var de=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var pe=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],_t=pe.concat(de),_o=pe.length;function me(t){for(let o=t.length-1;o>0;o--){let r=Math.floor(Math.random()*(o+1));[t[o],t[r]]=[t[r],t[o]]}return t}function Mo(){let t=me(pe.map((n,a)=>a)),o=[],r=[];de.forEach(([,n],a)=>(n==="塞壬唱片-MSR"?o:r).push(_o+a)),me(o),me(r);let e=[];for(let n=0;n<o.length;n++)e.push(o[n],r[n],t.pop()),n%3===2&&t.length&&e.push(t.pop());return e.concat(t)}var oe=Mo(),Ro=[6,4,3,1,2,5,0,7];function Yt(t,o){let r=(t<8?Ro[t]:t)%o.length;return o[r]}var ne=oe.map((t,o)=>{let r=oe.map((a,i)=>oe[(5*o+i)%oe.length]),e=r.slice(2,5),n=new Set(e.map(a=>_t[a][1]));for(let a of[r[1],r[0],...r.slice(5)]){let i=_t[a][1];if(!n.has(i)&&(n.add(i),e.length===3?e.unshift(a):e.push(a),e.length===9))break}return{songs:r,index:e}}),It=t=>Math.max(0,Math.min(1,t)),ut=(t,o,r)=>t+(o-t)*r;function xt(t){return t=It(t),t*t*(3-2*t)}var Ht=new Float64Array(ue.length);function Et(t,o,r,e=ue){let n=(t-o)/r;if(n<=0)return 0;if(n>=1)return 1;Ht.set(e);for(let a=e.length-1;a>0;a--)for(let i=0;i<a;i++)Ht[i]+=(Ht[i+1]-Ht[i])*n;return Ht[0]}var he=13.6;function Be(t,o,r,e,n){let a=Math.floor(r/he),i=r-a*he,s=t<o*1.02,{songs:S,index:h}=ne[a%ne.length],u=ne[(a+1)%ne.length].songs,w=Et(i,.54,.78),p=Et(i,2.28,.72),F=Et(i,3.8,.92),B=Et(i,7.96,.74),L=1+Et(i,5.19,.72,kt)+Et(i,6.53,.72,kt),I=Math.min(2,Math.floor(L)-1),W=h[I+1],nt=h[I+2],K=Et(i,7.94,.81,kt),Z=Et(i,7.99,.6,kt),P=Et(i,8.39,.72),ot=Et(i,11.26,.44,kt),z=Et(i,11.43,.81),N=1-Et(i,11.95,.59,kt),rt=Et(i,12.54,.85),O=K===1,$=O?6:p>0?3:6,G=O?6:p>0?4:3,J=O?0:p>0?p:w,q=O?6:4,D=O?1-rt:F,R=O?1-Et(i,11.56,1.08,kt):Et(i,3.8,.68,kt),g=L-Math.round(L),E=Math.min(s?t*.52:t*.352,o*(s?.335:.65))*(1-.063*xt(2*Math.abs(g))),f=t*(s?.671:.728),k=o*(s?.315:.492),M=f-E*.5,V=k-E*.5-o*.016*Math.sin(2*Math.PI*L),d=Math.min(o*.68,t*.82),l=O?[.5*(t-d),.5*(o-d),d,d]:[M,V,E,E],b=[l[0]*z,ut(-n,l[1],z),ut(t,d,z),ut(o+n,d,z)],A=O?d*.055:E*.046,C=(O?i-he:i)*Math.PI/8,y=-.144-.052*Math.sin(C+.32)+.044*e,_=o/Math.min(590,Math.max(382,360*o/t)),Q=(Math.cos(C*2)*.043+Math.sin(C)*.024)*t,x=o*(.037*Math.sin(C*2+.46)+.12*e);return{w:t,h:o,scale:_,t:i,portrait:s,from:$,to:G,progress:J,roll:y,driftX:Q,driftY:x,lead:q,focus:W,next:nt,pos:L,frame:l,window:b,corner:A,retreat:R,lift:D,home:O,artists:h,vista:u[0],tracks:O?u:S,typeIn:F,typeOut:B,sky:K,gather:z,reveal:P,leave:ot,cut:xt((L-1-I-.03)/.94),end:Z,seal:N,hills:K>0&&N>0,map:F<1||z>0,index:F>0&&B<1,landscapeX:2.3+(i-7.99)*.85,parallax:e*.065*o*(1-z)}}var re=`#version 300 es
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
`+Le+`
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
`],Xe=zt.COLS-1,go=Xe+(zt.LANES-1)*zt.RELEASE_GAP+zt.LIFE,Ge=[re+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+Xe.toFixed(1)+"-"+go.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+zt.RELEASE_GAP+")/"+zt.LIFE+`;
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
`],Ye=[re+`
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
`];var ve;function So(t){return ve??(ve=Fo(t).catch(o=>{throw ve=null,o}))}async function Fo(t){let o="catalog.webp";for(let r=0;r<2;r++)try{let e;if(t)e=await t;else{let a=new URL(o+"?sheet",import.meta.url),i=await lt(a,{cache:r?"reload":"default"});if(!i.ok)throw Error(o+" "+i.status);e=await i.blob()}let n=URL.createObjectURL(e);try{let a=new Image;return a.src=n,await a.decode(),a}finally{URL.revokeObjectURL(n)}}catch(e){if(t||r)throw Object.assign(new Error("Unable to load "+o),{cause:e,asset:o})}}function qe(t){let o=t.naturalWidth/6;return _t.map((r,e)=>({sheet:t,x:e%6*o,y:Math.floor(e/6)*o,edge:o}))}async function Ve(t,o){let r=So(t).then(qe).catch(S=>(console.warn("SalamPlayer cover quality",S),null)),e=await Ie(),n=await Promise.race([r,o]),a=n?null:r;if(!n){let S=new Image;S.src="data:image/webp;base64,UklGRoxOAABXRUJQVlA4IIBOAACw8QCdASogASABPpE6lkiloyKhNNnd2LASCWwtFwOB+FX9B0pn0Peflx7Q3I/bd8G+2ftL437ujpHML9076n+8/8Xsv/r3+s9gb9aP9/7JfR5/gv/F6lf6p/qv2096n0c/5/1BP7V/1vXF9Tv/Ff+r2AP3M9Zf/0/uX8KH+E/7f7yfA5+03/29gD/5e15/AP+90p8Mfil+g/L3zh/H/qH9P/gf3N/yPuT5M+xLUv738Zf+94Y/JT/W9Qj2n+v/rT/Rf+TvXNl/2v7a+wX7l/dP2Y8gbVc8OewF/Sv7j6Z/9Pw7fwf/S9gP+mf43/5/7L3a/9H/8/7v0Q/YfsGfsp1xv3l9lpfQXrbRvTPuvmVrqmX4C2wwiIKe9lXiWT0+Vy9tsNC853z+LXTS3OmBcwAtUZiHaODgTLxZvS390VpVtMNX9ZR0mibOy/fGQ0NNn3/oV88862/ttoe0AgQt7FsksMNLeH2dDtl2QpeCIRe0dLJc+4v9y1cx0hp0hIGD/aILQkxvKgXMT2byfOW9Lgk5Acjiwd5oHTbEDSoQkHniZ5o0QSk/r5kUz1jDJVyYk6c6HWJCWvuGON1qksNBrOZsEZrKs08xHth47UunnPrawpilSIQUKEF3SWgQrbWCHPG0+UikwxD3mbRN3VDjV3y2PjfiVRcNxCHG4pzWRwYSxtY0F2Z5A+5RZJ7VuJAxipG5ZZyXbXn271UVrR28+Xlf/QmwpYGRrTU+kNfmmo1lPxCtUUEsdJooKy5BJ1z731kqpInXviHFGaL1A+4stjQnxAiFjEoy8H+j8avZWw6OLTm/N3g6UNCRrJse//P3uYbSF+/siTh0YlTof8Ib+RBmJYjj/c1m2WdFDIFis2u+ks4oobi29Ph91FkquVgvDdRmTbdAlm9Fbk+KEdshntql23ZqK3t/cl1D1X/LgtSrzgS5ZiqmJuuPUqU2d7D4mdvYrgCTqblr+1lW2TL6hOIrdpfFdrHjUVhz2ZxiQnJIcHi0VKCTmodtCGXyuWyBTI0jPfmo4qV4GR8vciK0nh06zgZXuK4t4u/R8tkdWmd9XBmRK7droPKt7nmxKS/bVrmXhzC+2eB+0+HzUCkIODnK8TfYIb8Qu2TnqXSBGO+eDX+nczqQDBoDH9/410Pt8Nqs8mJXjI8FCwtjn1kE89UfDJDaE5scLUMgUrXq0uJjn/+qz/5jm2ke7zOW2dYAJOj2S8COzk+aUGaggK+pop3dYoeVxW0YyjLiuZrcd6tminuKsgaplgHBBseyf3sQZT8mv/A9z54lxwmmvxVuf6TCJ2PsWtv7mfnPkjZi/mW1nSMWGJ2tMpFOU9H4k7Y6kvHq+lPghy7+IV3y1MPgs/PknO7gxWsIiczmR5hDgB1AWvFOra+n0/yxSiu0O3eNzlcILh05U5rHDoVo/f9YNrc7Amvt5VZwvWQoOgX/IW78xR+JvfOe5TcR9R0G0s36YhpjAgCAi3PRVmWf7ecxohBVdWm/DFCzjht1Djj4X97yRwIO6grXQamES3w6Lukh7aNp8ofZJX1H5QvVumSc7gqMvt5rSb9L1g//Z3MMD/xNaMcYemQO4bqZx97BfwPxyoCvYvMO61ZAcdbuzkPPLhHoLBCRmTY+4bmaxI5LjhF70X2KVlUUy4CNHU7BC8JPXUJdEvBg4G164PQPUTLrkGsZ4g7ymIvWuoSMA/+Cnt1O4SJu57jBTBg1hdDs2Pg//I5E/DkrFQ19hETpu7Df4eMpvTKFtPoL0Zq9a3CnNflVa1WiRobGV+M/VTFk01f+w3YOfp8GG9ndZHOPXHeMHEcdQDglw4WCece8ZjovXakJXHu3/OxLsXX0Aq31fHQE+r2uET2gUueDdX3i2PK7arjhFmXDm5ONmgPMTa6/h2hWa0zmW3cUrh/4fnoujF1hniqGvTPT0SFBxrfIVgUB1TbyqjOhAW/qSoV08G61r1jb+f5LHdho/rQWh6YDi+hcH5wVYRrqgtKeA9SLgKznodwM+Rhj3BAojVnmEywUI7FDpcnuUT2BWWeOOtcWX5x6pPAt3N4wPfHDh4kaTuiVhbZEt/irS6pCNpAoP5+7BzzKVw/+jNeqihVrQ5Xg1AESU/4MX+QWrOa+gcdd34rjTEV3qrGd9eYTPhjsQJLxj4dU9PiH0EwmOE09KCauqNGksCmFp30wB7dYVmfeFoler0k2IJlKu+BzyrbFC9dodcQKsa0F0MGODeGfE81R9x7+gI7h9Q3aTwUc3FshXJ5WwRmRWgOR3TwZcFETbGWBG8DsyBYxsCO5ZC/BxyVP8USwPOBnYBFEZBAVyBecJKPgyq8zLV2cqGnF+hE1/SFqdkHRRlXZCOYB8km/SIWcML4Zh/MebHGZAMKfat6pJhn2MD2BdnU9ZjCmv/UJ1+RPu+m43nLDZf/n2z1z2kFnWv+PxZHd2N6s4Q4yW4V4VDUL9RmqfXE+rdLBXWb/2X0d3rQIOs8L+YnGWcVfHUKA9qqLya1IZuX7xqkcOG6m6trDSE7JP7LBxtxVGf/5PERFgSnDiR/sWjKgEw+FaonXqIXsHyVUOB9wLk4km2Vy6wvKSQ2HFVf9lgmAAP7v0nAt0Qd3sTFoNp+eSroMrqomcG0dmnaESfbRJh67Hv9NsD3lV0BM8Nnn+GRs6HsKTZbRZQvU3PtfQFraBGJhCBclXp9DzeZ/cUfUSndvzW+XKDP4x4tEKexyhc8jtQrdfNvS5T64drjkyRyvcsIzhFM8Ibs9nYKzY7RE/srPPeeJE+dcZSGY1BKIE6qEH1cb9qNq+M6Is4YOwNTsO3K5p3ijA9Hx0n8ABXPudD+6vURLD89/YGYSnanFj5j+t+wlMVSmMM3VOsquOtRHy1stVvnzS+ZyZDxET2Lvuxwq4i7vDCXU213iRydZdf86a+hhfb15ontus/NUU6gUQ0UA4DBsPGyVXo3nZZDGxZsBjVY5yDPPLnl3f1Eh2NdcXtndZ+UNdCHuwunxnnFVqA0WpmoCo5FFXrObkQjsee8Q7EPz5j+FTIZbYinYukJ6HiWQAWkBU4kNC2DcTdVRAkOk+U7a88Dc53iPh13EP7b9hCyfZOpWRlNobN6Chxz+CKCmq7FMJcKPzFnNSS6JIM613vnIYAwF6CxlriPzokKETJ/DKjCLMLr0QAhl/zLTx7LG/K6VWv5wBlr21vzpWntasbqgOO3wQ2U4J93tnrxwSdv87oCuowSIOWGTJi76Na6r5QNH8xL04hg2LykAp/3Eig5Pay22V0SRR7RjZOwTxCnI+BzCtz5TCDmZiqJMBG3ZtLJTaFkf0+CJzIaie9ddZuULrqLTe+a1WBdUMaUqmwko5mCcc0OvqNZB2mreS5B4J6RnXM0wirYAnKDVy2KFvGrhtUl80hv9rhtk8qZd0Mx1CNtiFcso6jiqxowlib04vGjMy3TzcHE17wilcwjD/788ZKJJPDgsLxjdGPvGdtnjhjDCRlmQ3yHfhWNckzSy/Xs8zQwlrqo8R6Bq1xaeYKvQJ9ND+72aRqC8BU/5DcoK/Zhh+p9e9+C1qijTW9rMTNzBfPUFD6KNKvUepfBYkSugcGWNJbKE38rj9urezhyer0QK8U1efAzmde38k3RXTpj7of1vFtzXRYIGhyWS/z2DkiXTL0svsxYXIwippbptTBpZHb/KHNPfQbfbsC7vMjXYjw9Bp5CMuhoKedgHdNazRz0XkTmVckJC5ldnwkgDMa9KVRE/kneS/N3nRQUn9XvQJWUn60/4KELd2yOrr+9m/YWrXKXu/v+fWBvV0cG9VoowqeR3aHcCNJZ9VVsNU4zmzrn5rs6luAdFOukhGMdCR6j0nA9PAnc9c6E6S/cMtTC8o1pW6B0qEc4aVufQItzG7v+P6QrtVT5VbbwYNVMdztfVrZinIgiypXd9OTj8cGWS5eAoxB+PTq40QAPXLY6d/DV6BRjPpxrV9GgkxqENE/xD0mzur89Cs5J90tYbV5kgM4Q8iZSynPQeVtV/h+oFl/hwmfPkDNHOS3jC4+4DWJyOoLWiawgrenVLoTen4K+aWii+VCeG4svxQA9FPC6HE/jqpiEB/zJ+BprqEsHRpfnVw38vQCB2sfmXg2KILL/jSQM/KikrH+csDs5iYUDUU4fIPj7Dde9VGAmUygg9R2aT5+Doz3JgXFhLtY4/v7UZmos8YuvlKDgtJk0wJs8XvK4EO/d7PFdqSggf5hQWFLB0ujCzG/fJ8GGwKa6ublm5WCVZNJr7h8rT8+RUpIShcF+p1fMBT8iDCnrE4gJRe2AevY8JNNC0C42D1SqHIhIaHeq97f1c9gE2B8QTK1miBDfv6LxoP0Z8kGaXz5Wp96DRkD4Y2tOFib4cDvJW4fp/rdWZG663UDz8Ta3wfqbKkJ4+T4+NjA2ksFYgsCLCV2lVrV20REEYDpgXkVqFWa4o0tYyMVFObMNxG76LEZPUvCfMPeKA6Sb/BBTuoeXWsbIkE3Bfe+OwXhIsTXl9iQz8OnvmoOzwfgC5c4mlXVqDVwsFH4Pi5y2m5vUjhjr8qo0WBfrS4OhCI9P7XdlJg2csv9SQt3vcU4ZBlMUAX8yf4kMyt367gU0ZW4IX5qTn4V37WP1mVoK8LmaJB2O49VepLTCDERBsGX4UlWyS/RAZ1kYEz2Bv83kP6Gzfl0U6EbB77Tg1G/xDc61/u+12Ea3chzQCe1bboAs6JeXnYYibfo9oxLJwNSwz+zeWyMhN679AUJDh9AAVFgjQujohg1WPdz7hulWPA+417pcn7KpwwVs8RfnkrSROGEAP1DGCjPGfpSWgnGwf2Kxmd83XxmMfoTo4Ybh3g7300QkLLaxfktiF34plxUvpuO5Xq3pISWCTf97HBoviaV9/nPGVrZaJMmdzOE1cMQuGlLU28B5Xk/nSLxNrE6xCvseWXjW6xZh3UcuOIsaKe+47hReTyzQ7mvy5u+gj6XDl/k4I1tq3FqjGt6TePYibEEQqGJEAP4Urmi9jiVR7zHSbjGwB2MpXQLFAnLbDk9iQ3cviC7k90TaJwj0SQxJD8Mj/m70GELKPr5hmZ5RlfFWoa377/2o7kyXS9tCXHdD7/lHzMWRU2s7MLuCqNyyquAS2sE1YzK2VbFPZReJGtQUPqfjdNbjLrAkMTzxeEReKSny0GE/QfIyZmxlZC3BEpNZZfSHFzeSoCN6QfZHyb4uRl4WW42DOewcEN2kE+6DutxoTdYOtRqN4qbBsFC1t5AtTslzHgLvJjnSv1V73gahiCeC9bKvwGNfPilM8j3dsiSMD5B7BYhz1jEFo5Z3AJUC6JQo8xAFURRmFJYCWkQKISz2qiUJkaveCExXleHbbLBA27wIFhdjFCtxJ/0wlxQ90oDKSA6r+0h4yjHZij3G7lMB4n4aA7bBhYL+BB4UIc1+UR9rn0lzlIVWTmsWwt8G5Sp4CyOb99H2+q6g3Y/bsHKf+lGe0i2/u09DPQYIo06KNiHoFrkstgBr/pJfEu7TqqI2u69AD87BTWZP9TTQ9ljTwrvab8pdLFGJ58K52eLKHZv6GqwqsKEEVfuy+l5Kr01S46S9B8gLImwDjMJQ4j3PYOdMzjZS0Y7o1V5L0fL+BW9W8/LQ6z1iM9c5H6dsAy3RKMc2gkWWGk98+FwJfLOHDWoIOrlSq/mTZu04oTpbSNPYUR5mqCi34c+kR4NmI+3WN9XGwuCrXGDhPuhniE2X2LcPD3txPwUXLgchlHPGqv9h6zDhUICc+dHclsghZ/9NNnVEaGSkBxkygiTklXzxFe5jCHnSawdqFNNDyMoAtZqJD8lslKoZPl5j1hxzwvfoB7gRo7RQj/it2rSlJ2dQlwjsJ8FtUhWD/junT2Wp0nfaibeyDsQdqRtg5Fvy2VGNcqTH4Plpwlp5FZY1/d5uxQ1fdxfkI0gzjWMYLt9Xwb5XpfF1/VaS4BBE9M5ZzRRTOZa1cNbdIlYXsoNobfxN5Rv2ubZ2yLfM1mNXwiEOFKGYCz1VAgIzDShQ2+a5NZWIHxoiX6bWqPvz7vzMW7/44c7pkVjuDxopho9jvDDcLq0ati7yGbeviRjPDShuXHAr2MZppHEkmXVx245kpOcGkWgGbw+dSD7Je4ucsd9Xl6zMvsgumj80694hPZ38R/ve3DeSdk8KKaLKmy3pjEE7glp9dGmRkO5vzKapqVUh+V+xnnEg7svHhcbKEcaxrrvo9Z/QcIHj7O7qyzqFIoXS0ov6urJzksRYCubCBgEow67XLt5UTd/rZDnjveT4C9boJMS69pgQOl98NAYkqT6hZ3H2IqiqslUlUOITn9vX6hBrkkF576JbLQacSGJJksJTM397IAtgjmBiNRNIIGTVw8koZ/jq2W+RPcuP8T8TfxGqBeaGko40oaE50PzsTmeO3R6nBAs7fWSJE2D0QYtVrmQM2kgevDUhT1UgnbHuKZCaDY01iJFBhZwyUDJLeGanzEpGx4YWLVhNxhPD46ghIcHKjjmdgUs6dPoYw2IEKjhhwR82B5yLaJKkL3aaL5pv+BqM5OUlNmqV1/kENV1z+2kemarriIO2YslhIzo+mfaV6gu1jywhQUhaMn4y0NGrg3MTinu0tbzAUPgJ0UFyeQVtdvE1GRxFFX6noqvF6NtwSO956OaSynnWU/s3YLCCUkdDLAVu+wYXxH9F/WU2jXfCYSNEzk9/OpuzG3RpIfH9O1xPDhS9OjvDcp4h07uXofIKiKX4ASGign1YGEKSI7KhjrxZyZmFESl0wp4ZMZAGfTZthH61/2ysSj4aeRldG4dLAqL/RQrXFISn6i9cMIFJhTNVTu49woN5QSlBKchzjzyuxtTdXrXI3fQDgafstbsTR1M9y6/XVeqqkmPwrlAcYF6Ik/Naf29/EUlf/QSGL0gsELafaPzaEbKJiEfGBame/zyo323wHtBQnJytpRcASGXURQuMI/Hz3MKaDCU6geTsozHCsqDNwofJz8OtbW6xyR0xZmoFKQ7rbOnvFWhv6ZCGz6MIZ1a2qtLn7zkl897bJwCuc9l8dJeP2q0NgtmEQom26eN4ftA7GrbM6Iq/ILCdHB1qHLYAmbcNNbzmRBJ5xvsuvvkzVtEeY/+xMJ2fuUpvyluwWdVaTVQvcb1C8Uri+Vi94lNY8yZWhX7Z2fU+6Wf/Ew+6+yM/fB+YTUUcWIyUqOWvDgxuiUzBLxOCsEV0rG6hwBQuL6CYj+jK7NETv7wFDZm3ycXgxkEFcvnclc0KqAD6wVmAFEREAKzN/LQGUT4R864eRc/E2mz/+gCJEmHBc/fr3lWF8tKnR36NBPF4nYjtFbbEMBcCm4GbYHUVwaUywCoRRcZ5CHPgmB7PwRR1BOlQEmdgUXYihhbyFXobYAZRuZtGF4eFgawQbSTTRoyhtnAZxdw+LMgEIIHvW8+BsVnGjiEr716HHJEdEqDuciqTJB1INQ/zPZ5TeQCJMHH7ulrOpcdcToQqC1V9+OFDkNzfB/s9fnBaQwlTDOlmG3tzfNHkxKWJiiTRMC8YZnDqAeFbE6HsesXKksNG3yw1opLAqHKHXrC8nXeg75ynhXhslM82Q/xkJHS3U41CTAT2jyzxza/LIVYuP2g2/EDXdezuv9rRTuqym+TChuIuoUv893JPUk9FrJ7d1Y3NBOmet1YStT6vYw1xngAKwjCtutA1WHrX5wv8TlEapqJsw8quAoOQuF6q0kU6thPtYCZzFhy9tXGCbnQf6MNv5hZxhKYvebYDxePWmU3fnfN6KWzNBmhL0fjhxV0oPMfHZd+K1yEgaho6GA2CIaJocZbC0REr/8uayW6GsveJMbiuM5KmfB3WCfagmp/UdPnwTwdcpCDezDR5CbnBv0wInVdcZhsEHJQa9PdtmNDbaTENjqJ42MIg1FfV19LItNuLHDM0DlEfla2wQYEfHqdpRQcMDkThjhU1zaHHU8zBR6RzlGQopAPPH/C0x7Vs3TtIq7HROEGnWwOZ4jeDsDVRomE7FSpoHqvTjjjKhAgYiJ1HL+bocFQ4hLe6Jk3kNzA6L6AM7s8MAyoH06iz3iHdT8vlpAvc1SIaXeNMyzLmXeJSONBHIFDy22Sahv8OxAYH6L3bSti/6S3RS6eGneykSYRBKiwUU4u8cS3J7UVz8j0fMs9EuOqbe3sJKxEwhWWurJivMIX6wn5xrOwd3HL0IDsqcPZBhwPcPVndEJLd4cvgJXDpXVAWzyFY7tut5OFwr3aYsaSyhlZd0+woOMKgywHZFPVgPa7youQu2SgwZSl9RcaapCwtfd/u1Ua5/oafjCMMq12miP0Ty1LtDOSwgmeLBrDcVD4F5QDg5o/omEG6tCW2mYIceRRBO8lGPmk98v/cAQ4n9OuWy6HCXFEKXn9RUeeN16IOPxdOoI0tvIZ4JIUx+KAeud0GxOgSObbY769jqA6xKEy4/86oT9cyosdomDwPR452sQud+z4om6hyBB/Nd3DoRFW+EM6Tn8uWFPD3/+DE7w8iWr2qYv9atsQvhf6JZHFVrK3WDZxMEll4eUFn8p323vGUtVyWJP/hlIDrtccnKNQaCN/H918zw/g3JNkvF4HYXfZxJHryOMV34GH8mwQjnn1YLxEtyWjpOlQPG2Ii0sHpaWN3wvS+PAyStSQ9etAwqAFNLt5tyPF4myAQg8qEi09YQCJ69fXjsZF/B7GRCFNqhb/Vy1pOH/5KQcWSgBBBOG1bn+/FrrO8ioV6gR48vyWdsLmt80455IJpAsST7QZuDfcqEV6jiCszlIgw+6GZ62LCyoJuHV3dyXXV41bN1SF+svAyfTBTNF6ZAPp8GF60h7DI6WDSyueRUD+KkwCoa6zYrQKACgE82omaZBQgil0FwCWXktd2gcmvp6g4ZeClpz4qRwFUs2U5E9/IhJNgRkgeaWwIAjcRzP6vxi8N4G1CizkV0tMDLrGW7DoGuSQot1OlTbMKk9mdJf2JY3mecUQbz9j+2oySfOMUrv33uDCWcMX9uj3w8C479CID2FgSbSisWrCx6jDqAbZYJ0l63gl1L2RQ8MEVIAU/j1YkIK/mJiZLJnhbSs15Uky5SLq2olKwAMa6BL+d7/L4xcuVOhpl8WwWh//OwzvaIJBRsdze18B04+2I4az0E/BAkizxVhdmVkNRLa7ZLe05GVUVFbvAV0dA6wgKE0FSbRdG+1HaiKAfc5CRXOIlAOXw/SNRR9Tj4ikHGlsHgA4GBhpgibMUBq4yu76OEIy4026YztOR8sxEuZKUBEAi/RbpYwQizMTs831qWovKc2/5soVUC9zjS74VvX/Lnv6zgFxVmIZ2JzupbsySkQ41uVoKfORixasmhUNW3Ed87lgb7XSw6JeTUrmz1bLTW6p9hPRhWwXJ0gy1HQbKVVRuptdwq+uc4t1GzZtSOcKbGUu10EwQMRXyNCkLRrmddXfmcJRmpfAGU/5CORG0uZ+M9rYTLUbz+CjVxRDoNNSfky8+HKuwDP5V7HJ6413rwGNa35rbh4RPPkcasGLff2hHs8G9Bjyh+ne+yW1bUjXxwNQbBKI5uKFStyq8WSEzXx38PNxd6aRgQDQy7KY7y/k72KwC1Wa9WXaoVyy6qwPEjoNDxr768rnOaWFX5vpeQu22/20V1+QdXbrQOGeOv2PoEnv3VmM+NPa2IESK1nKIrCjqLzaAyuC14pO6fA5izXwR0TIWswJzCDAzmSUxOqU7yNsl4GIi1Qrx38uir0Gxkta5LEhwx1Xydov5HuWvZ32OmUTC5g0BCb+/lbSjhYiV0eStpiaQKdZcia+uL8ghqcVNCruUZpks9/4bchYj81RNS3zO1qpVdQGlqIfag01fqgxUjIHPB6MHlwBCyOYOhb7U7OP+IzqOvjFBpoZcd49IG8fDC3/P+g7ggaOxbd5tQi31k3O5YntSPa0Q0JrWvSiCr4LPpovIqkcSOMm387Usj3bakD/QOK2cmY+oG4JeRjGKg+tRYSCjaM3vB2TwjzbUyStm2mP68bol8VmWl5J6cjbFmncqhdCuuBVZHaZ16WK6ADhk/8TjPn9pPEWRDRs+dlt1gQoJl5b1ZDaHLRWIXgUX/IamEiKH2kYCVaijbdxzFZB+HzLNjx5uNMD3FZW7a+kY1ksLChPLKXpVcjc13/K0+WtU7gjJR5s+Z7eYZ5yLM7+wtIEqNNmEZe9q1Gyn2LLTj0/livaXQCV1NUQSKWbGnVsznkApCF85JkJeCWbu2JZk9/E6aW99TEuSGH2zSyFeB5kG/yB0QlWwxA57MA0yHc8yPlWmPp2gWyPm95mXo41MrVH2xY1F0TMaqIipuy0K/NZQQn5epbVq3NzMe56scfpiqfndre9s0bz1LoASCFHBKDMsTu9k/17HdD92euHYnupJ1M0Pu+dvH6m6E0bbdNfu83afHp021uHlyGiATCrdJHqAUFS2CyTj7i9gS9H+pWTh4wJeJac26aR5eigIOo+Orzg+LWLxFUdUlzRb7SUeFUeDLNo1qCvxp3I+oUo/R2goWH2p0TgQMKkZWnwa+92qx4A4PIV1u5ns12Ux1CqJSQUL8BVUXJ8mr2TnY05fUp3YPpJmsTao0iph4kA2eo+O184ajOxY/BimXyTSqL2NvEFra5iEaXaLFnem9ppNsHuxs69EWBp/YY4imbqnUd2gqWiQNcXI4QW033uwtgccpfewnUEMxp+PScGtAogloDytB90toR7e+MzwpSyNEV1TsdJIg6eKrIn8K38vtb6RQNHMRX2ysAE84unPrj+Pi1Jfvu4sQdYMSCgD0RK+tyPQuyeHrZV9cnLYROXnqX/NjbrMAavBn3MvjunNbiGabAk3JV7pYCK4ub1JYJSjIjD6bF7EziLxzc4CCtJrd9Vfd2XlZG4wS0CY8h1ht5GQ22GFaZbPHx2ueb7hAvMMGkxfn3pzRi2/0FF0f100m4BSVQ7eHvsRalJE93yaqHWBOIM0QJb1+a3DurJM+OyikgBtw0SMAuqok8MbuDh4+qQiReJOeYsODIcxDHwai+Yg/U5lt9BzZ/2DWRYy5E6T55mJ/8wgIb84MmcEloapc5VTh3wGmtnSdGWsMC5g8KAs0ZHw1pMRZBpaFJuPMCVYrB1l+1cPLajc/3LuEBwzwXImiCzP1D8paONPTdUsaKRI440KlFbW9N3FSBCqQXUlNd+r20LdbbEcspOXsN0zICnrFbOayH8IQviNAqchLaiFi1dhXuss3f3I5652J7j14H26JHb1VGdBI7L2knlS0xVYu21Lw6BTdenzLyBn4FdSCml2afaIRXgBndtJkXOMK8vfFDBUsjYAeQ12EAOEVZ2L8EqwUZVeIB6LYHhfbMeks/7x2yp/cbI14vtX5J3QlSbslM2SLTsnTEDJJHWxB0H01vPAxNWLLvB0uGK2sjFIvpqkCtZBIHzKqpGjtTrfN4pRgg8uZPJT956x5kx05VSF2sYyBl6tC7GB6drZd8uqX8SsWy3wc5Q+OMCKujdemiyB+yfVL7CUk2UZYvjny/DDZ0kWHZyoa0r3ooEzCS9XdOgfC97OOUJ1tfgo5vRkyf+kHTPThf4SeL3wNJUUdF3zjRUVbb0L1BwpILmCaMPadHz7w40Ir+vKi835UGK3rwFOEyhXcgksbbHy3jmLjcMkyLYylL8ZXrxUuwUzFlT+1OqkkloS8KpcgiUWhUfkYURWTAtJpTVns9aE1f5KgM6DEGUBukx/4ZMQGj9h+40AS49Ck6NakBAnK7a7KZoY10RNdJkQqOGUvJHg0B96mszXbUX3EmZwITDsWnj2oecT0skBKdp07dAXTvfchWbW86bvpbO/4x8V42uYUBtQoCPFEtKRXlUKK1aRmOd418VmGijzNul4Ne4XIKfphdMqAIXP0XCi4HcaKo+7LW9c8FeVCfdELozB+rGwaLk7j9gUaBzLG+/eJRraUkTv2y1+VcAP+IXpbFnEsbrVYxYLUNiFsHc65kpYxD1zJ37eeQweIOr7qtYSa3OTK3wEn21uztPnjmB+kY7s4TuoXuND6EymOZ0hb4pgUy+Z4gf9FIvTBTM6tfOarmW8pVyBUF77V6+ODORIPj/c5v8jY1PNAXH18Hn2AT0GGSSiW/lbgEZAy8p9ma747I07gDtdNbvTQpq6YG5+mgi62pYGP6Pek8yPARQVSyU3z/2YtTlWxutmXd5ROWFNVEaZxLLZLCW0u9+jDG64ztzT37/zpZedvBnx7au7BGN9iqbOLoRgeU4O58AqfVeeYk72r4idFqIvyCJZsvuueCNd1iMostFRGTgKgWvuZ5Dz8BjcntPRFv0h6Ve7NIYypx6cemaPMAGG4th47ykhV9oN3RcxUwPb5+aU4vP5ozYUcM8chBaaNKsbdkmB0s84UpbF3nhO+lxlgu1YIkIlH/ltEZn8aesa8aCrfcZM9RutIqkGeYZiySfO1uC9JoeXfq2CxEuaJkBO0NazG23XshSNliUUJkiJU9atGS9Q5xKxTmiJ+Bgjz73p+8q7t7Yzphc+l0HIiAuIgKjBsN2pooWILi+DRHCGiHzyp1MN84DcVuWNThWgt2Pl3akDPwlvpcEsTMlW1lAr9yTQNs3dkIx8BjAbgJ2a3OnpbBrgYf8BcVKGjFJ6fPdOKkbqJWa1NHdwCGPqeIKeU/MBVK91fR8T+l9mPbC0KKyZiJiX6bOT05p2lLnFvxhsHI8B1RqdhI/IgMVseM9bdWraJ5dR5cgPy2ah/oaLCp+pWNbF2Govn4dB7uubI6UyKIHvkteO/MFD9t06zDagQ+eB9eC90FEiZhLVV/3bg0ZLMDLY8vmVQtkaKhhncYTmv+f03N8OGsHJxaIfPMvfScVMvo+NSSC85q7u5f6HXfYoN8cRFHATSxUXFs0SuBFn04QxWYYnF7uNFM4COhUV+a3HEsTQSbalvjPNYC1qFqmv08eqTTh6A35JeB8+2WU7PWVKEET7WkzwdgZRbQEu4Th5KmRTMPfB0LtSu1Ds/74e9hs2SKNuYTw83oUxMSMF48zmtoA8FFO8PH4a1ZaJdkhyRBCvg5aUWgvIEHBa7P5HACXiI6zxh6CF+7KZZl84ODGc1ZTMFzedG2AM4yMHPorixWvcnS8q82neSJ8gsgNeguBAT3qxjccow+7yFBkv65BwtNE0umYlWmDMOyyc4JMk8NIgv1Md5XSJSdtIIlIJduuQzvP7lrnZRiB829PVj0IrdxXnF0WFottlcMG2vZG/3TjXraKbmKnsF7jqxRDfnMgou1p8o2aoJR3vZvydA64QxxsfufPGTigF2lFqSutmH4ebRjV1NzVmlAhRjnRkPIq7svEDjg14bWSkFsDrFeSiyL7RV3HTxGM6oggHGcFBvQjWIMUCn+p4ys68mQKVQ3mETuRorJGkfhQKeBoMVV5r5gnxSDxOpDvdxLFAPLeLiixObMzfSJhhZIqLVJYRYEZyADcL8O6svJorJ7tNw4sHwqFgt5S3Tv0PyGtFbIDgIxDnQ/SsBwovU8Zs6gmK21uYY8LghmilqwjvnnFciA6RmwLRDphOg7IgwWNej/6965686bQrklxDqu7cnEJx0mUEuaw98OtzOXFUTNLUaZyuWTMLGakvikgqZ1VFt5iPB6aULqXp/pks1EfTACBzARnIE0PjvYD/U2d3ol1sk4Hd5GvMjv5fqm7N6po0SqksoWH2DeOd13WlS1AKfJMuoNRhLX/JboyLQ0KnmybS9ETh6UD9jTZAlqMxDPEUz8/+ZMe9HXWl+Ml1m3eYqIf6u0SBOsdaIMTAHHG+B2u6gnPjC/lk/AFdso6GF0UKAkr4mP/55wqCNb3AoSymA4HMvmmZVFZ2bZS+0e0eSGb0VmfTeUWmSfRvhYCLdl9mV1Yk4gIhxn1dPd1tss79YwpXlJwR0BDmuwKFgLNR6wfce8fEDe1ck3NB16P7btH367DakieZu9rAt0uJZv84c0xQWZo22qt27+A2G/wtsEfi/SzTrHPjtnHWA5sAnYgdhCx+knocMh1te72tSg9GnvhKjKiQUxfuafpsuzc6NC0S5i7pA1M+bbIPZ2LSuo1koYltOfPJXxGyV0d2Ws4ZtOOatb6yJASR49Y0QBPoCnWb2sS1cmDEMtEAy3f1/9Y4zJo5ZV7jZAQVJERr+dB2S1O4P0hdQG/DOsjfOmwgIBYipIz+XH/YVm5P3d+q9ycz0IPNiOTAwFKnvrHYyjCjhkCOkYODpd3vtH4qhbIRmineqbre72AqbnNci8yiU2HyctLSPNvmLhkA7U1vKEATCXGvxbDCcKYA0YEn1kCYWdrewtDteiQPPsWxnHa8B3V4h/tBAxbIkLrQkHxAFi3k3/OMxY2OiPSaW+UyN9GxXB3TEit6EbeR1+ln3WPedBmeIl0uwaV/7KpvHiMlcECh/79xAeIlBrTKenUpUqvQvQYwswiwBC9wlCu/+YhH1vStq5wFZRL6ysw2aCIQAEIplXIsQu9mmjCC2mRJGHJR+DCKaebuTekqEv1omAbJNQ3gMqssWqdgwoRXmtfiXZgOugCliL3hRu9ig/GeUH/BosdPLKQF/52zMBg1BmQBbMTLxOnFHtATpsKMqlRohq0tv463Rn0N/5XL39qTQbaMlXChejUCSPXZE/NnGlpcEt0ZixaQVvLjVNhz69xJWW0mjAxNnCMg6gb0wd+GnJAIohl+NmbZ0kgG7ODWj7F5xyYxamky5HAG86eUsMVv26zqUaKh/Vgfij59LJboLxR8y2GJPcubW+tjpdPzYfAGti8wUM928RfhGQ5fhuwz/CnNaDO1GeiDvnmI3KBZiK0ib6diSDQgU7L4juG9Vt1Z9C7f7xvW4AwtQj0DiAz0zUdZyh8ni65mSqsEvBCYtSLoPilAhel2HeMXTf36Hybmz93agImbr56nXwZ225zMGXv9CuLE0ichjZKiRYXISIpR9cjspYfOsdPwiProh2RdZFIa9UhKx4WCQ/BHu/Yqs4zdTKfgswfus/okgYqAFQZDMMo6pikzdCfcApxCpCsXMT+TjJ8JmuG0ilXnWKnGSVhCFRqVQUEANzmYsHy5HeBJh/f94E/th2REFNYmp6VfHpkTaT31hhCA9n0Xg11ZFpXNX9H93PjtZoOBsDSpo30XecIJLfNCXt6cr7kXoDU4Y/tqrz2kowebctRITDpyunoloxuK/3Mg3TtoDJPMx+1N2mqi1Ni2h17kG2v4PIUlyAUKRenAacE1ecUeLFAaFf1tpM1Wxunl9eN/w38mazbKcR8UihoNoPWPmIToOfxzjSWWR1u4HkCBiergn2KWb+/hy83nDHF2Rz8mNKGbYKWDIbrcjcqvbwlDswyhBiz9mVzJUlXgxD+jBMlBAtldPB4tLguC1M6LJurZiYsXTqDC5iVeJVJ3AtsM771S4VsKCo4snZKDrZECEejRIHpsN8IfDaEwwnQGv1HitdulMlMkjXk/l6iTXEzXr7k0aEFhyp4XzLZAl6PTQb+KzWwE94YI0eOvaLlurEGZqYk6dQ5OeKza4QHK59o4iTSjer7lB96LDjTXZcaJ/5creaqPVqbXMWtGW4A/95f9yucXempKDyvJnkV3BFLANlLbX8TYlNisLelKI3nDXaaI5nR2V+TCgSp8BR6N8ck1bo0gibLuwA6oVHLTQpJd0TKQWLSnL540oysCNZwQszXFkNiUKZstvE9S0fadSdOZA3gORygvsrZnhoDY0aVhxJVaN2DSqj8iOErTFSdtO/ZufY+jgIZdrUGT+dZ3L2WghYqxxeJMsWXIVUhVUKj1SnQjULIx2ClIBvNP9yNGUHV79AguincWyV5AXboYqsESBVu2WTw1SdHi624QclqumFz/46DlejGabNcBNQ4vZFQTlrZyHB1X+OO17F4HGF5eyOIBy1Wao7AR3KdHsoBHaIatBFHupVBFDtrXdrbKTtNnRgickCY9qEwaSTkGOv/Tie/R1fb7KhT7LDh10B+2fKtFK6K4b1UJaqcrY3IWXRTqlXN7ocyz1izFiuWzsMMgp2dXl3+PxgYhBLxRUClsSeDBaB84pd4VOcwxRmxrgCjdCPs13/4Kj1b7P0r/4E5R4AiaaGrcNurGfHIP+9QooicrisWmUDesm5vsre9pbVQRs7tOzGWh36gliAdudARvo1DlWNdkEho47cMgfCzs4E/zTWlUn6LqYaoiV40QP3slUFmpVUiAjqggGPXpUnDb5+1DXVLptdHV1wYwyVdBNYXOQarpTf0qTW4Mc/QF1ewftGhUrzm7kfd5cUAy0kvjSS16/9t98n2v5eHSLj9ZDeSucIlMeTCiSjAquPPFoO05ZnSDugtkD+HyPARJZ0ghF3cPj9XBflOKOS89PDMUfjaV12UNYCr7PbWDSDy5UZ9trZ0j21fh3qINeUEMGT1twcpuDYaBpDpS+SqAxErjqa7c/dnrT23u5uDBC9aQF/CzCJIgihCoqd12AazbVaB5w/eMin21zKfI/ZGMz22pT0ounauY6DRP8kiqTOH9BrKduCBllNGBLYZZgFhktpLnFhZRz9yYVAylp4z6cHZfeYRkim6sfINDsqM2wH3LpofruKDJ8A5gMLfltY1O0VI6eIkdL9jRs6lVv/iX1PPHqextIcENGqZcH4WVFIMfbgopiYbfhcOecBCEJBCySntc/VJf63qzz8GGk6BDfwde/bRyZ9HdDcSj2Li18sLjyxyLGtDg6ceDEnrq2MofmDqL0+CGvYqaoguBZjSnGBqDM0VX0B7XSac3taWGScEVby6THeRtXSmn2EBQ09B9+y4toePkoWRTZmQY+xatIeZa3aRR5uwbADd+c6kvenTNPYaEOxTp4NFLdXb7aNdPDUiI9fDqP3OivKFo7cuEdqZkwO2RLLNE5IQU/9NSXrG6trq/shq+jFWQ3pRwIXRAec4ACKKbBk53oY+o6l2H+8XhRX2Hik5KcyXWB06z88Flvvv4zYKUiOuRFnIGOiZI+TwUqDbsDPBM7wiAP5BvTJn+0x2ZU9QuRIYeGwr86vdaWmhPT0WgfKwjXrDhcCkZYTNEp73ywQGLE0VrXz5dYDe+dMYtBHq5wxuWY5wLLmfElh8DcurHdjfWvqEXjrrABhhM5mNroSeOobcvo2YDKu/PYQ35gdKWNPzDP1IRo1scwDct1M72SBWgLwkeFuKh5zih3KLgTl8PePehtIvg5T0zIy0zVD/aIOzrANuPL64JE7xrWpDT7xAYvOmZBtGd/u7m9wglMPEZ2L03kRxBey3WV9p3Hf+8R1MXn7lt6moPXOSEwSsU8Hn1ndQ+Fy13uJpmI5TeanSEqh9IvDrj/iT3CYSSQnhhZnfrHKMeAW5XO43IIA0fFa/71CzhJPBGCXoCXrhjHwIl8Sk/TlZ9joQZ2moqDQ4S/uGlH2/IfJEpNoGIW6bZ0V6ZOuFJP6xeBQ/nuf34A3ygAeNAtlGDMAnJJE/8C/z+GxCKtE2KS6fwCE+DTq/ncgyAYGGG+Gb5dH9FpkLxne3EaZfma7Y8nC4OI13/GWoDgfTWfpSjSInVlHMPW/KSFS/iWJj1SfX1bJ951WlvP0ySI8Z8IV8zqYeShCZfuQjhkmd1jeDuhkmdxzW9xnBfksI4UpgJnP3htm+AQEz+M8R00RbsZ6hx+ICEfKZdUaNLR3auwxar9nWgquxgbGLrILsJo6/jDFr+J5JlmF/3jcejP4G4D5+xhB1FgYlKU9Jtebu3mCOdCI1biFxz022lJ+naS8YhYgFIBTAXhJNCjFO9TZ1o2CT32NxmYOGuZcz1168PDFpumrbdR0w3nPWws8qFsRjeF2rxtJcwfnnYKoJIocHK1EXwmCBxMFARjLTJ5yqbyEeJJm2wDMFk5FCCBzWuiT2S6q42pUw/FX7gS1yG6FmiM7ZbY5fUle7QrwPhBkO1aQMh1qQLtASg6dg8uwP4Zo4cKURD7m0RVuJ+sVAiJ8oZDL3Pxu4JgteA1pUTsE7wcbi9sjWre5iTMngHeMR0Q+BV4wEU3hdh8wfi+DHilHhqM98/UXmlfLZy4gfeDmZDO6pIwxRafTaFp2Sqa1KHEO0T03MAL96GxC7rD9FYJqQj2X6MSkrLucTYIW9uDuygKNho5lqQzVmEXPnKxvQX/y3d3rmdwaNlZTbSfXMue32+GF4kp5OREIbPW9marOzNH8AWhkdFhEO0PjF5tC3PYIY7LX0wu0rzGIwsPAcJCZjsBIiOr84VdPfCA4VJXV9jAch5BIP67lOzoPphdwCRP69x9AZufuW7A5PZZT0qIWUXQsBnUiLYVsS3rg0yf8JpSwhDk1Kgp50jGTnCOVhDx9iwtatLnSMp2F7LNJ5Brdh5GDhDzJCKx91j8WH+Vy2ZSV8r79z8RjL0QaM2E8SG5lviiub++nBAq8UdOWYXm7vI10kl2ooKkpSR+Ld9UXcdH7EakE9rn8vstkNDSOv/xgbU/A0z0MLpmWu3uKoqxMX6TV3aURyvk0PyQbbKhLZ6z9TSOMFZ+nMoS8Gyz1p8sJ5bS8Git43LeXFmHW5r+ckRXFRYfz/2sT9nn/AOuTS6UyixRTD5rgihT6KAW668H4hJtClFGo28cnCeVeXRQYMEUXUaGa50Uf61GoZgH/2/BWGXhrPt+56zaroJVrFGuSiMsSaJJKT1UM6sHB0TQT+HZlfc3Ez21lpoJdhC9aZ/aGQrKfuIGVatlZ+t8wXw9wL553oyhSoT+5GEgDoYUzL6oJNKocnT91ZvQ+QOvt9pEIQ8XjTI7vI8uyl8J4GG2jRl7itkIKFSeIS+lXSXBqahXssPPMIswtzFi5JNwb0kFbHIU6fkUgymWWzlJQiU6/qx0sssqDuCcwyOW5cdG4W34MsshASLMm2wdc4SnsPmYXVHQhH4KIeyt5JtclQ8rar25cdifABEUsAzN27yZWG+1rTLiCKiY1uptM7a/RwW7kqlUCpT9Zvfvxa1PfFawlCRKKsPhukXTirKJEi40zf9FLtn0I4yROAjdSrnfcffIjTOdfpDsupoeO1sCC7RE9q8P6isIqcqiG4EZlyYCVIFfmyd7y3Uz28RXb3J+CsiH7759MNaaxWsAYyyMLtQ8CseJyn/5tKiVGlAVFtLZ75hjLcX/UmOqWsTvzXr5txzu6ClYI6kfm1HhQxWrQrz46x0p/RjWA0339XS33AHUixWrBPrhvpzaBwL57kyh2H73hyQlwXikZRMiVaqSviRi1Y9ZZSLVTJU0ifveXqG0NhDN1FFROjq3c8NrDAanvWhbovirO2MBEuNyVRZBJPmoB5AWfN/awZIVYsLjg8YmcNqnX6MQNpOzE7RkhicukVpCUVc+5lkh9+4F1wNzQIYFrcd85bOFiMv2E/O4cN6vorGaOfu2HaliGh4RiYt0SKUij938dX6qWzwtLcLJENdme9omo781X6o/qDo6Yke6m7Xops73Xe0UtXzvz99cqw6ZwUU9N9iofzejCgIt/VGqDzudl8GcEmstdTnkKRgYf5C8yXr+T4aZphmYqSIK4OUsTczQSQhFFa9t5SihrzrCWlS5mNBpnPBBmj10ZAz2PQ+KxTHpfrZsRQArioEW4av4+sjz4He91jTyP+WIbpdrS0yTMT1v0utvRFZixVrfFWmMEJ8pIWJA1P06s2m8URnShp7RLTz3XDWdDhmPci0eE4dq1sZ8lH/7BDt/2qftt/TvqP0c2ui+U3fzyu0DNyekZZ+RYOjvYEPQgQjjnszMBC8QuR+o38V6WOId5KRW8D0aox91LBe7NdYhbS6IQu+ivOlSk4rX3nmxArfNlOZO7Y1Ru2Ju5sOLcQO74E7Ite4f5bsk5P7LxfVcY0WJSHOUxlKLmvN3cc8nGwn9z5WERf1OZQVi2f/aqem2/5I7ic6b6b2Y7qV529G2/fvkl7vz1KbOfE6qlXe1HU1z8+THXZCNWam/44AqxXzEWl2Pq9jC0O/C4+ffYey4ijZUlcmlHO3Keh/eTZBDFnS17fHFgPM9AIKri4Pnd97hF3BzhUSPbEXULxprkSdjfK9mhimaj0cyok0Iy3owIoS53LuliyJaJdNxVdCelCGRjVXeXy2kYfSgM8GzqozBv3nvkDKOr7fwjeJfiH3rPN6WXSIjbKwrZhGImVUnyI5pNmVG5Yd6UiQtykCgaA/66FLIhyRs6SE5LQ18U1CH93EAcIT1qRJzam7hfYUIhVBQAgEVFuwhHoRQ82G+Zaqb6WyN5xpdM4ptQu6QCOZe2cDTO1FkV8CD0K77DmYCr5q0NhYnmkEzX6WTULQx3g0jFLi984+G0feK1RHSy6ljzkfjvLjU3sx4+RJGcv9xpkF1Wh/rbcTHGGoJaH9/wFUPgdrSJFZNJd82KC4D3soTGQbbV2+QAfKx0TpwxF2o91PZkfZbM38MiTNg5V2cTz68xhXwRpD2cTVxhqFbEhITc6iobaLuMIiJotJaqRUD3WEYIX7XHXGFZH2OUlRxwdSPDY2rNuGzZf4G6gRDGaAvrZNWWUHym1bhXK9AQuF5+hwunk9X4jDR3P63WzbtvJBWTxuITi0eGkovnYWBasS5MvPGwxEKWIK1mZUoIUX8zuWjQPZ8yT0IYjEdgwAH29WnkXeqbb4p2z5pafcIpAFOpwJAZuKioxDoeS7ZoZM1cvtUVyoSaOlSeTDq5F48QO54GH8ZdjvRJpo4j3NzX0WtOsUyrQ1SLrpTtdON/woP4tUS5iv3AzNiTXT1VBjCq4bn4kqh4KoQvOOKd5QTqzRInQn7HazYlz+81d86nZfILQk0eReY7/HAXPpGggttrDXbHoK2FsqlnooaB7PpAloMxEJ2dtV1pOiH4OkkacHDDGPsMFGTpwFe6E+Q/pb7oKqixHZnBpor93+uyy63JWniGmJAD/K4a2NnVR/J9WxT4tpepy+F0vFidYnhlOzDt7NpXMGSsnR/x/nE1tWIzOSPSF/1j6ZMobePSNMECB96I8dZUrpb2NBv6R77YCjtqQ7Q/r6eoEXhuhoa2JxMXnWM3wbKpQ1/AQWOltPeCdBW4CD2WsEw7YYL8Dipk/b9zOvbXsRG21fO3OhaG3y9WMP1Ws0nCFJQ0PENu6r1hI4waFZ8gcjvg8ALYIQ7AgYXTMSFJ2t6xCwKhMMYqs0L+LzFYF3qJJ3tQJ63jl7M2aSYC0A+XOr7I4ydcGgLFg9b0XTgnJa9bE3+lV4QO4MwDQNV2iRdizkPTOw/ZhFKLhGvJj2RLFOrIKBQVWSxex9tU6RlllYH7xi/t843AFlLaoc2TFdIJ0wtFXtZI7IKsfDxH8KM7c91T6Ku1N67McyYoU4AAuTedt5MawFGsxaxMqId3lJDT3CvpuiiTCCi+0tkr2pUSpcPj20EgCUpfivcJtrKY1VtlZzbap59LnDSRFL681YIuDD4NkMfBvH3EzfEI/EA1kr9Nwc4xpZc/pfHBeSKLED5zsN2m0aupfcQqaNwa9IeyeSOSzTM+3wtkib1bClj+oafOliczhB4s0XaRsvkkxqsR6GjJAbJQZhqwS1/Npz8b5+c6dOgyfueHEPngRvEsFp2QmziD0QhyGZYwMzb19uMdLpxgpJXc8s5XXZtqh1CVhrUvT8pmiZnReD6bfFNN/9qkSMAFB8gIcK6tIKKvFeo0UQ9xL1r5/4AeXStulBYb2n57I2KtQI8DHbgSIT9cMXZOvFJ4ovdfdCr0Fw1ULhvDBHLaJxY6OcMU1qy3VmFUrpzASkT+Vqoa/fPUB4fMBci/XEYu/rxCYcfZM2t16sz0OTu9xtWoWNA8v4275rFvZNs/b/P69FaTDh+DHclCfl39QcdW3WTKNXFiT/lmZ2nH/uM+GpE9df45f11/jl6TpIRuxU9+IApAswU8nx6ZVozQblLlhLVGTzPdj9L0kc9JxAw5yTyilPJbuctjSbJB9vX5V7b362YTepwntZIPJu+Nh3RU8PpZ6XD0+XXmjsXlTtDnYd+OpRCK32d70J2vlpuS/wVPxDo+xI7gCxdbt08P5G9KI6FCvmQDm+XqX1pO4eIPgAHA7R6CXElYx7kpQ/aVmflDRX5GCPDS1GdXARTYezz8A3oRYbYY1iFJlTIcdhawaimBRabw3mSFuGpDheooJvJ0Di91MHRcqwagbi9I/WZI0XdqqZraEdVdekojBp0HmKytuaf2ozu1XF8l6kUu3SXfu/RL2u/NbERfKBg6HBuSU5ZXmtZ0/XIjyTkZXdc6loOsz4IWam6d5jG8vv1xCaIsQlJx1R/2BSk9qGkfNTvhlco1a9WTsaDPPFFOXJd46eutowtjm5EYglXXX8UpvE0cmuwVi7eZWPmIE8ImidLb2OVV3rfMcz23Ttpas0duSMbVuIKctaPS84vjcIHnf1Ui3XgQ6EQZPPd/fslfQiM0O+Dm7f/FLtb99ak+pszPpbVsldIItLpcgVp0V3rnqT3WcmnEly/kM1HyZkoljzMDbaR1VD/sxYRWU3rkCU2pCffy3Uy/GLAWe3MfjjTt05ZuOPe5J+BGSIQL3pV6+YUGP8EIjbfnRLkbcIGTnP3OqDJelMDr9kTZI7CD+aX9YgbCw0FCPX0sgcE592F7GpzdNz3KPkltCQhSPQhIrmevHNUoysC1g4JWjT+wKjHUWQB4T7kSJq7y+V/EdFNAxlLqcWz2k9Xu2ambbVbYeCGkjN5Oky+BmcXc+esI4UuBLIl5CzvCTBzAdrxMexguEWPVLUvYXM5tzjoPxe4MzjUNvYwQatusotkLezV2g8ewtsr+sbIK+kj79n86ki6P3W42dHC3rS3A/dk2fmZMvbkBFvJJ/CiZzQ1+IsrF2iMaR1vz737IqU2mzxq3HCFZzmFvg4HkHJL0MPP5O4LYXOlQVPmis3LBmngaTZ/qP5WLox3CO6N/r8MuR8OBv0ujEjpEwKV4FJCdiKvXBOaGaqMUCgd2Q2dwMQor2SgJuRGZk8Rey8COJETzqaq4O1ynFxyn8/TrZVlKJlQ41IkjIwfi85qPGW2Ujv8Zf2DpokipQnx8uwhH2jKTPsATut1fXTCGfmbqKRdNlAuv0LA+hO0A2s7bdBl/MDy3IpD9Yni5mIbTF770gqf/Y7nmL70phxfW/pXcSrIgQcHGT4SlO+uee8MlH6ZkEeqkH79JU58gieh7HkavZZYehLMFJLjAcac5rwGluy0uUAIt/C26+KGT9Rsk/t984PlMMuPrO/58uYonKnIcC9jjs4hjdONRxAi9xhqSRjquXn6qlZXQnGkT3qMtz6u+KEg5do1NwrN+aCQVb1e2BDHmCnuZ2KZOPoQXOMoccImAIdsVGetOXKO0wNURlRS5OnUF8zlzC+LD+SP1XsIbgwg19tOpu0NHOiTYzGse5e8wP//jvouMvIU2qmk/ikLnmRviPNsUAi0RcCc6SNHiQAjgufPbF1cmlTXlzgeziDbr3bAbITLO/aiteiOzR7sfDny8Unu/MaHu2hZdNjhSmm3f0kH7LkDWWdixhGZrSSW0xDYoesw8y+xdmLTOsS+f0kd6SOAGKbqYqXfBaaSPPnIVbcAvZuVdtdkBduNaKLyja/m9YPMHHo3DIHeCfmSo2Es8UrLk3TdcmST9qFXsS6l60xkdKn+vw8NeOjdn0BrVLdOAoCP3xTobnjEgbTGPAtB5NUDZa2Fh25yH1+vqp/UT73JVouuwrV+I49wtFph5xD1vVmKjnkRrxXxqlFI0ahBpp2DeB8ENCWTqSI1tWIGSkSK5sIUwUcTvNT8FBJo30mv+aOLkdG0hvyi+ojW1pbp65Le0Jk+GDrAJjio7UgTi3MU8HIPpuP3HLU+/NbJmHG5WGvxvlSwrjOEKySykmY6ByD6UOQSM4zGd97XDyctaKVyhMTfmHv2yCkKQu/59SKgArWkYbo1RVDFYR6fXL7g/xHR7V3pEtckyv8W8HAvg0+fqHHloD9fTM5C/uF6IShzt65yj5pWDP6np6TMk+9XIPxWzAcNYu88spe/JlBegjFRKOeQVFZe21cWfQxpPGcmkedAl++x058aUOgsSnNZGTbGlN9Eo0sQXbjzb1o+YKvSvQbzRqoBp6sNzZine4SCi0lku2fkjElb1NoWJhPfJb26qSrzVYZDK5ppvzmHl8+wi4y5rtH9Zq0r4gQ+kBDYTzIGjmDUFPvuNJh0NmMfWe4RiA2TcXF1y1Nc2hRhPdMFwzZ8Dqse0rjqrlK6j1ewm+VhqcttlZ7zDRhE8rDGx3C/dLxu8+41cICdtrFcX7D8pUsaGEEHRf36/vucrak7blkxRC35cT3s7eMX44Dzva58OpZ41JdKU1Rim16LJVK66QaUgKMs0+thzSityp6iQDPGIFIDGIOdH52z9bbO16Pso2SNgL1X9Sg9wyBULoTI1Xg144ObKF8LhuYMoFlKIskKt/dkDioxJevnXuaQiMpDXUESoAVWqWKKcWPvFQG017IX6JPUJvrBWB3Rh3a1D0jwpdkdgtnyT/HesRW2+lTXzXLcko6dEol3MyM5zg3X08wgscDHzSaZjizGUfLwDE94eKLgaVh3/eIJ+yMFMW7O+UfPGwoUF88dygskIxJzqzFXiuNfpWBpXLFdD3hzjFMwiQkgwE+isANZXOQtUKEgbKQg4IZ/wbkaX/3MKK2EdbW9E2p7eMTGLR4ZgHswLrfjCTZ+Ko/okD1vdgkvpoFmxVmnHCnak+oUNsk5Vi3YujLAR849t9FKqEf2I67o/E7ST5GOAq3MTMwLu3NQJIq8tOjYHFPvi6xkfLOX/m8tLd70I5aE1pbFGwN+a9vhI+fqmNDz07rYOaQsOlB3+yKr8CJ1od4Z4/wJO1+Rh7Dt0GbfiV63hPiUeOv7WxpgBaA04HHR51b+vd36K59ubPO0zSypSt1BPG18iLO1pfoQVdPXA9QkHuxEknZO/yPj6uzlh2Oy/4AjRfXnN3UbrV0iNHcKFIF25NdPuoa6yMBnyUPZZdiTGI1OtkOgsvuk0Sb478xA3Wm5kuero6O7aJwxEV147CH8t5UAJsV7OkU1nZDVZ/hLUCbskTZ8kE1nySJ1AQxvg/n9QLAtp5m04XfyFeB2bw33YEjLde+KOoVGZACgNZCdi/5+LT05OHrLlwYk+ucc440BA7yZ/UqXdNXz16AydWgS7qtgiQGWctujiGZ5BHXuMjXbdVMq+QjokJwiEY4LuWOKgmMmHwjsHANa3IGSQrFWcElJ1AZzNG+Y0A6p2BMSWZihXgeb+OpqkPV1T7h7W/gLJ6bzuEXlcs+ROSSz41WU/wXt+YHnmJ4r/3MLmhFhCxF5JhF9cR/ZB2PiknYQHXvr5CA0DKTczUdRUY4xXdvNj4G2le4DaxnjfNKYjORTLsMAUbkO3knQE3VRUErkUZHf1bcowzgP22EAlPDkem1rE8QEClJz/v0HmqDDyir0q1wWbz8pneybOYestBtqFnib3wKBh28zO36IkA0AAQCeMGVRVAz4V6fNru8q0N3ssM1QMZZhU78DBuCsfry7vazqEVSwbAqMHEK8lcfon9ZB9HaNEhPI3P/tT9B/MNP0feSvwJIAcHCIPETF+u+Q06LfyEhDekK7pTN+xv3pXUtTVLAJ2AOI8uITX1mpHJdCYZLpKInsr39u76Ujf+VzAAAAAAAAAAAgqbFR8gq7LFJNg6yaDCRp1gr/S0EiIvMbxLNDGC9kQ8y2c7RsF9Nu999SgIsTpUIOUtw3d19oDSNstvkihUtJ2wtyuOmMd9wfBJWR0ufJK75CDiHsNBrio+YlUvFdvZ6hH5jbbmPehVIIaWeWQWoCQJ7Y8MwyljEenvxN9NZBseVyVDRYemylHqXTgOPfg86i8IkXCu5kuwZvLDuJrH0v7K5Xdn31e9grYeSQbjtprsRSYPlcORtSkFhtVb3neaR/8mNIUpKKi8c/5WYuGrAzZtNqPl5Mo0sBIGfpQhnj2pZU4fw4BZTtyL5j5EfTkp0CXNHA1ak+TBONhPC3apWi1BymckDsn5QVRSCVepw1Bk42gB90S1DM3dLPjl0wA4ODVkw1MeDo7D0iQ77msOKhlfgnSsKXL/zL+HPtSUiX1+KtgJG8JTKaNICoIdC5k0ItiyO2l5ZiJYU9/5iCIxpSzdof5absWnXIc6pz2GOZnvYmEsSG4HI2/mjg6yr578mrsL9XIQhw5MRu2zCJZEyu5BoDPMRFo2uHu9SSOIDyekxSymxoUeChP95mUX0dALTolXK+k7TCm0Z/0uwxw3zCfcX3vom7O2/hxDz+6v/yZHLHQomlzXslOU6eP1ZgC8UWAiOV2TAmfHRMICpHpBjJ3WeW3msJ+gRSV1egpVKTSC1P+Bj9WSGXGXuATDlHrsLqlQ+/IAQSKB4cWsZi85KiOu78yL/7uxs65KJ6tUkdBCp7KwIbHmfCgATEBIcam6IW9utXFgAAAXFDc0nCwQTSpEpQtwB0mem6+YC6jqOORLO0rSe7xP2spTGYCT0KSHIMwjyQWTHxEhdQxrKTN8ZfZMLrCyZ/PCKaikyUN6byVBw7DI260csO0B9tmzP4ITzI4GR+CEBCjpjE9nFhJQClU+Atc4lesetPcWlad4XkACk9m7FqrFt2j/b8mYFj6+zuzQO/mW8G5+Uq1WoNxbhTBQIorTqmZwA+WlW+gMQA2qoQhfFw/jAY7zAtDTO47lkSsD4QvtfgAAuTGgCmvVw+bIznJiNg7/RrHlMh1T61O5iP3wgBmWdQZV+6j7lOfURgurIdnJzsWOB9BbFhwYgKDLe1YueSnDZvGa4N1tR6gEMVxmeb0YszqczYp0W+BwOgJrgXoEsukgVVXSz+mhFqvHTkZvMOod3+ocQPigrqLaTR+4djI5kexHfyK3ZlWKulQIwSZNKKN0xWAAAAAAAAAA==";try{await S.decode(),n=qe(S)}catch(h){if(n=await r,!n)throw Object.assign(h,{asset:"catalog.webp"})}}let i=[],s=!1;o.then(()=>{s=!0});for(let S of n)i.push(e(S)),!s&&i.length%8===0&&await new Promise(requestAnimationFrame);return{native:e,images:n,tones:i,upgrade:a}}var jt=3,We=Math.ceil(_t.length/jt);function zo(){let t=document.createElement("canvas");t.width=640*jt,t.height=160*We;let o=t.getContext("2d");o.textBaseline="alphabetic";function r(e,n,a,i){o.font=i+" "+a+'px Inter, "PingFang SC", "Segoe UI", sans-serif',o.letterSpacing=a*-.027+"px";let s=e.length;for(;s>1&&o.measureText(e.slice(0,s)+(s<e.length?"…":"")).width>599;)s--;o.fillText(e.slice(0,s)+(s<e.length?"…":""),0,n)}return _t.forEach(([e,n],a)=>{o.setTransform(1,0,0,1,a%jt*640,Math.floor(a/jt)*160),o.fillStyle="white",r(e,73,64,670),o.fillStyle="rgba(255,255,255,.81)",r(n,132,43,470)}),t}function Po(){let{COLS:t,LANES:o}=zt,r=new Float32Array(t*t*3),e=zt.seed;for(let n=0;n<t*t;n++)e^=e<<13,e^=e>>>17,e^=e<<5,r.set([n%t,Math.floor(n/t),(e>>>1)%o],n*3);return r}function ko(t,o){let r=new Float32Array(t*o*12);for(let e=0;e<t*o;e++){let n=e%t/t,a=Math.floor(e/t)/o,i=n+1/t,s=a+1/o;r.set([n,a,n,s,i,s,n,a,i,s,i,a],12*e)}return r}function He(t,{native:o,tones:r}){let e=t.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!e)throw Error("WebGL 2");let n=0,a=[],i=(c,E)=>(a.push(()=>E.call(e,c)),c);function s([c,E]){let f=i(e.createProgram(),e.deleteProgram);for(let[d,l]of[[e.VERTEX_SHADER,c],[e.FRAGMENT_SHADER,E]]){let b=e.createShader(d);e.shaderSource(b,l),e.compileShader(b),e.attachShader(f,b),e.deleteShader(b)}if(e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){let d=e.getAttachedShaders(f).map(l=>e.getShaderInfoLog(l)).join(" ");throw Error(e.getProgramInfoLog(f)+" "+d)}let k={};for(let d=0;d<e.getProgramParameter(f,e.ACTIVE_UNIFORMS);d++){let l=e.getActiveUniform(f,d).name;k[l.replace("[0]","")]=e.getUniformLocation(f,l)}let M=i(e.createVertexArray(),e.deleteVertexArray);function V(d,l){return e.useProgram(f),e.bindVertexArray(M),e.uniform2f(k.viewport,d,l),e.uniform1f(k.insetTop,n),k}return V}let S=s(Ne),h=s(Oe),u=s(Ge),w=s(Ye);function p(c,E=e.STATIC_DRAW){let f=i(e.createBuffer(),e.deleteBuffer);return e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,c,E),f}function F(c,E,f,k,M){e.enableVertexAttribArray(c),e.vertexAttribPointer(c,E,e.FLOAT,!1,f*4,k*4),e.vertexAttribDivisor(c,M?1:0)}let B=h(1,1);e.uniform1i(B.covers,0),e.uniform1i(B.labels,1),e.uniform2f(B.labelGrid,jt,We);let L=ko(14,14);p(L),F(0,2,2,0,!1);let I=new Float32Array(1600),W=p(I,e.DYNAMIC_DRAW);F(1,4,8,0,!0),F(2,4,8,4,!0);let nt=u(1,1);e.uniform1i(nt.covers,0),p(Po()),F(0,3,3,0,!0);function K(c,E,f){e.activeTexture(e.TEXTURE0+c);let k=i(e.createTexture(),e.deleteTexture);return e.bindTexture(E,k),e.texParameteri(E,e.TEXTURE_MIN_FILTER,f),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(E,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(E,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),k}let Z=e.TEXTURE_2D_ARRAY,P,ot=!1;async function z(c,E){let f=c[0].edge,k=K(0,Z,e.LINEAR_MIPMAP_LINEAR);e.texStorage3D(Z,1+Math.floor(Math.log2(f)),e.RGBA8,f,f,c.length);let M=document.createElement("canvas");M.width=M.height=f;let V=M.getContext("2d");for(let d=0;d<c.length;d++){if(f>48&&d&&d%6===0&&(P||!E?.())){if(e.bindTexture(Z,P??null),await new Promise(requestAnimationFrame),ot||e.isContextLost())return;e.activeTexture(e.TEXTURE0),e.bindTexture(Z,k)}let{sheet:l,x:b,y:A}=c[d];V.drawImage(l,b,A,f,f,0,0,f,f),e.texSubImage3D(Z,0,0,0,d,f,f,1,e.RGBA,e.UNSIGNED_BYTE,M)}e.generateMipmap(Z),P&&e.deleteTexture(P),P=k}K(1,e.TEXTURE_2D,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,zo()),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let N=new Float32Array(21),rt=N.subarray(0,9),O=N.subarray(9),$=()=>document.documentElement.dataset.theme==="dark";function G(c,E){let{w:f,h:k,sky:M,pos:V,focus:d,next:l,tracks:b,typeIn:A,window:C,home:y}=c,_=$()?"dark":"light",Q=y?0:A,x=r[Yt(c.from,b)][_],v=r[Yt(c.to,b)][_],T=r[d][_],X=r[l][_];for(let ht=0;ht<21;ht++){let ct=ut(x[ht],v[ht],c.progress);N[ht]=ut(ct,ut(T[ht],X[ht],V-Math.floor(V)),Q)}let Y=S(f,k),m=E?c.gather*c.corner:0;E?e.uniform4fv(Y.box,C):e.uniform4f(Y.box,0,-n,f,k+n),e.uniform3fv(Y.centers,rt),e.uniform3fv(Y.tones,O),e.uniform1f(Y.u_dark,+$()),e.uniform1f(Y.daylight,Q),e.uniform1f(Y.radius,m),e.uniform1f(Y.sky,E?M:0),e.uniform1f(Y.collect,E?0:c.collect||0);let tt=n*(1-c.gather),et=(c.portrait?.337:.411)+.034*(1-M)+c.parallax/k,it=et+(1-et)*tt/C[3];if(e.uniform1f(Y.sunX,(c.portrait?.716:.52)+.067*Math.sin(.8*c.landscapeX)),e.uniform1f(Y.horizon,it),e.drawArrays(e.TRIANGLE_STRIP,0,4),!E)return;let U=w(f,k);e.uniform4fv(U.rect,C),e.uniform1f(U.radius,m),e.uniform1f(U.phase,c.landscapeX),e.uniform1f(U.horizon,it),e.uniform1f(U.opening,c.sky),e.uniform1f(U.segments,512),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,1026,6)}function J(c,E){let{w:f,h:k,scale:M,driftX:V,driftY:d,from:l,to:b,progress:A,lead:C}=c,y=o.wall(f/M,k/M,l,b,A),_=h(f,k);e.uniform2f(_.u_center,y[0],y[1]),e.uniform2f(_.u_radius,y[2],y[3]),e.uniform2f(_.u_pan,y[4],y[5]),e.uniform1f(_.u_zoom,1),e.uniform1f(_.unit,M),e.uniform1f(_.roll,c.roll),e.uniform1f(_.depart,c.retreat),e.uniform1f(_.raised,c.lift),e.uniform1f(_.radius,c.corner),e.uniform2f(_.drift,V,d),e.uniform4fv(_.target,c.frame),e.uniform1f(_.u_dark,+$()),e.uniform3fv(_.bands,E);let Q=0;function x(v){let T=8+4*v,X=y[T],Y=y[T+1],m=y[T+2],tt=y[T+3];if(v!==C&&(Math.abs(X+.5*m+y[4])>f/M*.91+tt*.5+70||Math.abs(Y+.5*tt+y[5])>k/M*.89+m*.5+75))return;let et=8*Q++;I[et]=X,I[et+1]=Y,I[et+2]=m,I[et+3]=tt,I[et+4]=Yt(v,c.tracks),I[et+5]=+(v===C),I[et+6]=+(v===l)*(1-A)+ +(v===b)*A}for(let v=0;v<y[6];v++)v!==C&&x(v);x(C),e.bindBuffer(e.ARRAY_BUFFER,W),e.bufferSubData(e.ARRAY_BUFFER,0,I,0,Q*8),e.drawArraysInstanced(e.TRIANGLES,0,L.length/2,Q)}function q(c,E,f=0){if(f>=1)return;let k=u(c.w,c.h);e.uniform1f(k.scan,f===0?-1:f),e.uniform1f(k.index,E),e.uniform4fv(k.rect,c.frame),e.uniform1f(k.radius,c.corner),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,f>0?zt.COLS**2:1)}function D(c,E){e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND);let f=o.bands(E%144),k=c.gather>0;return(!c.hills||k)&&G(c,!1),c.map&&J(c,f),c.hills&&G(c,!0),!c.home&&c.typeIn===1&&c.end<1&&(c.cut>0&&q(c,c.next),q(c,c.focus,Math.max(c.end,c.cut))),k&&c.seal<1&&(c.seal>0||c.hills)&&q(c,c.vista,c.seal),f}function R(c,E,f){n=f;let k=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(c*E)),e.getParameter(e.MAX_RENDERBUFFER_SIZE)/Math.max(c,E));t.width=Math.max(1,Math.round(c*k)),t.height=Math.max(1,Math.round(E*k)),e.viewport(0,0,t.width,t.height)}function g(){ot=!0,a.splice(0).reverse().forEach(c=>c())}return{gl:e,draw:D,resize:R,upload:z,dispose:g}}var qt=.38;function je(t){return t.hills?t.vista:!t.home&&t.lift===1?t.cut>.5?t.next:t.focus:Yt(t.lift?t.lead:t.progress>.5?t.to:t.from,t.tracks)}function xe(t,o){let r=Math.min(t*.56,o*.45);return{x:t*.5,y:o*.505,side:r}}function Ke(t,o,r){if(r<=0)return;let e=Math.min(1,r/qt),n=1-(1-e)**2.35,{x:a,y:i,side:s}=xe(t.w,t.h+o),S=[a-s*.5,i-s*.5-o,s,s];if(!t.lift&&!t.hills&&(t.lead=t.progress>.5?t.to:t.from),t.frame=t.frame.map((h,u)=>ut(h,S[u],n)),t.corner=ut(t.corner,s*.105,n),t.retreat=ut(t.retreat,1,xt(e*1.38)),t.lift=ut(t.lift,1,n),t.typeOut=ut(t.typeOut,1,xt(e*1.56)),t.leave=ut(t.leave,1,xt(e*1.78)),t.collect=xt(e),t.hills){let h=1-(1-Math.min(1,e*1.23))**2;t.window=t.window.map((u,w)=>ut(u,S[w],h)),t.gather=ut(t.gather,1,h),t.sky=ut(t.sky,1,xt(e*2.5)),t.end=ut(t.end,1,xt(e*2.8)),t.seal*=1-xt((e-.26)/.73)}else!t.home&&t.typeIn===1&&(t.cut=ut(t.cut,t.cut>.5?1:0,xt(e*1.95)))}function ye(t,o,r){let e=t.createProgram();for(let[a,i]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let s=t.createShader(a);t.shaderSource(s,`#version 300 es
precision highp float;
`+i),t.compileShader(s),t.attachShader(e,s),t.deleteShader(s)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getAttachedShaders(e).map(a=>t.getShaderInfoLog(a)).join(`
`)+t.getProgramInfoLog(e));let n={};for(let a=0;a<t.getProgramParameter(e,t.ACTIVE_UNIFORMS);a++){let{name:i}=t.getActiveUniform(e,a);n[i.replace(/\[0\]$/,"")]=t.getUniformLocation(e,i)}return{use(){return t.useProgram(e),n}}}var Kt=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;function Nt(t,o,r,e=0){for(let[n,a,i]of r)t.vertexAttribPointer(n,a,t.FLOAT,!1,o*4,i*4),t.enableVertexAttribArray(n),t.vertexAttribDivisor(n,e)}var Ze=`float archiveAccent(vec3 n){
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
}`;var wt={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5};var Zt=Math.PI/180,yt=(t,o,r)=>t+(o-t)*r;function j(t,o,r){let e=Math.max(0,Math.min(1,(r-t)/(o-t)));return e*e*(3-2*e)}var $t=new Map([[0,0]]);for(let t=1;t<=16;t++){let o=(2*t-1)**2;$t.set(o+3*t-1,t),$t.set(o+7*t-1,-t)}function eo(t){let o=new Float32Array($t.size*20),r=0;for(let e=0;e<t.length;e+=20)$t.has(t[e+19])&&(o.set(t.subarray(e,e+20),r),r+=20);return r===o.length?o:null}function Io(t,o,r,e,n,a,i,s,S){let h=Math.cos(i),u=Math.sin(i),w=Math.cos(s),p=Math.sin(s),F=Math.cos(S),B=Math.sin(S);t[o]=(h*F+u*p*B)*a,t[o+1]=(h*B-u*p*F)*a,t[o+2]=u*w*a,t[o+4]=B*w*a,t[o+5]=-F*w*a,t[o+6]=-p*a,t[o+8]=(u*F-h*p*B)*a,t[o+9]=(u*B+h*p*F)*a,t[o+10]=-h*w*a,t[o+12]=r,t[o+13]=e,t[o+14]=n}function oo(t,o,r,e){let{p:n,spread:a,w:i,h:s,focusX:S,focusY:h,zoom:u,tall:w,px:p,py:F,night:B,ridge:L}=r,I=xe(i,s),W=w?6:1,nt=Math.min(i/1.75,s/3.5),K=w?5:7,Z=Zt*yt(-10,7,j(.11,.58,n)),P=Math.max(i/(w?3.05:4.57),s/(w?5.45:2.94)),ot=yt(-.63,.46,j(.15,.52,n)),z=P+Math.max(7,P*.052),N=Math.max(i*1.05,P*3.7),rt=j(.425,.535,n),O=j(.492,.667,n),$=Zt*wt.yaw,G=Zt*wt.pitch,J=Math.tan($)/Math.cos(G),q=Math.tan(G),D=0,R=-1/0;for(let g=0;g<o*20;g+=20){let c=$t.get(t[g+19]),E=t[g+12],f=t[g+13],k=t[g+14];if(c===void 0||n>=.745){if(n<=.455)continue;let M=(E-i*.5)/nt,V=(f-s*.5)/nt;if(Math.abs(M)>i/(nt*u)*.74+1.24||Math.abs(k)>nt*7.5||Math.abs(V)>s/(nt*u)*.74+1.24)continue;if(n<.737){let d=.53+.024*Math.sin(M*.85)+.036*Math.min(1,Math.abs(k)/nt/4),b=(1-j(d,.732,n))*(s*1.7/u+nt*1.45);t[g+13]+=b,t[g+14]+=b*q}if(B>0){let d=t[g+17],l=.034+.043*Math.max(0,Math.min(1,.5-M*.46))+.179*d,A=j(l,l+.395,B)*(s*(1-h)/u+.97*nt-(f-s*.5));t[g+13]+=A,t[g+14]+=A*q;let C=d*5-M*M-V*V;if(C>R){R=C;for(let y=0;y<2;y++){let _=y?.589:-.589;L[2*y]=i*S+u*(E-i*.5+_*t[g]+.6*t[g+4]),L[2*y+1]=s*h+u*(t[g+13]-s*.5+_*t[g+1]+.6*t[g+5])}}}t[g+19]=1}else{let M=Math.round(c/K),V=c-K*M,d=.013*Math.abs(M)+.009*Math.abs(V),l=j(.012+d,.339+d,n),b=j(.444+d,.687+d*.73,n),A=j(.461+d,.698+d*.61,n),C=c===0?W:c===W?0:c,y=Math.round(C/K),_=C-K*y,Q=Math.sign(w?y:_)||1,x=c===0,v,T,X,Y,m,tt;if(w){tt=_,m=Math.min(i*.458,s*.234);let Ft=m*wt.gap/wt.size;X=Zt*(-7+Q*3+tt*wt.tilt),v=i*.5+tt*Ft+Q*i*.035+p*12,T=s*.51+Q*(Math.min(s*.158,i*.245)+m*.52+(Math.abs(y)-1)*m*1.14)-tt*Ft*.125+F*14,y||(T=s*(_<0?-.53:1.53)),Y=-(tt+3)*.083*m}else{tt=(2-Math.abs(_))*-Q,m=Math.min(.195*i,s*.345);let Ft=m*wt.gap/wt.size;X=Zt*(-6+y*2+tt*wt.tilt),v=i*(.5+Q*.483)+tt*Ft+y*m*.14+p*18,T=s*.519+y*m*1.19-tt*Ft*.084-Q*.035*s+F*15,_||(v=i*.5,T=s*(y<0?-.53:1.53)),Y=-(tt+2.1)*m*.097}x&&(Y=-.72*m,w?v-=i*.105:v+=i*.009);let et=x?0:.135-.012*Math.abs(tt)+.012*Math.abs(y),it=j(et,.88+et*.68,a),U=4*it*(1-it)*I.side;v=yt(I.x,v,it)+(w?Q*U*.11:0),T=yt(I.y,T,it)-(w?0:Q*U*.145),X=X*it+Q*U/I.side*.135,m=yt(I.side*(x?1:.72),m,it);let ct=(V+ot+Math.sin(M*2.45)*.21)*z/N,st=Math.asinh(ct)*N,Mt=(M+.047*Math.sin(1.63*V))*z,Ct=Math.cos(Z),H=Math.sin(Z),dt=i*.5+st*Ct-Mt*H+p*20,ft=s*.516+st*H+Mt*Ct+F*16,mt=(-.07+.46*ct*ct-.17*Math.exp(-2*(V*V+M*M)))*P,at=.991+.045*Math.exp(-1.4*(M*M+V*V)),bt=wt.lift*P*4*l*(1-l),At=yt(v,dt,l),Tt=yt(T,ft,l)-bt,St=yt(m,P*at,l),Vt=(E-i*.5)*u+i*S,Jt=(f-s*.5)*u+s*h;At=yt(At,Vt,b),Tt=yt(Tt,Jt,A)-Math.sin(Math.PI*A)*s*.104,St=yt(St,nt*u,b);let Wt=yt(yt(-Q*.085*it,Math.atan(ct)*.87,l)*(1-rt),$,O),Xt=yt(yt((w?Q*.095:-.042)*it,.058*M,l)*(1-rt),G,O),Gt=yt(X,Z,l)*(1-rt),Bt=(At-i*S)/u,Rt=(Tt-s*h)/u,Qt=k-(E-i*.5)*J-(f-s*.5)*q,te=Bt*Math.tan(Wt)/Math.cos(Xt)+Rt*Math.tan(Xt),ee=yt(yt(Y,mt,l)/u,te+Qt*(.36+.64*O),rt);Io(t,g,Bt+i*.5,Rt+s*.5,ee,St/u,Wt,Xt,Gt),t[g+19]=j(.44+d,.675+d*.8,n)}t[g+16]=e[t[g+16]],D!==g&&t.copyWithin(D,g,g+20),D+=20}return D}var Lt=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],we=new Date,Lo=Math.floor(Date.UTC(we.getFullYear(),we.getMonth(),we.getDate())/864e5);for(let t of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let o=t[0],r=t[Lo%t.length];[Lt[o],Lt[r]]=[Lt[r],Lt[o]]}function Uo(t){let o=t.querySelector(".song-slot p"),r=t.querySelector(".artist-slot p");function e(){for(let a of[o,r])a.style.fontSize="",a.scrollWidth>a.clientWidth&&(a.style.fontSize=parseFloat(getComputedStyle(a).fontSize)*a.clientWidth/a.scrollWidth*.99+"px")}function n(a,i){let[s,S]=_t[a];for(let[h,u]of[o,r].entries()){let w=h?S:s;if(u.textContent!==w){for(let p of u.getAnimations())p.cancel();u.textContent=w,i&&u.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*h,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}e()}return{write:n,fit:e}}function Do(t){t.activeTexture(t.TEXTURE3);let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,1536,1536);for(let n of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,n,t.CLAMP_TO_EDGE);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL);let e=t.createFramebuffer();if(t.bindFramebuffer(t.FRAMEBUFFER,e),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,r,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return t.bindFramebuffer(t.FRAMEBUFFER,null),{size:1536,fbo:e}}function no({gl:t,wasm:o,section:r,tones:e,link:n}){let a=Lt.slice(),i=Uo(r),s=-1;function S(T){if(s!==T){s=T;for(let X=0;X<Lt.length;X++)a[X]=Lt[X];a[Lt.indexOf(T)]=Lt[0],a[0]=T}}let h=n(t,Kt,$e),u=n(t,Ee,Qe),w=n(t,Ee,to),p=Do(t);t.activeTexture(t.TEXTURE0);let F=o.start(_t.length),B=t.createVertexArray();t.bindVertexArray(B),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(o.memory.buffer,o.vertices(),F*6),t.STATIC_DRAW),Nt(t,6,[[0,3,0],[1,3,3]]);let L=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,L),Nt(t,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let I=t.createTexture(),W=r.querySelector("h2"),nt=r.querySelector(".journey-copy"),K=Array.from(r.querySelectorAll(".selection>div")),Z=20,P=new Float32Array(4),ot,z,N,rt,O,$,G=!0,J=0,q=0,D,R=0,g=0,c,E,f=0,k=0,M=0,V=0,d=new Float32Array(3),l=0,b=0,A=null,C=null,y=new Float32Array(a.length*20),_=new Float32Array(3);function Q(T,X,Y){ot=T,z=X,$=T<=X*1.02,N=$?.53:.69,rt=$?.652:.494;let m=Math.min(ot/1.75,z/3.5);O=Math.min($?T*.82:T*.44,$?X*.373:X*.51)/m,D=m,C=null;let tt=document.createElement("canvas"),et=Math.min(T*($?.194:.114),X*($?.143:.225));c=4.23*et,E=1.33*et;let it=Math.min(3,Y*1.2,3072/c);tt.width=Math.ceil(c*it),tt.height=Math.ceil(E*it);let U=tt.getContext("2d");U.scale(it,it),U.font="900 "+et+"px "+getComputedStyle(W).fontFamily,U.textAlign="center",U.textBaseline="middle",U.lineJoin="round",U.lineWidth=.023*et,U.fillText(W.textContent,c*.5,E*.535),U.strokeText(W.textContent,c*.5,E*.535),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,I),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,tt),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.generateMipmap(t.TEXTURE_2D),t.activeTexture(t.TEXTURE0),G||o.command(14,0,0,0),i.fit()}function x(T,X,Y=!1){let m=T.use();if(m.viewport&&t.uniform2f(m.viewport,ot,z),m.zoom&&t.uniform1f(m.zoom,O),m.focus&&t.uniform2f(m.focus,N,rt),m.dark&&t.uniform1f(m.dark,+X),m.tall&&t.uniform1f(m.tall,+$),m.tint&&t.uniform3fv(m.tint,_),m.progress&&t.uniform1f(m.progress,R),m.night&&t.uniform1f(m.night,q),m.spread&&t.uniform1f(m.spread,g),m.feature&&t.uniform1f(m.feature,s),m.unit&&t.uniform1f(m.unit,D),m.activeTone&&t.uniform3fv(m.activeTone,d),m.letters){let tt=j(.01,.28,R),et=j(.37,.91,g)*(1-tt);t.uniform1i(m.letters,2),t.uniform1i(m.atlas,0),t.uniform4f(m.titlePose,.5,.505+.037*tt,et*c,et*E),t.uniform2f(m.drift,.041*Math.sin(M*.36)+.038*f,.075*Math.sin(M*.48)+.046*k)}m.shadowPass&&t.uniform1i(m.shadowPass,+Y),m.shadow&&(t.uniform1i(m.shadow,3),t.uniform1i(m.atlas,0))}function v(T,X,Y,m,tt,et,it,U,ht,ct){if(q=ht,t.disable(t.BLEND),g=it,U!==s&&(S(U),i.write(a[l],!1)),R=m?et<.25?0:et<.63?.4:1:et,nt.style.visibility=R>.606&&q<.2?"visible":"hidden",K.forEach((at,bt)=>{let At=j(.606+.017*bt,.705+.018*bt,R),St=-j(.012*bt,.163+.013*bt,q)*ot*($?1.01:.57);at.style.transform="translate3d("+St+"px,"+(q*z+(1-At)*22)+"px,0) scale("+At+")"}),R<.47&&!m){M+=X;let at=1-Math.exp(-X*7);f+=(tt.x-f)*at,k+=(tt.y-k)*at}if(G)for(let at=0;at<15;at++)o.update(.084,ot,z);Y!==A&&(A=Y,o.command(31,Y?0:1,0,0),V=T+.54);let st=m||R<.791?0:R<.856?4:R<.922?8:12;st!==J&&(J=st,o.command(2,J,1,0),o.command(14,0,0,0),b=T,V=T+1.74),l!==J&&(T-b>.105||R<.6||m)&&(l=J,i.write(a[J],!m&&R>.61));let Mt=a[l],Ct=e[Mt],H=Ct[Y?"dark":"light"];for(let at=0;at<3;at++){let bt=G||m?1:1-Math.exp(-X*7);_[at]+=(H[9+at]-_[at])*bt,d[at]+=(Ct.accent[at]/255-d[at])*bt}G=!1;let dt,ft;(!C||R>.45||T<V)&&(dt=o.update(m?0:X,ot,z),ft=new Float32Array(o.memory.buffer,o.instances(),dt*Z),!C&&J===0&&(C=eo(ft))),R<=.45&&C&&(y.set(C),ft=y,dt=C.length/Z);let mt=oo(ft,dt,{p:R,spread:g,w:ot,h:z,focusX:N,focusY:rt,zoom:O,tall:$,night:q,ridge:P,px:f+.43*Math.sin(M*.37),py:k+.42*Math.cos(M*.51)},a);return t.bindVertexArray(B),t.bindBuffer(t.ARRAY_BUFFER,L),t.bufferData(t.ARRAY_BUFFER,ft,t.DYNAMIC_DRAW,0,mt),t.bindFramebuffer(t.FRAMEBUFFER,p.fbo),t.viewport(0,0,p.size,p.size),t.enable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.clear(t.DEPTH_BUFFER_BIT),x(u,Y,!0),t.drawArraysInstanced(t.TRIANGLES,0,F,mt/Z),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.disable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),t.bindVertexArray(null),x(h,Y),t.drawArrays(t.TRIANGLES,0,3),q>0&&ct(P,d),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),t.bindVertexArray(B),x(w,Y),t.drawArraysInstanced(t.TRIANGLES,0,F,mt/Z),g>.3&&R<.47||T<V}return{resize:Q,paint:v}}var Ae;function ro(){return Ae??(Ae=Co().catch(t=>{throw Ae=null,t}))}async function Co(){let t=await lt(new URL("journey.wasm",import.meta.url));if(!t.ok)throw Error("journey.wasm "+t.status);let{instance:o}=await WebAssembly.instantiate(await t.arrayBuffer());return o.exports}var _e;function ao(){return _e??(_e=lt(new URL("stars.bin",import.meta.url)).then(async t=>{if(!t.ok)throw Error("stars "+t.status);return new Float32Array(await t.arrayBuffer())}).catch(t=>{throw _e=null,t}))}var io=`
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
`;var{VOYAGER_KM_PER_SECOND:Bo,KM_PER_LIGHT_YEAR:No,LIGHT_YEAR_FROM:Oo,CATCH_UP_KM:Xo,COUNT_MS:Go}=wt,Me=new Intl.NumberFormat("en-US"),Ut=(t,o,r)=>t+(o-t)*r,Re=t=>String(t).padStart(2,"0");function Dt(t,o){let r=document.createElement("span");return o&&(r.className=o),t.appendChild(r),r}function mo(t,o){if(t.childElementCount!==o.length){t.replaceChildren();for(let r of o)Dt(t,r===","?"comma":"digit")}for(let r=0;r<o.length;r++)t.children[r].textContent!==o[r]&&(t.children[r].textContent=o[r])}function ho(t){let o=t.querySelector(".sky-frame"),r=d=>o.querySelector(d),e=r(".listening"),n=r(".voyage"),a=r(".hours"),i=a.querySelectorAll("b"),s=r(".distance"),S=r(".distance b"),h=r(".plays b"),u=r(".years"),w=r(".years span"),p=r(".years sup"),F=o.querySelectorAll("h2 span"),B=a.querySelectorAll(".unit"),L=r(".flight"),I=r(".distance .unit"),W=r(".plays"),nt=r(".sample"),K=r(".numerals")||Dt(o,"numerals");K.setAttribute("aria-hidden","true"),K.replaceChildren();let Z=[],P=[],ot=[],z,N,rt=!1,O=[],$=[],G=-1,J=-1,q=-1,D=-1,R="";function g(){let d=Dt(K,"reel"),l=Dt(d),b=Dt(l,"tick"),A=Dt(b);Z.unshift({box:d,roll:l,pair:A,old:Dt(A),from:Dt(A),to:Dt(l)})}function c(d,l){let b=45378+d,A=Math.floor(b),C=Math.trunc(b*Bo);if(A===G&&C===J)return;if(A!==G){let x=Math.floor(b/210)+(b%210>=Go/1e3?1:0);h.textContent!==Me.format(x)&&(h.textContent=Me.format(x));let v=[Re(Math.trunc(A/3600)),Re(Math.trunc(A/60)%60),Re(A%60)];v.forEach((X,Y)=>mo(i[Y],X)),a.setAttribute("aria-label",v[0]+"小时"+v[1]+"分"+v[2]+"秒");let T=v.join("");R.length!==T.length&&(rt=!1),R=T}J=J<0||C<=J||C-J>Xo?C:J+1;let y=J/No;if(u.hidden=y<Oo,!u.hidden){let x=Math.floor(Math.log10(y)),v=(Math.floor(y/10**x*1e3)/1e3).toFixed(3);w.textContent!==v&&(w.textContent=v);let T=String(x).replace("-","−");p.textContent!==T&&(p.textContent=T)}let _=String(J),Q=Me.format(J);if(mo(S,Q),s.setAttribute("aria-label",Q+"公里"),_.length!==Z.length){for(;Z.length<_.length;)g();$=S.querySelectorAll(".comma"),s.style.setProperty("--fit",6/_.length),rt=!1}Z.forEach((x,v)=>{if(x.to.textContent!==_[v]&&(x.to.textContent=_[v]),A===G&&rt)return;let T=R[v+R.length-Z.length]||"";x.from.textContent!==T&&(x.old.textContent=x.from.textContent,x.from.textContent=T,l&&G>=0&&A===G+1&&x.old.textContent&&x.pair.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],{duration:325,easing:"cubic-bezier(.19,.75,.2,1)"}))}),G=A}function E(){let d=o.getBoundingClientRect(),l=y=>{let _=y.getBoundingClientRect();return{x:_.left-d.left,y:_.top-d.top,w:_.width,h:_.height}};for(let y of[W,u,L])y.style.transform="none";let b=Array.from(a.querySelectorAll(".digit"),l),A=Array.from(S.querySelectorAll(".digit"),l),C=getComputedStyle(i[0]).fontSize;P.length=ot.length=0;for(let y of[r("h2"),a,W])P.push(l(y));for(let y of[L,s,u])ot.push(l(y));Z.forEach((y,_)=>{y.a=b[_+b.length-A.length],y.b=A[_],Object.assign(y.box.style,{width:b[0].w+"px",height:b[0].h+"px",fontSize:C})});for(let y of o.querySelectorAll(".sky-copy"))y.style.visibility="visible";rt=!0,q=D=-1}function f(d,l,b=!1){d.style.visibility=l>0?"visible":"hidden",l&&(d.style.opacity=j(.07,.87,l),d.style.transform=l===1?"none":"translateY("+(b?-58:58)*(1-l)+"%) scale("+(1-.1*(1-l))+")")}function k(d,l,b,A){if(c(d,l>=.95&&b<.13),rt||E(),q===l&&D===b&&(l<.383||l>=.675))return;(D<0||D>.45!=b>.45)&&(e.setAttribute("aria-hidden",b>.45),n.setAttribute("aria-hidden",b<=.45)),q=l,D=b;let y=z<=N*1.02?.35:.255;F.forEach((x,v)=>{let T=j(.14+.028*v,.345+.028*v,b);f(x,j(y+v*.051,y+.206+v*.051,l)*(1-T),T>0)}),B.forEach((x,v)=>f(x,j(.674+.045*v,.772+.046*v,l)*(1-j(.095+.035*v,.207+.035*v,b)),b>.095)),f(W,j(.77,.94,l)*(1-j(.076,.245,b)),b>.076),f(L,j(.505,.706,b)),f(I,j(.705,.842,b));for(let x of $)f(x,j(.631,.737,b));f(u,j(.695,.873,b)),f(nt,j(.751,.983,l)),O=b>.45?ot:P;let _=Math.min(N*.079,z*.047),Q=j(.436,.675,l);Z.forEach(({box:x,roll:v,a:T,b:X},Y)=>{let m=Y/(Z.length-1),tt=j(.383+.142*m,.697+.142*m,l),et=j(.195+.173*m,.604+.173*m,b),it=T||P[1],U=Ut(Ut(A[0],A[2],.08+.84*m),it.x,Q),ht=Ut(Ut(A[1],A[3],.08+.84*m),it.y+N*.14,Q),ct=Ut(U,Ut(it.x,X.x,et),tt),st=Ut(ht,Ut(it.y,X.y,et),tt)-Math.sin(et*Math.PI)*_,Mt=Ut(T?1:0,X.h/it.h,et)*tt;x.style.transform="translate3d("+ct+"px,"+st+"px,0) scale("+Mt+")",v.style.transform="translateY("+-50*j(.07,.93,et)+"%)"})}function M(d,l,b){let A=b*b;for(let C of O){let y=Math.max(0,C.x-d,d-C.x-C.w),_=Math.max(0,C.y-l,l-C.y-C.h);A=Math.min(A,y*y+_*_)}return j(0,b,Math.sqrt(A))}function V(d,l){z=d,N=l,rt=!1}return{paint:k,clearance:M,resize:V}}var{count:vt,drift:ge}=wt,Ot=t=>j(0,1,t),se=(t,o,r)=>t+(o-t)*r;function po(t,o,r,e,n,a){let i=[],s=[],S=-1;return(h,u,w,p,F,B,L)=>{let I=Math.floor((t+h)/o),W=(t+h)%o/r;if(W>=1)return;if(I!==S){S=I;let q=e+.085*Math.sin(I*2.4);for(let D=0;D<3;D++)i[D]=F[D+6]-F[D]*.37*u/p+F[D+3]*(q-.5)*w/p,s[D]=F[D]*.97*u/p-F[D+3]*n*w/p}let nt=W*(1.34-.34*W),K=(q,D)=>F[q]*D[0]+F[q+1]*D[1]+F[q+2]*D[2],Z=K(6,i)+K(6,s)*nt;if(Z<.05)return;let P=(K(0,i)+K(0,s)*nt)/Z,ot=(K(3,i)+K(3,s)*nt)/Z,z=K(0,s)-P*K(6,s),N=K(3,s)-ot*K(6,s),rt=Math.max(1e-4,Math.hypot(z,N)),O=Ot(W/.14)*Ot((1-W)/.24),$=L*(1.15+.66*O),G=Math.min(a*L,u*.22)/Math.hypot(.97*u,n*w)*O*(1.18-.36*W),J=Math.min(a*L*1.45,u*.32,p*G*rt/Math.max(.05,Z-G*K(6,s)));B(u*.5+p*P,w*.5+p*ot,$,O,z/rt,N/rt,J/$,2,1)}}function Yo(t,o,r,e,n){let a=Math.cos(n),i=Math.sin(n),s=1-a;for(let S=0;S<36;S+=9)for(let h=S;h<S+3;h++){let u=t[h],w=t[h+3],p=t[h+6],F=s*(u*o+w*r+p*e);t[h]=u*a+(r*p-e*w)*i+o*F,t[h+3]=w*a+(e*u-o*p)*i+r*F,t[h+6]=p*a+(o*w-r*u)*i+e*F}}function qo(t,o){let r=t.createVertexArray();t.bindVertexArray(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),Nt(t,4,[[0,4,0]],1);let e=new Float32Array(vt*3);for(let n=0;n<vt;n++)e[n*3]=o[4*vt+n],e[n*3+1]=o[5*vt+n],e[n*3+2]=o[6*vt+n];return t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),Nt(t,3,[[1,3,0]],1),t.bindVertexArray(null),r}function Vo(t,o){let r=o(t,Kt,co),e=new Uint8Array(1024),n=5599820;for(let h=0;h<e.length;h++)n^=n<<13,n^=n>>>17,n^=n<<5,e[h]=n>>>24;function a(h,u,w){let p=t.createTexture();return t.activeTexture(t.TEXTURE0+h),t.bindTexture(t.TEXTURE_2D,p),t.texImage2D(t.TEXTURE_2D,0,t.R8,u,u,0,t.RED,t.UNSIGNED_BYTE,w),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),p}let i=a(4,1024,null),s=a(5,32,e),S=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,S),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.viewport(0,0,1024,1024),t.uniform1i(r.use().seed,5),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.deleteFramebuffer(S),t.deleteTexture(s),t.activeTexture(t.TEXTURE0)}function vo({gl:t,wasm:o,section:r,link:e,stars:n}){let a=o.sky_buffer(vt);new Float32Array(o.memory.buffer,a+144,vt*4).set(n.subarray(0,vt*4));let i=e(t,Kt,fo),s=e(t,io,so),S=e(t,lo,uo),h=qo(t,n);Vo(t,e);let u=ho(r),w=new Float32Array(64),p=new Float32Array((vt+2)*10),F=t.createVertexArray(),B=t.createBuffer();t.bindVertexArray(F),t.bindBuffer(t.ARRAY_BUFFER,B),t.bufferData(t.ARRAY_BUFFER,p.byteLength,t.DYNAMIC_DRAW),Nt(t,10,[[0,4,0],[1,4,4],[2,2,8]],1),t.bindVertexArray(null);let L,I,W,nt,K,Z,P=0,ot=0,z=0,N=0;function rt(R,g){L=R,I=g,W=Math.max(L,I)*.69,nt=Math.max(1,Math.min(2.5,Math.min(L,I)/408)),K=po(.91,4.67,1.85,.38,.31,66),Z=po(3.95,6.13,2.16,1.02,.29,48),u.resize(L,I)}let O=(R,g)=>u.clearance(R,g,17*nt);function $(R,g,c,E,f,k,M,V,d){let l=O(R,g),b=V===2?O(R-.54*M*c*f,g-.54*M*c*k):1;E*=V===2?l:.065+.935*l,!(E<.035)&&(p[z++]=R,p[z++]=g,p[z++]=c,p[z++]=E,p[z++]=f,p[z++]=k,p[z++]=M,p[z++]=V,p[z++]=V===2?(.1+.9*b)*232/255:145/255*d,p[z++]=b)}let G=0,J=.68,q=0;function D(R,g,c,E,f,k,M,V){N+=R,u.paint(N,f,k,M);let d=j(.09,.87,k),l=L<=I*1.02,b=(l?.697:.801)-d*(l?.39:.126),A=(l?.244:.36)-d*.078,C=(b-.5)*L/W,y=(A-.5)*I/W,_=Math.hypot(C,y,1),Q=j(.04,.78,f),x=c?0:Math.min(.05,R),v=Math.max(1,Math.ceil(x*240));for(let H=0;H<v;H++)q+=(5.8*5.8*(1-J)-11.6*q)*x/v,J+=q*x/v;G+=J*x;let T=1-Math.exp(-x*8);P=c?0:P+(E.x-P)*T,ot=c?0:ot+(E.y-ot)*T;let X=.23*P,Y=.18*ot,m=Math.cos(X),tt=Math.sin(X),et=Math.cos(Y),it=Math.sin(Y),U=new Float32Array(o.memory.buffer,a,36+8*vt);for(let H=0;H<ge.length;H++){let dt=G*ge[H],ft=m*Math.cos(dt)-tt*Math.sin(dt),mt=tt*Math.cos(dt)+m*Math.sin(dt);U.set([ft,0,-mt,mt*it,-et,ft*it,-mt*et,-it,-ft*et],H*9)}let ht=-.57*(1-Q)+d*.985+.031*G;Yo(U,C/_,y/_,1/_,ht);let ct=o.project(L,I,W);z=0;for(let H=36+4*vt;H<36+4*(vt+ct);H+=4){let dt=U[H],ft=U[H+1],mt=U[H+2],at=n[4*vt+dt],bt=Ot(Math.min(ft,L-ft,mt,I-mt)/(12*nt)),At=.79+.21*Math.sin(n[5*vt+dt]+n[6*vt+dt]*G),Tt=nt*(.49+.96*at*at)*(1+.29*(U[H+3]-1)),St=(ft-L*.5)/W,Vt=(mt-I*.5)/W,Jt=U[4]*St-U[1]*Vt,Wt=U[7]*Vt-U[4]-St*Jt,Xt=U[1]-U[7]*St-Vt*Jt,Gt=Math.max(1e-4,Math.hypot(Wt,Xt)),Bt=at>.82?Ot((At-.68)/.32)*Ot(Gt*Gt*2):0,Rt=j(.06+.145*at,.48+.248*at,f);if(!Rt)continue;let Qt=.5+.475*Math.sin(n[5*vt+dt]*7.3),te=se(M[0],M[2],Qt),ee=se(M[1],M[3],Qt),Ft=4*Rt*(1-Rt),Te=I*(.11+.19*at),xo=se(te,ft,Rt)+Ft*L*(.12-.046*at),yo=se(ee,mt,Rt)-Ft*Te,Se=ft-te+(4-8*Rt)*L*(.12-.046*at),Fe=mt-ee-(4-8*Rt)*Te,ce=Math.max(.01,Math.hypot(Se,Fe)),ze=Bt>.02?2+5*Bt*J:0,Pe=bt*At*(.46+.53*at)*Ot(Rt*5);Rt<1?$(xo,yo,Tt*(1+.24*Ft),Pe,Se/ce,Fe/ce,ze+Ft*Math.min(36,ce*.036/Tt),1,Math.max(Bt,Ft)):$(ft,mt,Tt,Pe,Wt/Gt,Xt/Gt,ze,at>.82?1:0,Bt)}f>=.73&&(K(G,L,I,W,U,$,nt),Z(G,L,I,W,U,$,nt));for(let H=0;H<16;H++){let dt=7*vt+3*H,ft=n[dt],mt=n[dt+1],at=n[dt+2],bt=U[6]*ft+U[7]*mt+U[8]*at;if(bt<=.4){w[4*H+3]=0;continue}let At=W/bt,Tt=Math.sin(G*.39+H*3),St=Ot((bt-.4)/.36)*(.91+.09*Tt);w[4*H]=L*.5+At*(U[0]*ft+U[1]*mt+U[2]*at),w[4*H+1]=I*.5+At*(U[3]*ft+U[4]*mt+U[5]*at),w[4*H+2]=1/(At*((H<2?.79:.61)+.055*Tt)),w[4*H+3]=St*(H<2?g?75:110:g?44:62)/255}t.bindVertexArray(null),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),f<.55?(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)):t.disable(t.BLEND);let st=i.use();t.uniform2f(st.viewport,L,I),t.uniform2f(st.pole,b,A),t.uniform1i(st.dark,+g),t.uniform1i(st.grain,4),t.uniform1f(st.entry,f),t.uniform1f(st.turn,d),t.uniform1f(st.phase,G*.076),t.uniform3fv(st.pigment,V),t.uniform4fv(st.clouds,w),t.drawArrays(t.TRIANGLES,0,3),t.enable(t.BLEND);let Mt=j(.32,.91,f);if(Mt>0){t.blendFunc(t.ONE,t.ONE);let H=S.use();t.uniform2f(H.viewport,L,I),t.uniform2f(H.frameSize,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1f(H.focal,W),t.uniform1f(H.exposure,Mt*(1.06+d*.76+.1*Math.sin(.37*G))),t.uniform1f(H.strength,Mt*(g?1.08:.86)),t.uniform1f(H.spread,Math.max(1.04,nt*.735)),t.uniform3f(H.axis,C/_,y/_,1/_),t.uniform1i(H.perLayer,vt/ge.length),t.uniformMatrix3fv(H.shells,!1,U,0,36),t.bindVertexArray(h),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,82,vt)}let Ct=s.use();t.uniform2f(Ct.viewport,L,I),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.bindVertexArray(F),t.bindBuffer(t.ARRAY_BUFFER,B),t.bufferSubData(t.ARRAY_BUFFER,0,p,0,z),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,z/10),t.bindVertexArray(null),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.disable(t.BLEND)}return{paint:D,resize:rt}}function Pt(t,o,r,e="div"){let n=document.createElement(e);return n.className=o,r&&(n.textContent=r),t.appendChild(n),n}function Wo(t){let o=Pt(t,"composition");o.setAttribute("aria-hidden","true");let r=Pt(o,"names"),e=_t.map(([P,ot])=>{let z=Pt(r,"name",ot),N=Pt(z,"",P,"small");return z.style.opacity=0,{node:z,credit:N}}),n=Pt(o,"vista"),a=document.createTextNode(""),i=document.createTextNode("");n.append(a);let s=Pt(n,"",null,"small"),S=Pt(s,"signal",null,"span"),h=[0,1,2].map(()=>Pt(S,"",null,"i"));s.append(i);let u=Pt(o,"edge"),w=Pt(o,"edge-floor"),p,F,B,L,I=-1,W;function nt(){n.hidden=!1,F=n.offsetHeight,B=Math.max(1,n.offsetWidth),L=Math.max(1,s.offsetWidth)}function K(){r.hidden=!1,p=e[0].node.offsetHeight;for(let P of e)P.width=Math.max(P.node.offsetWidth,1),P.subtitle=Math.max(P.credit.offsetWidth,1);nt()}function Z(P,ot){let{w:z,h:N,pos:rt,portrait:O,typeIn:$,typeOut:G,parallax:J,reveal:q,leave:D}=P;if(I!==P.vista&&(I=P.vista,a.data=_t[I][0],i.data=_t[I][1],nt()),W!==P.artists){if(W)for(let R of W)e[R].node.style.opacity=0;W=P.artists}if(r.hidden=!P.index,P.index){let R=N*(O?.582:.476)+J,g=Math.min(N*.14,p*(O?1.58:1.28)),c=z*(O?.073:.092),E=z*(O?.86:.4),f=P.frame[0]-c-.046*z,k=P.frame[1]+P.frame[3]+p*.52;for(let M=0;M<P.artists.length;M++){let{node:V,credit:d,width:l,subtitle:b}=e[P.artists[M]],A=M-rt,C=Math.abs(A),y=1-xt(C),_=xt(($-.17-.033*M)/.68),Q=xt((G-.031*Math.abs(M-3))/.825),x=O?ut(f,E,xt((R+g*A-k)/(.58*p))):E,v=Math.min(ut(30/53,1,y),x/l),T=c-(1-_)*(c+l*.64)-Q*(c+l+20),X=R+g*A+Math.sign(A)*(1-y)*Math.min(.28*g,32)-p*.5,Y=(.43+.57*y)*_*(1-Q)*xt((4.3-C)*1.25);V.style.opacity=Y,!(Y<.001)&&(V.style.transform="translate3d("+T+"px,"+X+"px,0) scale("+v+")",d.style.opacity=.82*xt((y-.15)/.85),d.style.transform="scale("+Math.min(1,E/b)/v+")")}}if(n.hidden=!(q>0&&D<1),!n.hidden){let R=z*(O?.86:.83),g=Math.min(1,R/B);s.style.transform="scale("+Math.min(1,R/L)/g+")";let c=z*(O?.066:.083)+z*(.033*(1-q)+.13*D),E=N*(O?.682:.663)+J+N*(.15*(1-q)+.17*D)-F*.5;n.style.transform="translate3d("+c+"px,"+E+"px,0) scale("+g+")",n.style.clipPath="inset(-10% -100% "+((1-q+D)*260-160)+"% -5%)",n.style.opacity=1-D;for(let f=0;f<3;f++)h[f].style.transform="scaleY("+(.21+.79*ot[f])+")"}u.style.opacity=It(1-P.retreat),w.style.opacity=1-(P.collect||0)}return{body:o,resize:K,draw:Z}}async function nr(t,o,r){let e=t.querySelector(".artwork"),n=t.querySelector(".need-gl"),a=matchMedia("(prefers-reduced-motion: reduce)"),i=ro();i.catch(()=>{});let s=await Ve(o,r),S=t.querySelector(".interface-stage"),h=t.querySelector("#daily"),u=t.querySelector("#statistics"),w=u.querySelector(".render-error"),p=new Float32Array(4),F=new Float32Array(3),B,L=!1,I,W=0,nt=0,K=!1,Z=h.querySelector(".render-error"),P=h.querySelector(".journey-copy"),ot={x:0,y:0},z=Wo(S),N,rt,O=!1,$=!1,G=!1,J=!0,q=!0,D=0,R=0,g=0,c=0,E=0,f=0,k=0,M=0,V=0,d=0,l=0;function b(x){if(f=0,!O||!G&&!$||document.hidden)return;if(J||c!==devicePixelRatio){if(D=e.clientWidth,R=e.clientHeight,!D||!R)return;g=document.querySelector("header").offsetHeight,c=devicePixelRatio,N.resize(D,R,g),z.body.hidden=!1,z.resize(),rt?.resize(D,R,c),B?.resize(D,R),J=!1,q=!0}if(q){let ct=h.getBoundingClientRect();V=It((ct.top-R)/R+.5)-.5,d=It((.968-ct.top/R)/.935),l=It(-ct.top/Math.max(1,ct.height-R));let st=u.getBoundingClientRect();W=It(1-st.top/R),nt=It(-st.top/Math.max(1,st.height-R)),q=!1}let v=a.matches,T=E&&!v?Math.min(.065,(x-E)*.001):0;M+=T;let X=v?+(d>=.5):d,Y=document.documentElement.dataset.theme==="dark",m=B?v?+(W>=.5):W:0;K!==m>0&&(K=m>0,u.classList.toggle("showing",K));let tt=(ct,st)=>B.paint(T,Y,v,ot,m,v?+(nt>.5):nt,ct,st);X||(k+=T);let et=rt&&X>=qt,it=m>=.735,U=!!et||it;z.body.hidden!==U&&(z.body.hidden=U);let ht=!1;if(it)P.style.visibility="hidden",tt(p,F),ht=!0;else{let ct=v?2.02:k,st=Be(D,R-g,ct,v?0:V,g);if(et){let Mt=It((X-qt)/(1-qt));ht=rt.paint(M,T,Y,v,ot,l,Mt,je(st),m,tt)||m>0,h.classList.contains("ready")||h.classList.add("ready")}else Ke(st,g,X),z.draw(st,N.draw(st,ct)),P.style.visibility==="visible"&&(P.style.visibility="hidden"),ht=!X}$=!1,E=G&&ht&&!v?x:0,E&&A()}function A(){if(!O||!G&&!$||document.hidden){cancelAnimationFrame(f),f=E=0;return}f||(f=requestAnimationFrame(b))}async function C(x){try{let v=await i;if(N!==x)return;rt=no({gl:x.gl,wasm:v,section:h,tones:s.tones,link:ye}),Z.hidden=!0,D&&rt.resize(D,R,c),A()}catch(v){if(N!==x)return;console.warn("SalamPlayer daily",v),Z.hidden=!1}}async function y(){if(!N||!L||B||I)return;let x=I=N;try{let[v,T]=await Promise.all([i,ao()]);if(N!==x)return;B=vo({gl:x.gl,wasm:v,stars:T,section:u,link:ye}),D&&B.resize(D,R),w.hidden=!0,A()}catch(v){if(N!==x)return;console.warn("SalamPlayer sky",v),w.hidden=!1}finally{I===x&&(I=null)}}new IntersectionObserver(([x])=>{L=x.isIntersecting,L&&y()},{rootMargin:Math.ceil(innerHeight*2.35)+"px 0px"}).observe(u);async function _(){let x=He(e,s);if(N=x,await x.upload(s.images,()=>G),N!==x||(O=$=J=!0,n.hidden=!0,A(),C(x),y(),!s.upgrade))return;let v=await s.upgrade;!v||N!==x||v===s.images||(await x.upload(v,()=>G),N===x&&(s.images=v,s.upgrade=null,$=!0,A()))}function Q(){J=!0,A()}new ResizeObserver(Q).observe(e),new IntersectionObserver(([x])=>{G=x.isIntersecting,q=!0,A()}).observe(S),new MutationObserver(A).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{q=!0,G&&A()},{passive:!0}),addEventListener("resize",Q),S.addEventListener("pointermove",x=>{x.pointerType==="touch"||!G||a.matches||d<qt||l>=.47&&!K||(ot.x=x.clientX/D-.5,ot.y=x.clientY/R-.5,A())},{passive:!0}),S.addEventListener("pointerleave",()=>{ot.x=ot.y=0}),document.fonts.ready.then(Q),document.addEventListener("visibilitychange",A),addEventListener("pageshow",Q),a.addEventListener("change",A),e.addEventListener("webglcontextlost",x=>{x.preventDefault(),O=!1,N?.dispose(),N=rt=B=I=null,A()}),e.addEventListener("webglcontextrestored",()=>{_().catch(x=>{console.warn("SalamPlayer interface",x),n.hidden=!1})}),await _()}export{nr as mount};

function pe(e,t){if(e instanceof URL&&e.origin===location.origin){let r=e.pathname.split("/").pop();if(r.endsWith(".wasm")||r==="stars.bin")return window.salamRuntime.open(r)}return globalThis.fetch(e,t)}var Lt=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],$e=[0,.18,.46,.72,.88,.97,1],co=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,lo=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,fo=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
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
`,uo=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",Fe={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var Ft=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var Bt=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],he=Bt.concat(Ft),kn=Bt.length;function It(e){for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function zn(){let e=It(Bt.map((n,s)=>s)),t=[],r=[];Ft.forEach(([,n],s)=>(n==="塞壬唱片-MSR"?t:r).push(kn+s)),It(t),It(r);let o=[];for(let n=0;n<t.length;n++)o.push(t[n],r[n],e.pop()),n%3===2&&e.length&&o.push(e.pop());return o.concat(e)}var Dt=zn(),mo=Dt.indexOf(12),Je=Dt.slice(mo).concat(Dt.slice(0,mo)),Sn=[6,4,3,1,2,5,0,7];function tt(e,t){let r=(e<8?Sn[e]:e)%t.length;return t[r]}var bt=Je.map((e,t)=>{let r=Je.map((a,i)=>Je[(7*t+i)%Je.length]),o=r.slice(2,5),n=new Set(o.map(a=>he[a][1]));for(let a of[r[1],r[0],...r.slice(5)]){let i=he[a][1];if(!n.has(i)&&(n.add(i),o.length===3?o.unshift(a):o.push(a),o.length===9))break}let s=Array.from({length:17},(a,i)=>r[(i+Je.length-3)%Je.length]);return{songs:r,index:o,slots:s}}),Be=e=>Math.max(0,Math.min(1,e)),ae=(e,t,r)=>e+(t-e)*r;function oe(e){return e=Be(e),e*e*(3-2*e)}var it=new Float64Array(Lt.length);function Ie(e,t,r,o=Lt){let n=(e-t)/r;if(n<=0)return 0;if(n>=1)return 1;it.set(o);for(let s=o.length-1;s>0;s--)for(let a=0;a<s;a++)it[a]+=(it[a+1]-it[a])*n;return it[0]}function et(e){return e=Be(e),Ie(e*(1-(1-e)**6)+(1-e)*e**6,0,1)}var gt=20.87,wt=gt+1.56,Ut=wt+.98,De=Ut+1.02,Qe=De+4.46,Nt=1.095,po=wt+.04;function ho(e,t,r,o,n){let s=Math.floor(r/Qe),a=r-s*Qe,i=e<t*1.02,{songs:x,index:d,slots:f}=bt[s%bt.length],h=bt[(s+1)%bt.length].songs,M=Ie(a,.54,.78),m=Ie(a,2.28,.72),c=Ie(a,3.8,.92),A=Ie(a,7.96,.74),R=1+Ie(a,5.19,.72,$e)+Ie(a,6.53,.72,$e),E=Math.min(2,Math.floor(R)-1),b=d[E+1],T=d[E+2],S=a>=wt,F=oe((a-7.94)/.94)*(1-oe((a-wt-.06)/.92)),_=null;if(F>0){let ie=a<9.76?7:a<11.16?8:a<12.12?9:10,fe=ie===7?-1:a-[9.76,11.16,12.12][ie-8],Z=a>=gt,le=S?-1:a-(Z?gt:13.35),ve=e>t+n&&e>=520?Math.min(e*.35,420):0;_={amount:F,slots:f,target:ie,age:fe,turn:le,closing:Z,left:ve}}let V=+(_?.turn>=0),y=15.52,D=18.02,z=Ie(a,y,1.22,$e),I=oe((a-y)/2.87),v=et((a-D)/1.35),Y=a-y-.37,k=a-D-.22,u=Y<0?"hills":k<0?"paper":"panels",L=oe((a-14.03)/.45)*oe(Math.abs(Y)/.36)*oe(Math.abs(k)/.34),p=oe((a-gt+.46)/.43),C=Ie(a,De,.86),w=S?6:m>0?3:6,q=S?6:m>0?4:3,J=S?0:m>0?m:M,G=S?6:4,B=S?1-C:c,N=S?1-Ie(a,De,.81,$e):Ie(a,3.8,.68,$e),U=R-Math.round(R),K=Math.min(i?e*.52:e*.352,t*(i?.335:.65))*(1-.063*oe(2*Math.abs(U))),$=e*(i?.671:.728),O=t*(i?.315:.492),l=$-K*.5,P=O-K*.5-t*.016*Math.sin(2*Math.PI*R),g=Be((a-Ut)/(De-Ut)),W=S&&a<De?ae(oe(g),1-et(1-g),.66):0,H=Math.min(t*.68,e*.82),Q=H*(Nt*Math.max(e,t)/H)**W,j=S?[.5*(e-Q),.5*(t-Q),Q,Q]:[l,P,K,K],ee=[0,-n,e,t+n],ne=S?Q*.055*(1-W):K*.046,re=(S?a-Qe:a)*Math.PI/8,se=-.144-.052*Math.sin(re+.32)+.044*o,ce=t/Math.min(590,Math.max(382,360*t/e)),me=(Math.cos(re*2)*.043+Math.sin(re)*.024)*e,te=t*(.037*Math.sin(re*2+.46)+.12*o);return{w:e,h:t,top:n,sequence:x,period:Qe,scale:ce,t:a,portrait:i,from:w,to:q,progress:J,roll:se,driftX:me,driftY:te,lead:G,focus:b,next:T,pos:R,frame:j,window:ee,corner:ne,retreat:N,lift:B,home:S,artists:d,vista:h[0],tracks:S?h:x,typeIn:c,sky:V,rack:_,reveal:L,leave:p,unfold:z,drift:I,panels:v,titlePose:u,cut:oe((R-1-E-.03)/.94),map:c<1||S&&!_,index:c>0&&A<1,landscapeX:2.3+(a-13.35)*.85,parallax:o*.065*t}}var vo={next:[500,[["M 78.48 56.73 C 101.20 53.34 122.66 64.58 141.92 75.24 C 209.66 114.88 277.61 154.14 345.76 193.07 C 358.97 200.76 371.87 209.46 382.13 220.91 C 388.69 228.44 394.56 237.52 394.54 247.85 C 395.70 191.89 394.51 135.86 395.14 79.88 C 396.11 66.53 408.68 55.44 422.03 56.01 C 435.76 55.97 448.11 68.20 447.97 81.97 C 448.04 193.65 447.98 305.33 448.00 417.00 C 448.49 429.42 438.99 441.17 426.82 443.47 C 415.32 446.03 402.73 439.78 397.71 429.16 C 393.62 421.41 395.38 412.39 395.00 404.00 C 394.67 353.41 395.66 302.77 394.49 252.20 C 394.63 262.28 388.82 271.12 382.58 278.54 C 371.51 291.13 357.25 300.33 342.83 308.63 C 275.62 346.94 208.68 385.72 141.89 424.76 C 127.50 432.98 112.29 440.50 95.79 443.27 C 85.19 444.95 73.47 443.95 64.64 437.31 C 54.20 429.45 48.95 416.65 46.37 404.21 C 41.97 384.79 43.14 364.75 43.09 344.99 C 43.44 275.00 43.38 205.00 43.00 135.01 C 42.92 117.75 43.87 100.11 49.84 83.76 C 54.24 70.86 64.50 59.02 78.48 56.73 Z",!0,0]]],previous_icon:[500,[["M 63.43 56.70 C 78.35 52.68 94.83 64.48 95.85 79.88 C 96.53 135.88 95.23 191.94 96.51 247.91 C 96.35 238.57 101.29 230.14 106.98 223.10 C 118.88 208.90 134.80 198.93 150.76 189.89 C 216.24 152.52 281.52 114.78 346.58 76.67 C 361.57 68.00 377.31 59.93 394.50 56.83 C 405.11 55.01 416.83 55.86 425.83 62.29 C 435.91 69.44 441.15 81.36 444.01 93.02 C 449.03 112.95 447.90 133.65 447.92 154.00 C 447.55 224.66 447.63 295.33 448.01 365.99 C 448.00 383.60 446.95 401.70 440.38 418.24 C 435.42 431.44 423.73 442.80 409.14 443.73 C 386.48 445.31 365.57 434.09 346.46 423.27 C 287.76 388.85 228.86 354.77 169.79 320.98 C 148.56 308.53 125.60 297.66 108.87 279.07 C 102.61 271.75 96.79 263.10 96.49 253.14 C 95.26 308.76 96.51 364.48 95.86 420.13 C 94.90 432.35 84.33 442.88 72.13 443.87 C 57.33 445.79 42.84 432.95 43.03 418.03 C 42.97 306.36 43.02 194.68 43.00 83.00 C 42.53 70.85 51.59 59.32 63.43 56.70 Z",!0,0]]],play:[500,[["M 114.45 52.62 C 137.23 51.22 160.16 52.37 183.01 52.01 C 200.04 51.51 215.46 66.96 214.98 83.99 C 215.01 194.99 215.03 306.00 214.97 417.01 C 215.47 433.62 200.68 448.96 184.03 448.95 C 162.68 449.05 141.33 449.01 119.98 448.97 C 103.35 448.92 88.50 433.64 89.01 417.01 C 88.99 306.01 89.00 195.00 89.01 84.00 C 88.62 69.24 100.13 55.53 114.45 52.62 Z",!0,0],["M 315.46 52.62 C 338.23 51.22 361.16 52.37 384.00 52.01 C 401.04 51.50 416.39 66.92 415.97 83.94 C 416.02 194.97 416.02 305.99 415.97 417.01 C 416.53 433.62 401.64 448.96 385.03 448.95 C 363.68 449.05 342.33 449.01 320.98 448.96 C 304.35 448.86 289.50 433.66 290.01 417.00 C 289.99 306.00 290.00 195.00 290.01 84.00 C 289.61 69.24 301.13 55.53 315.46 52.62 Z",!0,0]]],micro_off:[512,[["M401.98,0L411.75,0C438.35,1.3 464.37,12.81 482.72,32.19C500.34,50.25 510.59,74.89 512,100.01L512,109.68C510.63,136.55 498.92,162.81 479.2,181.21C458,201.54 427.96,212.01 398.71,209.58C334.55,263.11 270.44,316.71 206.32,370.3C201.31,374.38 196.56,378.92 190.73,381.86C178.46,388.38 163.23,388.47 150.72,382.52C145.87,387.38 140.94,392.19 136.16,397.14C131.64,401.88 131.28,409.62 134.81,415.04C137.49,419.58 142.76,422.19 147.98,422C173.99,422.04 200.01,421.94 226.02,422.04C242.87,422.15 258.91,432.84 265.84,448.14C271.59,460.37 271.33,475.21 265.17,487.24C258,501.75 242.58,511.55 226.42,512L0,512L0,482C73.01,482 146.01,481.99 219.02,482.01C223.4,481.98 228.11,482.46 232.07,480.17C238.95,476.68 242.09,467.46 238.52,460.56C236.16,455.45 230.71,452 225.09,452.02C199.39,451.97 173.69,452.02 148,451.99C141.72,451.99 135.42,450.9 129.64,448.41C118.6,443.86 109.83,434.47 105.54,423.38C100.96,412.01 101.26,398.72 106.69,387.69C111.75,376.94 121.64,369.83 129.49,361.27C122.11,346.13 124.19,326.97 134.89,313.91C190.68,247.01 246.64,180.23 302.42,113.31C299.9,83.33 310.99,52.52 332.29,31.24C350.5,12.5 375.96,1.46 401.98,0M365.7,42.39C400.34,77.03 434.96,111.69 469.64,146.3C479.11,131.82 483.45,114.07 481.52,96.85C479.76,79.78 471.83,63.46 459.58,51.45C447.65,39.72 431.7,32.14 415.04,30.46C397.86,28.54 380.13,32.89 365.7,42.39M344.46,63.62C334.95,78.06 330.62,95.81 332.53,113C334.61,133.4 345.57,152.74 362.07,164.93C376.52,175.85 395.07,181.16 413.11,179.63C425.65,178.68 437.86,174.41 448.38,167.54C413.76,132.88 379.12,98.24 344.46,63.62M158.92,331.91C155.18,336.15 154.15,342.5 156.41,347.69C158.74,353.43 164.95,357.23 171.13,356.73C174.92,356.59 178.37,354.69 181.15,352.22C241.75,301.57 302.38,250.97 362.96,200.29C340.56,189.92 322.03,171.47 311.71,149.04C260.78,210 209.84,270.95 158.92,331.91Z",!0,0]]],subtitle_off:[512,[["M162.45,27.89C173.93,26.87 185.47,26.64 196.99,26.66C229.31,26.67 261.64,26.67 293.96,26.67C314,26.73 334.1,26.2 354.07,28.3C374.98,30.48 395.92,34.95 414.96,44.11C430.51,51.49 444.47,62.35 454.98,76.03C471.39,97.2 479.21,123.67 482.72,149.88C486.46,177.09 485.05,204.6 485.33,231.97C485.33,260.97 485.34,289.98 485.33,318.98C485.29,342.31 483.56,365.83 477.54,388.44C472.77,406.37 465.04,423.75 453.21,438.17C444.04,449.47 432.43,458.71 419.61,465.55C404.14,473.74 387.14,478.68 369.94,481.54C349.49,485.09 328.66,485.46 307.96,485.33C275.3,485.33 242.65,485.33 209.99,485.33C185.54,485.52 160.9,485.34 136.83,480.56C118.59,477.06 100.6,471.07 84.83,461.11C72.97,453.67 62.55,443.94 54.46,432.51C44.35,418.39 37.77,402.02 33.61,385.23C28.27,363.59 26.69,341.21 26.67,318.98C26.66,276.98 26.66,234.99 26.67,193C26.68,171.05 28.23,148.97 33.41,127.58C37.56,110.46 44.21,93.76 54.51,79.38C64.44,65.42 77.83,54.02 93.03,46.16C114.44,34.92 138.54,30.04 162.45,27.89M163.57,59.83C139.87,62 115.25,67.15 95.95,81.91C80.32,93.74 70.46,111.69 65.49,130.39C59.95,150.75 58.7,172 58.67,193.02C58.66,226.67 58.67,260.32 58.67,293.97C58.77,314.95 58.05,336.02 60.72,356.88C62.94,374.49 67.17,392.24 76.25,407.67C85.21,423.2 99.79,435.08 116.37,441.7C140.6,451.52 167.16,453.21 193.02,453.33C235.34,453.33 277.66,453.34 319.99,453.33C341.21,453.22 362.7,451.9 383.21,446.06C399.47,441.42 415.13,433.24 426.43,420.44C439.27,406.14 445.96,387.46 449.42,368.83C454.23,343.52 453.23,317.65 453.33,292.03C453.33,265.36 453.33,238.69 453.33,212.02C453.43,185.28 453.78,158.1 446.94,132.03C443.2,117.75 437.09,103.83 427.36,92.6C416.51,79.88 401.41,71.44 385.56,66.64C364.36,60.18 342.01,58.77 319.97,58.67C277.98,58.66 236,58.67 194.01,58.66C183.86,58.66 173.69,58.93 163.57,59.83Z",!0,0],["M137.26,268.25C155.15,267.97 173.06,268.22 190.95,268.13C194.37,268.19 197.83,267.88 201.2,268.55C208.59,270.12 214.27,277.49 213.72,285.06C213.37,293.07 206.15,300.12 198.09,300.11C179.05,300.18 160.01,300.09 140.97,300.15C131.67,301.37 122.31,293.47 122.68,283.95C122.65,276.04 129.39,268.81 137.26,268.25Z",!0,0],["M253.26,268.32C288.51,267.88 323.79,268.26 359.05,268.13C364.26,268.21 369.48,267.98 374.68,268.24C382.97,268.77 389.89,276.72 389.3,285C388.98,293.26 381.36,300.43 373.07,300.13C334.05,300.14 295.02,300.12 256,300.14C247.6,300.6 239.69,293.42 239.39,285.01C238.79,276.97 245.3,269.26 253.26,268.32Z",!0,0],["M136.42,348.56C182.95,348.18 229.51,348.52 276.06,348.39C284.32,347.9 292.03,354.84 292.62,363.05C293.29,369.75 289.12,376.51 282.94,379.1C279.5,380.63 275.65,380.39 271.98,380.41C227.66,380.37 183.34,380.43 139.02,380.38C131.37,380.59 124.12,374.6 122.91,367.04C121.2,358.52 127.87,349.61 136.42,348.56Z",!0,0],["M332.36,348.48C346.23,348.31 360.12,348.41 374,348.43C382.48,348.55 389.78,356.55 389.31,364.98C389.1,373.39 381.38,380.68 372.97,380.38C359.97,380.41 346.98,380.43 333.98,380.37C327.45,380.43 321.2,376.04 318.89,369.96C314.94,360.61 322.34,349.12 332.36,348.48Z",!0,0]]],ic_rail_cube:[512,[["M256,66L430,162L430,350L256,446L82,350L82,162Z",!1,34],["M82,162L256,258L430,162M256,258L256,446",!1,34]]],dots:[512,[["M249.42,48.48C260.04,47 271.12,49.17 280.34,54.67C292.1,61.55 300.66,73.66 303.12,87.07C305.63,100.03 302.46,113.97 294.53,124.52C286.83,135.02 274.68,142.16 261.73,143.61C248.99,145.21 235.7,141.36 225.79,133.21C215.5,124.94 208.9,112.27 208.14,99.08C207.33,87.39 211.04,75.46 218.36,66.3C225.93,56.68 237.27,50.12 249.42,48.48Z",!0,0],["M249.47,208.48C260.08,207.01 271.16,209.19 280.37,214.68C292.12,221.57 300.66,233.67 303.12,247.08C305.63,260.04 302.46,273.98 294.52,284.53C286.82,295.01 274.71,302.15 261.78,303.61C249.72,305.12 237.15,301.79 227.43,294.49C217.87,287.43 211.07,276.71 208.89,265.01C206.59,253.2 208.95,240.54 215.45,230.4C222.86,218.59 235.63,210.31 249.47,208.48Z",!0,0],["M249.41,368.49C260,367 271.06,369.16 280.27,374.62C292.04,381.49 300.63,393.59 303.11,407.01C305.65,419.99 302.47,433.97 294.51,444.55C286.82,455.01 274.72,462.14 261.8,463.6C250,465.09 237.7,461.94 228.07,454.95C218.19,447.91 211.14,437.01 208.9,425.08C206.59,413.25 208.94,400.57 215.44,390.41C222.85,378.62 235.58,370.33 249.41,368.49Z",!0,0]]],like:[512,[["M230.88,27.81C235.03,17.5 245.94,10.45 257.06,11.06C267.5,11.31 277.25,18.22 281.18,27.85C300.63,73.32 320.01,118.81 339.47,164.27C388.83,168.74 438.19,173.14 487.54,177.75C500.67,178.8 511.57,190.55 512,203.67L512,205.45C511.73,213.05 508.3,220.49 502.53,225.49C465.36,258.09 428.2,290.69 391.01,323.27C401.84,371.02 412.67,418.78 423.54,466.53C425.68,474.38 424.47,483.19 419.73,489.89C412.26,501.29 395.69,505.03 383.99,498.06C341.29,472.64 298.7,447.03 256.02,421.59C213.79,446.84 171.57,472.1 129.32,497.32C122.38,501.68 113.5,502.9 105.73,500.15C95.81,496.84 88.39,487.32 87.54,476.91C86.91,471.63 88.52,466.48 89.64,461.38C100.08,415.33 110.57,369.29 120.99,323.24C83.65,290.5 46.31,257.77 8.98,225.02C3.89,220.48 0.91,213.99 0,207.3L0,203.27C0.67,190.3 11.51,178.82 24.51,177.75C73.85,173.24 123.21,168.84 172.54,164.27C192.04,118.8 211.39,73.27 230.88,27.81Z",!0,0]]],unlike:[512,[["M231.16,27.14C235.62,16.88 246.87,10.08 258.04,11.11C268.11,11.72 277.33,18.53 281.15,27.83C300.64,73.29 319.98,118.82 339.5,164.27C388.03,168.63 436.57,173.04 485.1,177.49C490.35,177.84 495.63,179.21 499.98,182.27C507.03,186.96 511.47,195.04 512,203.45L512,205.63C511.69,213.17 508.25,220.5 502.55,225.46C465.38,258.07 428.17,290.65 391.01,323.27C401.95,371.54 412.93,419.8 423.87,468.07C425.64,475.72 424.02,484.13 419.32,490.45C411.69,501.43 395.5,504.85 384.03,498.03C341.32,472.62 298.72,447.02 256.02,421.59C213.81,446.83 171.6,472.08 129.37,497.29C122.83,501.37 114.58,502.81 107.14,500.58C96.92,497.78 88.95,488.47 87.68,477.96C86.94,473.28 87.93,468.58 89.05,464.05C99.71,417.12 110.38,370.19 121.01,323.25C83.83,290.61 46.6,258.03 9.43,225.37C4.23,220.95 1.17,214.54 0,207.89L0,202.83C0.8,193.35 6.7,184.42 15.35,180.36C21.11,177.4 27.74,177.51 34.02,176.87C80.19,172.67 126.35,168.53 172.51,164.27C192.11,118.58 211.57,72.83 231.16,27.14M255.67,51.15C237.46,93.76 219.26,136.39 201.03,179C197.29,188.35 188.1,195.17 178.04,195.89C131.64,200.17 85.24,204.39 38.83,208.55C73.81,239.43 109.01,270.08 144.04,300.92C151.71,307.47 155.19,318.38 152.69,328.17C142.41,373.62 132.04,419.05 121.8,464.52C162.04,440.54 202.21,416.42 242.45,392.44C251.34,387.15 263,387.83 271.53,393.54C311.09,417.22 350.65,440.87 390.22,464.52C380.3,420.81 370.38,377.11 360.46,333.4C358.59,326.48 357.39,318.95 360.22,312.1C362.6,304.86 368.85,300.16 374.35,295.35C407.3,266.43 440.28,237.57 473.2,208.62C426.79,204.29 380.35,200.2 333.92,195.93C325.69,195.23 317.85,190.65 313.38,183.67C310.48,178.95 308.75,173.63 306.46,168.6C289.76,129.48 273.06,90.35 256.36,51.23C256.19,51.21 255.84,51.17 255.67,51.15Z",!0,0]]],ic_play_queue:[512,[["M76,118L76,190L138,154Z",!0,26],["M214,154H446M66,274H446M66,394H446",!1,36]]],ic_playback_sequential:[24,[["M17,2l4,4l-4,4M3,11v-1a4,4 0,0 1,4 -4h14M7,22l-4,-4l4,-4M21,13v1a4,4 0,0 1,-4 4H3",!1,2]]],ic_library_more:[24,[["M12,4.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5ZM12,10.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5ZM12,16.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5Z",!0,0]]],ic_settings_search:[24,[["M11,4a7,7 0,1 0,0 14a7,7 0,1 0,0 -14z",!1,2.2],["M16.2,16.2L20.5,20.5",!1,2.2]]],ic_settings_back:[24,[["M15,18l-6,-6l6,-6",!1,2]]]},_e={local:"本地",remote:"WebDAV",online:"在线",home:"首页",artist:"艺人",album:"专辑",songs:"歌曲",folders:"文件夹",explore:"探索",lists:"歌单",recent:"我的专辑",play:"播放",open:"打开专辑",detail:"打开",followed:"关注的艺术家",saved:"收藏的专辑和歌单",charts:"排行榜",all:"查看全部",history:"最近播放"},st=[11820630,5541798,12227164,9596066,4816761,12157307,6846371,7376741];function xo(e,t,r,o,n){let s=e/2,a=n?e*.627:o,i=e-a-o,x=n?e*.312:s,d=r+(n?10:52),f=t-d-(n?12:84),h=d+f/2,M=Math.max(26,Math.min(x*.91,f*.49)),m=Math.min(x*.747,M*1.06),c=f*.38;return{center:x,top:d,area:f,y:h,size:M,span:m,rise:c}}function yo(e,t,r,o,n){let s=e/2,a=n?e*.31:s,i=r+(n?9:51),x=t-i-(n?9:50),d=i+x*.5,f=Math.min(n?e*.49:e-o*2,x*1.08),h=Math.min(x*.35,f*.447),M=Math.min(h*.915,x*.316);return{x:a,top:i,area:x,y:d,width:f,hh:h,pitch:M}}function bo(e,t,r,o,n){let s=t-r,a=e/2,i=r+s*(n?.415:.314),x=n?e*.304:a,d=n?e*.625:o,f=e-d-o,h=n?e*.611:e,M=Math.min(s*.366,h*.464);return{y:i,center:x,left:d,aw:f,size:M}}function go(e,t,r,o,n){let s=t-r,a=s*.65,i=r+s*.391,x=n?3:2,d=Math.min(e*.564,a*1.15),f=(e-d-o*.56)/(2*x);return{height:a,cy:i,slots:x,main:d,small:f}}var Et=(e,t,r)=>Math.min(r,Math.max(t,e)),Ct=e=>e*e*(3-2*e),wo=480,Eo=380,_t=320,Co=330,Mo=wo+Eo+_t+Co;function Mt(e,t,r,o,n){let s=1-n;return e*s*s*s+3*t*s*s*n+3*r*s*n*n+o*n*n*n}function _o(e,t,r=-.62,o=-1.2){let n=r*t,s=o*t,a,i,x,d,f,h,M=1,m=1,c=wo+Eo;if(e<c){let A=e/c,R=1-Math.pow(1-A,3.2);a=Mt(0,0,n*.55,n,R),i=Mt(0,s*.85,s*1.04,s,R),x=.26*R,f=Ct(Et(A*2.2,0,1)),h=Ct(Et((A-.42)/.3,0,1))}else if(e<c+_t){let A=(e-c)/_t,R=A*A;a=Mt(n,n,0,0,R),i=Mt(s,s*.55,s*.4,0,R),x=.26*(1-R),f=1-.65*A,h=1-Ct(Et(A/.45,0,1))}else{let A=(e-c-_t)/Co;a=0,i=s*.1*(Math.abs(Math.sin(Math.PI*2*A))*Math.exp(-3.2*A))*(1-A),x=0,f=.35*(1-Ct(A)),h=0;let R=Math.exp(-7*A)*Math.cos(Math.PI*3*A)*(1-A);M=1+.12*R,m=1-.12*R}return d=n==0?0:-12*Et(a/n,0,1)*Math.sign(-n),{x:a,y:i,grow:x,glow:f,squashX:M,squashY:m,tilt:d,label:h}}var Ke=.38,Ot=.56;function Ro(e){return e.rack?e.rack.id:!e.home&&e.lift===1?e.cut>.5?e.next:e.focus:tt(e.lift?e.lead:e.progress>.5?e.to:e.from,e.tracks)}function Xe(e,t){let r=Math.min(e*.56,t*.45);return{x:e*.5,y:t*.505,side:r}}function Ao(e,t,r){if(r<=0)return;let o=Math.min(1,r/Ke),n=1-(1-o)**2.35,{x:s,y:a,side:i}=Xe(e.w,e.h+t),x=[s-i*.5,a-i*.5-t,i,i];if(e.lift||(e.lead=e.progress>.5?e.to:e.from),e.frame=e.frame.map((d,f)=>ae(d,x[f],n)),e.corner=ae(e.corner,i*.105,n),e.retreat=ae(e.retreat,1,oe(o*1.38)),e.lift=ae(e.lift,1,n),e.leave=ae(e.leave,1,oe(o*1.78)),e.collect=oe(o),e.rack){let d=e.rack.turn>=0?Ot:0;e.rack.amount*=1-oe((o-d)/(1-d)),e.rack.turn>=0&&(e.leave=ae(e.leave,1,oe(o*4)))}else!e.home&&e.typeIn===1&&(e.cut=ae(e.cut,e.cut>.5?1:0,oe(o*1.95)))}function Pn(){let r=document.createElement("canvas");r.width=2048,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),n=new Map,s=0,a=0,i=0;function x(m,c,A,R){let E=Math.ceil(c+8),b=Math.ceil(A+8);if(s+E>2048&&(s=0,a+=i,i=0),a+b>2048)throw Error("Immersive text atlas");n.set(m,{u:(s+4)/2048,v:a+4,w:c/2048,h:A,aspect:c/A,em:A/R}),o.setTransform(1,0,0,1,s+4,a+4),s+=E,i=Math.max(i,b)}for(let[m,[c,A]]of Object.entries(vo)){x(m,96,96,96),o.scale(96/c,96/c),o.lineJoin=o.lineCap="round";for(let[R,E,b]of A){let T=new Path2D(R);E&&o.fill(T,"evenodd"),b&&(o.lineWidth=b,o.stroke(T))}}function d(m,c){let A=(c?"b:":"r:")+m;if(n.has(A))return;let R=c?44:32;o.font=(c?"690 ":"480 ")+R+'px Inter, "PingFang SC", "Microsoft YaHei", sans-serif',o.textBaseline="middle";let E=Math.ceil(o.measureText(m).width)+6;x(A,E,R+20,R),o.fillText(m,3,(R+20)/2)}he.forEach(([m,c])=>{d(m,!0),d(m,!1),d(c,!0),d(c,!1)});for(let m of Object.values(_e))d(m,!0),d(m,!1);for(let m of"0123456789:")d(m,!1);let f=Math.ceil((a+i)/4)*4;for(let m of n.values())m.v/=f,m.h/=f;let h=o.getImageData(0,0,2048,f).data,M=new Uint8Array(2048*f);for(let m=0;m<M.length;m++)M[m]=h[4*m+3];return{width:2048,height:f,mask:M,cells:n}}var Ln=`#version 300 es
precision highp float;
layout(location=0) in vec4 rect;
layout(location=1) in vec4 paint;
layout(location=2) in vec4 source;
layout(location=3) in vec4 style;
layout(location=4) in vec4 effect;
uniform vec2 viewport;
out vec2 uv,point;
flat out vec2 extent;
flat out vec4 tint,metrics,region,detail;
flat out vec4 kernel;
void main(){
  uv=vec2((gl_VertexID>>1)&1,gl_VertexID&1);
  extent=rect.zw;
  detail=effect;
  kernel=vec4(0.);
  if(style.x==1.&&effect.x>0.){
    // Normalised Gaussian in atlas pixels, with a prefiltered mip for wide
    // kernels. Pair adjacent taps so bilinear interpolation covers all nine
    // texels on each axis with five reads. Weights are constant per label.
    float stride=clamp(effect.x/1.24,1.,4.);
    float variance=max(.001,effect.x*effect.x-(stride*stride-1.)/12.);
    vec4 g=exp(vec4(1.,4.,9.,16.)*(-.5*stride*stride/variance));
    vec2 sums=g.xz+g.yw;
    vec2 distances=vec2(1.,3.)+g.yw/max(sums,vec2(1e-12));
    kernel=vec4(sums/(1.+2.*(sums.x+sums.y)),distances*stride);
    detail.y=log2(stride);
    // Expand both sides equally, keeping the baseline and centre fixed.
    uv=(uv-.5)*(1.+2.*effect.yz)+.5;
  }
  vec2 p=(uv-.5)*extent;
  float c=cos(style.w),s=sin(style.w);
  point=rect.xy+mat2(c,s,-s,c)*p;
  gl_Position=vec4((2.*point/viewport-1.)*vec2(1.,-1.),0.,1.);
  tint=paint;metrics=style;region=source;
}`,Fn=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 uv,point;
flat in vec2 extent;
flat in vec4 tint,metrics,region,detail;
flat in vec4 kernel;
uniform sampler2D atlas;
uniform sampler2DArray covers;
out vec4 pixel;
float box(vec2 p,vec2 halfSize,float r){
  vec2 d=abs(p)-halfSize+r;
  return length(max(d,0.))+min(max(d.x,d.y),0.)-r;
}
float aa(float d){return 1.-smoothstep(-.6,.6,d/max(.001,fwidth(d)));}
vec3 artwork(float id,vec2 coord,vec2 size){
  vec2 crop=(coord-.5)*size/max(size.x,size.y);
  return texture(covers,vec3(crop*.928+.5,id)).rgb;
}
float softGlyph(vec2 at){
  vec2 scale=1./vec2(textureSize(atlas,0));
  float w[5]=float[5](kernel.y,kernel.x,1.-2.*(kernel.x+kernel.y),kernel.x,kernel.y);
  float d[5]=float[5](-kernel.w,-kernel.z,0.,kernel.z,kernel.w);
  float value=0.;
  for(int y=0;y<5;y++)for(int x=0;x<5;x++){
    vec2 q=at+scale*vec2(d[x],d[y]);
    // Treat everything outside this string as transparent, including
    // adjacent glyphs and icons sharing the same atlas page.
    vec2 delta=abs(q-region.xy-region.zw*.5)-region.zw*.5;
    if(max(delta.x,delta.y)<=0.)value+=w[x]*w[y]*textureLod(atlas,q,detail.y).r;
  }
  return value;
}
void main(){
  vec2 p=(uv-.5)*extent;
  float a=tint.a*aa(box(p,extent*.5,metrics.y));
  vec3 rgb=tint.rgb;
  int kind=int(metrics.x);
  if(kind==1){
    vec2 at=region.xy+uv*region.zw;
    float texels=fwidth(uv.y)*region.w*float(textureSize(atlas,0).y);
    float focus=smoothstep(.16,.95,detail.x/max(1.,texels));
    float sharp=0.,soft=0.;
    if(focus<1.){
      float mask=textureLod(atlas,at,clamp(log2(max(texels,.01)),0.,2.)).r;
      float weight=mix(.21,.5,smoothstep(.2,1.,texels));
      sharp=a*mix(smoothstep(.5-weight,.5+weight,mask),mask,smoothstep(.56,1.,texels));
    }
    if(focus>0.)soft=tint.a*softGlyph(at);
    a=mix(sharp,soft,focus);
  }else if(kind==2){
    rgb=artwork(metrics.z,uv,extent);
  }else if(kind==3){
    // The spatial collection's radial shadow / ambient light.
    a*=1.-smoothstep(.08,1.,length((uv-.5)*2.));
  }else if(kind==4){
    // JournalScenePainter.tickets. The perforation is cut through both edges.
    float dx=uv.x*extent.x-extent.y;
    a*=aa(7.-length(vec2(dx,min(uv.y,1.-uv.y)*extent.y)));
    rgb=mix(mix(rgb,vec3(16,19,25)/255.,.2),mix(rgb,vec3(20,25,30)/255.,.61),uv.y);
    if(dx<0.)rgb=artwork(metrics.z,vec2(uv.x*extent.x/extent.y,uv.y),vec2(1.));
    if(abs(dx)<.9&&mod(uv.y*extent.y-10.,8.)<4.)rgb*=.55;
  }else if(kind==5){
    // The same smooth mask as ScanSwitchImageView.resolveImmersiveFadeAlpha.
    float k=detail.x;
    vec2 q=uv;
    float t=detail.y;
    q.x+=t;
    float slot=q.x>=1.?detail.z:metrics.z;
    q.x=fract(q.x);
    vec2 scale=extent/max(extent.x,extent.y);
    vec2 coord=(q-.5)*scale*.928+.5;
    vec3 photo=textureGrad(covers,vec3(coord,slot),dFdx(uv)*scale,dFdy(uv)*scale).rgb;
    float fade=smoothstep(.50,1.,uv.y)*k;
    rgb=mix(photo,rgb,fade);
  }
  pixel=vec4(rgb,a);
}`;function To({gl:e,program:t,texture:r,buffer:o,attribute:n}){let s=t([Ln,Fn]),a=s(1,1),{width:i,height:x,mask:d,cells:f}=Pn();r(10,e.TEXTURE_2D,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.R8,i,x,0,e.RED,e.UNSIGNED_BYTE,d),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),e.uniform1i(a.covers,0),e.uniform1i(a.atlas,10);let h=new Float32Array(20*256),M=o(h,e.DYNAMIC_DRAW);for(let F=0;F<5;F++)n(F,4,20,4*F,!0);let m=0;function c(F,_,V,y,D,z,I,v=1,Y=0,k=0,u,L=0,p=0,C=0){if(v<.002||y<=0||D<=0)return;let w=20*m++;h[w]=_,h[w+1]=V,h[w+2]=y,h[w+3]=D,h[w+4]=(I>>16&255)/255,h[w+5]=(I>>8&255)/255,h[w+6]=(I&255)/255,h[w+7]=v,u&&(h[w+8]=u.u,h[w+9]=u.v,h[w+10]=u.w,h[w+11]=u.h),h[w+12]=F,h[w+13]=z,h[w+14]=Y,h[w+15]=k,h[w+16]=L,h[w+17]=p,h[w+18]=C}function A(F,_){m&&(s(F,_),e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferSubData(e.ARRAY_BUFFER,0,h,0,m*20),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,m),m=0)}function R(F,_,V,y,D,z,I=1,v=!0,Y=!1,k=0,u=I){if(I<.002)return;let L=f.get((v?"b:":"r:")+F)||f.get("b:"+F);if(!L)return;let p=Math.min(D,L.aspect*L.em*y),C=x*L.h/L.em,w=(1-u)*Math.min(6,C*.17);c(1,Y?_:_+p*.5,V,p,p/L.aspect,0,z,I,0,k,L,w,3*w/(L.w*i),3*w/(L.h*x))}function E(F,_,V,y,D,z=1,I=0){c(1,_,V,y,y,0,D,z,0,I,f.get(F))}function b(F,_,V,y,D,z,I=1,v=0){c(2,_,V,y,D,z,0,I,F,v)}function T(F,_,V,y,D,z,I=1){c(0,F,_,V,y,D,z,I)}function S(F,_,V,y,D,z){c(3,F,_,2*V,2*y,0,D,z)}return{submit:c,flush:A,text:R,icon:E,cover:b,box:T,wash:S}}var Se=[960,640],ke=[390,868],[Ne,Ye]=ke,Re=Ne/2,Rt=xo(Ne,545,45,24,!1),In=yo(Ne,545,45,24,!1),Dn=[_e.history,_e.charts,_e.followed,_e.saved],Un=[_e.local,_e.remote,_e.online],We=(e,t,r)=>oe((e-t)/r),ot=(e,t,r)=>[16,8,0].reduce((o,n)=>o|Math.round(ae(e>>n&255,t>>n&255,r))<<n,0),qt=e=>e?{paper:1581089,ink:16118507,sub:12634566}:{paper:15789284,ink:2304290,sub:5397333},ct=592398,lt=16777215;function ko(e){let t=e.home?7:e.rack?e.rack.pose.meta[4]-3:e.typeIn?1+e.pos:e.from===6?e.progress:1+e.progress,r=Math.floor(t),o=Math.round(t),n=a=>e.sequence[(a+e.sequence.length)%e.sequence.length],s=oe(Math.abs(t-r-.5)/.46);return{cursor:t,at:r,focus:o,id:n,current:n(o),from:n(r),next:n(r+1),step:t-r,legibility:s}}function zo(e){let{submit:t,flush:r,text:o,icon:n,cover:s,box:a,wash:i}=To(e);function x(c,A,R,E,b){if(b<=0)return;let{ink:T,sub:S}=E,F=c>=600?32:24,_=2,V=A+44,y=F;Un.forEach((u,L)=>{let p=L===1?81:51,C=L===_;C&&a(y+p*.5,V,p,34,17,T,.1*b),o(u,y+p*.5,V,14,p-12,C?T:S,b,!0,!0),y+=p}),n("ic_settings_search",c-F-62,V,21,T,b),n("ic_library_more",c-F-20,V,21,T,b);let D=Dn,z=[56,42,84,114],I=24;y=c-F-20-z.reduce((u,L)=>u+L,0)-I*3;let v=A+93,Y=0,k=0;D.forEach((u,L)=>{let p=1-oe(Math.abs(L-R)),C=z[L],w=b*oe((y-F-4)/14),q=y+C/2;Y+=q*p,k+=p*C,o(u,q,v,14,C+2,p>.5?T:S,w,p>.5,!0),y+=C+I}),a(Y,v+18,k,3,1.5,T,b),n("ic_settings_back",F-1,v,15,T,b)}function d(c,A,R,E,b,T){for(let S=0;S<3;S++)a(c+S*R*.32,A,R*.16,R*(.18+T[S]*.81),R*.08,E,b)}function f(c,A,R,E,b){let{t:T}=c,{from:S,next:F,step:_,current:V}=A,y=e.dark(),D=y?16382194:1447705,z=y?14474460:5065032,I=y?"dark":"light";function v(ce){let me=R[ce][I];return[0,1,2].reduce((te,ie)=>te<<8|Math.round(255*me[9+ie]),0)}let Y=ot(v(S),v(F),_),k=ot(y?1053719:16447476,Y,y?.42:.32),u=c.camera.returning&&c.collect||0,L=b,p=(1-oe((1-b)/.4))*(1-oe(u*2.4)),C=oe((1-b)/.64)*418,w=ot(ot(qt(y).paper,k,L),y?592396:16184818,u);a(Re,Ye*.5,Ne,Ye,0,w),i(60,Ye*.7,540,420,Y,.26*b*(1-u));let{coverH:q,unfold:J}=c.camera,G=Xe(Ne,Ye),B=ae(ae(169+Rt.y,q/2,b),G.y,u),N=ae(ae(Rt.size,Ne,b),G.side,u),U=ae(ae(Rt.size,q,b),G.side,u),X=ae(12*(1-b),G.side*.105,u),K=b<1;if(t(5,Re,B,N,U,X,w,1,K?V:S,0,null,b*J*(1-u),K?0:_,F),p<=0)return;let $=p*A.legibility;o(he[V][0],32,505,20,218,D,$),o(he[V][1],32,529,15,225,z,$,!1);let O=(T-De-1.54)*1e3,l=O>=0&&O<Mo?_o(O,70):null,P=O>=0||T<.54,g=514+C;a(299,g,32,32,16,y?lt:ct,.45*p),a(340,g,32,32,16,y?lt:ct,.45*p),n("dots",340,g,19,y?ct:lt,p);let W=l?.glow||0,H=299+(l?.x||0),Q=g+(l?.y||0);i(H,Q,50,50,16760632,W*.34),n(P?"like":"unlike",H,Q,20*(1+(l?.grow||0)),ot(y?ct:lt,16764504,W),p,(l?.tilt||0)*Math.PI/180);let j=Math.floor((T>=13?T-13:T+c.period-13)+46),ee=j/207,ne=326,re=572;a(Re,re,ne,8,4,D,.24*p),a(32+ne*ee/2,re,ne*ee,8,4,D,p);function se(ce,me){for(let te of ce)o(te,me,re+23,13,te===":"?6:10,z,$,!1,!0),me+=te===":"?5:8}V===12&&(se(Math.floor(j/60)+":"+("0"+j%60).slice(-2),36),se("3:27",330));for(let[ce,me]of["previous_icon","play","next"].entries())n(me,104+ce*91,674+C,ce===1?53:38,D,p);for(let[ce,me]of["ic_playback_sequential","micro_off","ic_rail_cube","subtitle_off","ic_play_queue"].entries())n(me,66+ce*64.5,784+C,26,D,p);d(186,re+23,18,D,.82*p,E)}function h(c,A,R,E,b,T){let{ink:S,sub:F,paper:_}=R,{id:V,focus:y,cursor:D,current:z}=A,I=st[z%st.length];if(b===1&&a(Re,Ye/2,Ne,Ye,0,_),b=oe((b-.43)/.57),!b)return;i(Re,395,Ne*.85,380,I,.22*b),x(Ne,10,3,R,b),o(_e.saved,24,163,24,325,S,b),a(68+88*T,210,85,33,16.5,S,.13*b),o(_e.album,68,210,14,82,S,b,T<.5,!0),o(_e.lists,156,210,14,82,S,b,T>=.5,!0);let v=Rt,Y=169,k=Math.round(D),u=b*(1-T);if(u>0)for(let w=2;w>=0;w--)for(let q=-w;q<=w;q++)for(let J=-w;J<=w;J++){if(Math.max(Math.abs(J),Math.abs(q))!==w)continue;let G=k+J-D,B=Math.max(Math.abs(G),Math.abs(q));if(B>=1.5)continue;let N=1-oe(B),U=Re+G*v.span,X=Y+v.y+q*v.rise*(1-.155*oe(Math.abs(G))),K=v.size*(.415+.585*N),$=(.84+.16*N)*(1-oe((B-1)*2));if(!J&&!q){if(b<1||T>0)continue}else U=Re+(U-Re)*(1+(1-u)*1.7),X=Y+v.y+(X-Y-v.y)*(1+(1-u)*1.45),$*=u;i(U,X+K*.36,K*.76,K*.37,329995,.26*$),s(V(k+J+q*3),U,X,K,K,Math.min(12,K*.09),$)}let L=b*(1-T)*A.legibility;o(he[z][0],Re,652,22,260,S,L,!0,!0),o(he[z][1],Re,679,13,266,F,L,!1,!0);let p=664+27*T;if(n("ic_settings_back",42,p,21,S,b),n("ic_settings_back",348,p,21,S,b,Math.PI),T>0){let{x:w,y:q,width:J,hh:G,pitch:B}=In;for(let N of[-2,2,-1,1,0]){let U=N+y-D,X=Math.abs(U),K=1-.073*X,$=V(y+N),O=(1-oe((X-1)/.56))*(N?T:1)*b;if(O<=0)continue;let l=-1.45*U*Math.PI/180,P=G*K,g=J*K,W=Y+q+U*B+(1-T)*(N*135+v.y-q),H=w-g/2;if(!N&&T<1){let ee=ae(v.size,P,T),ne=ee+(g-P)*T;t(4,Re,W,ne,ee,14,st[$%8],O,$,l)}else i(w,W+P*.41,g*.77,P*.47,ct,.22*O),t(4,w,W,g,P,14,st[$%8],O,$,l);let Q=P+g*.055,j=O*oe((T-.58)/.42);o(he[$][0],H+Q,W-10,Math.min(23,g*.056),g-Q-12,lt,j,!0,!1,l),o(he[$][1],H+Q,W+16,12,g-Q-12,16775924,j,!1,!1,l)}o(_e.all,Re,691,14,140,S,b*T,!0,!0)}let C=795;a(Re,C,348,65,30,S,.08*b),s(z,59,C,44,44,11,b),o(he[z][0],93,C-9,15,144,S,b*A.legibility),o(he[z][1],93,C+11,12.5,144,F,b*A.legibility,!1),d(249,C,15,S,b,E),n("play",296,C,27,S,b),n("ic_play_queue",337,C,24,S,b)}function M(c,A,R,E){let{t:b}=c,T=qt(e.dark()),S=We(b,.16,.66)*(1-We(b,13.04,.75)),F=We(b,1.43,.68)*(1-We(b,12.52,.52));S<1&&f(c,A,R,E,1-S),S>0&&h(c,A,T,E,S,F),a(Re,Ye-12,116,4,2,T.ink,.78),r(Ne,Ye)}function m(c,A){let{t:R,w:E,pos:b,leave:T,reveal:S}=c,F=c.camera.captionTop,_=c.h+c.top-F,V=qt(e.dark()),{ink:y,sub:D}=V,z=(1-(c.collect||0))*(1-oe((c.rack?.pose.meta[3]||0)*2)),I=E<_*1.02;if(c.index){let v=I?Math.min(_*.108,84):Math.min(_*.146,96),Y=I?21:34,k=F+_*(I?.61:.47),u=I?39:53,L=1-oe((c.collect||0)/.41);c.artists.forEach((p,C)=>{let w=C-b,q=1-oe(Math.abs(w)),J=ae(I?21:30,u,q),G=We(R,3.86+.027*C,.41),B=We(R,7.86+.018*Math.abs(C-3),.33),N=k+w*v+Math.sign(w)*(1-q)*(I?10:18),U=oe((N-F)/62)*oe((F+_-N)/74),X=G*(1-B)*L*U,K=(.43+.57*q)*X,$=I?ae(E*.35,E*.9,oe((N-F-_*.49)/(_*.08))):E*.475;o(he[p][1],Y,N,J,$,y,K,!0,!1,0,X);let O=1-oe(Math.abs(w)*2);o(he[p][0],Y,k+u*.62+13,16,I?E*.91:E*.4,D,X*O,!1)})}if(c.rack){let v=c.rack,Y=z*v.amount*(1-oe(v.pose.meta[2]*2)),k=v.age>=0&&v.age<.17,u=v.slots[v.target-(k?1:0)],L=Y*(v.age<0?1:k?1-We(v.age,0,.17):We(v.age,.17,.26)),p=I?24:34,C=E/(_+F),w=oe((C-.52)/.17)*(1-oe((C-1.12)/.35)),q=v.left||E,J=v.left?F+_*.5-58:F+29-18*w,G=v.left?q-p*2:E*(I?.86:.48);o(he[u][0],p,J,I?21:24,G,y,L),o(he[u][1],p,J+26-5*w,14-w,G,D,L,!1);let B=v.left?J+92:F+_-33;n("ic_settings_back",p+8,B,22,y,Y),n("ic_settings_back",q-p-8,B,22,y,Y,Math.PI);for(let N=0;N<v.slots.length;N++){let U=N-v.pose.meta[4],X=1-oe(Math.abs(U)),K=v.left?Math.max(2,Math.min(5,Math.floor((q-2*p-64)/46))):6,$=q/2+U*Math.min(30,(q-2*p-54)/(2*K));if(Math.abs(U)>K)continue;let O=Y*(1-oe(Math.abs(U)-K+1)),l=18+13*X;s(v.slots[N],$,B-l*.045,l*.7,l,3,O)}}if(c.spread&&S>0&&T<1){let{x:v,y:Y,em:k,span:u,shade:L}=c.spread.title,p=S*(1-T)*(1-(c.collect||0)),C=ot(16775660,y,L),w=Y+k*.71+17;o(he[c.vista][0],v,Y,k,u,C,p),d(v+4,w,22,C,p,A),o(he[c.vista][1],v+34,w,I?17:21,u-34,C,p,!1)}r(E,_+F)}return{tablet:m,handset:M}}var So=`#version 300 es
precision highp float;
uniform vec2 viewport;
vec2 quad(){return vec2((gl_VertexID>>1)&1,gl_VertexID&1);}
`,Po=`#version 300 es
precision highp float;
out vec4 result;
uniform float night;
float sd(vec2 p,vec2 halfSize,float radius){
  vec2 q=abs(p)-halfSize+radius;
  return min(max(q.x,q.y),0.)+length(max(q,0.))-radius;
}
float edge(float d){
  return 1.-smoothstep(-.64,.64,d/max(.001,fwidth(d)));
}
`,Lo=[So+`
out vec2 uv;
void main(){
  uv=quad();
  gl_Position=vec4(uv*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,Po+`
in vec2 uv;
uniform highp sampler2DArray covers;
uniform vec3 tracks;
uniform vec2 viewport;
uniform vec4 padBase,phoneBase;
uniform float closeUp,phase;

float contact(vec4 foot,float depth){
  vec2 v=(uv*viewport-foot.xy)/max(foot.z,1.);
  float x=max(abs(v.x)-.88,0.);
  float w=max(depth,1.25/foot.z);
  float core=exp(-x*x*124.-abs(v.y)*2.2/w);
  float spread=exp(-x*x*24.-v.y*v.y/(w*w*12.));
  return foot.w*(.52*core+.23*spread);
}
void main(){
  vec2 p=uv*.69+vec2(.13,.11)+.031*vec2(cos(phase),sin(phase));
  vec3 tone=mix(textureLod(covers,vec3(p,tracks.x),5.8).rgb,
                textureLod(covers,vec3(p,tracks.y),5.8).rgb,tracks.z);
  float lum=dot(tone,vec3(.2126,.7152,.0722));
  tone=max(vec3(0.),tone-vec3(lum)*.47);
  float key=clamp(1.15-length((uv-vec2(.46,.51))*vec2(1.,1.31)),0.,1.);
  float y=(uv.y*viewport.y-padBase.y)/max(1.,viewport.y);
  float floorLight=smoothstep(-.18,.01,y)*(1.-smoothstep(.012,.26,y));
  vec3 light=vec3(.888,.886,.876)+.077*key+(tone-.13)*(.18+.11*key)+.03*floorLight;
  vec3 dark=vec3(.023,.029,.033)+key*vec3(.032,.037,.041)+tone*(.14+.34*key)+.038*floorLight;
  float occlusion=contact(padBase,.019)+contact(phoneBase,.066);
  vec3 color=mix(light,dark,night)*(1.-occlusion*mix(.64,1.12,night));
  vec3 stock=mix(vec3(.965,.962,.949),vec3(.037,.041,.047),night);
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  result=vec4(mix(color,stock,closeUp)+(noise-.5)*.004,1.);
}`],Fo=[So+`
uniform vec3 lens;
uniform vec4 shape;
out vec2 point;
void main(){
  point=(quad()-.5)*(shape.xy+2.*shape.w+4./lens.z);
  vec2 xy=lens.xy+point*lens.z;
  gl_Position=vec4((2.*xy/viewport-1.)*vec2(1.,-1.),0.,1.);
}`,Po+`
in vec2 point;
uniform vec4 shape;
uniform sampler2D panel;
uniform vec2 source,drawn;
uniform float mobile,trim,coating;
void main(){
  float d=sd(point,shape.xy*.5,shape.z);
  vec2 uv=point/source+vec2(.5,.505-.005*trim);
  vec2 texel=clamp(vec2(uv.x,1.-uv.y)*drawn,vec2(.5),drawn-.5);
  vec3 color=texture(panel,texel/vec2(textureSize(panel,0))).rgb;
  float soft=1.-smoothstep(-.25,.13,uv.x+uv.y*.65);
  color+=soft*trim*coating*vec3(.017,.021,.025);
  if(mobile>.5){
    vec2 q=point+vec2(0.,shape.y*.5-17.);
    float radius=length(q);
    vec3 lens=mix(vec3(.005,.01,.018),vec3(.09,.133,.17),smoothstep(2.7,4.8,radius));
    lens+=vec3(.10,.14,.17)*exp(-dot(q+vec2(.9,1.),q+vec2(.9,1.)));
    color=mix(color,lens,edge(radius-5.5)*trim);
  }
  float px=max(.01,fwidth(d));
  if(d < -2.*px){result=vec4(color,1.);return;}
  vec2 mid=shape.xy*.5-shape.z;
  vec2 normal=normalize(point-clamp(point,-mid,mid)+vec2(.0001));
  float key=.5+.5*dot(normal,vec2(-.67,-.742));
  float streak=.5+.5*cos(uv.x*7.+uv.y*5.);
  float reflection=pow(streak,4.);
  vec3 blackGlass=vec3(.015,.018,.023)+.012*key+.013*streak;
  vec3 metal=mix(vec3(.49,.48,.46),vec3(.255,.282,.313),night)
            *(.42+.70*key+.32*streak)+vec3(.21)*reflection;
  float lip=shape.w*.785;
  vec3 rim=mix(blackGlass,metal,smoothstep(lip-.62*px,lip+.62*px,d));
  float halfWidth=shape.w*.047;
  float line=clamp((halfWidth+.5*px-abs(d-lip))/px,0.,min(1.,2.*halfWidth/px));
  rim+=vec3(.48,.5,.52)*line*(.43+.57*reflection);
  float hole=mobile>.5?sd(vec2(point.x,point.y+shape.y*.5+shape.w*.56),vec2(24.,.88),.88)
    :length(vec2(point.x,point.y+shape.y*.5+.41*shape.w))-2.65;
  rim=mix(rim,vec3(.006,.011,.019),edge(hole)*trim);
  color=mix(color,rim,(1.-edge(d))*smoothstep(0.,px*1.5,shape.w));
  result=vec4(color,edge(d-shape.w));
}`];function Io(e){let{gl:t,own:r,program:o,texture:n,tones:s,dark:a}=e,i=zo(e),x=o(Lo),d=o(Fo);t.uniform1i(x(1,1).covers,0);let f=t.TEXTURE_2D;function h(_,V){let y=n(V,f,t.LINEAR),D=r(t.createFramebuffer(),t.deleteFramebuffer),z=_===Se?r(t.createRenderbuffer(),t.deleteRenderbuffer):null,I=0,v=0,Y=0,k=0;function u(){t.bindFramebuffer(t.FRAMEBUFFER,D),t.viewport(0,0,Y,k)}function L(C){let w=C.k*R*1.3;Y=Math.min(I,Math.ceil(C.vw*Math.max(1,w))),k=Math.min(v,Math.ceil(C.vh*Math.max(1,w))),u()}function p(C){let w=Math.round(C),q=Math.round(C*_[1]/_[0]);if(!(I===w&&v===q)){if(Y=I=w,k=v=q,t.activeTexture(t.TEXTURE0+V),t.bindTexture(f,y),t.texImage2D(f,0,t.RGBA8,I,v,0,t.RGBA,t.UNSIGNED_BYTE,null),u(),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,f,y,0),z&&(t.bindRenderbuffer(t.RENDERBUFFER,z),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,I,v),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,z)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Journal screen target");t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE0)}}return{bind:u,begin:L,resize:p,slot:V,size:_,get drawW(){return Y},get drawH(){return k}}}let M=h(Se,9),m=h(ke,11),c,A,R;function E(){t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight)}function b(_,V){c=_,A=V,R=Math.max(t.drawingBufferWidth/c,t.drawingBufferHeight/A);let y=Math.max(t.drawingBufferWidth,t.drawingBufferHeight);M.resize(Math.max(800,Math.min(2040,y*1.12))),m.resize(Math.max(390,Math.min(858,y*.65))),E()}function T(_,V,y){let{vw:D,vh:z,edge:I}=V,[v,Y]=_.size,k=_===m,u=k===y.camera.returning,L=!k&&y.camera.enter===1,p=y.collect||0,C=u?p:0,w=1-oe((C-.18)/.82),q=Xe(c,A),J=Xe(D,z),G=u?0:(k?1:-1)*oe(p*1.42)*(c+v*V.k),B=ae(V.x,q.x,C)+G,N=ae(V.y,q.y,C),U=ae(V.k,q.side/J.side,C),X=ae(J.side,L?D:v,w),K=ae(J.side,L?z:Y,w),$=ae(J.side*.105,L?0:k?39:19,w),O=L?0:I*w,l=(X*.5+O)*U;return{surface:_,x:B,y:N,k:U,bw:X,bh:K,radius:$,rail:O,trim:w,vw:D,vh:z,handset:k,visible:B+l>-.5&&B-l<c+.5}}function S(_,V,y){let D=d(c,A);t.uniform3f(D.lens,_.x,_.y,_.k),t.uniform4f(D.shape,_.bw,_.bh,_.radius,_.rail),t.uniform2f(D.source,_.vw,_.vh),t.uniform2f(D.drawn,_.surface.drawW,_.surface.drawH),t.uniform1i(D.panel,_.surface.slot),t.uniform1f(D.mobile,+_.handset),t.uniform1f(D.night,V),t.uniform1f(D.trim,_.trim),t.uniform1f(D.coating,_.handset?y.unfold:1-y.enter),t.drawArrays(t.TRIANGLE_STRIP,0,4)}function F(_,V,y){let D=_.camera;if(D.enter===1&&!_.collect){E(),y(_,V,E),i.tablet(_,V);return}let z=ko(_),I=+a(),v=T(M,D.pad,_),Y=T(m,D.phone,_);v.visible&&(M.begin(v),y(_,V,M.bind),i.tablet(_,V)),Y.visible&&(m.begin(Y),i.handset(_,z,s,V)),E();let k=v.visible?v:Y;if(v.visible!==Y.visible&&Math.max(k.x,c-k.x)+1<(k.bw*.5-k.radius)*k.k&&Math.max(k.y,A-k.y)+1<(k.bh*.5-k.radius)*k.k){S(k,I,D);return}let u=x(c,A);function L(p,C){t.uniform4f(p,C.x,C.y+(.5*C.bh+C.rail)*C.k,(.5*C.bw+C.rail)*C.k,C.trim)}L(u.padBase,v),L(u.phoneBase,Y),t.uniform1f(u.phase,2*Math.PI*_.t/_.period),t.uniform1f(u.night,I),t.uniform3f(u.tracks,z.from,z.next,z.step),t.uniform1f(u.closeUp,_.collect||0),t.drawArrays(t.TRIANGLE_STRIP,0,4),v.visible&&S(v,I,D),Y.visible&&S(Y,I,D)}return{resize:b,draw:F}}function Do(e,t,r,o){let{w:n,h:s,top:a,portrait:i,unfold:x,panels:d,sequence:f}=e,h=s+a,M=i?22:32,m=bo(n,h,a,M,!i),c=go(n,h,a,M,!i),A=oe(x/.94),R=ae(t*n,m.center,A),E=ae(r*h,m.y,A),b=ae(2*Math.min(n*.122,h*.12),m.size,A),T=oe((x-.24)/.49),S=oe((x-.42)/.58),F=ae(c.cy,a+s*.5,i?.26:.63),_=.862*m.size,V=c.slots,y=0;for(let z=V;z>=0;z--){let I=oe((d-.065*z)/(1-.065*z));if(!(z>1&&!I)&&!(z===1&&!S))for(let v=-1;v<=1&&!(!z&&v>0);v+=2){let Y=v*z,k=z?c.small:c.main,u=n/2+v*(z?c.main/2+(z-.5)*c.small:0),L=z?S*(z===1?1:1+(z-1)*.065):0,p=z?b*.47:b,C=ae(p,k-6,I),w=ae(p,c.height*(z?.88:1),I),q=ae(R+v*L*_,u,I),J=ae(E+(z?15*S:0),F,I),G=ae(p/2,Math.min(17,k*.23),I),B=8*y++;o[B]=q,o[B+1]=J,o[B+2]=C,o[B+3]=w,o[B+4]=f[7+Y],o[B+5]=G,o[B+6]=z===0?1:z===1?S:I,o[B+7]=z?1:T}}let D;return e.titlePose==="hills"?D={x:n*.061,y:h*.665,em:i?48:82,span:n*.87,shade:0}:e.titlePose==="paper"?D={x:m.left,y:a+s*(i?.627:.43),em:i?39:47,span:m.aw,shade:1}:D={x:i?M:(n-c.main)*.5+32,y:F+c.height*.5+(i?51:-86),em:i?34:44,span:i?n-2*M:c.main-66,shade:+i},{count:y,x:R,y:E,size:b,iris:T,title:D}}var Uo=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUv;
uniform vec4 uPose;
uniform vec3 uShape;
uniform vec2 uViewport;
uniform float uCamera,uRoll;
out vec2 vUv;
out vec3 vNormal,vLocalNormal,vLocal,vTangent,vBitangent,vHalfVector,vReceiver;
#ifdef BOOK_SHADOW
// RHINE_SHARED_LIGHT
#endif
void main(){
 float s=sin(uPose.w),c=cos(uPose.w),sr=sin(uRoll),cr=cos(uRoll);
 vec3 p=aPosition*uShape;p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
 p=vec3(cr*p.x-sr*p.y,sr*p.x+cr*p.y,p.z)+uPose.xyz;
 float q=1.-p.z/uCamera;
 vReceiver=p;
#ifdef BOOK_SHADOW
 // Project the solid into light space before the eye's perspective divide.
 vec3 receiver=vec3(uViewport*.5+p.xy,-p.z);
 vec3 light=rhineLightPoint(rhineSunSpace(vec4(0.)),receiver);
 light=light*sunShadowScale.xyz+sunShadowOffset.xyz;
 gl_Position=vec4(light*2.-1.,1.);
#else
 gl_Position=vec4(2.*p.x/uViewport.x,-2.*p.y/uViewport.y,-p.z/uCamera,q);
#endif
 vUv=aUv;vec3 n=vec3(c*aNormal.x+s*aNormal.z,aNormal.y,-s*aNormal.x+c*aNormal.z);
 vNormal=vec3(cr*n.x-sr*n.y,sr*n.x+cr*n.y,n.z);vLocalNormal=aNormal;vLocal=aPosition;
 vec3 t=abs(aNormal.y)>.999?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),aNormal));
 vec3 b=cross(aNormal,t);
 t=vec3(c*t.x+s*t.z,t.y,-s*t.x+c*t.z);
 b=vec3(c*b.x+s*b.z,b.y,-s*b.x+c*b.z);
 vTangent=vec3(cr*t.x-sr*t.y,sr*t.x+cr*t.y,t.z);
 vBitangent=vec3(cr*b.x-sr*b.y,sr*b.x+cr*b.y,b.z);
 // Match Rust's face-centre eye vector at the GL/HWUI handoff. A fixed +Z eye
 // made reflections ignore the shelf's perspective and camera-follow motion.
 vec3 center=aNormal*uShape*.5;
 center=vec3(c*center.x+s*center.z,center.y,-s*center.x+c*center.z);
 center=vec3(cr*center.x-sr*center.y,sr*center.x+cr*center.y,center.z)+uPose.xyz;
 vec3 eye=normalize(vec3(0.,0.,uCamera)-center);
 vHalfVector=normalize(vec3(-4.,-4.,7.)/9.+eye);
}
`,Bo=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform sampler2D uKraft;
uniform float uHasImage,uLinearOutput;
uniform float uLightingEnabled;
uniform vec3 uInk,uJacket;
in vec2 vUv;
in vec3 vNormal,vLocalNormal,vLocal,vTangent,vBitangent,vHalfVector,vReceiver;
out vec4 color;
#if !defined(BOOK_UNLIT) && !defined(BOOK_NO_SHADOW)
// RHINE_SHARED_LIGHT
#endif
// BOOK_KRAFT_MATERIAL
uniform float uHasShadow;
uniform vec2 uViewport;
const vec3 BOOK_KEY=vec3(-4.,-4.,7.)/9.;
vec3 readPrint(vec2 p){
 return texture(uImage,kraftPrint(p)/vec2(1024.,640.)).rgb;
}
float bookVisibility(float incidence){
#if __VERSION__ >= 300 && !defined(BOOK_UNLIT) && !defined(BOOK_NO_SHADOW)
 if(uHasShadow>.5&&incidence>.025){
  vec3 receiver=vec3(uViewport*.5+vReceiver.xy,-vReceiver.z);
  vec3 p=rhineLightPoint(rhineSunSpace(vec4(0.)),receiver);
  if(all(greaterThan(p,vec3(0.)))&&all(lessThan(p,vec3(1.)))){
   vec3 q=p*sunShadowScale.xyz+sunShadowOffset.xyz;
   float slope=sqrt(max(0.,1.-incidence*incidence))/max(incidence,.16);
   float bias=(.4+1.35*slope)/768.;
   float light=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    float w=(x==0?.5:.25)*(y==0?.5:.25);
    light+=w*texture(u_sun_depth,vec3(q.xy+vec2(float(x),float(y))/768.,q.z-bias));
   }
   return light;
  }
 }
#endif
 return 1.;
}
void main(){
 vec3 n=normalize(vNormal);
 float incidence=max(0.,dot(n,BOOK_KEY));
 float visibility=bookVisibility(incidence);
 float light=uLightingEnabled>.5?.72+.28*incidence*visibility:1.;
 light=floor(light*255.+.5)/255.;
 // Board lips, the inset page block and the spine have separate geometry.
 // Use the material tag, never a threshold on an interpolated corner normal.
 bool side=vUv.x<-.5;
 bool leaves=side&&vUv.x>-1.5;
 float binding=side?1.-smoothstep(0.,11.2,(vLocal.x+.5)*448.):0.;
 bool spine=binding>.999;
 bool front=side?vLocal.z>0.:vLocalNormal.z>0.;
 // Only inset the fore-edge where the unrelated board prints meet.
 vec2 uv=side?vec2(min(vLocal.x+.5,.997),vLocal.y+.5):vUv;
 vec2 atlas=vec2((front?uv.x:2.-uv.x)*.4375,uv.y);
 vec2 fold=vec2(.875+(vLocal.z+.5)*.125,uv.y);
 if(spine)atlas=fold;
 // One signed distance along the open sheet. On the rear panel z=-.5,
 // on the spine x=-.5, and the chamfer joins those two lines continuously.
 // Encode the distance for the light model without blending two photos.
 if(side&&!front&&!leaves&&binding>0.){
  float d=(vLocal.z+.5)*67.2*binding-(vLocal.x+.5)*448.;
  atlas.x=(896.+(d<0.?d:d*(128./67.2)))/1024.;
 }
 vec3 base=uJacket;
 if(uHasImage>.5&&(!leaves||spine)){
  base=readPrint(atlas*vec2(1024.,640.));
  // BOOK_REVIEW_ARTWORK
 }
 if(side&&!leaves)base*=mix(vUv.y,1.,binding);
 vec3 linear;
 if(leaves&&!spine){
  float d=abs(vLocal.z)*2.24;
  float shade=.988-.20*smoothstep(.53,1.,d);
  float lines=.007*sin(vLocal.z*193.)+.005*sin(vLocal.z*83.);
  base=uInk*(shade+lines);
  if(uHasImage>.5&&binding>0.)base=mix(base,readPrint(fold*vec2(1024.,640.)),binding);
  linear=kraftDecode(clamp(base*light,vec3(0.),vec3(1.)));
 }else{
  if(uHasImage>.5&&front&&binding>0.&&!spine)base=mix(base,readPrint(fold*vec2(1024.,640.)),binding);
  vec2 coord=atlas*vec2(1024.,640.);
  vec2 sheet=kraftSheet(coord);
  vec3 fibreData=texture(uKraft,sheet/512.).rgb;
  vec3 t=normalize(vTangent),b=normalize(vBitangent);
  vec3 halfVector=normalize(vHalfVector);
  vec3 lightLocal=vec3(dot(t,BOOK_KEY),dot(b,BOOK_KEY),dot(n,BOOK_KEY));
  vec3 halfLocal=vec3(dot(t,halfVector),dot(b,halfVector),dot(n,halfVector));
  vec3 pigment=kraftDecode(base);
  if(uLightingEnabled<.5)linear=kraftUnlit(pigment,fibreData);
  else if(!side||spine)linear=kraftJacket(pigment,fibreData,lightLocal,halfLocal,coord,visibility);
  else linear=kraftShadeVisible(pigment,fibreData,lightLocal,halfLocal,visibility);
 }
 // Books never consume headroom or emit light, even on an FP16 scRGB surface.
 color=vec4(uLinearOutput>.5?linear:kraftEncode(linear),1.);
}
`,Ht=`// Shared by GLES and AGSL. Packed texture data is never colour-managed.
// A dry, uncoated stock: shallow fibre normals and a broad, low-energy reflection.
vec3 kraftDecode(vec3 v){return mix(v/12.92,pow(max((v+.055)/1.055,vec3(0.)),vec3(2.4)),step(vec3(.04045),v));}
vec3 kraftEncode(vec3 v){return mix(v*12.92,1.055*pow(max(v,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),v));}
// The material uses the original 128-unit spine for light and typography.
// The pigment is a single evenly sampled 515.2-unit sheet in the right 576
// pixels. Do not independently resize the photograph on either side of it.
vec2 kraftPrint(vec2 atlas){
 if(atlas.x<448.)return atlas;
 float s=min(atlas.x,896.)-448.+max(0.,atlas.x-896.)*(67.2/128.);
 return vec2(448.+s*(576./515.2),atlas.y);
}
// Rounding to 134 texels keeps the two boards on exact 2x2 fibre footprints.
vec2 kraftSheet(vec2 atlas){
 float x=atlas.x;
 if(x>=896.)x=(x-1024.)*(67./128.);
 else if(x>=448.)x-=896.+67.;
 return vec2(x,atlas.y)*2.;
}
// Pigment and result are linear SDR; light HDR headroom is deliberately absent.
vec3 kraftUnlit(vec3 pigment,vec3 fibreData){return clamp(pigment*mix(.98,1.02,fibreData.b),vec3(0.),vec3(1.));}
vec3 kraftSurface(vec3 pigment,vec3 fibreData,vec3 light,vec3 halfVector,float visibility,float bend){
 vec2 xy=fibreData.rg*2.-1.;
 vec3 normal=vec3(xy,sqrt(max(.001,1.-dot(xy,xy))));
 // Rotate the tangent frame with the binding, preserving the grain amplitude.
 float upright=sqrt(max(0.,1.-bend*bend));
 normal.xz=normal.xz*upright+vec2(normal.z,-normal.x)*bend;
 float incidence=max(0.,dot(normal,light));
 float roughness=mix(.94,.80,fibreData.b);
 float exponent=mix(30.,8.,roughness);
 float reflection=.052*pow(max(0.,dot(normal,halfVector)),exponent)*sqrt(incidence);
 // Relief comes primarily from the moving light/normal relationship. Avoid
 // baking prominent blotches into the photograph as a static texture overlay.
 float fibre=mix(.98,1.02,fibreData.b);
 return clamp(pigment*fibre*(.47+.54*incidence*visibility)+vec3(.97,.94,.88)*reflection*visibility,vec3(0.),vec3(1.));
}
vec3 kraftShadeVisible(vec3 pigment,vec3 fibreData,vec3 light,vec3 halfVector,float visibility){
 return kraftSurface(pigment,fibreData,light,halfVector,visibility,0.);
}
// The binding bows across its short axis. Both jacket panels have a shallow
// pressed hinge next to it. Distances are in the same print atlas on GL and HWUI.
vec3 kraftJacket(vec3 pigment,vec3 fibreData,vec3 light,vec3 halfVector,vec2 atlas,float visibility){
 bool spine=atlas.x>=896.;
 float u=spine?(atlas.x-896.)/128.:(atlas.x<448.?atlas.x:atlas.x-448.)/448.;
 float across=u-.5;
 float hinge=(min(atlas.x,896.-atlas.x)-16.)/6.;
 float fold=spine?0.:exp(-hinge*hinge);
 float slope=spine?across*.80:(atlas.x<448.?-1.:1.)*.36*hinge*fold;
 // A broad reflection follows the eye across the face as it turns.
 vec2 offset=vec2(across*(spine?.026:.114),(atlas.y/640.-.5)*.16);
 vec3 h=normalize(halfVector-vec3(offset,0.));
 return kraftSurface(pigment*(1.-.095*fold),fibreData,light,h,visibility,slope);
}
vec3 kraftShade(vec3 pigment,vec3 fibreData,vec3 light,vec3 halfVector){return kraftShadeVisible(pigment,fibreData,light,halfVector,1.);}
`,Gt=`// The shadow camera, receivers and air all use the same orthographic sunlight.
uniform vec3 u_key_offset;
uniform float u_floor_slope;
uniform float u_backdrop_dz;
uniform highp sampler2DShadow u_sun_depth;
const vec3 ARCHIVE_WARM=vec3(1.,.87,.69);
const vec3 RHINE_AMBIENT=vec3(.53,.555,.59);
// Distances in light space are normalized to the reach of the finite beam.
// Attenuation is calibrated per key-vector length, independently of that reach.
const float RHINE_SUN_ATTENUATION=(.32/1.35)*1.65;
// Prepared once by rhine_sun::pack. All programs in the scene share binding 0.
layout(std140) uniform RhineSun {
 vec4 sunRow[3];
 vec4 sunEntryRange;
 vec4 sunAxisPhase;
 vec4 sunInvRayExtinction;
 vec4 sunTileDepth[16]; // Conservative first occluder in each of 8 x 8 light-space tiles.
 vec4 sunEyeSlabs[3]; // Rust solves each slab for z relative to sunEntryRange.z.
 vec4 sunRearCenterPower, sunRearInvExtent;
 vec4 sunShadowScale, sunShadowOffset;
 vec4 sunLowerCenterPower, sunLowerInvExtent; // w of invExtent = main lateral spread / entrance width
};
struct SunSpace {mat3 transform;vec3 entry;float range;};
SunSpace rhineSunSpace(vec4 aperture){
 return SunSpace(transpose(mat3(sunRow[0].xyz,sunRow[1].xyz,sunRow[2].xyz)),
                 sunEntryRange.xyz,sunEntryRange.w);
}
vec3 rhineLightPoint(SunSpace sun,vec3 position){
 return sun.transform*(position-sun.entry)+vec3(.5,.5,0.);
}
`;var No=[[16026703,1588032,13558495,.3,.07,.69],[15120264,3745570,15916750,.09,.37,.85],[15501279,4140393,15260415,.09,.269,.82],[15972452,1260909,13821427,.08,.238,.725],[6869734,866374,13230823,.02,.724,.75],[15767928,2443635,13887482,.155,.328,.84],[14708307,2308936,14017513,.08,.39,.85],[15164739,5251101,15390130,.253,.17,.73],[15049611,4798007,15587791,.1,.33,.8],[16400698,3349541,16176583,.16,.477,.68],[15488836,4470065,15261138,.19,.364,.75],[12144178,5518121,15851446,.06,.49,.74],[15105129,4012101,15259857,.07,.33,.88],[14191477,3748664,15657436,.14,.6,.78],[15107151,4727840,15915712,.08,.22,.86],[7522533,1516603,13491433,.23,.145,.61],[16028258,1390963,14084338,.22,.135,.74],[16760400,5317153,16770497,.14,.135,.81],[16759106,4145692,16248009,.2,.18,.75],[14120814,3031625,14410973,.1,.29,.8],[13885516,2437129,15133384,.02,.23,.75],[13915461,3157295,15195859,.08,.68,.89],[10861823,2300491,14671342,.19,.29,.76],[16760362,1717332,13889774,.1,.12,.82],[9351155,1712972,14738942,.07,.14,.83],[6998485,2111550,16180435,.04,.35,.91],[12628636,2697002,15131613,.1,.26,.85],[16368413,4469785,16772534,.13,.67,.82],[7390671,867414,14740471,.15,.43,.83],[12101275,2302245,14604239,.2,.45,.6],[16742623,3154012,16178427,.11,.18,.84],[7719388,2704979,14477804,.09,.38,.84],[14331803,2696488,15131359,.08,.25,.81]],at=5,Vt=404,Xt=292,Yt='Inter, "PingFang SC", "Microsoft YaHei", sans-serif';function nt(e,t,r,o,n,s,a,i=700,x=Yt){e.font=i+" "+n+"px "+x;let d=e.measureText(t).width;if(d>a){n=Math.max(s,Math.floor(n*a/d)),e.font=i+" "+n+"px "+x;let f=Array.from(t);for(;f.length>1&&e.measureText(t).width>a;)f.pop(),t=f.join("")+"…"}e.fillText(t,r,o)}function Bn(e,t){if(e.save(),e.translate(6,260),/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー「」、，。！？\s]+$/u.test(t)){let r=Array.from(t.replace(/\s/g,"")),o=Math.min(36,Math.floor(334/r.length/1.08)),n=Math.min(334/r.length,o*1.2);e.rotate(-Math.PI/2),e.font="700 "+o+"px "+Yt,e.textAlign="center",e.textBaseline="middle",r.forEach((s,a)=>e.fillText(s==="、"?"︑":s,0,o*.55+a*n))}else{e.font="700 36px "+Yt;let r=Math.min(36,Math.max(23,Math.floor(36*334/e.measureText(t).width)));nt(e,t,0,.335*r,r,23,334)}e.restore()}function Oo(){let e=document.createElement("canvas");e.width=at*Vt,e.height=Math.ceil((he.length+1)/at)*Xt;let t=e.getContext("2d",{willReadFrequently:!0});t.fillStyle="#fff";function r(a){t.setTransform(1,0,0,1,a%at*Vt,Math.floor(a/at)*Xt)}he.forEach(([a,i],x)=>{r(x),nt(t,a,8,42,30,21,322),nt(t,i,9,82,22,18,310,400),nt(t,i||a,10,176,70,28,368),i&&a!==i&&nt(t,a,13,216,26,19,371,400,'Georgia, "Songti SC", serif'),Bn(t,a)}),r(he.length),nt(t,"SalamPlayer",10,30,16,16,155);let o=document.querySelector(".brand-mark > path")?.getAttribute("d");o&&(t.translate(48,88),t.scale(36/258,36/258),t.translate(-256,-256),t.fill(new Path2D(o),"evenodd"));let n=t.getImageData(0,0,e.width,e.height).data,s=new Uint8Array(e.width*e.height);for(let a=0;a<s.length;a++)s[a]=n[4*a+3];return{width:e.width,height:e.height,bytes:s}}var At=`
uniform highp sampler2DArray covers;
uniform highp sampler2D letters;
uniform float night;
const highp uvec4 editions[${No.length}]=uvec4[](
${No.map(([e,t,r,o,n,s])=>{let a=Math.round(o*1e3)*1048576+Math.round(n*1e3)*1024+Math.round(s*1e3);return"uvec4("+[e,t,r,a].map(i=>i+"u").join(",")+")"}).join(`,
`)});
vec3 bookRgb(highp uint v){
  return vec3(uvec3(v>>16u,v>>8u,v)&uvec3(255u))/255.;
}
float imprint(vec2 pos,float id,vec2 dx,vec2 dy){
  vec2 cell=vec2(mod(id,${at}.),floor(id/${at}.))*vec2(${Vt}.,${Xt}.);
  // Read gradients from the face before its lettering bounds branch. An
  // implicit LOD there can average an entire glyph cell into a dotted box.
  vec2 texel=1./vec2(textureSize(letters,0));
  return textureGrad(letters,(cell+pos)*texel,dx*texel,dy*texel).r;
}
vec3 photo(vec2 uv,float id){
  return texture(covers,vec3((uv-.5)*.928+.5,id)).rgb;
}
float grainAt(vec2 xy,float seed){
  vec3 v=fract(vec3(xy,seed)*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
vec3 printInk(vec2 p,float id){
  highp uvec4 recipe=editions[int(id)];
  vec3 darkPaper=bookRgb(recipe.y),pale=bookRgb(recipe.z);
  vec3 stock=mix(darkPaper,pale,night);
  vec3 spot=mix(bookRgb(recipe.x),darkPaper,.36*night);
  vec3 typeInk=mix(vec3(.941,.933,.906),vec3(.153,.173,.161),night);
  vec2 dx=dFdx(p),dy=dFdy(p);
  if(p.x>=448.){
    // Back and spine meet at x=448 in the unfolded print. No independent
    // UV clamp, thumbnail or repeated artwork at the fold.
    float x=p.x-448.;
    if(p.y<168.){
      vec2 start=vec2(recipe.w>>20u,(recipe.w>>10u)&1023u)*.001;
      float span=float(recipe.w&1023u)*.001;
      float across=min(x,448.)+max(0.,x-448.)*.525;
      vec2 scale=vec2(x<448.?1.:.525,1.)*(span/515.2);
      vec2 uv=start+vec2(across,p.y)*(span/515.2);
      return textureGrad(covers,vec3(uv,id),dx*scale,dy*scale).rgb;
    }
    if(x>=448.){
      float offset=(x-512.)*.525;
      if(p.y>189.&&p.y<538.&&abs(offset)<25.){
        float label=imprint(vec2(p.y-190.,260.-offset),id,vec2(dx.y,-.525*dx.x),vec2(dy.y,-.525*dy.x));
        return mix(stock,typeInk,label);
      }
      if(abs(p.y-590.)<22.&&abs(offset)<22.){
        return mix(stock,spot,imprint(vec2(48.+offset,p.y-502.),${he.length}.,dx*vec2(.525,1.),dy*vec2(.525,1.)));
      }
      return stock;
    }
    if(p.y>201.&&p.y<323.&&x>20.&&x<419.){
      float alpha=imprint(vec2(x-20.,p.y-(p.y<284.?89.:95.)),id,dx,dy);
      return mix(stock,typeInk,alpha*(p.y<284.?1.:.8));
    }
    vec2 r=vec2(x,p.y)-vec2(374.,578.);
    float d=length(r),aa=max(.6,.5*(length(dx)+length(dy)));
    vec3 paper=stock;
    if(d<228.+aa){
      vec2 n=r/max(d,.1);
      float sweep=.074+.044*dot(n,vec2(.78,.63))*dot(n,vec2(-.63,.78))*2.;
      float track=(224.-d)/2.25;
      float gap=min(min(abs(track-8.5),abs(track-24.5)),min(abs(track-43.5),abs(track-56.5)));
      float grooves=cos(6.2831853*track)*(1.-smoothstep(.7,1.9,aa))*smoothstep(.5,1.3,gap);
      float amount=sweep+.062*(1.+grooves)*smoothstep(80.,86.,d);
      paper=mix(stock,typeInk,amount*(1.-smoothstep(228.-aa,228.+aa,d)));
      paper=mix(paper,spot,1.-smoothstep(74.-aa,74.+aa,d));
      paper=mix(paper,stock,1.-smoothstep(6.-aa,6.+aa,d));
    }
    if(x>24.&&x<182.&&p.y>584.&&p.y<613.)
      paper=mix(paper,typeInk,.77*imprint(vec2(x-23.,p.y-574.),${he.length}.,dx,dy));
    return paper;
  }
  // A full-width white margin below 大宅门 is paper, not part of its
  // photograph. Preserve local highlights on the other covers.
  float endY=id==7.?411.:448.;
  float v=p.y-endY;
  if(v< -6.)return textureGrad(covers,vec3(p/448.,id),dx/448.,dy/448.).rgb;
  vec3 floorInk=mix(mix(stock,vec3(.035,.031,.09),.55),mix(stock,vec3(1.,.973,.94),.26),night);
  float wash=clamp(dot(p-vec2(50.,628.),vec2(.0022,-.0016)),0.,1.);
  vec3 paper=mix(floorInk,mix(stock,spot,night*.21),wash);
  paper=mix(paper,spot,.26*(1.-smoothstep(0.,193.,length(vec2(p.x-390.,v-22.)))));
  float baseline=525.-min(16.,(448.-endY)*.4);
  if(v<138.){
    float room=smoothstep(343.,409.,p.x);
    float u=p.x-v*.31;
    float depth=21.+(448.-endY)*.55+6.*sin(u*.043+id)+3.5*cos(u*.125)
                +room*(44.+18.*sin(u*.071+id));
    float t=max(v,0.)/max(depth,8.);
    float density=.88*(1.-smoothstep(.08,1.03,t))+.15*(1.-smoothstep(.68,1.54,t));
    density*=1.-(1.-room)*smoothstep(baseline-55.,baseline-35.,p.y);
    vec2 cell=floor(p/1.45);
    float g=grainAt(cell,id);
    float footprint=max(length(dx),length(dy));
    float detail=1.-smoothstep(1.,4.,footprint);
    float speck=mix(density,smoothstep(.8*g,.8*g+.2,density),detail);
    float tint=grainAt(cell.yx+31.,id);
    vec2 uv=vec2(p.x-min(11.,max(0.,v)*.21)+(tint-.5)*min(16.,max(0.,v)*.7),
                 min(p.y,endY-2.)-tint*min(62.,max(0.,v)*1.4))/448.;
    if(id==7.)uv.y=min(uv.y,endY/448.-.72/float(textureSize(covers,0).y));
    vec3 pigment=textureGrad(covers,vec3(uv,id),dx/448.,dy/448.).rgb;
    float alpha=max(1.-smoothstep(-6.,17.,v),speck*(1.-.53*smoothstep(0.,1.,t)));
    paper=mix(paper,pigment,clamp(alpha,0.,1.));
  }
  if(p.x>20.&&p.x<363.&&p.y>baseline-34.&&p.y<baseline+54.){
    float a=imprint(vec2(p.x-20.,p.y-baseline+42.),id,dx,dy);
    vec3 lettering=mix(mix(vec3(1.),pale,.18),mix(darkPaper,vec3(.078,.067,.106),.58),night);
    if(p.y>baseline+13.)lettering=mix(lettering,mix(pale,darkPaper,night),.58);
    paper=mix(paper,lettering,a);
  }
  return paper;
}
`;function Nn(){let e=[],t=[];for(let o=0;o<4;o++)for(let n=0;n<=8;n++){let s=(o-2+n/8)*Math.PI*.5,a=Math.cos(s),i=Math.sin(s);e.push([(o===0||o===3?11.2:436.8)+11.2*a,(o<2?11.2:628.8)+11.2*i,a,i])}function r(o,n,s){for(let a=0;a+1<e.length;a++){let i=e[a],x=e[a+1];t.push(...i,o,...n,...x,o,...n,...i,o,...s,...i,o,...s,...x,o,...n,...x,o,...s)}}return r(-1,[1,0,.7],[0,0,1]),r(-1,[1,5,.54],[1,0,.7]),r(0,[0,5,1],[1,5,1]),r(1,[1,5,.54],[1,0,.7]),r(1,[0,0,1],[1,0,.7]),new Float32Array(t)}var On=`#version 300 es
precision highp float;
layout(location=0) in vec4 perimeter;
layout(location=1) in vec4 stripData;
uniform mat3 pagePlane,coverPlane;
uniform vec3 toRear,toLining;
uniform vec2 viewport;
uniform float thickness;
uniform vec4 sideLight;
flat out float panel;
out vec3 edgePoint,pageClip;
out vec2 tone;
const float lip=3.6/67.2;
void main(){
  panel=stripData.x;
  vec2 n=perimeter.zw;
  vec2 xy=perimeter.xy-vec2(max(0.,n.x),n.y)*stripData.z*thickness;
  vec3 uv=vec3(xy/vec2(448.,640.),1.);
  float t=stripData.y;
  float z=panel>0.?lip*t:panel<0.?1.-lip*t:mix(lip,1.-lip,t);
  vec3 p=panel>0.?coverPlane*uv+toLining*t:pagePlane*uv+toRear*z;
  mat3 leaves=pagePlane;
  leaves[2]+=toRear*lip;
  pageClip=inverse(leaves)*p;
  edgePoint=vec3(xy,z);
  tone=vec2(.72+.28*max(0.,dot(n,panel>0.?sideLight.zw:sideLight.xy)),stripData.w);
  gl_Position=vec4((2.*p.xy/viewport-p.z)*vec2(1.,-1.),0.,p.z);
}`;function qn(e){return`#version 300 es
precision highp float;
${e}
uniform float track,thickness,pageVisible;
flat in float panel;
in vec3 edgePoint,pageClip;
in vec2 tone;
out vec4 result;
void main(){
  // Clip the far board behind the actual projected page. No second copy
  // of the mountain scene, and no depth dependency on the surrounding shelf.
  if(panel<0.&&pageVisible>.5&&pageClip.z>0.){
    vec2 q=pageClip.xy/pageClip.z*vec2(448.,640.);
    vec2 r=vec2(q.x<11.2?11.2:11.2-5.*thickness,11.2-5.*thickness);
    vec2 d=max(abs(q-vec2(224.,320.))-vec2(212.8,308.8),0.)/r;
    if(dot(d,d)<1.)discard;
  }
  float wrap=1.-smoothstep(0.,11.2,edgePoint.x);
  vec3 pigment;
  if(panel==0.){
    float grain=edgePoint.z-.5;
    float shade=.988-.20*smoothstep(.53,1.,abs(grain)*2.24)
        +.007*sin(grain*193.)+.005*sin(grain*83.);
    pigment=mix(vec3(240.,238.,231.),vec3(39.,44.,41.),night)*(shade/255.);
  }else{
    float x=min(edgePoint.x,447.5);
    float d=(1.-edgePoint.z)*67.2*wrap-x;
    float across=896.+(d<0.?d:d/.525);
    pigment=printInk(vec2(panel<0.?across:x,edgePoint.y),track)*mix(tone.y,1.,wrap);
  }
  if(wrap>0.&&panel>=0.){
    vec2 fold=vec2(1024.-128.*edgePoint.z,edgePoint.y);
    pigment=mix(pigment,printInk(fold,track),wrap);
  }
  result=vec4(pigment*tone.x,1.);
}`}function Wt(e,t,r,o){let n=e[t+6]-e[t],s=e[t+7]-e[t+1],a=r/Math.max(.001,Math.hypot(n,s)),i=r/Math.max(.001,Math.hypot(e[t+4]-e[t+2],e[t+5]-e[t+3]));o[6]=e[t]*a,o[7]=e[t+1]*a,o[8]=a,o[0]=e[t+2]*i-o[6],o[1]=e[t+3]*i-o[7],o[2]=i-a,o[3]=n*a,o[4]=s*a,o[5]=0}function qo({gl:e,program:t,buffer:r,attribute:o},n){let s=t([On,qn(n)]),a=Nn(),i=new Float32Array(9),x=new Float32Array(9),d=new Float32Array(9),f=new Float32Array(3),h=new Float32Array(3),M=s(1,1);return e.uniform1i(M.covers,0),e.uniform1i(M.letters,6),r(a),o(0,4,8,0,!1),o(1,4,8,4,!1),function(c,A,R,E,b){let T=Math.min(1,448*c[170]/(11*Math.max(1,c[168])));if(T<1e-4)return;let S=Math.hypot(c[61]-c[55],c[62]-c[56]);Wt(c,55,S,i),Wt(c,0,S,x),Wt(c,66,S,d);let F=c[246],_=c[248],V=Math.max(.001,F*F+_*_),y=(F*c[260]+_*c[262])/V,z=(_*c[260]-F*c[262])/V*.105*T*c[169]/Math.max(1,c[168]),I=(c[88]>.5?3.6:-3.6)/67.2;for(let Y=0;Y<3;Y++)f[Y]=x[6+Y]-i[6+Y],h[Y]=I*(y*f[Y]+z*i[Y]);let v=s(A,R);e.uniformMatrix3fv(v.pagePlane,!1,i),e.uniformMatrix3fv(v.coverPlane,!1,d),e.uniform3fv(v.toRear,f),e.uniform3fv(v.toLining,h),e.uniform4f(v.sideLight,F,c[247],c[260],c[261]),e.uniform1f(v.night,+b),e.uniform1f(v.track,E),e.uniform1f(v.thickness,T),e.uniform1f(v.pageVisible,c[171]),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.drawArrays(e.TRIANGLES,0,a.length/8),e.disable(e.CULL_FACE)}}function Hn(){let e=[];for(let o=0;o<36;o++){let n=Math.floor(o/9),s=(n-1+o%9/8)*Math.PI*.5;e.push({q:n,nx:Math.cos(s),ny:Math.sin(s)})}let t=[];function r(o,n,s,a,i,x,d){let{q:f,nx:h,ny:M}=o,m=f>=2&&n===5?11.2:11.2-n,c=11.2-n,A=((f>=2?-1:1)*212.8+h*m)/448,R=((f===0||f===3?-1:1)*308.8+M*c)/640,E=a/Math.hypot(h*c,M*m);t.push(A,R,s/67.2,h*c*E,M*m*E,i,x||A+.5,x?d:R+.5)}for(let o=0;o<e.length;o++){let a=function(i,x,d,f,h,M,m,c,A){for(let[R,E]of[[n,0],[n,1],[s,0],[s,0],[n,1],[s,1]])r(R,E?d:i,E?f:x,h,M,m,E?A:c)},n=e[o],s=e[(o+1)%e.length];for(let i of[1,-1])t.push(0,0,.5*i,0,0,i,.5,.5),r(n,.55,33.6*i,0,i,0,1),r(s,.55,33.6*i,0,i,0,1),a(.55,33.6*i,0,33.05*i,.707107,.707107*i,-2,1,.98),a(0,33.05*i,0,30*i,1,0,-2,.98,.89),a(0,30*i,5,30*i,0,-i,-2,.89,.7);a(5,30,5,-30,1,0,-1,1,1)}return new Float32Array(t)}var Ho=Uo.replace("uniform vec4 uPose;",`layout(location=3) in vec4 uPose;
layout(location=4) in vec4 dimensions;
layout(location=5) in vec3 printData;
flat out vec3 book;
uniform float insetTop,insetLeft;
out float fromLeft;`).replace("uniform vec3 uShape;","").replace("uniform float uCamera,uRoll;","uniform float uCamera;").replace("void main(){",`void main(){
  vec3 uShape=dimensions.xyz;float uRoll=dimensions.w;book=printData;`).replace("// RHINE_SHARED_LIGHT",Gt).replace(",-p.z/uCamera,q);",`,-p.z/uCamera,q);
 fromLeft=gl_Position.x+q;
 gl_Position.x=(gl_Position.x*uViewport.x+insetLeft*q)/(uViewport.x+insetLeft);
 gl_Position.y=(gl_Position.y*uViewport.y-insetTop*q)/(uViewport.y+insetTop);`),Gn=Bo.replace("uniform sampler2D uImage;",At+`
flat in vec3 book; in float fromLeft; uniform float insetLeft;`).replace("// RHINE_SHARED_LIGHT",Gt).replace("// BOOK_KRAFT_MATERIAL",Ht).replace("return texture(uImage,kraftPrint(p)/vec2(1024.,640.)).rgb;",`
    vec3 pigment=printInk(p,book.x);
    if(book.y<1.&&p.x<448.&&p.y<448.)pigment=mix(photo(p/448.,book.x),pigment,book.y);
    return pigment;`).replace("void main(){",`void main(){
  if(insetLeft>0.&&book.y>=1.&&fromLeft<0.)discard;
  if(book.y<1.){
    // At the two wall seams the physical jacket has exactly the original
    // square crop. Extend its bottom margin as the print turns into a book.
    if(vUv.x<0.&&vLocal.y+.5>.7+.3*book.y)discard;
    vec2 size=vec2(.7,.7+.3*book.y);
    vec2 d=abs((vLocal.xy+.5)*vec2(.7,1.)-.5*size)-size*.5+book.z;
    if(min(max(d.x,d.y),0.)+length(max(d,0.))>book.z)discard;
  }`).replace("linear:kraftEncode(linear)","linear:mix(base,kraftEncode(linear),book.y)"),Vn=Ho.replace("#version 300 es",`#version 300 es
#define BOOK_SHADOW`),Xn=`#version 300 es
precision highp float;
void main(){}`,Yn=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform mat3 projection;
out vec2 uv;
void main(){
  uv=vec2(float((gl_VertexID>>1)&1),float(gl_VertexID&1));
  vec3 p=vec3(uv*vec2(448.,640.),1.)*projection;
  gl_Position=vec4((2.*p.xy/viewport-p.z)*vec2(1.,-1.),0.,p.z);
}`,Wn=`#version 300 es
precision highp float;
${At}
${Ht}
in vec2 uv;
uniform sampler2D uKraft;
uniform vec3 uInk,uJacket,key,viewHalf;
uniform float track,brightness,front;
uniform int face;
uniform vec4 shadow;
uniform vec2 gutter;
out vec4 pixel;
void main(){
  vec2 p=uv*vec2(448.,640.);
  if(face==5){
    float rise=uv.x/max(.0001,shadow.x),y=uv.y-shadow.y*rise;
    float shade=(1.-smoothstep(shadow.x-shadow.z,shadow.x+shadow.z,uv.x))*
      smoothstep(-shadow.z,shadow.z,min(y,1.-y))*shadow.w;
    float spine=gutter.y*(1.-smoothstep(0.,gutter.x,uv.x));
    pixel=vec4(0.,0.,0.,max(shade,spine));return;
  }
  if(face==6||face==0){
    vec2 edge=abs(p-vec2(224.,320.))-vec2(212.8,308.8);
    if(length(max(edge,0.))>11.2)discard;
  }
  vec3 color;
  if(face==0||face==1||(face==6&&front>.5)){
    if(face==0)p.x=896.-p.x;
    if(face==1){
      if(p.y<11.2||p.y>628.8)discard;
      p.x=1024.-uv.x*128.;
    }
    color=printInk(p,track);
    vec3 fibreData=texture(uKraft,kraftSheet(p)/512.).rgb;
    color=kraftEncode(kraftJacket(kraftDecode(color),fibreData,key,viewHalf,p,1.));
  }else{
    color=uInk*brightness*(.79+.21*smoothstep(0.,.26,uv.x));
  }
  pixel=vec4(color,1.);
}`;async function jn({gl:e,texture:t,disposed:r}){let o=e.TEXTURE_2D,n=t(7,o,e.LINEAR_MIPMAP_LINEAR);e.texParameteri(o,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(o,e.TEXTURE_WRAP_T,e.REPEAT),e.texImage2D(o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([128,128,128,255])),e.activeTexture(e.TEXTURE0);let s;try{let a=new Image;if(a.decoding="async",window.salamRuntime){let i=await window.salamRuntime.cover("low","fibre.webp");if(r())return;a.src=s=URL.createObjectURL(i)}else a.src=new URL("fibre.webp",import.meta.url).href;if(await a.decode(),r()||e.isContextLost())return;e.activeTexture(e.TEXTURE7),e.bindTexture(o,n),e.texImage2D(o,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),e.generateMipmap(o),e.activeTexture(e.TEXTURE0)}catch(a){r()||console.warn("SalamPlayer paper texture",a)}finally{s&&URL.revokeObjectURL(s)}}function*Go(e){let{gl:t,own:r,program:o,buffer:n,attribute:s,texture:a,native:i,dark:x}=e;jn(e),yield;let d=o([Ho,Gn]),f=o([Vn,Xn]),h=o([Yn,Wn]);yield;let M=t.TEXTURE_2D,m=Oo();a(6,M,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(M,t.TEXTURE_MAX_LEVEL,3),t.texImage2D(M,0,t.R8,m.width,m.height,0,t.RED,t.UNSIGNED_BYTE,m.bytes),t.generateMipmap(M),t.activeTexture(t.TEXTURE0),yield;let c=qo(e,At);yield;let A=Hn(),R=n(A),E=new Float32Array(187),b=n(E,t.DYNAMIC_DRAW);for(let k of[d,f])k(1,1),t.bindBuffer(t.ARRAY_BUFFER,R),s(0,3,8,0,!1),s(1,3,8,3,!1),s(2,2,8,6,!1),t.bindBuffer(t.ARRAY_BUFFER,b),s(3,4,11,0,!0),s(4,4,11,4,!0),s(5,3,11,8,!0);yield;for(let k of[d,h]){let u=k(1,1);t.uniform1i(u.covers,0),t.uniform1i(u.letters,6),t.uniform1i(u.uKraft,7)}let T=d(1,1);t.uniform1f(T.uLightingEnabled,1),t.uniform1f(T.uHasImage,1),t.uniform1f(T.uHasShadow,1),t.uniform1i(T.u_sun_depth,8);let S=r(t.createBuffer(),t.deleteBuffer),F=a(8,M,t.LINEAR);t.texStorage2D(M,1,t.DEPTH_COMPONENT24,768,768),t.texParameteri(M,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(M,t.TEXTURE_COMPARE_FUNC,t.LEQUAL);let _=r(t.createFramebuffer(),t.deleteFramebuffer);t.bindFramebuffer(t.FRAMEBUFFER,_),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,M,F,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE0);let V=0,y=0,D=-1,z=!1;function I(k){let u=x();t.uniform1f(k.night,+u);function L(p,C){t.uniform3f(p,(C>>16)/255,(C>>8&255)/255,(C&255)/255)}L(k.uInk,u?2567209:15789799),L(k.uJacket,u?15328990:3159602)}function v(k,u){let{w:L,h:p,frame:C,rack:w}=k,{slots:q,amount:J,pose:{data:G,meta:B}}=w,[N,U,X]=C,K=0;for(let $=0;$<q.length;$++){let O=$*29,l=K*11,P=$===B[0];if(!(P&&u)){if(P)E[l]=ae(N+X/2-(L+w.left)/2,G[O+1],J),E[l+1]=ae(U+X/1.4-p/2,G[O+2],J),E[l+2]=G[O+3]*J,E[l+3]=G[O+4]*J,E[l+4]=ae(X,G[O+5],J),E[l+5]=ae(X/.7,G[O+28],J),E[l+6]=G[O+6]*J,E[l+7]=G[O+27]*J,E[l+9]=J,E[l+10]=ae(.7*k.corner/X,.0175,J);else{let g=$-B[4],W=oe((J-.055*Math.min(6,Math.abs(g)))/.67);if(!W)continue;E[l]=G[O+1]+Math.sign(g)*(1-W)*L*.18,E[l+1]=G[O+2]+(1-W)*p*1.22,E[l+2]=G[O+3]-(1-W)*p*.35,E[l+3]=G[O+4],E[l+4]=G[O+5],E[l+5]=G[O+28],E[l+6]=G[O+6],E[l+7]=G[O+27]*W,E[l+9]=1,E[l+10]=0}$===8&&(E[l+3]=ae(E[l+3],Math.PI-E[l+3],J)),E[l+8]=q[$],K++}}return t.bindBuffer(t.ARRAY_BUFFER,b),t.bufferSubData(t.ARRAY_BUFFER,0,E,0,K*11),K}function Y(k,u,L){let{h:p,rack:C}=k,w=k.w-C.left,q=v(k,u),J=w!==V||p!==y;J&&(t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,i.sun(w,p),t.STATIC_DRAW),V=w,y=p),t.bindBufferBase(t.UNIFORM_BUFFER,0,S),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),t.disable(t.BLEND);let G=C.pose.meta[4];if(J||C.amount<1||D!==G||z!==u){t.bindFramebuffer(t.FRAMEBUFFER,_),t.viewport(0,0,768,768),t.clear(t.DEPTH_BUFFER_BIT);let N=f(w,p);t.uniform2f(N.uViewport,w,p),t.drawArraysInstanced(t.TRIANGLES,0,A.length/8,q),L(),D=C.amount<1?-1:G,z=u}t.clear(t.DEPTH_BUFFER_BIT);let B=d(w,p);t.uniform1f(B.insetLeft,C.left),t.uniform2f(B.uViewport,w,p),t.uniform1f(B.uCamera,C.pose.meta[1]),I(B),t.drawArraysInstanced(t.TRIANGLES,0,A.length/8,q),t.disable(t.DEPTH_TEST),t.enable(t.BLEND)}return function(u,L,p,C){let{w,h:q,rack:J}=u,{faces:G,meta:B}=J.pose,N=B[2]>0||B[3]>0;if(B[2]===1&&B[3]===1){p(u,!0);return}if(p(u,!1),Y(u,N,C),!N)return;function U(X){if(!G[X*11+10]||X===5&&(p(u,!0,G),!G[255]&&!G[257]))return;let K=h(w,q+L);t.uniformMatrix3fv(K.projection,!1,G,94+X*9,9),t.uniform1i(K.face,X),X===5?(t.uniform4fv(K.shadow,G,252,4),t.uniform2fv(K.gutter,G,256,2)):(I(K),t.uniform1f(K.track,J.id),t.uniform1f(K.front,G[88]),t.uniform1f(K.brightness,G[X*11+9]),t.uniform3fv(K.key,G,176+X*14,3),t.uniform3fv(K.viewHalf,G,179+X*14,3)),t.drawArrays(t.TRIANGLE_STRIP,0,4)}U(0),U(5),c(G,w,q+L,J.id,x()),U(1),U(6)}}async function Xo(){let e=await pe(new URL("colors.wasm",import.meta.url));if(!e.ok)throw Error("IColor "+e.status);let{instance:{exports:t}}=await WebAssembly.instantiate(await e.arrayBuffer()),r=document.createElement("canvas");r.width=r.height=48;let o=r.getContext("2d",{willReadFrequently:!0}),n=({sheet:x,x:d,y:f,edge:h})=>{o.drawImage(x,d,f,h,h,0,0,48,48);let M=o.getImageData(0,0,48,48).data,m=new Uint32Array(t.memory.buffer,t.pixels(),2304);for(let R=0,E=0;R<M.length;R+=4)m[E++]=4278190080|M[R]<<16|M[R+1]<<8|M[R+2];let c=t.palette(),A=new Float32Array(t.memory.buffer,c,21).slice();return{light:Vo(A,!1),dark:Vo(A,!0),accent:A.slice(18)}};n.bands=x=>{let d=t.sample(x);return new Float32Array(t.memory.buffer,d,3)};let s;n.wall=(x,d,f,h,M)=>{let m=t.wall(x,d,f,h,M);if(!s||s.buffer!==t.memory.buffer||s.byteOffset!==m){let c=new Float32Array(t.memory.buffer,m,8)[6];s=new Float32Array(t.memory.buffer,m,8+c*4)}return s};let a,i;return n.shelf=(x,d,f,h,M)=>{let{target:m,closing:c,left:A}=h,R=Math.min(1,h.age),E=h.turn<0?-1:Math.min(1.6,h.turn);if(!i||i.w!==x||i.h!==d||i.top!==f||i.left!==A||i.target!==m||i.age!==R||i.turn!==E||i.closing!==c||i.hold!==M||a.data.buffer!==t.memory.buffer){let b=t.shelf(x,d,f,m,R,E,+c,M,A);if(!a||a.data.buffer!==t.memory.buffer||a.data.byteOffset!==b){let T=new Float32Array(t.memory.buffer,b,772);a={data:T,faces:T.subarray(493,767),meta:T.subarray(767)}}i={w:x,h:d,top:f,target:m,age:R,turn:E,closing:c,hold:M,left:A}}h.pose=a,h.id=h.slots[a.meta[0]]},n.sun=(x,d)=>{let f=t.shelf_light(x,d);return new Float32Array(t.memory.buffer,f,124)},n}var Ee=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),Pe=(e,t,r)=>e.map((o,n)=>Math.round(o+(t[n]-o)*r));function jt([e,t,r]){let o=Math.max(e,t,r),n=o-Math.min(e,t,r);return[((n?o===e?(t-r)/n:o===t?2+(r-e)/n:4+(e-t)/n:0)*60+360)%360,o?n/o:0,o/255]}function Kt(e,t,r){return[5,3,1].map(o=>{let n=(o+e/60)%6;return Math.round(r*(1-t*Ee(Math.min(n,4-n)))*255)})}function Kn(e,t,r){let[o,n,s]=jt(e),a=()=>n<.18&&s>.18&&s<.82;return o>=14&&o<=42&&n>=.18&&n<=.66&&s<=.6?(o+=(22-o)*.78,n=Ee(Math.max(n,.38)+.05,.26,.82),s=Ee(s+(t?.16:.1),t?.64:.42,.92)):o>=34&&o<=76&&n>=.14&&n<=.62&&s>=.16&&s<=.84?(o+=o<54?(28-o)*.72:(94-o)*.62,n=Ee(Math.max(n,t?.38:.3)+.04,.24,.82),s=Ee(s+(t?.12:.08),t?.56:.34,.92)):a()&&(n=Ee(Math.max(n,.18)+.03,0,.72)),n=Ee(n,(t?[.28,.24,.2,.14]:[.24,.2,.18,.1])[r],r===3?t?.54:.48:t?.82:.76),s=Ee(s,(t?[.3,.26,.22,.16]:[.46,.4,.36,.3])[r],(t?[.88,.82,.76,.6]:[.96,.92,.88,.82])[r]),a()&&(n=Ee(Math.max(n,t?.22:.18)+.04),s=Ee(s+(t?.04:.06))),Kt(o,n,s)}var Zn=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],$n=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function Jn(e,t,r){let o=t?[27,31,38]:[243,246,250],[n,s,a,i,x,d,f]=(t?Zn:$n)[r],[h,M,m]=jt(Pe(o,e,n));M=Ee(M*s,a,i),m=Ee(Math.pow(m,t?.93:.97)+x,d,f),!t&&h>=28&&h<=78&&M<.22&&(h+=10,M=Ee(M+.04,a,i));let c=Ee(((Math.max(...e)-Math.min(...e))/255-.04)/.1);return Pe(o,Kt(h,M,m),c*c*(3-2*c)).map(A=>A/255)}function Vo(e,t){let r=[],o=[],n=[0,0,0],s=[255,255,255];for(let d=0;d<3;d++){let[f,h,M,...m]=e.slice(6*d,6*d+6);r.push(Ee(f,.14,.86),Ee(h,.08,.84),Ee(M*(1.55-d*.05),.28-d*.02,.6-d*.02)*[1.06,1.03,1.02][d]),o.push(m)}let a=Pe(Pe(o[0],o[1],.35),o[2],.28),i=t?Pe(Pe(a,n,.44),n,.1):Pe(Pe(a,o[2],.2),n,.12),x=o.map((d,f)=>{let[h,M,m]=jt(d),c=Kt(h,Ee(M*(t?[1.1,1.04,.98]:[1.18,1.1,1.04])[f]),Ee(m*(t?[1.06,1.02,.98]:[1.12,1.06,1.02])[f]));return t?Pe(Pe(c,d,.18),n,.03):Pe(Pe(c,d,.2),s,.04)});return x.push(i),new Float32Array([...r,...x.flatMap((d,f)=>Jn(Kn(d,t,f),t,f))])}var ft=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,ut=`#version 300 es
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
`,Zt=`
uniform vec3 crop;
uniform mat3 pageMatrix;
vec4 projectPage(vec2 uv,vec4 rect){
  if(crop.x==0.)return clip(rect.xy+uv*rect.zw,1.);
  vec3 p=vec3(uv*crop.xy,1.)*pageMatrix;
  return vec4((2.*p.xy/rect.zw-p.z)*vec2(1.,-1.),0.,p.z);
}
vec2 scenery(vec2 local,vec4 rect){
  if(crop.x==0.)return local;
  return (local-.5)*crop.xy/rect.zw+.5;
}
`,Yo=[ft+Zt+`
out vec2 uv,local;
uniform vec4 box;
void main(){local=quad(gl_VertexID);uv=scenery(local,box);gl_Position=projectPage(local,box);}
`,ut+`
in vec2 uv,local;
uniform vec3 crop;
uniform vec3 centers[3],tones[4];
uniform vec4 box;
uniform vec4 sun,printView; // cover, travel, portrait, visible paper
uniform sampler2DArray covers;
uniform float daylight,sky,unfold,collect;

// A single crop of the actual jacket, printed in two inks. Anchor the
// image in the book's UVs and let the type side run out to unprinted paper.
vec3 endpaper(vec3 stock){
  float tall=printView.z;
  vec2 axis=mix(uv,uv.yx,tall);
  float ink=(1.-smoothstep(.22,.632,axis.x))*printView.w;
  if(ink<.001)return stock;
  vec2 centre=mix(vec2(.305,.49),vec2(.5,.32),tall);
  vec2 extent=box.zw*mix(vec2(.64,1.),vec2(1.,.64),tall);
  vec2 at=(uv-centre)*box.zw/max(extent.x,extent.y);
  vec2 travel=vec2(.114,-.042)*(.5-printView.y);
  vec2 coord=vec2(.49,.48)+travel+at*mix(.72,.79,printView.y);
  vec3 image=textureLod(covers,vec3(coord,printView.x),.86).rgb;
  float value=dot(image,vec3(.2126,.7152,.0722));
  float density=smoothstep(.045,.94,value);
  vec3 pigment=mix(vec3(.075,.079,.083),vec3(.92,.9,.84),u_dark);
  pigment=mix(pigment,image,.21);
  float amount=mix(.50*(1.-density),.37*density,u_dark);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  return mix(stock,pigment,ink*amount)+ink*(grain-.5)*.018;
}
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
    vec2 delta=(uv*box.zw-sun.xy)/sun.z;
    float d=length(delta);
    // The ridge caps move down as one printed leaf opens from its spine.
    float open=smoothstep(.0,.34,1.38*unfold-.60*uv.x-.42*uv.y);
    vec3 sheet=day;
    if(open>0.)sheet=mix(day,endpaper(mix(base,field,.41)),open);
    sheet=mix(sheet,vec3(1.,.913,.67),.72*(1.-open)*max(0.,1.-d/2.9));
    color=mix(sheet,vec3(1.,.957,.824),inside(d-1.)*(1.-smoothstep(.94,1.,sun.w)));
  }
  vec3 stock=mix(vec3(.965,.962,.949),vec3(.037,.041,.047),u_dark);
  color=mix(color,stock,collect);
  result=vec4(color,crop.z>0.?inside(outline(local,crop.xy,crop.z)):1.);
}
`],Wo=[ft+`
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
`+co+`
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
`+lo+`}
`,ut+`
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
`+fo+`
  result=vec4(rgb,alpha);
}
`],jo=Fe.COLS-1,Qn=jo+(Fe.LANES-1)*Fe.RELEASE_GAP+Fe.LIFE,Ko=[ft+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+jo.toFixed(1)+"-"+Qn.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+Fe.RELEASE_GAP+")/"+Fe.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,ut+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Zo=[ft+Zt+`
uniform float phase,horizon,segments,unfold;
uniform vec4 rect;
out float distTop;
out vec2 point;
flat out float layer;
void main(){
  float x=float(gl_VertexID/2)/segments;
  layer=float(gl_InstanceID);
  float far=layer*.091;
  float u=scenery(vec2(x,0.),rect).x;
  float slip=smoothstep(.0,.76,unfold-.036*(5.-layer));
  float v=u*3.45+phase*(.31+far)+layer*4.16+slip*(.29+far);
  float ridge=`+uo+`;
  float top=horizon+ridge+far+.046+slip*(1.04-far);
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(x,crop.x==0.?y:(y-.5)*rect.w/crop.y+.5);
  gl_Position=projectPage(point,rect);
}
`,ut+`
flat in float layer;
in float distTop;
in vec2 point;
uniform vec3 crop;
void main(){
  vec3 c=mix(vec3(206.,156.,133.),vec3(27.,38.,53.),(layer+1.)/6.)/255.;
  float mask=crop.x>0.?inside(outline(point,crop.xy,crop.z)):1.;
  result=vec4(c,mask*inside(-distTop));
}
`],$o=[ft+Zt+`
uniform vec4 plates[14],rect;
out vec2 uv,point;
flat out vec2 size;
flat out vec4 art;
void main(){
  vec4 bounds=plates[2*gl_InstanceID];
  art=plates[2*gl_InstanceID+1];
  size=bounds.zw;
  uv=(quad(gl_VertexID)-.5)*1.36+.5;
  vec2 pos=bounds.xy+(uv-.5)*size;
  vec2 q=pos/rect.zw;
  point=crop.x==0.?q:(q-.5)*rect.zw/crop.xy+.5;
  gl_Position=projectPage(point,rect);
}
`,ut+`
uniform sampler2DArray covers;
uniform vec3 crop;
uniform float panels;
in vec2 uv,point;
flat in vec2 size;
flat in vec4 art;
void main(){
  float mask=inside(outline(uv,size,art.y));
  if(art.w<1.)mask*=inside((length(uv-.5)-art.w*.501)*size.x);
  float clipPage=crop.x>0.?inside(outline(point,crop.xy,crop.z)):1.;
  vec2 coord=(uv-.5)*size/max(size.x,size.y)+.5;
  vec3 photo=printAt(covers,coord,art.x,0.);
  float shade=smoothstep(.25,1.,uv.y)*panels*(222./255.);
  vec3 printColor=mix(photo,vec3(.031,.039,.051),shade);
  // Only an offset contact shadow under the paper, with no outline.
  float h=outline(uv-vec2(.01,.035),size,art.y)/min(size.x,size.y);
  float shadow=(1.-smoothstep(-.04,.133,h))*.27*art.w*art.w*(1.-panels);
  float alpha=mask+(1.-mask)*shadow;
  vec3 rgb=mix(vec3(.018,.015,.013),printColor,mask/max(.0001,alpha));
  result=vec4(rgb,clipPage*alpha*art.z);
}
`];var $t;function ta(e){return $t??($t=oa(e).catch(t=>{throw $t=null,t}))}async function oa(e){let t="catalog.webp";for(let r=0;r<2;r++)try{let o;if(e)o=await e;else{let s=new URL(t+"?sheet",import.meta.url),a=await pe(s,{cache:r?"reload":"default"});if(!a.ok)throw Error(t+" "+a.status);o=await a.blob()}let n=URL.createObjectURL(o);try{let s=new Image;return s.src=n,await s.decode(),s}finally{URL.revokeObjectURL(n)}}catch(o){if(e||r)throw Object.assign(new Error("Unable to load "+t),{cause:o,asset:t})}}function Jo(e){let t=e.naturalWidth/6;return he.map((r,o)=>({sheet:e,x:o%6*t,y:Math.floor(o/6)*t,edge:t}))}async function Qo(e,t){let r=ta(e).then(Jo).catch(x=>(console.warn("SalamPlayer cover quality",x),null)),o=await Xo(),n=await Promise.race([r,t.then(()=>new Promise(x=>setTimeout(x,90)))]),s=n?null:r;if(!n){let x=new Image;x.src="data:image/webp;base64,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";try{await x.decode(),n=Jo(x)}catch(d){if(n=await r,!n)throw Object.assign(d,{asset:"catalog.webp"})}}let a=[],i=!1;t.then(()=>{i=!0});for(let x of n)a.push(o(x)),!i&&a.length%8===0&&await new Promise(requestAnimationFrame);return{native:o,images:n,tones:a,upgrade:s}}var dt=3,en=Math.ceil(he.length/dt);function na(){let e=document.createElement("canvas");e.width=640*dt,e.height=160*en;let t=e.getContext("2d");t.textBaseline="alphabetic";function r(o,n,s,a){t.font=a+" "+s+'px Inter, "PingFang SC", "Segoe UI", sans-serif',t.letterSpacing=s*-.027+"px";let i=o.length;for(;i>1&&t.measureText(o.slice(0,i)+(i<o.length?"…":"")).width>599;)i--;t.fillText(o.slice(0,i)+(i<o.length?"…":""),0,n)}return he.forEach(([o,n],s)=>{t.setTransform(1,0,0,1,s%dt*640,Math.floor(s/dt)*160),t.fillStyle="white",r(o,73,64,670),t.fillStyle="rgba(255,255,255,.81)",r(n,132,43,470)}),e}function aa(){let{COLS:e,LANES:t}=Fe,r=new Float32Array(e*e*3),o=Fe.seed;for(let n=0;n<e*e;n++)o^=o<<13,o^=o>>>17,o^=o<<5,r.set([n%e,Math.floor(n/e),(o>>>1)%t],n*3);return r}function ra(e,t){let r=new Float32Array(e*t*12);for(let o=0;o<e*t;o++){let n=o%e/e,s=Math.floor(o/e)/t,a=n+1/e,i=s+1/t;r.set([n,s,n,i,a,i,n,s,a,i,a,s],12*o)}return r}function tn(e,{native:t,tones:r}){let o=e.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!o)throw Error("WebGL 2");let n=0,s=[],a=(l,P)=>(s.push(()=>P.call(o,l)),l);function i([l,P]){let g=a(o.createProgram(),o.deleteProgram);for(let[j,ee]of[[o.VERTEX_SHADER,l],[o.FRAGMENT_SHADER,P]]){let ne=o.createShader(j);o.shaderSource(ne,ee),o.compileShader(ne),o.attachShader(g,ne),o.deleteShader(ne)}o.linkProgram(g);let W,H=a(o.createVertexArray(),o.deleteVertexArray);function Q(j,ee){if(!W){if(!o.getProgramParameter(g,o.LINK_STATUS)){let re=o.getAttachedShaders(g).map(se=>o.getShaderInfoLog(se)).join(" ");throw Error(o.getProgramInfoLog(g)+" "+re)}W={};let ne=o.getProgramParameter(g,o.ACTIVE_UNIFORMS);for(let re=0;re<ne;re++){let se=o.getActiveUniform(g,re).name;W[se.replace("[0]","")]=o.getUniformLocation(g,se)}}return o.useProgram(g),o.bindVertexArray(H),o.uniform2f(W.viewport,j,ee),o.uniform1f(W.insetTop,n),W}return Q}let x=i(Yo),d=i(Wo),f=i(Ko),h=new Float32Array(56);o.uniform1i(x(1,1).covers,0);function M(l,P=o.STATIC_DRAW){let g=a(o.createBuffer(),o.deleteBuffer);return o.bindBuffer(o.ARRAY_BUFFER,g),o.bufferData(o.ARRAY_BUFFER,l,P),g}function m(l,P,g,W,H){o.enableVertexAttribArray(l),o.vertexAttribPointer(l,P,o.FLOAT,!1,g*4,W*4),o.vertexAttribDivisor(l,H?1:0)}let c=d(1,1);o.uniform1i(c.covers,0),o.uniform1i(c.labels,1),o.uniform2f(c.labelGrid,dt,en);let A=ra(14,14);M(A),m(0,2,2,0,!1);let R=new Float32Array(1600),E=M(R,o.DYNAMIC_DRAW);m(1,4,8,0,!0),m(2,4,8,4,!0);let b=f(1,1);o.uniform1i(b.covers,0),M(aa()),m(0,3,3,0,!0);function T(l,P,g){o.activeTexture(o.TEXTURE0+l);let W=a(o.createTexture(),o.deleteTexture);return o.bindTexture(P,W),o.texParameteri(P,o.TEXTURE_MIN_FILTER,g),o.texParameteri(P,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(P,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(P,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),W}let S=o.TEXTURE_2D_ARRAY,F=o.getExtension("EXT_texture_filter_anisotropic"),_=F?Math.min(8,o.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1,V,y=!1;async function D(l,P){let g=l[0].edge,W=T(0,S,o.LINEAR_MIPMAP_LINEAR);_>1&&o.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,_),o.texStorage3D(S,1+Math.floor(Math.log2(g)),o.RGBA8,g,g,l.length);let H=document.createElement("canvas");H.width=H.height=g;let Q=H.getContext("2d");for(let j=0;j<l.length;j++){if(g>48&&j&&j%6===0&&(V||!P?.())){if(o.bindTexture(S,V??null),await new Promise(requestAnimationFrame),y||o.isContextLost())return;o.activeTexture(o.TEXTURE0),o.bindTexture(S,W)}let{sheet:ee,x:ne,y:re}=l[j];Q.drawImage(ee,ne,re,g,g,0,0,g,g),o.texSubImage3D(S,0,0,0,j,g,g,1,o.RGBA,o.UNSIGNED_BYTE,H)}o.generateMipmap(S),V&&o.deleteTexture(V),V=W,u||(P?.()||await new Promise(requestAnimationFrame),!y&&!o.isContextLost()&&(u=Io(k)))}T(1,o.TEXTURE_2D,o.LINEAR),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,na()),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA);let z=new Float32Array(21),I=z.subarray(0,9),v=z.subarray(9),Y=()=>document.documentElement.dataset.theme==="dark",k={gl:o,own:a,program:i,buffer:M,attribute:m,texture:T,native:t,tones:r,dark:Y,disposed:()=>y},u,L,p,C;function*w(){let l=yield*Go(k);yield,p=i(Zo),C=i($o),yield,p(1,1),o.uniform1i(C(1,1).covers,0),L=l}let q=w();function J(){return!y&&!L?!q.next().done:!1}function G(l,P){P?(o.uniformMatrix3fv(l.pageMatrix,!1,P,157,9),o.uniform3fv(l.crop,P,168,3)):o.uniform3f(l.crop,0,0,0)}function B(l,P,g){let{w:W,h:H,sky:Q,pos:j,focus:ee,next:ne,tracks:re,typeIn:se,window:ce,home:me}=l,te=Y()?"dark":"light",ie=l.rack,fe=ie?.amount||0,Z=ae(me?0:se,.62,fe),le=r[tt(l.from,re)][te],ve=r[tt(l.to,re)][te],ye=r[ee][te],be=r[ne][te],xe=ie?.pose.meta[4]||0,Te=r[ie?.slots[Math.floor(xe)]??ee][te],ge=r[ie?.slots[Math.ceil(xe)]??ee][te];for(let de=0;de<21;de++){let ze=ae(le[de],ve[de],l.progress),je=ae(ze,ae(ye[de],be[de],j-Math.floor(j)),me?0:se);z[de]=ae(je,ae(Te[de],ge[de],xe-Math.floor(xe)),fe)}let we=x(W,H);G(we,g),o.uniform4fv(we.box,ce),o.uniform3fv(we.centers,I),o.uniform3fv(we.tones,v),o.uniform1f(we.u_dark,+Y()),o.uniform1f(we.daylight,Z),o.uniform1f(we.sky,P?Q:0),o.uniform1f(we.collect,P?0:l.collect||0);let Ve=n,Ze=(l.portrait?.337:.411)+.034*(1-Q)+l.parallax/H,Oe=Ze+(1-Ze)*Ve/ce[3],Ue=(l.portrait?.716:.52)+.067*Math.sin(.8*l.landscapeX),Me=P?Do(l,Ue,Oe,h):null;if(Me&&(l.spread=Me,o.uniform4f(we.sun,Me.x,Me.y,Me.size*.5,Me.iris),o.uniform1f(we.unfold,l.unfold),o.uniform4f(we.printView,l.vista,l.drift,+l.portrait,1-l.panels)),o.drawArrays(o.TRIANGLE_STRIP,0,4),!!Me){if(l.unfold<1){let de=p(W,H);o.uniform4fv(de.rect,ce),G(de,g),o.uniform1f(de.phase,l.landscapeX),o.uniform1f(de.horizon,Oe),o.uniform1f(de.unfold,l.unfold),o.uniform1f(de.segments,512),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,1026,6)}if(Me.iris>0){let de=C(W,H);o.uniform4fv(de.rect,ce),G(de,g),o.uniform4fv(de.plates,h),o.uniform1f(de.panels,l.panels),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Me.count)}}}function N(l,P){let{w:g,h:W,scale:H,driftX:Q,driftY:j,from:ee,to:ne,progress:re,lead:se}=l,ce=t.wall(g/H,W/H,ee,ne,re),me=d(g,W);o.uniform2f(me.u_center,ce[0],ce[1]),o.uniform2f(me.u_radius,ce[2],ce[3]),o.uniform2f(me.u_pan,ce[4],ce[5]),o.uniform1f(me.u_zoom,1),o.uniform1f(me.unit,H),o.uniform1f(me.roll,l.roll),o.uniform1f(me.depart,l.retreat),o.uniform1f(me.raised,l.lift),o.uniform1f(me.radius,l.corner),o.uniform2f(me.drift,Q,j),o.uniform4fv(me.target,l.frame),o.uniform1f(me.u_dark,+Y()),o.uniform3fv(me.bands,P);let te=0;function ie(fe){let Z=8+4*fe,le=ce[Z],ve=ce[Z+1],ye=ce[Z+2],be=ce[Z+3];if(fe!==se&&(Math.abs(le+.5*ye+ce[4])>g/H*.91+be*.5+70||Math.abs(ve+.5*be+ce[5])>W/H*.89+ye*.5+75))return;let xe=8*te++;R[xe]=le,R[xe+1]=ve,R[xe+2]=ye,R[xe+3]=be,R[xe+4]=tt(fe,l.tracks),R[xe+5]=+(fe===se),R[xe+6]=+(fe===ee)*(1-re)+ +(fe===ne)*re}for(let fe=0;fe<ce[6];fe++)fe!==se&&ie(fe);ie(se),o.bindBuffer(o.ARRAY_BUFFER,E),o.bufferSubData(o.ARRAY_BUFFER,0,R,0,te*8),o.drawArraysInstanced(o.TRIANGLES,0,A.length/2,te)}function U(l,P,g=0){if(g>=1)return;let W=f(l.w,l.h);o.uniform1f(W.scan,g===0?-1:g),o.uniform1f(W.index,P),o.uniform4fv(W.rect,l.frame),o.uniform1f(W.radius,l.corner),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,g>0?Fe.COLS**2:1)}function X(l,P){if(l.rack&&!L)for(;J(););o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.enable(o.BLEND),n=l.top,o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),u.draw(l,t.bands(P%144),K)}function K(l,P,g){l.rack?L(l,n,B,g):(B(l,!1),l.map&&N(l,P),!l.home&&l.typeIn===1&&(l.cut>0&&U(l,l.next),U(l,l.focus,l.cut)))}function $(l,P,g){n=g;let W=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(l*P)),o.getParameter(o.MAX_RENDERBUFFER_SIZE)/Math.max(l,P));e.width=Math.max(1,Math.round(l*W)),e.height=Math.max(1,Math.round(P*W)),u.resize(l,P,g)}function O(){y=!0,s.splice(0).reverse().forEach(l=>l())}return{gl:o,draw:X,resize:$,upload:D,dispose:O,warm:J,get warming(){return!L&&!y}}}var Jt=20,kt=9,rn=Se[0]+2*Jt,mt=Se[1]+2*Jt,zt=.671,sn=(ke[0]+2*kt)*zt,ia=51,Qt=rn+ia+sn,on=(rn-Qt)/2,nn=(Qt-sn)/2,an=(e,t,r)=>e*(t/e)**r;function cn(e,t,r,o,n){let s=o%Qe,a=s>=De,i=a?0:et((s-1.92)/1.79),x=a?et((s-De)/2.56):1,d=ae(.945,.895,oe((e/t-.84)/.52)),f=Math.min(e*d/Qt,Math.max(1,t-r)*.792/mt),h=r+(t-r)*.48+mt*f*.5,M=1.095*Math.max(e/Se[0],t/Se[1]),m=Nt*Math.max(e,t)/(ke[0]*zt),c=a?an(m,f,x):an(f,M,i),A=c*zt,R=oe(x/.48),E=ae(ke[0],ke[1]*.62,R),b=a?et((s-De-.43)/1.93):1,T=a?e/2+nn*(f*b-c):e/2+on*(f*(1-i)-c),S=(ke[1]*.5+kt)*zt,F=t/2+(ke[1]-E)*A*.5,_=a?ae(F,h-S*f,b)+S*c:ae(h-mt*.5*f,t/2,i)+mt*.5*c,V=T+on*c,y=_-mt*.5*c,D=T+nn*c,z=_-(ke[1]*.5+kt)*A,I=(1-i)*96,v=i?Math.min(Se[0],(e+Math.abs(2*V-e)+I)/c):Se[0],Y=i?Math.min(Se[1],(t+Math.abs(2*y-t)+I)/c):Se[1],k=ae(1,M*Math.max(640/t,410/e),i),u=v*k,L=Y*k,p=r*L/t+12,C=p*oe((s-3.71)/.88)*(1-oe((s-po)/.94)),w=ho(u,L-C,o,n,C);return w.camera={enter:i,retreat:x,returning:a,unfold:R,coverH:E,captionTop:p,pad:{x:V,y,k:c,edge:Jt,vw:v,vh:Y},phone:{x:D,y:z,k:A,edge:kt,vw:ke[0],vh:ke[1]}},w}function eo(e,t,r){let o=e.createProgram();for(let[s,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let i=e.createShader(s);e.shaderSource(i,`#version 300 es
precision highp float;
`+a),e.compileShader(i),e.attachShader(o,i),e.deleteShader(i)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getAttachedShaders(o).map(s=>e.getShaderInfoLog(s)).join(`
`)+e.getProgramInfoLog(o));let n={};for(let s=0;s<e.getProgramParameter(o,e.ACTIVE_UNIFORMS);s++){let{name:a}=e.getActiveUniform(o,s);n[a.replace(/\[0\]$/,"")]=e.getUniformLocation(o,a)}return{use(){return e.useProgram(o),n}}}var pt=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;function ht(e,t,r,o=0){for(let[n,s,a]of r)e.vertexAttribPointer(n,s,e.FLOAT,!1,t*4,a*4),e.enableVertexAttribArray(n),e.vertexAttribDivisor(n,o)}var ln=`float archiveAccent(vec3 n){
 if(n.z<.92)return 0.;
 vec2 point=vec2(.6+local.x,.6-local.y);
 vec2 aa=max(fwidth(point),vec2(.00001));
 float left=smoothstep(.03-aa.x*.5,.03+aa.x*.5,point.x);
 vec2 rightBottom=vec2(1.)-smoothstep(-aa*.5,aa*.5,point-vec2(.075,.09));
 return left*rightBottom.x*rightBottom.y;
}
`;var to=`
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
`,fn=to+`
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
`,oo=to+`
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
}`,un=`
in vec3 local;
flat in vec3 info;
float roundedCut(){
  float dock=info.z;
  float radius=mix(.105,.0,dock);
  vec2 halfSize=vec2(.5)+dock*vec2(.1,1./6.);
  vec2 corner=abs(local.xy+vec2(0.,dock/15.))-halfSize+radius;
  return length(max(corner,0.))-radius;
}
`,dn=un+`
void main(){if(info.z<1. && roundedCut()>.0)discard;}`,mn=to+`
uniform sampler2DArray atlas;
uniform highp sampler2DShadow shadow;
${un}
in vec3 norm,shade,world;
in vec2 screen;
uniform vec3 activeTone;
uniform float night;
${ln}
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
}`;var Ae={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5};var vt=Math.PI/180,Ce=(e,t,r)=>e+(t-e)*r;function ue(e,t,r){let o=Math.max(0,Math.min(1,(r-e)/(t-e)));return o*o*(3-2*o)}var xt=new Map([[0,0]]);for(let e=1;e<=16;e++){let t=(2*e-1)**2;xt.set(t+3*e-1,e),xt.set(t+7*e-1,-e)}function pn(e){let t=new Float32Array(xt.size*20),r=0;for(let o=0;o<e.length;o+=20)xt.has(e[o+19])&&(t.set(e.subarray(o,o+20),r),r+=20);return r===t.length?t:null}function sa(e,t,r,o,n,s,a,i,x){let d=Math.cos(a),f=Math.sin(a),h=Math.cos(i),M=Math.sin(i),m=Math.cos(x),c=Math.sin(x);e[t]=(d*m+f*M*c)*s,e[t+1]=(d*c-f*M*m)*s,e[t+2]=f*h*s,e[t+4]=c*h*s,e[t+5]=-m*h*s,e[t+6]=-M*s,e[t+8]=(f*m-d*M*c)*s,e[t+9]=(f*c+d*M*m)*s,e[t+10]=-d*h*s,e[t+12]=r,e[t+13]=o,e[t+14]=n}function hn(e,t,r,o){let{p:n,spread:s,w:a,h:i,focusX:x,focusY:d,zoom:f,tall:h,px:M,py:m,night:c,ridge:A}=r,R=Xe(a,i),E=h?6:1,b=Math.min(a/1.75,i/3.5),T=h?5:7,S=vt*Ce(-10,7,ue(.11,.58,n)),F=Math.max(a/(h?3.05:4.57),i/(h?5.45:2.94)),_=Ce(-.63,.46,ue(.15,.52,n)),V=F+Math.max(7,F*.052),y=Math.max(a*1.05,F*3.7),D=ue(.425,.535,n),z=ue(.492,.667,n),I=vt*Ae.yaw,v=vt*Ae.pitch,Y=Math.tan(I)/Math.cos(v),k=Math.tan(v),u=0,L=-1/0;for(let p=0;p<t*20;p+=20){let C=xt.get(e[p+19]),w=e[p+12],q=e[p+13],J=e[p+14];if(C===void 0||n>=.745){if(n<=.455)continue;let G=(w-a*.5)/b,B=(q-i*.5)/b;if(Math.abs(G)>a/(b*f)*.74+1.24||Math.abs(J)>b*7.5||Math.abs(B)>i/(b*f)*.74+1.24)continue;if(n<.737){let N=.53+.024*Math.sin(G*.85)+.036*Math.min(1,Math.abs(J)/b/4),X=(1-ue(N,.732,n))*(i*1.7/f+b*1.45);e[p+13]+=X,e[p+14]+=X*k}if(c>0){let N=e[p+17],U=.034+.043*Math.max(0,Math.min(1,.5-G*.46))+.179*N,K=ue(U,U+.395,c)*(i*(1-d)/f+.97*b-(q-i*.5));e[p+13]+=K,e[p+14]+=K*k;let $=N*5-G*G-B*B;if($>L){L=$;for(let O=0;O<2;O++){let l=O?.589:-.589;A[2*O]=a*x+f*(w-a*.5+l*e[p]+.6*e[p+4]),A[2*O+1]=i*d+f*(e[p+13]-i*.5+l*e[p+1]+.6*e[p+5])}}}e[p+19]=1}else{let G=Math.round(C/T),B=C-T*G,N=.013*Math.abs(G)+.009*Math.abs(B),U=ue(.012+N,.339+N,n),X=ue(.444+N,.687+N*.73,n),K=ue(.461+N,.698+N*.61,n),$=C===0?E:C===E?0:C,O=Math.round($/T),l=$-T*O,P=Math.sign(h?O:l)||1,g=C===0,W,H,Q,j,ee,ne;if(h){ne=l,ee=Math.min(a*.458,i*.234);let rt=ee*Ae.gap/Ae.size;Q=vt*(-7+P*3+ne*Ae.tilt),W=a*.5+ne*rt+P*a*.035+M*12,H=i*.51+P*(Math.min(i*.196,a*.31)+ee*.52+(Math.abs(O)-1)*ee*1.14)-ne*rt*.125+m*14,O||(H=i*(l<0?-.53:1.53)),j=-(ne+3)*.083*ee}else{ne=(2-Math.abs(l))*-P,ee=Math.min(.195*a,i*.345);let rt=ee*Ae.gap/Ae.size;Q=vt*(-6+O*2+ne*Ae.tilt),W=a*(.5+P*.483)+ne*rt+O*ee*.14+M*18,H=i*.519+O*ee*1.19-ne*rt*.084-P*.035*i+m*15,l||(W=a*.5,H=i*(O<0?-.53:1.53)),j=-(ne+2.1)*ee*.097}g&&(j=-.72*ee,h?W-=a*.105:W+=a*.009);let re=g?0:.135-.012*Math.abs(ne)+.012*Math.abs(O),se=ue(re,.88+re*.68,s),ce=4*se*(1-se)*R.side;W=Ce(R.x,W,se)+(h?P*ce*.11:0),H=Ce(R.y,H,se)-(h?0:P*ce*.145),Q=Q*se+P*ce/R.side*.135,ee=Ce(R.side*(g?1:.72),ee,se);let te=(B+_+Math.sin(G*2.45)*.21)*V/y,ie=Math.asinh(te)*y,fe=(G+.047*Math.sin(1.63*B))*V,Z=Math.cos(S),le=Math.sin(S),ve=a*.5+ie*Z-fe*le+M*20,ye=i*.516+ie*le+fe*Z+m*16,be=(-.07+.46*te*te-.17*Math.exp(-2*(B*B+G*G)))*F,xe=.991+.045*Math.exp(-1.4*(G*G+B*B)),Te=Ae.lift*F*4*U*(1-U),ge=Ce(W,ve,U),we=Ce(H,ye,U)-Te,Ve=Ce(ee,F*xe,U),Ze=(w-a*.5)*f+a*x,Oe=(q-i*.5)*f+i*d;ge=Ce(ge,Ze,X),we=Ce(we,Oe,K)-Math.sin(Math.PI*K)*i*.104,Ve=Ce(Ve,b*f,X);let Ue=Ce(Ce(-P*.085*se,Math.atan(te)*.87,U)*(1-D),I,z),Me=Ce(Ce((h?P*.095:-.042)*se,.058*G,U)*(1-D),v,z),de=Ce(Q,S,U)*(1-D),ze=(ge-a*x)/f,je=(we-i*d)/f,so=J-(w-a*.5)*Y-(q-i*.5)*k,Pt=ze*Math.tan(Ue)/Math.cos(Me)+je*Math.tan(Me),Tn=Ce(Ce(j,be,U)/f,Pt+so*(.36+.64*z),D);sa(e,p,ze+a*.5,je+i*.5,Tn,Ve/f,Ue,Me,de),e[p+19]=ue(.44+N,.675+N*.8,n)}e[p+16]=o[e[p+16]],u!==p&&e.copyWithin(u,p,p+20),u+=20}return u}var qe=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],no=new Date,ca=Math.floor(Date.UTC(no.getFullYear(),no.getMonth(),no.getDate())/864e5);for(let e of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let t=e[0],r=e[ca%e.length];[qe[t],qe[r]]=[qe[r],qe[t]]}function la(e){let t=e.querySelector(".song-slot p"),r=e.querySelector(".artist-slot p");function o(){for(let s of[t,r])s.style.fontSize="",s.scrollWidth>s.clientWidth&&(s.style.fontSize=parseFloat(getComputedStyle(s).fontSize)*s.clientWidth/s.scrollWidth*.99+"px")}function n(s,a){let[i,x]=he[s];for(let[d,f]of[t,r].entries()){let h=d?x:i;if(f.textContent!==h){for(let M of f.getAnimations())M.cancel();f.textContent=h,a&&f.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*d,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}o()}return{write:n,fit:o}}function fa(e){e.activeTexture(e.TEXTURE3);let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,1536,1536);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let o=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,r,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return e.bindFramebuffer(e.FRAMEBUFFER,null),{size:1536,fbo:o}}function vn({gl:e,wasm:t,section:r,tones:o,link:n}){let s=qe.slice(),a=la(r),i=-1;function x(te){if(i!==te){i=te;for(let ie=0;ie<qe.length;ie++)s[ie]=qe[ie];s[qe.indexOf(te)]=qe[0],s[0]=te}}let d=n(e,pt,fn),f=n(e,oo,dn),h=n(e,oo,mn),M=fa(e);e.activeTexture(e.TEXTURE0);let m=t.start(he.length),c=e.createVertexArray();e.bindVertexArray(c),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t.memory.buffer,t.vertices(),m*6),e.STATIC_DRAW),ht(e,6,[[0,3,0],[1,3,3]]);let A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),ht(e,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let R=e.createTexture(),E=r.querySelector("h2"),b=r.querySelector(".taste-intro"),T=Array.from(b.children),S=Array.from(r.querySelectorAll(".taste-notes p")),F=S.map(te=>Array.from(te.children)),_=r.querySelector(".journey-copy"),V=Array.from(r.querySelectorAll(".selection>div")),y=20,D=new Float32Array(4),z,I,v,Y,k,u,L=!0,p=0,C=0,w,q=0,J=0,G,B,N,U=0,X=0,K=0,$=0,O=-1,l=-1,P=-1,g=new Float32Array(3),W=0,H=0,Q=null,j=null,ee=new Float32Array(s.length*20),ne=new Float32Array(3);function re(te,ie,fe){z=te,I=ie,u=te<=ie*1.02,v=u?.53:.69,Y=u?.652:.494;let Z=Math.min(z/1.75,I/3.5);k=Math.min(u?te*.82:te*.44,u?ie*.373:ie*.51)/Z,w=Z,j=null;let le=document.createElement("canvas"),ve=Math.min(te*(u?.186:.113),ie*(u?.14:.218));N=u?.462:.445,b.style.top=Math.round(N*ie+ve*.645+.017*ie)+"px";let ye=b.hidden;b.hidden=!1,b.style.fontSize="";let be=b.clientWidth,xe=Math.max(...T.map(we=>we.getBoundingClientRect().width));be>0&&xe>be&&(b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*be/xe*.99+"px"),b.hidden=ye,G=4.23*ve,B=1.33*ve;let Te=Math.min(3,fe*1.2,3072/G);le.width=Math.ceil(G*Te),le.height=Math.ceil(B*Te);let ge=le.getContext("2d");ge.scale(Te,Te),ge.font="900 "+ve+"px "+getComputedStyle(E).fontFamily,ge.textAlign="center",ge.textBaseline="middle",ge.lineJoin="round",ge.lineWidth=.023*ve,ge.fillText(E.textContent,G*.5,B*.535),ge.strokeText(E.textContent,G*.5,B*.535),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,R),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,le),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),L||t.command(14,0,0,0),a.fit()}function se(te,ie,fe=!1){let Z=te.use();if(Z.viewport&&e.uniform2f(Z.viewport,z,I),Z.zoom&&e.uniform1f(Z.zoom,k),Z.focus&&e.uniform2f(Z.focus,v,Y),Z.dark&&e.uniform1f(Z.dark,+ie),Z.tall&&e.uniform1f(Z.tall,+u),Z.tint&&e.uniform3fv(Z.tint,ne),Z.progress&&e.uniform1f(Z.progress,q),Z.night&&e.uniform1f(Z.night,C),Z.spread&&e.uniform1f(Z.spread,J),Z.feature&&e.uniform1f(Z.feature,i),Z.unit&&e.uniform1f(Z.unit,w),Z.activeTone&&e.uniform3fv(Z.activeTone,g),Z.letters){let le=ue(.01,.28,q),ve=ue(.37,.91,J)*(1-le);e.uniform1i(Z.letters,2),e.uniform1i(Z.atlas,0),e.uniform4f(Z.titlePose,.5,N+.037*le,ve*G,ve*B),e.uniform2f(Z.drift,.041*Math.sin(K*.36)+.038*U,.075*Math.sin(K*.48)+.046*X)}Z.shadowPass&&e.uniform1i(Z.shadowPass,+fe),Z.shadow&&(e.uniform1i(Z.shadow,3),e.uniform1i(Z.atlas,0))}function ce(te,ie){let fe=ue(.77,.985,J),Z=Math.min(.14,q);(fe!==l||Z!==O)&&(T.forEach((ve,ye)=>{let be=ue(.034+.01*ye,.121+.011*ye,q);ve.style.opacity=.86*fe*(1-be),ve.style.transform="translateY("+((1-fe)*(76+ye*20)-be*68)+"%)"}),l=fe,O=Z);let le=ie?+(te>=.84):ue(.826,.883,te);le!==P&&(S.forEach((ve,ye)=>{(P<0||P>=.5!=le>=.5)&&ve.setAttribute("aria-hidden",ye===0?le>=.5:le<.5),F[ye].forEach((be,xe)=>{let Te=ue(.105*xe,.895+.105*xe,le),ge=ye?1-Te:-Te;be.style.transform="translateY("+ge*112+"%)",be.style.opacity=.83*(1-ue(.02,.53,Math.abs(ge)))})}),P=le)}function me(te,ie,fe,Z,le,ve,ye,be,xe,Te){if(C=xe,e.disable(e.BLEND),J=ye,be!==i&&(x(be),a.write(s[W],!1)),q=Z?ve<.25?0:ve<.63?.4:1:ve,ce(ve,Z),_.style.visibility=q>.606&&C<.216?"visible":"hidden",V.forEach((de,ze)=>{let je=de.classList.contains("taste-notes")?ue(.641,.718,q):ue(.606+.017*ze,.705+.018*ze,q),Pt=-ue(.012*ze,.163+.013*ze,C)*z*(u?1.01:.57);de.style.transform="translate3d("+Pt+"px,"+(C*I+(1-je)*22)+"px,0) scale("+je+")"}),q<.47&&!Z){K+=ie;let de=1-Math.exp(-ie*7);U+=(le.x-U)*de,X+=(le.y-X)*de}if(L)for(let de=0;de<15;de++)t.update(.084,z,I);fe!==Q&&(Q=fe,t.command(31,fe?0:1,0,0),$=te+.54);let ge=Z||q<.791?0:q<.856?4:q<.922?8:12;ge!==p&&(p=ge,t.command(2,p,1,0),t.command(14,0,0,0),H=te,$=te+1.74),W!==p&&(te-H>.105||q<.6||Z)&&(W=p,a.write(s[p],!Z&&q>.61));let we=s[W],Ve=o[we],Ze=Ve[fe?"dark":"light"];for(let de=0;de<3;de++){let ze=L||Z?1:1-Math.exp(-ie*7);ne[de]+=(Ze[9+de]-ne[de])*ze,g[de]+=(Ve.accent[de]/255-g[de])*ze}L=!1;let Oe,Ue;(!j||q>.45||te<$)&&(Oe=t.update(Z?0:ie,z,I),Ue=new Float32Array(t.memory.buffer,t.instances(),Oe*y),!j&&p===0&&(j=pn(Ue))),q<=.45&&j&&(ee.set(j),Ue=ee,Oe=j.length/y);let Me=hn(Ue,Oe,{p:q,spread:J,w:z,h:I,focusX:v,focusY:Y,zoom:k,tall:u,night:C,ridge:D,px:U+.43*Math.sin(K*.37),py:X+.42*Math.cos(K*.51)},s);return e.bindVertexArray(c),e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,Ue,e.DYNAMIC_DRAW,0,Me),e.bindFramebuffer(e.FRAMEBUFFER,M.fbo),e.viewport(0,0,M.size,M.size),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.clear(e.DEPTH_BUFFER_BIT),se(f,fe,!0),e.drawArraysInstanced(e.TRIANGLES,0,m,Me/y),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(null),se(d,fe),e.drawArrays(e.TRIANGLES,0,3),C>0&&Te(D,g),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.bindVertexArray(c),se(h,fe),e.drawArraysInstanced(e.TRIANGLES,0,m,Me/y),J>.3&&q<.47||te<$}return{resize:re,paint:me}}var ao;function xn(){return ao??(ao=ua().catch(e=>{throw ao=null,e}))}async function ua(){let e=await pe(new URL("journey.wasm",import.meta.url));if(!e.ok)throw Error("journey.wasm "+e.status);let{instance:t}=await WebAssembly.instantiate(await e.arrayBuffer());return t.exports}var ro;function yn(){return ro??(ro=pe(new URL("stars.bin",import.meta.url)).then(async e=>{if(!e.ok)throw Error("stars "+e.status);return new Float32Array(await e.arrayBuffer())}).catch(e=>{throw ro=null,e}))}var bn=`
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
}`,gn=`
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
}`,wn=`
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
`,En=`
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
`;var{VOYAGER_KM_PER_SECOND:da,KM_PER_LIGHT_YEAR:ma,LIGHT_YEAR_FROM:pa,CATCH_UP_KM:ha}=Ae,va=new Intl.NumberFormat("en-US"),He=(e,t,r)=>e+(t-e)*r,io=e=>String(e).padStart(2,"0");function Ge(e,t){let r=document.createElement("span");return t&&(r.className=t),e.appendChild(r),r}function Cn(e,t){if(e.childElementCount!==t.length){e.replaceChildren();for(let r of t)Ge(e,r===","?"comma":"digit")}for(let r=0;r<t.length;r++)e.children[r].textContent!==t[r]&&(e.children[r].textContent=t[r])}function Mn(e){let t=e.querySelector(".sky-frame"),r=B=>t.querySelector(B),o=r(".listening"),n=r(".voyage"),s=r(".hours"),a=s.querySelectorAll("b"),i=r(".distance"),x=r(".distance b"),d=r(".years"),f=r(".years span"),h=r(".years sup"),M=t.querySelectorAll("h2 span"),m=s.querySelectorAll(".unit"),c=r(".flight"),A=r(".distance .unit"),R=r(".sample"),E=r(".listening-note"),b=r(".numerals")||Ge(t,"numerals");b.setAttribute("aria-hidden","true"),b.replaceChildren();let T=[],S=[],F=[],_,V,y=!1,D=[],z=[],I=-1,v=-1,Y=-1,k=-1,u="";function L(){let B=Ge(b,"reel"),N=Ge(B),U=Ge(N,"tick"),X=Ge(U);T.unshift({box:B,roll:N,pair:X,old:Ge(X),from:Ge(X),to:Ge(N)})}function p(B,N){let U=45378+B,X=Math.floor(U),K=Math.trunc(U*da);if(X===I&&K===v)return;if(X!==I){let P=[io(Math.trunc(X/3600)),io(Math.trunc(X/60)%60),io(X%60)];P.forEach((W,H)=>Cn(a[H],W)),s.setAttribute("aria-label",P[0]+"小时"+P[1]+"分"+P[2]+"秒");let g=P.join("");u.length!==g.length&&(y=!1),u=g}v=v<0||K<=v||K-v>ha?K:v+1;let $=v/ma;if(d.hidden=$<pa,!d.hidden){let P=Math.floor(Math.log10($)),g=(Math.floor($/10**P*1e3)/1e3).toFixed(3);f.textContent!==g&&(f.textContent=g);let W=String(P).replace("-","−");h.textContent!==W&&(h.textContent=W)}let O=String(v),l=va.format(v);if(Cn(x,l),i.setAttribute("aria-label",l+"公里"),O.length!==T.length){for(;T.length<O.length;)L();z=x.querySelectorAll(".comma"),i.style.setProperty("--fit",6/O.length),y=!1}T.forEach((P,g)=>{if(P.to.textContent!==O[g]&&(P.to.textContent=O[g]),X===I&&y)return;let W=u[g+u.length-T.length]||"";P.from.textContent!==W&&(P.old.textContent=P.from.textContent,P.from.textContent=W,N&&I>=0&&X===I+1&&P.old.textContent&&P.pair.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],{duration:325,easing:"cubic-bezier(.19,.75,.2,1)"}))}),I=X}function C(){let B=t.getBoundingClientRect(),N=$=>{let O=$.getBoundingClientRect();return{x:O.left-B.left,y:O.top-B.top,w:O.width,h:O.height}};for(let $ of[E,d,c])$.style.transform="none";let U=Array.from(s.querySelectorAll(".digit"),N),X=Array.from(x.querySelectorAll(".digit"),N),K=getComputedStyle(a[0]).fontSize;S.length=F.length=0;for(let $ of[r("h2"),s,E])S.push(N($));for(let $ of[c,i,d])F.push(N($));T.forEach(($,O)=>{$.a=U[O+U.length-X.length],$.b=X[O],Object.assign($.box.style,{width:U[0].w+"px",height:U[0].h+"px",fontSize:K})});for(let $ of t.querySelectorAll(".sky-copy"))$.style.visibility="visible";y=!0,Y=k=-1}function w(B,N,U=!1){B.style.visibility=N>0?"visible":"hidden",N&&(B.style.opacity=ue(.07,.87,N),B.style.transform=N===1?"none":"translateY("+(U?-58:58)*(1-N)+"%) scale("+(1-.1*(1-N))+")")}function q(B,N,U,X){if(p(B,N>=.95&&U<.13),y||C(),Y===N&&k===U&&(N<.383||N>=.675))return;(k<0||k>.45!=U>.45)&&(o.setAttribute("aria-hidden",U>.45),n.setAttribute("aria-hidden",U<=.45)),Y=N,k=U;let $=_<=V*1.02?.35:.255;M.forEach((P,g)=>{let W=ue(.14+.028*g,.345+.028*g,U);w(P,ue($+g*.051,$+.206+g*.051,N)*(1-W),W>0)}),m.forEach((P,g)=>w(P,ue(.674+.045*g,.772+.046*g,N)*(1-ue(.095+.035*g,.207+.035*g,U)),U>.095)),w(E,ue(.77,.94,N)*(1-ue(.076,.245,U)),U>.076),w(c,ue(.505,.706,U)),w(A,ue(.705,.842,U));for(let P of z)w(P,ue(.631,.737,U));w(d,ue(.695,.873,U)),w(R,ue(.751,.983,N)),D=U>.45?F:S;let O=Math.min(V*.079,_*.047),l=ue(.436,.675,N);T.forEach(({box:P,roll:g,a:W,b:H},Q)=>{let j=Q/(T.length-1),ee=ue(.383+.142*j,.697+.142*j,N),ne=ue(.195+.173*j,.604+.173*j,U),re=W||S[1],se=He(He(X[0],X[2],.08+.84*j),re.x,l),ce=He(He(X[1],X[3],.08+.84*j),re.y+V*.14,l),me=He(se,He(re.x,H.x,ne),ee),te=He(ce,He(re.y,H.y,ne),ee)-Math.sin(ne*Math.PI)*O,ie=He(W?1:0,H.h/re.h,ne)*ee;P.style.transform="translate3d("+me+"px,"+te+"px,0) scale("+ie+")",g.style.transform="translateY("+-50*ue(.07,.93,ne)+"%)"})}function J(B,N,U){let X=U*U;for(let K of D){let $=Math.max(0,K.x-B,B-K.x-K.w),O=Math.max(0,K.y-N,N-K.y-K.h);X=Math.min(X,$*$+O*O)}return ue(0,U,Math.sqrt(X))}function G(B,N){_=B,V=N,y=!1}return{paint:q,clearance:J,resize:G}}var{count:Le,drift:_n}=Ae,yt=e=>ue(0,1,e),St=(e,t,r)=>e+(t-e)*r;function Rn(e,t,r,o,n,s){let a=[],i=[],x=-1;return(d,f,h,M,m,c,A)=>{let R=Math.floor((e+d)/t),E=(e+d)%t/r;if(E>=1)return;if(R!==x){x=R;let k=o+.085*Math.sin(R*2.4);for(let u=0;u<3;u++)a[u]=m[u+6]-m[u]*.37*f/M+m[u+3]*(k-.5)*h/M,i[u]=m[u]*.97*f/M-m[u+3]*n*h/M}let b=E*(1.34-.34*E),T=(k,u)=>m[k]*u[0]+m[k+1]*u[1]+m[k+2]*u[2],S=T(6,a)+T(6,i)*b;if(S<.05)return;let F=(T(0,a)+T(0,i)*b)/S,_=(T(3,a)+T(3,i)*b)/S,V=T(0,i)-F*T(6,i),y=T(3,i)-_*T(6,i),D=Math.max(1e-4,Math.hypot(V,y)),z=yt(E/.14)*yt((1-E)/.24),I=A*(1.15+.66*z),v=Math.min(s*A,f*.22)/Math.hypot(.97*f,n*h)*z*(1.18-.36*E),Y=Math.min(s*A*1.45,f*.32,M*v*D/Math.max(.05,S-v*T(6,i)));c(f*.5+M*F,h*.5+M*_,I,z,V/D,y/D,Y/I)}}function xa(e,t){let r=t(e,pt,wn),o=new Uint8Array(1024),n=5599820;for(let d=0;d<o.length;d++)n^=n<<13,n^=n>>>17,n^=n<<5,o[d]=n>>>24;function s(d,f,h){let M=e.createTexture();return e.activeTexture(e.TEXTURE0+d),e.bindTexture(e.TEXTURE_2D,M),e.texImage2D(e.TEXTURE_2D,0,e.R8,f,f,0,e.RED,e.UNSIGNED_BYTE,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),M}let a=s(4,1024,null),i=s(5,32,o),x=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,x),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.viewport(0,0,1024,1024),e.uniform1i(r.use().seed,5),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.deleteFramebuffer(x),e.deleteTexture(i),e.activeTexture(e.TEXTURE0)}function An({gl:e,wasm:t,section:r,link:o,stars:n}){let s=t.sky_buffer(Le);new Float32Array(t.memory.buffer,s+144,Le*4).set(n.subarray(0,Le*4));let a=o(e,pt,En),i=o(e,bn,gn);xa(e,o);let x=Mn(r),d=new Float32Array(64),f=new Float32Array((Le+2)*8),h=e.createVertexArray(),M=e.createBuffer();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.DYNAMIC_DRAW),ht(e,8,[[0,4,0],[1,4,4]],1),e.bindVertexArray(null);let m,c,A,R,E,b,T=0,S=0,F=0,_=0;function V(k,u){m=k,c=u,A=Math.max(m,c)*.69,R=Math.max(1,Math.min(2.5,Math.min(m,c)/408)),E=Rn(.91,4.67,1.85,.38,.31,66),b=Rn(3.95,6.13,2.16,1.02,.29,48),x.resize(m,c)}let y=(k,u)=>x.clearance(k,u,17*R);function D(k,u,L,p,C=1,w=0,q=0){let J=y(k,u);p*=q>0?J:.065+.935*J,!(p<.035)&&(f[F++]=k,f[F++]=u,f[F++]=L,f[F++]=p,f[F++]=C,f[F++]=w,f[F++]=q,f[F++]=q>0?y(k-.54*q*L*C,u-.54*q*L*w):1)}let z=0,I=.68,v=0;function Y(k,u,L,p,C,w,q,J){_+=k,x.paint(_,C,w,q);let G=ue(.09,.87,w),B=L?0:Math.min(.05,k),N=Math.max(1,Math.ceil(B*240));for(let j=0;j<N;j++)v+=(5.8*5.8*(1-I)-11.6*v)*B/N,I+=v*B/N;z+=I*B;let U=1-Math.exp(-B*8);T=L?0:T+(p.x-T)*U,S=L?0:S+(p.y-S)*U;let X=.23*T,K=.18*S,$=Math.cos(X),O=Math.sin(X),l=Math.cos(K),P=Math.sin(K),g=new Float32Array(t.memory.buffer,s,36+8*Le);for(let j=0;j<_n.length;j++){let ee=z*_n[j],ne=$*Math.cos(ee)-O*Math.sin(ee),re=O*Math.cos(ee)+$*Math.sin(ee);g.set([ne,0,-re,re*P,-l,ne*P,-re*l,-P,-ne*l],j*9)}let W=t.project(m,c,A);F=0;for(let j=36+4*Le;j<36+4*(Le+W);j+=4){let ee=g[j],ne=g[j+1],re=g[j+2],se=n[4*Le+ee],ce=yt(Math.min(ne,m-ne,re,c-re)/(12*R)),me=.79+.21*Math.sin(n[5*Le+ee]+n[6*Le+ee]*z),te=R*(.49+.96*se*se)*(1+.29*(g[j+3]-1)),ie=ue(.06+.145*se,.48+.248*se,C);if(!ie)continue;let fe=ce*me*(.46+.53*se)*yt(ie*5);if(ie===1){D(ne,re,te,fe);continue}let Z=.5+.475*Math.sin(n[5*Le+ee]*7.3),le=St(q[0],q[2],Z),ve=St(q[1],q[3],Z),ye=4*ie*(1-ie),be=St(le,ne,ie)+ye*m*(.12-.046*se),xe=St(ve,re,ie)-ye*c*(.11+.19*se);D(be,xe,te*(1+.24*ye),fe)}C>=.73&&(E(z,m,c,A,g,D,R),b(z,m,c,A,g,D,R));for(let j=0;j<16;j++){let ee=7*Le+3*j,ne=n[ee],re=n[ee+1],se=n[ee+2],ce=g[6]*ne+g[7]*re+g[8]*se;if(ce<=.4){d[4*j+3]=0;continue}let me=A/ce,te=Math.sin(z*.39+j*3),ie=yt((ce-.4)/.36)*(.91+.09*te);d[4*j]=m*.5+me*(g[0]*ne+g[1]*re+g[2]*se),d[4*j+1]=c*.5+me*(g[3]*ne+g[4]*re+g[5]*se),d[4*j+2]=1/(me*((j<2?.79:.61)+.055*te)),d[4*j+3]=ie*(j<2?u?75:110:u?44:62)/255}e.bindVertexArray(null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),C<.55?(e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)):e.disable(e.BLEND);let H=a.use();e.uniform2f(H.viewport,m,c),e.uniform1i(H.dark,+u),e.uniform1i(H.grain,4),e.uniform1f(H.entry,C),e.uniform1f(H.turn,G),e.uniform1f(H.phase,z*.076),e.uniform3fv(H.pigment,J),e.uniform4fv(H.clouds,d),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.BLEND);let Q=i.use();e.uniform2f(Q.viewport,m,c),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferSubData(e.ARRAY_BUFFER,0,f,0,F),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,F/8),e.bindVertexArray(null),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.disable(e.BLEND)}return{paint:Y,resize:V}}async function wi(e,t,r){let o=e.querySelector(".artwork"),n=e.querySelector(".need-gl"),s=matchMedia("(prefers-reduced-motion: reduce)"),a=xn();a.catch(()=>{});let i=await Qo(t,r),x=e.querySelector(".interface-stage"),d=e.querySelector("#daily"),f=e.querySelector("#statistics"),h=f.querySelector(".render-error"),M=new Float32Array(4),m=new Float32Array(3),c,A=!1,R,E=0,b=0,T=!1,S=d.querySelector(".render-error"),F=d.querySelector(".journey-copy"),_=d.querySelector(".taste-intro"),V={x:0,y:0},y,D,z=!1,I=!1,v=!1,Y=!0,k=!0,u=0,L=0,p=0,C=0,w=0,q=0,J=0,G=0,B=!1,N=0,U=0,X=0;function K(){if(B||!y.warming)return;let H=y;B=!0;function Q(){B=!1,H===y&&v&&!U&&!document.hidden&&!s.matches&&H.warm()}window.requestIdleCallback?requestIdleCallback(Q,{timeout:350}):setTimeout(Q,32)}function $(H){if(q=0,!z||!v&&!I||document.hidden)return;if(Y||C!==devicePixelRatio){if(u=o.clientWidth,L=o.clientHeight,!u||!L)return;p=document.querySelector("header").offsetHeight,C=devicePixelRatio,y.resize(u,L,p),D?.resize(u,L,C),c?.resize(u,L),Y=!1,k=!0}if(k){let Z=d.getBoundingClientRect();N=Be((Z.top-L)/L+.5)-.5,U=Be((.968-Z.top/L)/.935),X=Be(-Z.top/Math.max(1,Z.height-L));let le=f.getBoundingClientRect();E=le.top>=L-1?0:Be(1-le.top/L),b=Be(-le.top/Math.max(1,le.height-L)),k=!1}let Q=s.matches,j=w&&!Q?Math.min(.065,(H-w)*.001):0;J+=j;let ee=Q?+(U>=.5):U,ne=document.documentElement.dataset.theme==="dark",re=c?Q?+(E>=.5):E:0;T!==re>0&&(T=re>0,f.classList.toggle("showing",T));let se=(Z,le)=>c.paint(j,ne,Q,V,re,Q?+(b>.5):b,Z,le);ee||(G+=j);let ce=D&&ee>=Ke,me=re>=.735,te=Q?X:X+1.46*X*(1-X)*(X-.47),ie=!!ce&&re===0&&(Q?te<.25:te<.14);_.hidden===ie&&(_.hidden=!ie);let fe=!1;if(me)F.style.visibility="hidden",se(M,m),fe=!0;else{let Z=Q?0:G,le=cn(u,L,p,Z,Q?0:N);if(le.rack&&i.native.shelf(le.w,le.h,le.top,le.rack,1-oe(ee/(Ke*Ot))),ce){let ve=Be((ee-Ke)/(1-Ke));fe=D.paint(J,j,ne,Q,V,te,ve,Ro(le),re,se)||re>0,d.classList.contains("ready")||d.classList.add("ready")}else Ao(le,le.top,ee),y.draw(le,Z),v&&!ee&&!Q&&K(),F.style.visibility==="visible"&&(F.style.visibility="hidden"),fe=!ee}I=!1,w=v&&fe&&!Q?H:0,w&&O()}function O(){if(!z||!v&&!I||document.hidden){cancelAnimationFrame(q),q=w=0;return}q||(q=requestAnimationFrame($))}async function l(H){try{let Q=await a;if(y!==H)return;D=vn({gl:H.gl,wasm:Q,section:d,tones:i.tones,link:eo}),S.hidden=!0,u&&D.resize(u,L,C),O()}catch(Q){if(y!==H)return;console.warn("SalamPlayer daily",Q),S.hidden=!1}}async function P(){if(!y||!A||c||R)return;let H=R=y;try{let[Q,j]=await Promise.all([a,yn()]);if(y!==H)return;c=An({gl:H.gl,wasm:Q,stars:j,section:f,link:eo}),u&&c.resize(u,L),h.hidden=!0,O()}catch(Q){if(y!==H)return;console.warn("SalamPlayer sky",Q),h.hidden=!1}finally{R===H&&(R=null)}}new IntersectionObserver(([H])=>{A=H.isIntersecting,A&&P()},{rootMargin:Math.ceil(innerHeight*2.35)+"px 0px"}).observe(f);async function g(){let H=tn(o,i);if(y=H,await H.upload(i.images,()=>v),y!==H||(z=I=Y=!0,n.hidden=!0,O(),l(H),P(),!i.upgrade))return;let Q=await i.upgrade;!Q||y!==H||Q===i.images||(await H.upload(Q,()=>v),y===H&&(i.images=Q,i.upgrade=null,I=!0,O()))}function W(){Y=!0,O()}new ResizeObserver(W).observe(o),new IntersectionObserver(([H])=>{v=H.isIntersecting,k=!0,O()}).observe(x),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{k=!0,v&&O()},{passive:!0}),addEventListener("resize",W),x.addEventListener("pointermove",H=>{H.pointerType==="touch"||!v||s.matches||U<Ke||X>=.47&&!T||(V.x=H.clientX/u-.5,V.y=H.clientY/L-.5,O())},{passive:!0}),x.addEventListener("pointerleave",()=>{V.x=V.y=0}),document.fonts.ready.then(W),document.addEventListener("visibilitychange",O),addEventListener("pageshow",W),s.addEventListener("change",O),o.addEventListener("webglcontextlost",H=>{H.preventDefault(),z=!1,y?.dispose(),y=D=c=R=null,O()}),o.addEventListener("webglcontextrestored",()=>{g().catch(H=>{console.warn("SalamPlayer interface",H),n.hidden=!1})}),await g()}export{wi as mount};

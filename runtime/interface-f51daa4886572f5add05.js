function me(e,t){if(e instanceof URL&&e.origin===location.origin){let a=e.pathname.split("/").pop();if(a.endsWith(".wasm")||a==="stars.bin")return window.salamRuntime.open(a)}return globalThis.fetch(e,t)}var St=[0,.0041,.8,.82,.86,.9,.98,.982,.985,.987,.992,.996,.999,1],Ke=[0,.18,.46,.72,.88,.97,1],oo=` vec2 world=a_rect.xy+a_uv*a_rect.zw;
 vec2 angles=(world+u_pan)*u_zoom/u_radius;
 vec2 cs=cos(angles),sn=sin(angles);
 float depth=u_radius.x*(cs.x-1.0)+u_radius.y*(cs.y-1.0);
 float cameraW=(1500.0-depth)/1500.0;
 vec2 curved=u_center+u_radius*sn/cameraW;
`,no=` v_normal=normalize(mix(vec3(sn,cs.x*cs.y),vec3(0.,0.,1.),clamp(lift,0.,1.)));
 v_shade=.94+.06*max(0.0,dot(v_normal,vec3(-.1732,-.2117,.9622)));
`,ao=` if(v_material.a>0.0&&u_mode>.01&&d> -2.5){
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
`,ro=".054*sin(2.44*v)+.047*cos(v*3.57)+.017*sin(10.8*v)+.006*sin(26.4*v)",Le={COLS:32,LANES:3,RELEASE_GAP:.45,LIFE:5.5,seed:655894552};var Ft=[["群星见我","塞壬唱片-MSR"],["度关山","塞壬唱片-MSR"],["海愿","塞壬唱片-MSR"],["雪境歧路","塞壬唱片-MSR"],["月明人间","塞壬唱片-MSR"],["夏日远去之后","塞壬唱片-MSR"],["起墨","塞壬唱片-MSR"],["永恒之春","塞壬唱片-MSR"],["还有明天","塞壬唱片-MSR"],["骑士之日","塞壬唱片-MSR"],["Tell Your World","livetune / 初音ミク"],["Encounter","Orangestar / 初音ミク"],["スターナイトスノウ","n-buna × Orangestar / 初音ミク"],["あの夢をなぞって","Ayase / 初音ミク"],["蜘蛛糸モノポリー","sasakure.UK / 初音ミク"],["ピチカートドロップス","とあ / 初音ミク"],["DOGMA","wotaku / 初音ミク"],["GETCHA!","Giga & KIRA / 初音ミク / GUMI"],["ハロ/ハワユ","ナノウ / 初音ミク"],["愛して愛して愛して","きくお / 初音ミク"]];var Dt=[["阿岳正传","张震岳"],["All For Love","Tungevaag & Raaban"],["Are You Still There","Hoang"],["Chill out Zone","Monma"],["Chronikle","NOMA"],["CONNECT","洛天依"],["Curses from past times","ProleteR"],["大宅门 音乐专辑","赵季平"],["弹奏、描绘就仅仅如此","Sansssss"],["Die For You","VALORANT / Grabbitz"],["Easton Corbin","Easton Corbin"],["复刻回忆","Pianoboy高至豪"],["原恒星","WOVOP / 薛钦 / 洛天依"]],xe=Dt.concat(Ft),En=Dt.length;function Lt(e){for(let t=e.length-1;t>0;t--){let a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Cn(){let e=Lt(Dt.map((n,i)=>i)),t=[],a=[];Ft.forEach(([,n],i)=>(n==="塞壬唱片-MSR"?t:a).push(En+i)),Lt(t),Lt(a);let o=[];for(let n=0;n<t.length;n++)o.push(t[n],a[n],e.pop()),n%3===2&&e.length&&o.push(e.pop());return o.concat(e)}var It=Cn(),io=It.indexOf(12),Ze=It.slice(io).concat(It.slice(0,io)),_n=[6,4,3,1,2,5,0,7];function Qe(e,t){let a=(e<8?_n[e]:e)%t.length;return t[a]}var xt=Ze.map((e,t)=>{let a=Ze.map((r,c)=>Ze[(7*t+c)%Ze.length]),o=a.slice(2,5),n=new Set(o.map(r=>xe[r][1]));for(let r of[a[1],a[0],...a.slice(5)]){let c=xe[r][1];if(!n.has(c)&&(n.add(c),o.length===3?o.unshift(r):o.push(r),o.length===9))break}let i=Array.from({length:17},(r,c)=>a[(c+Ze.length-3)%Ze.length]);return{songs:a,index:o,slots:i}}),Be=e=>Math.max(0,Math.min(1,e)),ae=(e,t,a)=>e+(t-e)*a;function oe(e){return e=Be(e),e*e*(3-2*e)}var at=new Float64Array(St.length);function Ie(e,t,a,o=St){let n=(e-t)/a;if(n<=0)return 0;if(n>=1)return 1;at.set(o);for(let i=o.length-1;i>0;i--)for(let r=0;r<i;r++)at[r]+=(at[r+1]-at[r])*n;return at[0]}function $e(e){return e=Be(e),Ie(e*(1-(1-e)**6)+(1-e)*e**6,0,1)}var yt=20.87,bt=yt+1.56,Pt=bt+.98,Pe=Pt+1.02,Je=Pe+4.46,Ut=1.095,co=bt+.04;function so(e,t,a,o,n){let i=Math.floor(a/Je),r=a-i*Je,c=e<t*1.02,{songs:E,index:m,slots:f}=xt[i%xt.length],x=xt[(i+1)%xt.length].songs,T=Ie(r,.54,.78),v=Ie(r,2.28,.72),l=Ie(r,3.8,.92),z=Ie(r,7.96,.74),p=1+Ie(r,5.19,.72,Ke)+Ie(r,6.53,.72,Ke),X=Math.min(2,Math.floor(p)-1),y=m[X+1],F=m[X+2],I=r>=bt,P=oe((r-7.94)/.94)*(1-oe((r-bt-.06)/.92)),_=null;if(P>0){let ie=r<9.93?7:r<10.98?8:r<12.12?9:10,ue=ie===7?-1:r-[9.93,10.98,12.12][ie-8],K=r>=yt,se=I?-1:r-(K?yt:13.35);_={amount:P,slots:f,target:ie,age:ue,turn:se,closing:K}}let W=+(_?.turn>=0),b=15.52,U=18.02,k=Ie(r,b,1.22,Ke),L=oe((r-b)/2.87),w=$e((r-U)/1.35),H=r-b-.37,g=r-U-.22,d=H<0?"hills":g<0?"paper":"panels",R=oe((r-14.03)/.45)*oe(Math.abs(H)/.36)*oe(Math.abs(g)/.34),h=oe((r-yt+.46)/.43),M=Ie(r,Pe,.86),C=I?6:v>0?3:6,S=I?6:v>0?4:3,Y=I?0:v>0?v:T,J=I?6:4,q=I?1-M:l,N=I?1-Ie(r,Pe,.81,Ke):Ie(r,3.8,.68,Ke),A=p-Math.round(p),Q=Math.min(c?e*.52:e*.352,t*(c?.335:.65))*(1-.063*oe(2*Math.abs(A))),s=e*(c?.671:.728),u=t*(c?.315:.492),O=s-Q*.5,D=u-Q*.5-t*.016*Math.sin(2*Math.PI*p),B=Be((r-Pt)/(Pe-Pt)),re=I&&r<Pe?ae(oe(B),1-$e(1-B),.66):0,V=Math.min(t*.68,e*.82),Z=V*(Ut*Math.max(e,t)/V)**re,j=I?[.5*(e-Z),.5*(t-Z),Z,Z]:[O,D,Q,Q],$=[0,-n,e,t+n],ne=I?Z*.055*(1-re):Q*.046,te=(I?r-Je:r)*Math.PI/8,ce=-.144-.052*Math.sin(te+.32)+.044*o,fe=t/Math.min(590,Math.max(382,360*t/e)),de=(Math.cos(te*2)*.043+Math.sin(te)*.024)*e,ee=t*(.037*Math.sin(te*2+.46)+.12*o);return{w:e,h:t,top:n,sequence:E,period:Je,scale:fe,t:r,portrait:c,from:C,to:S,progress:Y,roll:ce,driftX:de,driftY:ee,lead:J,focus:y,next:F,pos:p,frame:j,window:$,corner:ne,retreat:N,lift:q,home:I,artists:m,vista:x[0],tracks:I?x:E,typeIn:l,sky:W,rack:_,reveal:R,leave:h,unfold:k,drift:L,panels:w,titlePose:d,cut:oe((p-1-X-.03)/.94),map:l<1||I&&!_,index:l>0&&z<1,landscapeX:2.3+(r-13.35)*.85,parallax:o*.065*t}}var lo={next:[500,[["M 78.48 56.73 C 101.20 53.34 122.66 64.58 141.92 75.24 C 209.66 114.88 277.61 154.14 345.76 193.07 C 358.97 200.76 371.87 209.46 382.13 220.91 C 388.69 228.44 394.56 237.52 394.54 247.85 C 395.70 191.89 394.51 135.86 395.14 79.88 C 396.11 66.53 408.68 55.44 422.03 56.01 C 435.76 55.97 448.11 68.20 447.97 81.97 C 448.04 193.65 447.98 305.33 448.00 417.00 C 448.49 429.42 438.99 441.17 426.82 443.47 C 415.32 446.03 402.73 439.78 397.71 429.16 C 393.62 421.41 395.38 412.39 395.00 404.00 C 394.67 353.41 395.66 302.77 394.49 252.20 C 394.63 262.28 388.82 271.12 382.58 278.54 C 371.51 291.13 357.25 300.33 342.83 308.63 C 275.62 346.94 208.68 385.72 141.89 424.76 C 127.50 432.98 112.29 440.50 95.79 443.27 C 85.19 444.95 73.47 443.95 64.64 437.31 C 54.20 429.45 48.95 416.65 46.37 404.21 C 41.97 384.79 43.14 364.75 43.09 344.99 C 43.44 275.00 43.38 205.00 43.00 135.01 C 42.92 117.75 43.87 100.11 49.84 83.76 C 54.24 70.86 64.50 59.02 78.48 56.73 Z",!0,0]]],previous_icon:[500,[["M 63.43 56.70 C 78.35 52.68 94.83 64.48 95.85 79.88 C 96.53 135.88 95.23 191.94 96.51 247.91 C 96.35 238.57 101.29 230.14 106.98 223.10 C 118.88 208.90 134.80 198.93 150.76 189.89 C 216.24 152.52 281.52 114.78 346.58 76.67 C 361.57 68.00 377.31 59.93 394.50 56.83 C 405.11 55.01 416.83 55.86 425.83 62.29 C 435.91 69.44 441.15 81.36 444.01 93.02 C 449.03 112.95 447.90 133.65 447.92 154.00 C 447.55 224.66 447.63 295.33 448.01 365.99 C 448.00 383.60 446.95 401.70 440.38 418.24 C 435.42 431.44 423.73 442.80 409.14 443.73 C 386.48 445.31 365.57 434.09 346.46 423.27 C 287.76 388.85 228.86 354.77 169.79 320.98 C 148.56 308.53 125.60 297.66 108.87 279.07 C 102.61 271.75 96.79 263.10 96.49 253.14 C 95.26 308.76 96.51 364.48 95.86 420.13 C 94.90 432.35 84.33 442.88 72.13 443.87 C 57.33 445.79 42.84 432.95 43.03 418.03 C 42.97 306.36 43.02 194.68 43.00 83.00 C 42.53 70.85 51.59 59.32 63.43 56.70 Z",!0,0]]],play:[500,[["M 114.45 52.62 C 137.23 51.22 160.16 52.37 183.01 52.01 C 200.04 51.51 215.46 66.96 214.98 83.99 C 215.01 194.99 215.03 306.00 214.97 417.01 C 215.47 433.62 200.68 448.96 184.03 448.95 C 162.68 449.05 141.33 449.01 119.98 448.97 C 103.35 448.92 88.50 433.64 89.01 417.01 C 88.99 306.01 89.00 195.00 89.01 84.00 C 88.62 69.24 100.13 55.53 114.45 52.62 Z",!0,0],["M 315.46 52.62 C 338.23 51.22 361.16 52.37 384.00 52.01 C 401.04 51.50 416.39 66.92 415.97 83.94 C 416.02 194.97 416.02 305.99 415.97 417.01 C 416.53 433.62 401.64 448.96 385.03 448.95 C 363.68 449.05 342.33 449.01 320.98 448.96 C 304.35 448.86 289.50 433.66 290.01 417.00 C 289.99 306.00 290.00 195.00 290.01 84.00 C 289.61 69.24 301.13 55.53 315.46 52.62 Z",!0,0]]],micro_off:[512,[["M401.98,0L411.75,0C438.35,1.3 464.37,12.81 482.72,32.19C500.34,50.25 510.59,74.89 512,100.01L512,109.68C510.63,136.55 498.92,162.81 479.2,181.21C458,201.54 427.96,212.01 398.71,209.58C334.55,263.11 270.44,316.71 206.32,370.3C201.31,374.38 196.56,378.92 190.73,381.86C178.46,388.38 163.23,388.47 150.72,382.52C145.87,387.38 140.94,392.19 136.16,397.14C131.64,401.88 131.28,409.62 134.81,415.04C137.49,419.58 142.76,422.19 147.98,422C173.99,422.04 200.01,421.94 226.02,422.04C242.87,422.15 258.91,432.84 265.84,448.14C271.59,460.37 271.33,475.21 265.17,487.24C258,501.75 242.58,511.55 226.42,512L0,512L0,482C73.01,482 146.01,481.99 219.02,482.01C223.4,481.98 228.11,482.46 232.07,480.17C238.95,476.68 242.09,467.46 238.52,460.56C236.16,455.45 230.71,452 225.09,452.02C199.39,451.97 173.69,452.02 148,451.99C141.72,451.99 135.42,450.9 129.64,448.41C118.6,443.86 109.83,434.47 105.54,423.38C100.96,412.01 101.26,398.72 106.69,387.69C111.75,376.94 121.64,369.83 129.49,361.27C122.11,346.13 124.19,326.97 134.89,313.91C190.68,247.01 246.64,180.23 302.42,113.31C299.9,83.33 310.99,52.52 332.29,31.24C350.5,12.5 375.96,1.46 401.98,0M365.7,42.39C400.34,77.03 434.96,111.69 469.64,146.3C479.11,131.82 483.45,114.07 481.52,96.85C479.76,79.78 471.83,63.46 459.58,51.45C447.65,39.72 431.7,32.14 415.04,30.46C397.86,28.54 380.13,32.89 365.7,42.39M344.46,63.62C334.95,78.06 330.62,95.81 332.53,113C334.61,133.4 345.57,152.74 362.07,164.93C376.52,175.85 395.07,181.16 413.11,179.63C425.65,178.68 437.86,174.41 448.38,167.54C413.76,132.88 379.12,98.24 344.46,63.62M158.92,331.91C155.18,336.15 154.15,342.5 156.41,347.69C158.74,353.43 164.95,357.23 171.13,356.73C174.92,356.59 178.37,354.69 181.15,352.22C241.75,301.57 302.38,250.97 362.96,200.29C340.56,189.92 322.03,171.47 311.71,149.04C260.78,210 209.84,270.95 158.92,331.91Z",!0,0]]],subtitle_off:[512,[["M162.45,27.89C173.93,26.87 185.47,26.64 196.99,26.66C229.31,26.67 261.64,26.67 293.96,26.67C314,26.73 334.1,26.2 354.07,28.3C374.98,30.48 395.92,34.95 414.96,44.11C430.51,51.49 444.47,62.35 454.98,76.03C471.39,97.2 479.21,123.67 482.72,149.88C486.46,177.09 485.05,204.6 485.33,231.97C485.33,260.97 485.34,289.98 485.33,318.98C485.29,342.31 483.56,365.83 477.54,388.44C472.77,406.37 465.04,423.75 453.21,438.17C444.04,449.47 432.43,458.71 419.61,465.55C404.14,473.74 387.14,478.68 369.94,481.54C349.49,485.09 328.66,485.46 307.96,485.33C275.3,485.33 242.65,485.33 209.99,485.33C185.54,485.52 160.9,485.34 136.83,480.56C118.59,477.06 100.6,471.07 84.83,461.11C72.97,453.67 62.55,443.94 54.46,432.51C44.35,418.39 37.77,402.02 33.61,385.23C28.27,363.59 26.69,341.21 26.67,318.98C26.66,276.98 26.66,234.99 26.67,193C26.68,171.05 28.23,148.97 33.41,127.58C37.56,110.46 44.21,93.76 54.51,79.38C64.44,65.42 77.83,54.02 93.03,46.16C114.44,34.92 138.54,30.04 162.45,27.89M163.57,59.83C139.87,62 115.25,67.15 95.95,81.91C80.32,93.74 70.46,111.69 65.49,130.39C59.95,150.75 58.7,172 58.67,193.02C58.66,226.67 58.67,260.32 58.67,293.97C58.77,314.95 58.05,336.02 60.72,356.88C62.94,374.49 67.17,392.24 76.25,407.67C85.21,423.2 99.79,435.08 116.37,441.7C140.6,451.52 167.16,453.21 193.02,453.33C235.34,453.33 277.66,453.34 319.99,453.33C341.21,453.22 362.7,451.9 383.21,446.06C399.47,441.42 415.13,433.24 426.43,420.44C439.27,406.14 445.96,387.46 449.42,368.83C454.23,343.52 453.23,317.65 453.33,292.03C453.33,265.36 453.33,238.69 453.33,212.02C453.43,185.28 453.78,158.1 446.94,132.03C443.2,117.75 437.09,103.83 427.36,92.6C416.51,79.88 401.41,71.44 385.56,66.64C364.36,60.18 342.01,58.77 319.97,58.67C277.98,58.66 236,58.67 194.01,58.66C183.86,58.66 173.69,58.93 163.57,59.83Z",!0,0],["M137.26,268.25C155.15,267.97 173.06,268.22 190.95,268.13C194.37,268.19 197.83,267.88 201.2,268.55C208.59,270.12 214.27,277.49 213.72,285.06C213.37,293.07 206.15,300.12 198.09,300.11C179.05,300.18 160.01,300.09 140.97,300.15C131.67,301.37 122.31,293.47 122.68,283.95C122.65,276.04 129.39,268.81 137.26,268.25Z",!0,0],["M253.26,268.32C288.51,267.88 323.79,268.26 359.05,268.13C364.26,268.21 369.48,267.98 374.68,268.24C382.97,268.77 389.89,276.72 389.3,285C388.98,293.26 381.36,300.43 373.07,300.13C334.05,300.14 295.02,300.12 256,300.14C247.6,300.6 239.69,293.42 239.39,285.01C238.79,276.97 245.3,269.26 253.26,268.32Z",!0,0],["M136.42,348.56C182.95,348.18 229.51,348.52 276.06,348.39C284.32,347.9 292.03,354.84 292.62,363.05C293.29,369.75 289.12,376.51 282.94,379.1C279.5,380.63 275.65,380.39 271.98,380.41C227.66,380.37 183.34,380.43 139.02,380.38C131.37,380.59 124.12,374.6 122.91,367.04C121.2,358.52 127.87,349.61 136.42,348.56Z",!0,0],["M332.36,348.48C346.23,348.31 360.12,348.41 374,348.43C382.48,348.55 389.78,356.55 389.31,364.98C389.1,373.39 381.38,380.68 372.97,380.38C359.97,380.41 346.98,380.43 333.98,380.37C327.45,380.43 321.2,376.04 318.89,369.96C314.94,360.61 322.34,349.12 332.36,348.48Z",!0,0]]],ic_rail_cube:[512,[["M256,66L430,162L430,350L256,446L82,350L82,162Z",!1,34],["M82,162L256,258L430,162M256,258L256,446",!1,34]]],dots:[512,[["M249.42,48.48C260.04,47 271.12,49.17 280.34,54.67C292.1,61.55 300.66,73.66 303.12,87.07C305.63,100.03 302.46,113.97 294.53,124.52C286.83,135.02 274.68,142.16 261.73,143.61C248.99,145.21 235.7,141.36 225.79,133.21C215.5,124.94 208.9,112.27 208.14,99.08C207.33,87.39 211.04,75.46 218.36,66.3C225.93,56.68 237.27,50.12 249.42,48.48Z",!0,0],["M249.47,208.48C260.08,207.01 271.16,209.19 280.37,214.68C292.12,221.57 300.66,233.67 303.12,247.08C305.63,260.04 302.46,273.98 294.52,284.53C286.82,295.01 274.71,302.15 261.78,303.61C249.72,305.12 237.15,301.79 227.43,294.49C217.87,287.43 211.07,276.71 208.89,265.01C206.59,253.2 208.95,240.54 215.45,230.4C222.86,218.59 235.63,210.31 249.47,208.48Z",!0,0],["M249.41,368.49C260,367 271.06,369.16 280.27,374.62C292.04,381.49 300.63,393.59 303.11,407.01C305.65,419.99 302.47,433.97 294.51,444.55C286.82,455.01 274.72,462.14 261.8,463.6C250,465.09 237.7,461.94 228.07,454.95C218.19,447.91 211.14,437.01 208.9,425.08C206.59,413.25 208.94,400.57 215.44,390.41C222.85,378.62 235.58,370.33 249.41,368.49Z",!0,0]]],like:[512,[["M230.88,27.81C235.03,17.5 245.94,10.45 257.06,11.06C267.5,11.31 277.25,18.22 281.18,27.85C300.63,73.32 320.01,118.81 339.47,164.27C388.83,168.74 438.19,173.14 487.54,177.75C500.67,178.8 511.57,190.55 512,203.67L512,205.45C511.73,213.05 508.3,220.49 502.53,225.49C465.36,258.09 428.2,290.69 391.01,323.27C401.84,371.02 412.67,418.78 423.54,466.53C425.68,474.38 424.47,483.19 419.73,489.89C412.26,501.29 395.69,505.03 383.99,498.06C341.29,472.64 298.7,447.03 256.02,421.59C213.79,446.84 171.57,472.1 129.32,497.32C122.38,501.68 113.5,502.9 105.73,500.15C95.81,496.84 88.39,487.32 87.54,476.91C86.91,471.63 88.52,466.48 89.64,461.38C100.08,415.33 110.57,369.29 120.99,323.24C83.65,290.5 46.31,257.77 8.98,225.02C3.89,220.48 0.91,213.99 0,207.3L0,203.27C0.67,190.3 11.51,178.82 24.51,177.75C73.85,173.24 123.21,168.84 172.54,164.27C192.04,118.8 211.39,73.27 230.88,27.81Z",!0,0]]],unlike:[512,[["M231.16,27.14C235.62,16.88 246.87,10.08 258.04,11.11C268.11,11.72 277.33,18.53 281.15,27.83C300.64,73.29 319.98,118.82 339.5,164.27C388.03,168.63 436.57,173.04 485.1,177.49C490.35,177.84 495.63,179.21 499.98,182.27C507.03,186.96 511.47,195.04 512,203.45L512,205.63C511.69,213.17 508.25,220.5 502.55,225.46C465.38,258.07 428.17,290.65 391.01,323.27C401.95,371.54 412.93,419.8 423.87,468.07C425.64,475.72 424.02,484.13 419.32,490.45C411.69,501.43 395.5,504.85 384.03,498.03C341.32,472.62 298.72,447.02 256.02,421.59C213.81,446.83 171.6,472.08 129.37,497.29C122.83,501.37 114.58,502.81 107.14,500.58C96.92,497.78 88.95,488.47 87.68,477.96C86.94,473.28 87.93,468.58 89.05,464.05C99.71,417.12 110.38,370.19 121.01,323.25C83.83,290.61 46.6,258.03 9.43,225.37C4.23,220.95 1.17,214.54 0,207.89L0,202.83C0.8,193.35 6.7,184.42 15.35,180.36C21.11,177.4 27.74,177.51 34.02,176.87C80.19,172.67 126.35,168.53 172.51,164.27C192.11,118.58 211.57,72.83 231.16,27.14M255.67,51.15C237.46,93.76 219.26,136.39 201.03,179C197.29,188.35 188.1,195.17 178.04,195.89C131.64,200.17 85.24,204.39 38.83,208.55C73.81,239.43 109.01,270.08 144.04,300.92C151.71,307.47 155.19,318.38 152.69,328.17C142.41,373.62 132.04,419.05 121.8,464.52C162.04,440.54 202.21,416.42 242.45,392.44C251.34,387.15 263,387.83 271.53,393.54C311.09,417.22 350.65,440.87 390.22,464.52C380.3,420.81 370.38,377.11 360.46,333.4C358.59,326.48 357.39,318.95 360.22,312.1C362.6,304.86 368.85,300.16 374.35,295.35C407.3,266.43 440.28,237.57 473.2,208.62C426.79,204.29 380.35,200.2 333.92,195.93C325.69,195.23 317.85,190.65 313.38,183.67C310.48,178.95 308.75,173.63 306.46,168.6C289.76,129.48 273.06,90.35 256.36,51.23C256.19,51.21 255.84,51.17 255.67,51.15Z",!0,0]]],ic_play_queue:[512,[["M76,118L76,190L138,154Z",!0,26],["M214,154H446M66,274H446M66,394H446",!1,36]]],ic_playback_sequential:[24,[["M17,2l4,4l-4,4M3,11v-1a4,4 0,0 1,4 -4h14M7,22l-4,-4l4,-4M21,13v1a4,4 0,0 1,-4 4H3",!1,2]]],ic_library_more:[24,[["M12,4.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5ZM12,10.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5ZM12,16.25a1.75,1.75 0,1 1,0 3.5a1.75,1.75 0,1 1,0 -3.5Z",!0,0]]],ic_settings_search:[24,[["M11,4a7,7 0,1 0,0 14a7,7 0,1 0,0 -14z",!1,2.2],["M16.2,16.2L20.5,20.5",!1,2.2]]],ic_settings_back:[24,[["M15,18l-6,-6l6,-6",!1,2]]]},Me={local:"本地",remote:"WebDAV",online:"在线",home:"首页",artist:"艺人",album:"专辑",songs:"歌曲",folders:"文件夹",explore:"探索",lists:"歌单",recent:"我的专辑",play:"播放",open:"打开专辑",detail:"打开",followed:"关注的艺术家",saved:"收藏的专辑和歌单",charts:"排行榜",all:"查看全部",history:"最近播放"},rt=[11820630,5541798,12227164,9596066,4816761,12157307,6846371,7376741];function fo(e,t,a,o,n){let i=e/2,r=n?e*.627:o,c=e-r-o,E=n?e*.312:i,m=a+(n?10:52),f=t-m-(n?12:84),x=m+f/2,T=Math.max(26,Math.min(E*.91,f*.49)),v=Math.min(E*.747,T*1.06),l=f*.38;return{center:E,top:m,area:f,y:x,size:T,span:v,rise:l}}function uo(e,t,a,o,n){let i=e/2,r=n?e*.31:i,c=a+(n?9:51),E=t-c-(n?9:50),m=c+E*.5,f=Math.min(n?e*.49:e-o*2,E*1.08),x=Math.min(E*.35,f*.447),T=Math.min(x*.915,E*.316);return{x:r,top:c,area:E,y:m,width:f,hh:x,pitch:T}}function mo(e,t,a,o,n){let i=t-a,r=e/2,c=a+i*(n?.415:.314),E=n?e*.304:r,m=n?e*.625:o,f=e-m-o,x=n?e*.611:e,T=Math.min(i*.366,x*.464);return{y:c,center:E,left:m,aw:f,size:T}}function po(e,t,a,o,n){let i=t-a,r=i*.65,c=a+i*.391,E=n?3:2,m=Math.min(e*.564,r*1.15),f=(e-m-o*.56)/(2*E);return{height:r,cy:c,slots:E,main:m,small:f}}var gt=(e,t,a)=>Math.min(a,Math.max(t,e)),wt=e=>e*e*(3-2*e),ho=480,vo=380,Ct=320,xo=330,yo=ho+vo+Ct+xo;function Et(e,t,a,o,n){let i=1-n;return e*i*i*i+3*t*i*i*n+3*a*i*n*n+o*n*n*n}function bo(e,t,a=-.62,o=-1.2){let n=a*t,i=o*t,r,c,E,m,f,x,T=1,v=1,l=ho+vo;if(e<l){let z=e/l,p=1-Math.pow(1-z,3.2);r=Et(0,0,n*.55,n,p),c=Et(0,i*.85,i*1.04,i,p),E=.26*p,f=wt(gt(z*2.2,0,1)),x=wt(gt((z-.42)/.3,0,1))}else if(e<l+Ct){let z=(e-l)/Ct,p=z*z;r=Et(n,n,0,0,p),c=Et(i,i*.55,i*.4,0,p),E=.26*(1-p),f=1-.65*z,x=1-wt(gt(z/.45,0,1))}else{let z=(e-l-Ct)/xo;r=0,c=i*.1*(Math.abs(Math.sin(Math.PI*2*z))*Math.exp(-3.2*z))*(1-z),E=0,f=.35*(1-wt(z)),x=0;let p=Math.exp(-7*z)*Math.cos(Math.PI*3*z)*(1-z);T=1+.12*p,v=1-.12*p}return m=n==0?0:-12*gt(r/n,0,1)*Math.sign(-n),{x:r,y:c,grow:E,glow:f,squashX:T,squashY:v,tilt:m,label:x}}var je=.38,Bt=.56;function go(e){return e.rack?e.rack.id:!e.home&&e.lift===1?e.cut>.5?e.next:e.focus:Qe(e.lift?e.lead:e.progress>.5?e.to:e.from,e.tracks)}function Xe(e,t){let a=Math.min(e*.56,t*.45);return{x:e*.5,y:t*.505,side:a}}function wo(e,t,a){if(a<=0)return;let o=Math.min(1,a/je),n=1-(1-o)**2.35,{x:i,y:r,side:c}=Xe(e.w,e.h+t),E=[i-c*.5,r-c*.5-t,c,c];if(e.lift||(e.lead=e.progress>.5?e.to:e.from),e.frame=e.frame.map((m,f)=>ae(m,E[f],n)),e.corner=ae(e.corner,c*.105,n),e.retreat=ae(e.retreat,1,oe(o*1.38)),e.lift=ae(e.lift,1,n),e.leave=ae(e.leave,1,oe(o*1.78)),e.collect=oe(o),e.rack){let m=e.rack.turn>=0?Bt:0;e.rack.amount*=1-oe((o-m)/(1-m)),e.rack.turn>=0&&(e.leave=ae(e.leave,1,oe(o*4)))}else!e.home&&e.typeIn===1&&(e.cut=ae(e.cut,e.cut>.5?1:0,oe(o*1.95)))}function Mn(){let a=document.createElement("canvas");a.width=2048,a.height=2048;let o=a.getContext("2d",{willReadFrequently:!0}),n=new Map,i=0,r=0,c=0;function E(v,l,z,p){let X=Math.ceil(l+8),y=Math.ceil(z+8);if(i+X>2048&&(i=0,r+=c,c=0),r+y>2048)throw Error("Immersive text atlas");n.set(v,{u:(i+4)/2048,v:r+4,w:l/2048,h:z,aspect:l/z,em:z/p}),o.setTransform(1,0,0,1,i+4,r+4),i+=X,c=Math.max(c,y)}for(let[v,[l,z]]of Object.entries(lo)){E(v,96,96,96),o.scale(96/l,96/l),o.lineJoin=o.lineCap="round";for(let[p,X,y]of z){let F=new Path2D(p);X&&o.fill(F,"evenodd"),y&&(o.lineWidth=y,o.stroke(F))}}function m(v,l){let z=(l?"b:":"r:")+v;if(n.has(z))return;let p=l?44:32;o.font=(l?"690 ":"480 ")+p+'px Inter, "PingFang SC", "Microsoft YaHei", sans-serif',o.textBaseline="middle";let X=Math.ceil(o.measureText(v).width)+6;E(z,X,p+20,p),o.fillText(v,3,(p+20)/2)}xe.forEach(([v,l])=>{m(v,!0),m(v,!1),m(l,!0),m(l,!1)});for(let v of Object.values(Me))m(v,!0),m(v,!1);for(let v of"0123456789:")m(v,!1);let f=Math.ceil((r+c)/4)*4;for(let v of n.values())v.v/=f,v.h/=f;let x=o.getImageData(0,0,2048,f).data,T=new Uint8Array(2048*f);for(let v=0;v<T.length;v++)T[v]=x[4*v+3];return{width:2048,height:f,mask:T,cells:n}}var Rn=`#version 300 es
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
}`,An=`#version 300 es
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
}`;function Eo({gl:e,program:t,texture:a,buffer:o,attribute:n}){let i=t([Rn,An]),r=i(1,1),{width:c,height:E,mask:m,cells:f}=Mn();a(10,e.TEXTURE_2D,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.R8,c,E,0,e.RED,e.UNSIGNED_BYTE,m),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),e.uniform1i(r.covers,0),e.uniform1i(r.atlas,10);let x=new Float32Array(20*256),T=o(x,e.DYNAMIC_DRAW);for(let P=0;P<5;P++)n(P,4,20,4*P,!0);let v=0;function l(P,_,W,b,U,k,L,w=1,H=0,g=0,d,R=0,h=0,M=0){if(w<.002||b<=0||U<=0)return;let C=20*v++;x[C]=_,x[C+1]=W,x[C+2]=b,x[C+3]=U,x[C+4]=(L>>16&255)/255,x[C+5]=(L>>8&255)/255,x[C+6]=(L&255)/255,x[C+7]=w,d&&(x[C+8]=d.u,x[C+9]=d.v,x[C+10]=d.w,x[C+11]=d.h),x[C+12]=P,x[C+13]=k,x[C+14]=H,x[C+15]=g,x[C+16]=R,x[C+17]=h,x[C+18]=M}function z(P,_){v&&(i(P,_),e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferSubData(e.ARRAY_BUFFER,0,x,0,v*20),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,v),v=0)}function p(P,_,W,b,U,k,L=1,w=!0,H=!1,g=0,d=L){if(L<.002)return;let R=f.get((w?"b:":"r:")+P)||f.get("b:"+P);if(!R)return;let h=Math.min(U,R.aspect*R.em*b),M=E*R.h/R.em,C=(1-d)*Math.min(6,M*.17);l(1,H?_:_+h*.5,W,h,h/R.aspect,0,k,L,0,g,R,C,3*C/(R.w*c),3*C/(R.h*E))}function X(P,_,W,b,U,k=1,L=0){l(1,_,W,b,b,0,U,k,0,L,f.get(P))}function y(P,_,W,b,U,k,L=1,w=0){l(2,_,W,b,U,k,0,L,P,w)}function F(P,_,W,b,U,k,L=1){l(0,P,_,W,b,U,k,L)}function I(P,_,W,b,U,k){l(3,P,_,2*W,2*b,0,U,k)}return{submit:l,flush:z,text:p,icon:X,cover:y,box:F,wash:I}}var ze=[960,640],ke=[390,868],[Ne,Ye]=ke,Re=Ne/2,_t=fo(Ne,545,45,24,!1),Tn=uo(Ne,545,45,24,!1),kn=[Me.history,Me.charts,Me.followed,Me.saved],zn=[Me.local,Me.remote,Me.online],We=(e,t,a)=>oe((e-t)/a),et=(e,t,a)=>[16,8,0].reduce((o,n)=>o|Math.round(ae(e>>n&255,t>>n&255,a))<<n,0),Nt=e=>e?{paper:1581089,ink:16118507,sub:12634566}:{paper:15789284,ink:2304290,sub:5397333},it=592398,ct=16777215;function Co(e){let t=e.home?7:e.rack?e.rack.pose.meta[4]-3:e.typeIn?1+e.pos:e.from===6?e.progress:1+e.progress,a=Math.floor(t),o=Math.round(t),n=r=>e.sequence[(r+e.sequence.length)%e.sequence.length],i=oe(Math.abs(t-a-.5)/.46);return{cursor:t,at:a,focus:o,id:n,current:n(o),from:n(a),next:n(a+1),step:t-a,legibility:i}}function _o(e){let{submit:t,flush:a,text:o,icon:n,cover:i,box:r,wash:c}=Eo(e);function E(l,z,p,X,y){if(y<=0)return;let{ink:F,sub:I}=X,P=l>=600?32:24,_=2,W=z+44,b=P;zn.forEach((d,R)=>{let h=R===1?81:51,M=R===_;M&&r(b+h*.5,W,h,34,17,F,.1*y),o(d,b+h*.5,W,14,h-12,M?F:I,y,!0,!0),b+=h}),n("ic_settings_search",l-P-62,W,21,F,y),n("ic_library_more",l-P-20,W,21,F,y);let U=kn,k=[56,42,84,114],L=24;b=l-P-20-k.reduce((d,R)=>d+R,0)-L*3;let w=z+93,H=0,g=0;U.forEach((d,R)=>{let h=1-oe(Math.abs(R-p)),M=k[R],C=y*oe((b-P-4)/14),S=b+M/2;H+=S*h,g+=h*M,o(d,S,w,14,M+2,h>.5?F:I,C,h>.5,!0),b+=M+L}),r(H,w+18,g,3,1.5,F,y),n("ic_settings_back",P-1,w,15,F,y)}function m(l,z,p,X,y,F){for(let I=0;I<3;I++)r(l+I*p*.32,z,p*.16,p*(.18+F[I]*.81),p*.08,X,y)}function f(l,z,p,X,y){let{t:F}=l,{from:I,next:P,step:_,current:W}=z,b=e.dark(),U=b?16382194:1447705,k=b?14474460:5065032,L=b?"dark":"light";function w(fe){let de=p[fe][L];return[0,1,2].reduce((ee,ie)=>ee<<8|Math.round(255*de[9+ie]),0)}let H=et(w(I),w(P),_),g=et(b?1053719:16447476,H,b?.42:.32),d=l.camera.returning&&l.collect||0,R=y,h=(1-oe((1-y)/.4))*(1-oe(d*2.4)),M=oe((1-y)/.64)*418,C=et(et(Nt(b).paper,g,R),b?592396:16184818,d);r(Re,Ye*.5,Ne,Ye,0,C),c(60,Ye*.7,540,420,H,.26*y*(1-d));let{coverH:S,unfold:Y}=l.camera,J=Xe(Ne,Ye),q=ae(ae(169+_t.y,S/2,y),J.y,d),N=ae(ae(_t.size,Ne,y),J.side,d),A=ae(ae(_t.size,S,y),J.side,d),G=ae(12*(1-y),J.side*.105,d),Q=y<1;if(t(5,Re,q,N,A,G,C,1,Q?W:I,0,null,y*Y*(1-d),Q?0:_,P),h<=0)return;let s=h*z.legibility;o(xe[W][0],32,505,20,218,U,s),o(xe[W][1],32,529,15,225,k,s,!1);let u=(F-Pe-1.54)*1e3,O=u>=0&&u<yo?bo(u,70):null,D=u>=0||F<.54,B=514+M;r(299,B,32,32,16,b?ct:it,.45*h),r(340,B,32,32,16,b?ct:it,.45*h),n("dots",340,B,19,b?it:ct,h);let re=O?.glow||0,V=299+(O?.x||0),Z=B+(O?.y||0);c(V,Z,50,50,16760632,re*.34),n(D?"like":"unlike",V,Z,20*(1+(O?.grow||0)),et(b?it:ct,16764504,re),h,(O?.tilt||0)*Math.PI/180);let j=Math.floor((F>=13?F-13:F+l.period-13)+46),$=j/207,ne=326,te=572;r(Re,te,ne,8,4,U,.24*h),r(32+ne*$/2,te,ne*$,8,4,U,h);function ce(fe,de){for(let ee of fe)o(ee,de,te+23,13,ee===":"?6:10,k,s,!1,!0),de+=ee===":"?5:8}W===12&&(ce(Math.floor(j/60)+":"+("0"+j%60).slice(-2),36),ce("3:27",330));for(let[fe,de]of["previous_icon","play","next"].entries())n(de,104+fe*91,674+M,fe===1?53:38,U,h);for(let[fe,de]of["ic_playback_sequential","micro_off","ic_rail_cube","subtitle_off","ic_play_queue"].entries())n(de,66+fe*64.5,784+M,26,U,h);m(186,te+23,18,U,.82*h,X)}function x(l,z,p,X,y,F){let{ink:I,sub:P,paper:_}=p,{id:W,focus:b,cursor:U,current:k}=z,L=rt[k%rt.length];if(y===1&&r(Re,Ye/2,Ne,Ye,0,_),y=oe((y-.43)/.57),!y)return;c(Re,395,Ne*.85,380,L,.22*y),E(Ne,10,3,p,y),o(Me.saved,24,163,24,325,I,y),r(68+88*F,210,85,33,16.5,I,.13*y),o(Me.album,68,210,14,82,I,y,F<.5,!0),o(Me.lists,156,210,14,82,I,y,F>=.5,!0);let w=_t,H=169,g=Math.round(U),d=y*(1-F);if(d>0)for(let C=2;C>=0;C--)for(let S=-C;S<=C;S++)for(let Y=-C;Y<=C;Y++){if(Math.max(Math.abs(Y),Math.abs(S))!==C)continue;let J=g+Y-U,q=Math.max(Math.abs(J),Math.abs(S));if(q>=1.5)continue;let N=1-oe(q),A=Re+J*w.span,G=H+w.y+S*w.rise*(1-.155*oe(Math.abs(J))),Q=w.size*(.415+.585*N),s=(.84+.16*N)*(1-oe((q-1)*2));if(!Y&&!S){if(y<1||F>0)continue}else A=Re+(A-Re)*(1+(1-d)*1.7),G=H+w.y+(G-H-w.y)*(1+(1-d)*1.45),s*=d;c(A,G+Q*.36,Q*.76,Q*.37,329995,.26*s),i(W(g+Y+S*3),A,G,Q,Q,Math.min(12,Q*.09),s)}let R=y*(1-F)*z.legibility;o(xe[k][0],Re,652,22,260,I,R,!0,!0),o(xe[k][1],Re,679,13,266,P,R,!1,!0);let h=664+27*F;if(n("ic_settings_back",42,h,21,I,y),n("ic_settings_back",348,h,21,I,y,Math.PI),F>0){let{x:C,y:S,width:Y,hh:J,pitch:q}=Tn;for(let N of[-2,2,-1,1,0]){let A=N+b-U,G=Math.abs(A),Q=1-.073*G,s=W(b+N),u=(1-oe((G-1)/.56))*(N?F:1)*y;if(u<=0)continue;let O=-1.45*A*Math.PI/180,D=J*Q,B=Y*Q,re=H+S+A*q+(1-F)*(N*135+w.y-S),V=C-B/2;if(!N&&F<1){let $=ae(w.size,D,F),ne=$+(B-D)*F;t(4,Re,re,ne,$,14,rt[s%8],u,s,O)}else c(C,re+D*.41,B*.77,D*.47,it,.22*u),t(4,C,re,B,D,14,rt[s%8],u,s,O);let Z=D+B*.055,j=u*oe((F-.58)/.42);o(xe[s][0],V+Z,re-10,Math.min(23,B*.056),B-Z-12,ct,j,!0,!1,O),o(xe[s][1],V+Z,re+16,12,B-Z-12,16775924,j,!1,!1,O)}o(Me.all,Re,691,14,140,I,y*F,!0,!0)}let M=795;r(Re,M,348,65,30,I,.08*y),i(k,59,M,44,44,11,y),o(xe[k][0],93,M-9,15,144,I,y*z.legibility),o(xe[k][1],93,M+11,12.5,144,P,y*z.legibility,!1),m(249,M,15,I,y,X),n("play",296,M,27,I,y),n("ic_play_queue",337,M,24,I,y)}function T(l,z,p,X){let{t:y}=l,F=Nt(e.dark()),I=We(y,.16,.66)*(1-We(y,13.04,.75)),P=We(y,1.43,.68)*(1-We(y,12.52,.52));I<1&&f(l,z,p,X,1-I),I>0&&x(l,z,F,X,I,P),r(Re,Ye-12,116,4,2,F.ink,.78),a(Ne,Ye)}function v(l,z){let{t:p,w:X,pos:y,leave:F,reveal:I}=l,P=l.camera.captionTop,_=l.h+l.top-P,W=Nt(e.dark()),{ink:b,sub:U}=W,k=(1-(l.collect||0))*(1-oe((l.rack?.pose.meta[3]||0)*2)),L=X<_*1.02;if(l.index){let w=L?Math.min(_*.108,84):Math.min(_*.146,96),H=L?21:34,g=P+_*(L?.61:.47),d=L?39:53,R=1-oe((l.collect||0)/.41);l.artists.forEach((h,M)=>{let C=M-y,S=1-oe(Math.abs(C)),Y=ae(L?21:30,d,S),J=We(p,3.86+.027*M,.41),q=We(p,7.86+.018*Math.abs(M-3),.33),N=g+C*w+Math.sign(C)*(1-S)*(L?10:18),A=oe((N-P)/62)*oe((P+_-N)/74),G=J*(1-q)*R*A,Q=(.43+.57*S)*G,s=L?ae(X*.35,X*.9,oe((N-P-_*.49)/(_*.08))):X*.475;o(xe[h][1],H,N,Y,s,b,Q,!0,!1,0,G);let u=1-oe(Math.abs(C)*2);o(xe[h][0],H,g+d*.62+13,16,L?X*.91:X*.4,U,G*u,!1)})}if(l.rack){let w=l.rack,H=k*w.amount*(1-oe(w.pose.meta[2]*2)),g=w.age>=0&&w.age<.17,d=w.slots[w.target-(g?1:0)],R=H*(w.age<0?1:g?1-We(w.age,0,.17):We(w.age,.17,.26)),h=L?24:34,M=X/(_+P),C=oe((M-.52)/.17)*(1-oe((M-1.12)/.35)),S=P+29-18*C,Y=X*(L?.86:.48);o(xe[d][0],h,S,L?21:24,Y,b,R),o(xe[d][1],h,S+26-5*C,14-C,Y,U,R,!1);let J=P+_-44;n("ic_settings_back",h+8,J,22,b,H),n("ic_settings_back",X-h-8,J,22,b,H,Math.PI);for(let q=0;q<w.slots.length;q++){let N=q-w.pose.meta[4],A=1-oe(Math.abs(N)),G=X/2+N*Math.min(29,(X-2*h-65)/12);if(Math.abs(N)>6)continue;let Q=H*(1-oe(Math.abs(N)-5)),s=18+13*A;i(w.slots[q],G,J-s*.045,s*.7,s,3,Q)}}if(l.spread&&I>0&&F<1){let{x:w,y:H,em:g,span:d,shade:R}=l.spread.title,h=I*(1-F)*(1-(l.collect||0)),M=et(16775660,b,R),C=H+g*.71+17;o(xe[l.vista][0],w,H,g,d,M,h),m(w+4,C,22,M,h,z),o(xe[l.vista][1],w+34,C,L?17:21,d-34,M,h,!1)}a(X,_+P)}return{tablet:v,handset:T}}var Mo=`#version 300 es
precision highp float;
uniform vec2 viewport;
vec2 quad(){return vec2((gl_VertexID>>1)&1,gl_VertexID&1);}
`,Ro=`#version 300 es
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
`,Ao=[Mo+`
out vec2 uv;
void main(){
  uv=quad();
  gl_Position=vec4(uv*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,Ro+`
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
}`],To=[Mo+`
uniform vec3 lens;
uniform vec4 shape;
out vec2 point;
void main(){
  point=(quad()-.5)*(shape.xy+2.*shape.w+4./lens.z);
  vec2 xy=lens.xy+point*lens.z;
  gl_Position=vec4((2.*xy/viewport-1.)*vec2(1.,-1.),0.,1.);
}`,Ro+`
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
}`];function ko(e){let{gl:t,own:a,program:o,texture:n,tones:i,dark:r}=e,c=_o(e),E=o(Ao),m=o(To);t.uniform1i(E(1,1).covers,0);let f=t.TEXTURE_2D;function x(_,W){let b=n(W,f,t.LINEAR),U=a(t.createFramebuffer(),t.deleteFramebuffer),k=_===ze?a(t.createRenderbuffer(),t.deleteRenderbuffer):null,L=0,w=0,H=0,g=0;function d(){t.bindFramebuffer(t.FRAMEBUFFER,U),t.viewport(0,0,H,g)}function R(M){let C=M.k*p*1.3;H=Math.min(L,Math.ceil(M.vw*Math.max(1,C))),g=Math.min(w,Math.ceil(M.vh*Math.max(1,C))),d()}function h(M){let C=Math.round(M),S=Math.round(M*_[1]/_[0]);if(!(L===C&&w===S)){if(H=L=C,g=w=S,t.activeTexture(t.TEXTURE0+W),t.bindTexture(f,b),t.texImage2D(f,0,t.RGBA8,L,w,0,t.RGBA,t.UNSIGNED_BYTE,null),d(),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,f,b,0),k&&(t.bindRenderbuffer(t.RENDERBUFFER,k),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,L,w),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,k)),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Journal screen target");t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE0)}}return{bind:d,begin:R,resize:h,slot:W,size:_,get drawW(){return H},get drawH(){return g}}}let T=x(ze,9),v=x(ke,11),l,z,p;function X(){t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight)}function y(_,W){l=_,z=W,p=Math.max(t.drawingBufferWidth/l,t.drawingBufferHeight/z);let b=Math.max(t.drawingBufferWidth,t.drawingBufferHeight);T.resize(Math.max(800,Math.min(2040,b*1.12))),v.resize(Math.max(390,Math.min(858,b*.65))),X()}function F(_,W,b){let{vw:U,vh:k,edge:L}=W,[w,H]=_.size,g=_===v,d=g===b.camera.returning,R=!g&&b.camera.enter===1,h=b.collect||0,M=d?h:0,C=1-oe((M-.18)/.82),S=Xe(l,z),Y=Xe(U,k),J=d?0:(g?1:-1)*oe(h*1.42)*(l+w*W.k),q=ae(W.x,S.x,M)+J,N=ae(W.y,S.y,M),A=ae(W.k,S.side/Y.side,M),G=ae(Y.side,R?U:w,C),Q=ae(Y.side,R?k:H,C),s=ae(Y.side*.105,R?0:g?39:19,C),u=R?0:L*C,O=(G*.5+u)*A;return{surface:_,x:q,y:N,k:A,bw:G,bh:Q,radius:s,rail:u,trim:C,vw:U,vh:k,handset:g,visible:q+O>-.5&&q-O<l+.5}}function I(_,W,b){let U=m(l,z);t.uniform3f(U.lens,_.x,_.y,_.k),t.uniform4f(U.shape,_.bw,_.bh,_.radius,_.rail),t.uniform2f(U.source,_.vw,_.vh),t.uniform2f(U.drawn,_.surface.drawW,_.surface.drawH),t.uniform1i(U.panel,_.surface.slot),t.uniform1f(U.mobile,+_.handset),t.uniform1f(U.night,W),t.uniform1f(U.trim,_.trim),t.uniform1f(U.coating,_.handset?b.unfold:1-b.enter),t.drawArrays(t.TRIANGLE_STRIP,0,4)}function P(_,W,b){let U=_.camera;if(U.enter===1&&!_.collect){X(),b(_,W,X),c.tablet(_,W);return}let k=Co(_),L=+r(),w=F(T,U.pad,_),H=F(v,U.phone,_);w.visible&&(T.begin(w),b(_,W,T.bind),c.tablet(_,W)),H.visible&&(v.begin(H),c.handset(_,k,i,W)),X();let g=w.visible?w:H;if(w.visible!==H.visible&&Math.max(g.x,l-g.x)+1<(g.bw*.5-g.radius)*g.k&&Math.max(g.y,z-g.y)+1<(g.bh*.5-g.radius)*g.k){I(g,L,U);return}let d=E(l,z);function R(h,M){t.uniform4f(h,M.x,M.y+(.5*M.bh+M.rail)*M.k,(.5*M.bw+M.rail)*M.k,M.trim)}R(d.padBase,w),R(d.phoneBase,H),t.uniform1f(d.phase,2*Math.PI*_.t/_.period),t.uniform1f(d.night,L),t.uniform3f(d.tracks,k.from,k.next,k.step),t.uniform1f(d.closeUp,_.collect||0),t.drawArrays(t.TRIANGLE_STRIP,0,4),w.visible&&I(w,L,U),H.visible&&I(H,L,U)}return{resize:y,draw:P}}function zo(e,t,a,o){let{w:n,h:i,top:r,portrait:c,unfold:E,panels:m,sequence:f}=e,x=i+r,T=c?22:32,v=mo(n,x,r,T,!c),l=po(n,x,r,T,!c),z=oe(E/.94),p=ae(t*n,v.center,z),X=ae(a*x,v.y,z),y=ae(2*Math.min(n*.122,x*.12),v.size,z),F=oe((E-.24)/.49),I=oe((E-.42)/.58),P=ae(l.cy,r+i*.5,c?.26:.63),_=.862*v.size,W=l.slots,b=0;for(let k=W;k>=0;k--){let L=oe((m-.065*k)/(1-.065*k));if(!(k>1&&!L)&&!(k===1&&!I))for(let w=-1;w<=1&&!(!k&&w>0);w+=2){let H=w*k,g=k?l.small:l.main,d=n/2+w*(k?l.main/2+(k-.5)*l.small:0),R=k?I*(k===1?1:1+(k-1)*.065):0,h=k?y*.47:y,M=ae(h,g-6,L),C=ae(h,l.height*(k?.88:1),L),S=ae(p+w*R*_,d,L),Y=ae(X+(k?15*I:0),P,L),J=ae(h/2,Math.min(17,g*.23),L),q=8*b++;o[q]=S,o[q+1]=Y,o[q+2]=M,o[q+3]=C,o[q+4]=f[7+H],o[q+5]=J,o[q+6]=k===0?1:k===1?I:L,o[q+7]=k?1:F}}let U;return e.titlePose==="hills"?U={x:n*.061,y:x*.665,em:c?48:82,span:n*.87,shade:0}:e.titlePose==="paper"?U={x:v.left,y:r+i*(c?.627:.43),em:c?39:47,span:v.aw,shade:1}:U={x:c?T:(n-l.main)*.5+32,y:P+l.height*.5+(c?51:-86),em:c?34:44,span:c?n-2*T:l.main-66,shade:+c},{count:b,x:p,y:X,size:y,iris:F,title:U}}var So=`#version 300 es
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
`,Fo=`#version 300 es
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
 vec3 base=uJacket;vec2 atlas=vec2(0.);bool printed=false;
 if(vLocalNormal.z>.9){atlas=vec2(vUv.x*.4375,vUv.y);printed=true;}
 else if(vLocalNormal.z<-.9){atlas=vec2(.4375+(1.-vUv.x)*.4375,vUv.y);printed=true;}
 else if(vLocalNormal.x<-.5){atlas=vec2(.875+(vLocal.z+.5)*.125,vUv.y);printed=true;}
 if(uHasImage>.5&&printed){
  base=texture(uImage,atlas).rgb;vec2 p=atlas*vec2(1024.,640.);
  bool art=(p.x<448.&&p.y<448.)||(p.x>=548.&&p.x<=796.&&p.y>=72.&&p.y<=320.)||(p.x>=918.&&p.x<=1002.&&p.y>=24.&&p.y<=108.);
  // Photograph ink keeps its colours; it still receives the shared kraft normal
  // and reflection below. Only the theme's stock/ink remapping excludes artwork.
  if(!art)base=mix(uInk,uJacket,base);
 }
 bool paper=vLocalNormal.z<.9&&vLocalNormal.z>-.9&&vLocalNormal.x>=-.5&&abs(vLocal.z)<.425;
 if(paper){
  float recess=smoothstep(.28,.425,abs(vLocal.z));
  base=uInk*(.988-.176*recess-.012*sin(vLocal.z*260.));
 }
 vec3 linear;
 if(paper)linear=kraftDecode(clamp(base*light,vec3(0.),vec3(1.)));
 else{
  vec2 coord=printed?atlas*vec2(1024.,640.):vec2(vLocal.x+.5,vLocal.z+.5)*vec2(448.,64.);
  vec2 sheet=printed?kraftSheet(coord):coord*2.;
  vec3 fibreData=texture(uKraft,sheet/512.).rgb;
  vec3 t=normalize(vTangent),b=normalize(vBitangent);
  vec3 halfVector=normalize(vHalfVector);
  vec3 lightLocal=vec3(dot(t,BOOK_KEY),dot(b,BOOK_KEY),dot(n,BOOK_KEY));
  vec3 halfLocal=vec3(dot(t,halfVector),dot(b,halfVector),dot(n,halfVector));
  vec3 pigment=kraftDecode(base);
  if(uLightingEnabled<.5)linear=kraftUnlit(pigment,fibreData);
  else if(printed)linear=kraftJacket(pigment,fibreData,lightLocal,halfLocal,coord,visibility);
  else linear=kraftShadeVisible(pigment,fibreData,lightLocal,halfLocal,visibility);
 }
 // Books never consume headroom or emit light, even on an FP16 scRGB surface.
 color=vec4(uLinearOutput>.5?linear:kraftEncode(linear),1.);
}
`,Ot=`// Shared by GLES and AGSL. Packed texture data is never colour-managed.
// A dry, uncoated stock: shallow fibre normals and a broad, low-energy reflection.
vec3 kraftDecode(vec3 v){return mix(v/12.92,pow(max((v+.055)/1.055,vec3(0.)),vec3(2.4)),step(vec3(.04045),v));}
vec3 kraftEncode(vec3 v){return mix(v*12.92,1.055*pow(max(v,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),v));}
// Unwrap a single physical sheet from the back through the spine to the front.
// The spine's 128 print pixels span only .105 * 640 paper units. Rounding
// to 134 texels keeps the two boards on exact 2x2 filter footprints in HWUI.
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
`,qt=`// The shadow camera, receivers and air all use the same orthographic sunlight.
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
`;function Sn(){let e=[],t=[];for(let o=0;o<4;o++)for(let n=0;n<=8;n++){let i=(o-1+n/8)*Math.PI/2,r=Math.cos(i),c=Math.sin(i);e.push([(o<2?.475:-.475)+.025*r,o===0||o===3?-.4825+.0175*c:.4825+.0175*c,r,c])}function a([o,n,i,r],c,E=!1){t.push(o,n,c,E?i:0,E?r:0,E?0:2*c,o+.5,n+.5)}return e.forEach((o,n)=>{let i=e[(n+1)%e.length];a([0,0],.5),a(o,.5),a(i,.5),a([0,0],-.5),a(i,-.5),a(o,-.5),a(o,.5,!0),a(o,-.5,!0),a(i,.5,!0),a(i,.5,!0),a(o,-.5,!0),a(i,-.5,!0)}),new Float32Array(t)}var Mt=3,Lo=Math.ceil(xe.length/Mt);function Fn(){let e=document.createElement("canvas");e.width=480*Mt,e.height=152*Lo;let t=e.getContext("2d",{willReadFrequently:!0});function a(i,r,c,E,m){t.font=E+" "+c+'px Inter, "PingFang SC", sans-serif';let f=Array.from(i),x=i;for(;f.length>1&&t.measureText(x).width>m;)f.pop(),x=f.join("")+"…";t.fillText(x,8,r)}xe.forEach(([i,r],c)=>{t.setTransform(1,0,0,1,c%Mt*480,Math.floor(c/Mt)*152),a(i,34,30,700,392),a(r,76,22,400,392),a(i,134,38,700,464)});let o=t.getImageData(0,0,e.width,e.height).data,n=new Uint8Array(e.width*e.height);for(let i=0;i<n.length;i++)n[i]=o[i*4+3];return{width:e.width,height:e.height,bytes:n}}var Io=`
uniform highp sampler2DArray covers;
uniform sampler2D letters;
vec3 photo(vec2 uv,float id){
  return texture(covers,vec3((uv-.5)*.928+.5,id)).rgb;
}
vec3 printInk(vec2 p,float id){
  vec2 q;
  if(p.x<448.){
    if(p.y<448.)return photo(p/448.,id);
    q=p-vec2(28.,476.);
  }else if(p.x<896.){
    if(p.x>=548.&&p.x<=796.&&p.y>=72.&&p.y<=320.)return photo((p-vec2(548.,72.))/248.,id);
    q=p-vec2(492.,358.);
  }else{
    if(p.x>=918.&&p.x<=1002.&&p.y>=24.&&p.y<=108.)return photo((p-vec2(918.,24.))/84.,id);
    q=vec2(p.y-132.,1106.-p.x);
  }
  bool spine=p.x>=896.;
  if(q.x<0.||q.x>(spine?464.:392.)||q.y<(spine?92.:0.)||q.y>(spine?150.:90.))return vec3(1.);
  vec2 cell=vec2(mod(id,3.),floor(id/3.));
  float mask=texture(letters,(cell+(q+vec2(8.,0.))/vec2(480.,152.))/vec2(3.,${Lo}.0)).r;
  vec3 pigment=!spine&&q.y>49.?vec3(80,88,82):vec3(23,27,25);
  return mix(vec3(1.),pigment/255.,mask);
}
`,Po=So.replace("uniform vec4 uPose;",`layout(location=3) in vec4 uPose;
layout(location=4) in vec4 dimensions;
layout(location=5) in vec3 printData;
flat out vec3 book;
uniform float insetTop;`).replace("uniform vec3 uShape;","").replace("uniform float uCamera,uRoll;","uniform float uCamera;").replace("void main(){",`void main(){
  vec3 uShape=dimensions.xyz;float uRoll=dimensions.w;book=printData;`).replace("// RHINE_SHARED_LIGHT",qt).replace(",-p.z/uCamera,q);",`,-p.z/uCamera,q);
 gl_Position.y=(gl_Position.y*uViewport.y-insetTop*q)/(uViewport.y+insetTop);`),Ln=Fo.replace("uniform sampler2D uImage;",Io+`
flat in vec3 book;`).replace("// RHINE_SHARED_LIGHT",qt).replace("// BOOK_KRAFT_MATERIAL",Ot).replace("texture(uImage,atlas).rgb","printInk(atlas*vec2(1024.,640.),book.x)").replace("void main(){",`void main(){
  if(book.y<1.){
    // At the two wall seams the physical jacket has exactly the original
    // square crop. Extend its bottom margin as the print turns into a book.
    vec2 size=vec2(.7,.7+.3*book.y);
    vec2 d=abs(vUv*vec2(.7,1.)-.5*size)-size*.5+book.z;
    if(min(max(d.x,d.y),0.)+length(max(d,0.))>book.z)discard;
  }`).replace("linear:kraftEncode(linear)","linear:mix(base,kraftEncode(linear),book.y)"),In=Po.replace("#version 300 es",`#version 300 es
#define BOOK_SHADOW`),Pn=`#version 300 es
precision highp float;
void main(){}`,Dn=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform mat3 projection;
out vec2 uv;
void main(){
  uv=vec2(float((gl_VertexID>>1)&1),float(gl_VertexID&1));
  vec3 p=vec3(uv*vec2(448.,640.),1.)*projection;
  gl_Position=vec4((2.*p.xy/viewport-p.z)*vec2(1.,-1.),0.,p.z);
}`,Un=`#version 300 es
precision highp float;
${Io}
${Ot}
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
    vec2 edge=abs(p-vec2(224.,320.))-vec2(213.,309.);
    if(length(max(edge,0.))>11.)discard;
  }
  vec3 color;
  if(face==0||face==1||(face==6&&front>.5)){
    if(face==0)p.x=896.-p.x;
    if(face==1)p.x=1024.-uv.x*128.;
    bool art=(p.x<448.&&p.y<448.)||(p.x>=548.&&p.x<=796.&&p.y>=72.&&p.y<=320.)||
             (p.x>=918.&&p.x<=1002.&&p.y>=24.&&p.y<=108.);
    color=printInk(p,track);
    if(!art)color=mix(uInk,uJacket,color);
    vec3 fibreData=texture(uKraft,kraftSheet(p)/512.).rgb;
    color=kraftEncode(kraftJacket(kraftDecode(color),fibreData,key,viewHalf,p,1.));
  }else if(face==6){
    color=uInk*brightness*(.79+.21*smoothstep(0.,.26,uv.x));
  }else{
    float z=abs((face==4?uv.x:uv.y)-.5);
    color=(z>.425?uJacket:uInk*(.988-.176*smoothstep(.28,.425,z)-.012*sin(z*260.)))*brightness;
  }
  pixel=vec4(color,1.);
}`;async function Bn({gl:e,texture:t,disposed:a}){let o=e.TEXTURE_2D,n=t(7,o,e.LINEAR_MIPMAP_LINEAR);e.texParameteri(o,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(o,e.TEXTURE_WRAP_T,e.REPEAT),e.texImage2D(o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([128,128,128,255])),e.activeTexture(e.TEXTURE0);let i;try{let r=new Image;if(r.decoding="async",window.salamRuntime){let c=await window.salamRuntime.cover("low","fibre.webp");if(a())return;r.src=i=URL.createObjectURL(c)}else r.src=new URL("fibre.webp",import.meta.url).href;if(await r.decode(),a()||e.isContextLost())return;e.activeTexture(e.TEXTURE7),e.bindTexture(o,n),e.texImage2D(o,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.generateMipmap(o),e.activeTexture(e.TEXTURE0)}catch(r){a()||console.warn("SalamPlayer paper texture",r)}finally{i&&URL.revokeObjectURL(i)}}function*Do(e){let{gl:t,own:a,program:o,buffer:n,attribute:i,texture:r,native:c,dark:E}=e;Bn(e),yield;let m=o([Po,Ln]),f=o([In,Pn]),x=o([Dn,Un]);yield;let T=t.TEXTURE_2D,v=Fn();r(6,T,t.LINEAR_MIPMAP_LINEAR),t.texImage2D(T,0,t.R8,v.width,v.height,0,t.RED,t.UNSIGNED_BYTE,v.bytes),t.generateMipmap(T),t.activeTexture(t.TEXTURE0),yield;let l=Sn(),z=n(l),p=new Float32Array(187),X=n(p,t.DYNAMIC_DRAW);for(let H of[m,f])H(1,1),t.bindBuffer(t.ARRAY_BUFFER,z),i(0,3,8,0,!1),i(1,3,8,3,!1),i(2,2,8,6,!1),t.bindBuffer(t.ARRAY_BUFFER,X),i(3,4,11,0,!0),i(4,4,11,4,!0),i(5,3,11,8,!0);yield;for(let H of[m,x]){let g=H(1,1);t.uniform1i(g.covers,0),t.uniform1i(g.letters,6),t.uniform1i(g.uKraft,7)}let y=m(1,1);t.uniform1f(y.uLightingEnabled,1),t.uniform1f(y.uHasImage,1),t.uniform1f(y.uHasShadow,1),t.uniform1i(y.u_sun_depth,8);let F=a(t.createBuffer(),t.deleteBuffer),I=r(8,T,t.LINEAR);t.texStorage2D(T,1,t.DEPTH_COMPONENT24,768,768),t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,t.LEQUAL);let P=a(t.createFramebuffer(),t.deleteFramebuffer);t.bindFramebuffer(t.FRAMEBUFFER,P),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,T,I,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE0);let _=0,W=0,b=-1,U=!1;function k(H){let g=E();function d(R,h){t.uniform3f(R,(h>>16)/255,(h>>8&255)/255,(h&255)/255)}d(H.uInk,g?2567209:15789799),d(H.uJacket,g?15328990:3159602)}function L(H,g){let{w:d,h:R,frame:h,rack:M}=H,{slots:C,amount:S,pose:{data:Y,meta:J}}=M,[q,N,A]=h,G=0;for(let Q=0;Q<C.length;Q++){let s=Q*29,u=G*11,O=Q===J[0];if(!(O&&g)){if(O)p[u]=ae(q+A/2-d/2,Y[s+1],S),p[u+1]=ae(N+A/1.4-R/2,Y[s+2],S),p[u+2]=Y[s+3]*S,p[u+3]=Y[s+4]*S,p[u+4]=ae(A,Y[s+5],S),p[u+5]=ae(A/.7,Y[s+28],S),p[u+6]=Y[s+6]*S,p[u+7]=Y[s+27]*S,p[u+9]=S,p[u+10]=ae(.7*H.corner/A,.0175,S);else{let D=Q-J[4],B=oe((S-.055*Math.min(6,Math.abs(D)))/.67);if(!B)continue;p[u]=Y[s+1]+Math.sign(D)*(1-B)*d*.18,p[u+1]=Y[s+2]+(1-B)*R*1.22,p[u+2]=Y[s+3]-(1-B)*R*.35,p[u+3]=Y[s+4],p[u+4]=Y[s+5],p[u+5]=Y[s+28],p[u+6]=Y[s+6],p[u+7]=Y[s+27]*B,p[u+9]=1,p[u+10]=0}p[u+8]=C[Q],G++}}return t.bindBuffer(t.ARRAY_BUFFER,X),t.bufferSubData(t.ARRAY_BUFFER,0,p,0,G*11),G}function w(H,g,d){let{w:R,h,rack:M}=H,C=L(H,g),S=R!==_||h!==W;S&&(t.bindBuffer(t.UNIFORM_BUFFER,F),t.bufferData(t.UNIFORM_BUFFER,c.sun(R,h),t.STATIC_DRAW),_=R,W=h),t.bindBufferBase(t.UNIFORM_BUFFER,0,F),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),t.disable(t.BLEND);let Y=M.pose.meta[4];if(S||M.amount<1||b!==Y||U!==g){t.bindFramebuffer(t.FRAMEBUFFER,P),t.viewport(0,0,768,768),t.clear(t.DEPTH_BUFFER_BIT);let q=f(R,h);t.uniform2f(q.uViewport,R,h),t.drawArraysInstanced(t.TRIANGLES,0,l.length/8,C),d(),b=M.amount<1?-1:Y,U=g}t.clear(t.DEPTH_BUFFER_BIT);let J=m(R,h);t.uniform2f(J.uViewport,R,h),t.uniform1f(J.uCamera,M.pose.meta[1]),k(J),t.drawArraysInstanced(t.TRIANGLES,0,l.length/8,C),t.disable(t.DEPTH_TEST),t.enable(t.BLEND)}return function(g,d,R,h){let{w:M,h:C,rack:S}=g,{faces:Y,meta:J}=S.pose,q=J[2]>0||J[3]>0;if(J[2]===1&&J[3]===1){R(g,!0);return}if(R(g,!1),w(g,q,h),!q)return;function N(A){if(!Y[A*11+10]||A===5&&(R(g,!0,Y),!Y[255]&&!Y[257]))return;let G=x(M,C+d);t.uniformMatrix3fv(G.projection,!1,Y,94+A*9,9),t.uniform1i(G.face,A),A===5?(t.uniform4fv(G.shadow,Y,252,4),t.uniform2fv(G.gutter,Y,256,2)):(k(G),t.uniform1f(G.track,S.id),t.uniform1f(G.front,Y[88]),t.uniform1f(G.brightness,Y[A*11+9]),t.uniform3fv(G.key,Y,176+A*14,3),t.uniform3fv(G.viewHalf,Y,179+A*14,3)),t.drawArrays(t.TRIANGLE_STRIP,0,4)}for(let A=77;A<84;A++)Y[A]!==6&&N(Y[A]);N(6)}}async function Bo(){let e=await me(new URL("colors.wasm",import.meta.url));if(!e.ok)throw Error("IColor "+e.status);let{instance:{exports:t}}=await WebAssembly.instantiate(await e.arrayBuffer()),a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0}),n=({sheet:E,x:m,y:f,edge:x})=>{o.drawImage(E,m,f,x,x,0,0,48,48);let T=o.getImageData(0,0,48,48).data,v=new Uint32Array(t.memory.buffer,t.pixels(),2304);for(let p=0,X=0;p<T.length;p+=4)v[X++]=4278190080|T[p]<<16|T[p+1]<<8|T[p+2];let l=t.palette(),z=new Float32Array(t.memory.buffer,l,21).slice();return{light:Uo(z,!1),dark:Uo(z,!0),accent:z.slice(18)}};n.bands=E=>{let m=t.sample(E);return new Float32Array(t.memory.buffer,m,3)};let i;n.wall=(E,m,f,x,T)=>{let v=t.wall(E,m,f,x,T);if(!i||i.buffer!==t.memory.buffer||i.byteOffset!==v){let l=new Float32Array(t.memory.buffer,v,8)[6];i=new Float32Array(t.memory.buffer,v,8+l*4)}return i};let r,c;return n.shelf=(E,m,f,x,T)=>{let{target:v,closing:l}=x,z=Math.min(1,x.age),p=x.turn<0?-1:Math.min(1.6,x.turn);if(!c||c.w!==E||c.h!==m||c.top!==f||c.target!==v||c.age!==z||c.turn!==p||c.closing!==l||c.hold!==T||r.data.buffer!==t.memory.buffer){let X=t.shelf(E,m,f,v,z,p,+l,T);if(!r||r.data.buffer!==t.memory.buffer||r.data.byteOffset!==X){let y=new Float32Array(t.memory.buffer,X,772);r={data:y,faces:y.subarray(493,767),meta:y.subarray(767)}}c={w:E,h:m,top:f,target:v,age:z,turn:p,closing:l,hold:T}}x.pose=r,x.id=x.slots[r.meta[0]]},n.sun=(E,m)=>{let f=t.shelf_light(E,m);return new Float32Array(t.memory.buffer,f,124)},n}var we=(e,t=0,a=1)=>Math.min(a,Math.max(t,e)),Se=(e,t,a)=>e.map((o,n)=>Math.round(o+(t[n]-o)*a));function Ht([e,t,a]){let o=Math.max(e,t,a),n=o-Math.min(e,t,a);return[((n?o===e?(t-a)/n:o===t?2+(a-e)/n:4+(e-t)/n:0)*60+360)%360,o?n/o:0,o/255]}function Gt(e,t,a){return[5,3,1].map(o=>{let n=(o+e/60)%6;return Math.round(a*(1-t*we(Math.min(n,4-n)))*255)})}function Nn(e,t,a){let[o,n,i]=Ht(e),r=()=>n<.18&&i>.18&&i<.82;return o>=14&&o<=42&&n>=.18&&n<=.66&&i<=.6?(o+=(22-o)*.78,n=we(Math.max(n,.38)+.05,.26,.82),i=we(i+(t?.16:.1),t?.64:.42,.92)):o>=34&&o<=76&&n>=.14&&n<=.62&&i>=.16&&i<=.84?(o+=o<54?(28-o)*.72:(94-o)*.62,n=we(Math.max(n,t?.38:.3)+.04,.24,.82),i=we(i+(t?.12:.08),t?.56:.34,.92)):r()&&(n=we(Math.max(n,.18)+.03,0,.72)),n=we(n,(t?[.28,.24,.2,.14]:[.24,.2,.18,.1])[a],a===3?t?.54:.48:t?.82:.76),i=we(i,(t?[.3,.26,.22,.16]:[.46,.4,.36,.3])[a],(t?[.88,.82,.76,.6]:[.96,.92,.88,.82])[a]),r()&&(n=we(Math.max(n,t?.22:.18)+.04),i=we(i+(t?.04:.06))),Gt(o,n,i)}var On=[[.72,1.22,.26,.84,.03,.3,.86],[.65,1.16,.22,.76,.02,.26,.8],[.59,1.12,.2,.68,.01,.24,.76],[.81,1.1,.12,.46,0,.18,.58]],qn=[[.6,1.22,.14,.64,.04,.58,.95],[.53,1.16,.12,.56,.03,.54,.92],[.47,1.12,.1,.48,.02,.5,.88],[.64,1.1,.06,.3,.02,.5,.86]];function Hn(e,t,a){let o=t?[27,31,38]:[243,246,250],[n,i,r,c,E,m,f]=(t?On:qn)[a],[x,T,v]=Ht(Se(o,e,n));T=we(T*i,r,c),v=we(Math.pow(v,t?.93:.97)+E,m,f),!t&&x>=28&&x<=78&&T<.22&&(x+=10,T=we(T+.04,r,c));let l=we(((Math.max(...e)-Math.min(...e))/255-.04)/.1);return Se(o,Gt(x,T,v),l*l*(3-2*l)).map(z=>z/255)}function Uo(e,t){let a=[],o=[],n=[0,0,0],i=[255,255,255];for(let m=0;m<3;m++){let[f,x,T,...v]=e.slice(6*m,6*m+6);a.push(we(f,.14,.86),we(x,.08,.84),we(T*(1.55-m*.05),.28-m*.02,.6-m*.02)*[1.06,1.03,1.02][m]),o.push(v)}let r=Se(Se(o[0],o[1],.35),o[2],.28),c=t?Se(Se(r,n,.44),n,.1):Se(Se(r,o[2],.2),n,.12),E=o.map((m,f)=>{let[x,T,v]=Ht(m),l=Gt(x,we(T*(t?[1.1,1.04,.98]:[1.18,1.1,1.04])[f]),we(v*(t?[1.06,1.02,.98]:[1.12,1.06,1.02])[f]));return t?Se(Se(l,m,.18),n,.03):Se(Se(l,m,.2),i,.04)});return E.push(c),new Float32Array([...a,...E.flatMap((m,f)=>Hn(Nn(m,t,f),t,f))])}var st=`#version 300 es
precision highp float;
uniform vec2 viewport;
uniform float insetTop;
vec4 clip(vec2 p,float w){
  vec2 pad=vec2(0.,insetTop);
  vec2 ndc=((p+pad)/(viewport+pad)-.5)*vec2(2.,-2.);
  return vec4(ndc*w,0.,w);
}
vec2 quad(int id){return vec2(float((id>>1)&1),float(id&1));}
`,lt=`#version 300 es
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
`,Vt=`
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
`,No=[st+Vt+`
out vec2 uv,local;
uniform vec4 box;
void main(){local=quad(gl_VertexID);uv=scenery(local,box);gl_Position=projectPage(local,box);}
`,lt+`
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
`],Oo=[st+`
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
`+oo+`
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
`+no+`}
`,lt+`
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
`+ao+`
  result=vec4(rgb,alpha);
}
`],qo=Le.COLS-1,Gn=qo+(Le.LANES-1)*Le.RELEASE_GAP+Le.LIFE,Ho=[st+`
layout(location=0) in vec3 tile;
uniform vec4 rect;
uniform float scan;
out vec2 uv;
out vec2 source;
void main(){
  vec2 a=quad(gl_VertexID);
  float head=`+qo.toFixed(1)+"-"+Gn.toFixed(4)+`*scan;
  float age=(tile.x-head-tile.z*`+Le.RELEASE_GAP+")/"+Le.LIFE+`;
  float fade=smoothstep(0.,1.,age);
  vec2 drift=fade*vec2(2.6+.75*tile.z,(tile.z-1.)*1.8+.65*age);
  source=scan<0.?a:(tile.xy+mix(a,vec2(.5),fade))/32.;
  uv=source+(scan<0.?vec2(0.):drift/32.);
  gl_Position=clip(rect.xy+uv*rect.zw,1.);
}
`,lt+`
in vec2 source,uv;
uniform sampler2DArray covers;
uniform vec4 rect;
uniform float index,radius;
void main(){
  float mask=inside(outline(uv,rect.zw,radius));
  result=vec4(printAt(covers,source,index,0.),mask);
}
`],Go=[st+Vt+`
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
  float ridge=`+ro+`;
  float top=horizon+ridge+far+.046+slip*(1.04-far);
  float y=gl_VertexID%2==0?top-2./rect.w:max(top,1.01);
  distTop=(y-top)*rect.w;
  point=vec2(x,crop.x==0.?y:(y-.5)*rect.w/crop.y+.5);
  gl_Position=projectPage(point,rect);
}
`,lt+`
flat in float layer;
in float distTop;
in vec2 point;
uniform vec3 crop;
void main(){
  vec3 c=mix(vec3(206.,156.,133.),vec3(27.,38.,53.),(layer+1.)/6.)/255.;
  float mask=crop.x>0.?inside(outline(point,crop.xy,crop.z)):1.;
  result=vec4(c,mask*inside(-distTop));
}
`],Vo=[st+Vt+`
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
`,lt+`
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
`];var Xt;function Xn(e){return Xt??(Xt=Yn(e).catch(t=>{throw Xt=null,t}))}async function Yn(e){let t="catalog.webp";for(let a=0;a<2;a++)try{let o;if(e)o=await e;else{let i=new URL(t+"?sheet",import.meta.url),r=await me(i,{cache:a?"reload":"default"});if(!r.ok)throw Error(t+" "+r.status);o=await r.blob()}let n=URL.createObjectURL(o);try{let i=new Image;return i.src=n,await i.decode(),i}finally{URL.revokeObjectURL(n)}}catch(o){if(e||a)throw Object.assign(new Error("Unable to load "+t),{cause:o,asset:t})}}function Xo(e){let t=e.naturalWidth/6;return xe.map((a,o)=>({sheet:e,x:o%6*t,y:Math.floor(o/6)*t,edge:t}))}async function Yo(e,t){let a=Xn(e).then(Xo).catch(E=>(console.warn("SalamPlayer cover quality",E),null)),o=await Bo(),n=await Promise.race([a,t.then(()=>new Promise(E=>setTimeout(E,90)))]),i=n?null:a;if(!n){let E=new Image;E.src="data:image/webp;base64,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";try{await E.decode(),n=Xo(E)}catch(m){if(n=await a,!n)throw Object.assign(m,{asset:"catalog.webp"})}}let r=[],c=!1;t.then(()=>{c=!0});for(let E of n)r.push(o(E)),!c&&r.length%8===0&&await new Promise(requestAnimationFrame);return{native:o,images:n,tones:r,upgrade:i}}var ft=3,Wo=Math.ceil(xe.length/ft);function Wn(){let e=document.createElement("canvas");e.width=640*ft,e.height=160*Wo;let t=e.getContext("2d");t.textBaseline="alphabetic";function a(o,n,i,r){t.font=r+" "+i+'px Inter, "PingFang SC", "Segoe UI", sans-serif',t.letterSpacing=i*-.027+"px";let c=o.length;for(;c>1&&t.measureText(o.slice(0,c)+(c<o.length?"…":"")).width>599;)c--;t.fillText(o.slice(0,c)+(c<o.length?"…":""),0,n)}return xe.forEach(([o,n],i)=>{t.setTransform(1,0,0,1,i%ft*640,Math.floor(i/ft)*160),t.fillStyle="white",a(o,73,64,670),t.fillStyle="rgba(255,255,255,.81)",a(n,132,43,470)}),e}function jn(){let{COLS:e,LANES:t}=Le,a=new Float32Array(e*e*3),o=Le.seed;for(let n=0;n<e*e;n++)o^=o<<13,o^=o>>>17,o^=o<<5,a.set([n%e,Math.floor(n/e),(o>>>1)%t],n*3);return a}function Kn(e,t){let a=new Float32Array(e*t*12);for(let o=0;o<e*t;o++){let n=o%e/e,i=Math.floor(o/e)/t,r=n+1/e,c=i+1/t;a.set([n,i,n,c,r,c,n,i,r,c,r,i],12*o)}return a}function jo(e,{native:t,tones:a}){let o=e.getContext("webgl2",{alpha:!1,depth:!0,antialias:devicePixelRatio<2,powerPreference:"low-power"});if(!o)throw Error("WebGL 2");let n=0,i=[],r=(s,u)=>(i.push(()=>u.call(o,s)),s);function c([s,u]){let O=r(o.createProgram(),o.deleteProgram);for(let[V,Z]of[[o.VERTEX_SHADER,s],[o.FRAGMENT_SHADER,u]]){let j=o.createShader(V);o.shaderSource(j,Z),o.compileShader(j),o.attachShader(O,j),o.deleteShader(j)}o.linkProgram(O);let D,B=r(o.createVertexArray(),o.deleteVertexArray);function re(V,Z){if(!D){if(!o.getProgramParameter(O,o.LINK_STATUS)){let $=o.getAttachedShaders(O).map(ne=>o.getShaderInfoLog(ne)).join(" ");throw Error(o.getProgramInfoLog(O)+" "+$)}D={};let j=o.getProgramParameter(O,o.ACTIVE_UNIFORMS);for(let $=0;$<j;$++){let ne=o.getActiveUniform(O,$).name;D[ne.replace("[0]","")]=o.getUniformLocation(O,ne)}}return o.useProgram(O),o.bindVertexArray(B),o.uniform2f(D.viewport,V,Z),o.uniform1f(D.insetTop,n),D}return re}let E=c(No),m=c(Oo),f=c(Ho),x=new Float32Array(56);o.uniform1i(E(1,1).covers,0);function T(s,u=o.STATIC_DRAW){let O=r(o.createBuffer(),o.deleteBuffer);return o.bindBuffer(o.ARRAY_BUFFER,O),o.bufferData(o.ARRAY_BUFFER,s,u),O}function v(s,u,O,D,B){o.enableVertexAttribArray(s),o.vertexAttribPointer(s,u,o.FLOAT,!1,O*4,D*4),o.vertexAttribDivisor(s,B?1:0)}let l=m(1,1);o.uniform1i(l.covers,0),o.uniform1i(l.labels,1),o.uniform2f(l.labelGrid,ft,Wo);let z=Kn(14,14);T(z),v(0,2,2,0,!1);let p=new Float32Array(1600),X=T(p,o.DYNAMIC_DRAW);v(1,4,8,0,!0),v(2,4,8,4,!0);let y=f(1,1);o.uniform1i(y.covers,0),T(jn()),v(0,3,3,0,!0);function F(s,u,O){o.activeTexture(o.TEXTURE0+s);let D=r(o.createTexture(),o.deleteTexture);return o.bindTexture(u,D),o.texParameteri(u,o.TEXTURE_MIN_FILTER,O),o.texParameteri(u,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(u,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(u,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),D}let I=o.TEXTURE_2D_ARRAY,P,_=!1;async function W(s,u){let O=s[0].edge,D=F(0,I,o.LINEAR_MIPMAP_LINEAR);o.texStorage3D(I,1+Math.floor(Math.log2(O)),o.RGBA8,O,O,s.length);let B=document.createElement("canvas");B.width=B.height=O;let re=B.getContext("2d");for(let V=0;V<s.length;V++){if(O>48&&V&&V%6===0&&(P||!u?.())){if(o.bindTexture(I,P??null),await new Promise(requestAnimationFrame),_||o.isContextLost())return;o.activeTexture(o.TEXTURE0),o.bindTexture(I,D)}let{sheet:Z,x:j,y:$}=s[V];re.drawImage(Z,j,$,O,O,0,0,O,O),o.texSubImage3D(I,0,0,0,V,O,O,1,o.RGBA,o.UNSIGNED_BYTE,B)}o.generateMipmap(I),P&&o.deleteTexture(P),P=D,H||(u?.()||await new Promise(requestAnimationFrame),!_&&!o.isContextLost()&&(H=ko(w)))}F(1,o.TEXTURE_2D,o.LINEAR),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,Wn()),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA);let b=new Float32Array(21),U=b.subarray(0,9),k=b.subarray(9),L=()=>document.documentElement.dataset.theme==="dark",w={gl:o,own:r,program:c,buffer:T,attribute:v,texture:F,native:t,tones:a,dark:L,disposed:()=>_},H,g,d,R;function*h(){let s=yield*Do(w);yield,d=c(Go),R=c(Vo),yield,d(1,1),o.uniform1i(R(1,1).covers,0),g=s}let M=h();function C(){return!_&&!g?!M.next().done:!1}function S(s,u){u?(o.uniformMatrix3fv(s.pageMatrix,!1,u,157,9),o.uniform3fv(s.crop,u,168,3)):o.uniform3f(s.crop,0,0,0)}function Y(s,u,O){let{w:D,h:B,sky:re,pos:V,focus:Z,next:j,tracks:$,typeIn:ne,window:te,home:ce}=s,fe=L()?"dark":"light",de=s.rack,ee=de?.amount||0,ie=ae(ce?0:ne,.62,ee),ue=a[Qe(s.from,$)][fe],K=a[Qe(s.to,$)][fe],se=a[Z][fe],pe=a[j][fe],he=de?.pose.meta[4]||0,Ee=a[de?.slots[Math.floor(he)]??Z][fe],Te=a[de?.slots[Math.ceil(he)]??Z][fe];for(let ve=0;ve<21;ve++){let qe=ae(ue[ve],K[ve],s.progress),be=ae(qe,ae(se[ve],pe[ve],V-Math.floor(V)),ce?0:ne);b[ve]=ae(be,ae(Ee[ve],Te[ve],he-Math.floor(he)),ee)}let ye=E(D,B);S(ye,O),o.uniform4fv(ye.box,te),o.uniform3fv(ye.centers,U),o.uniform3fv(ye.tones,k),o.uniform1f(ye.u_dark,+L()),o.uniform1f(ye.daylight,ie),o.uniform1f(ye.sky,u?re:0),o.uniform1f(ye.collect,u?0:s.collect||0);let ge=n,De=(s.portrait?.337:.411)+.034*(1-re)+s.parallax/B,Oe=De+(1-De)*ge/te[3],tt=(s.portrait?.716:.52)+.067*Math.sin(.8*s.landscapeX),_e=u?zo(s,tt,Oe,x):null;if(_e&&(s.spread=_e,o.uniform4f(ye.sun,_e.x,_e.y,_e.size*.5,_e.iris),o.uniform1f(ye.unfold,s.unfold),o.uniform4f(ye.printView,s.vista,s.drift,+s.portrait,1-s.panels)),o.drawArrays(o.TRIANGLE_STRIP,0,4),!!_e){if(s.unfold<1){let ve=d(D,B);o.uniform4fv(ve.rect,te),S(ve,O),o.uniform1f(ve.phase,s.landscapeX),o.uniform1f(ve.horizon,Oe),o.uniform1f(ve.unfold,s.unfold),o.uniform1f(ve.segments,512),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,1026,6)}if(_e.iris>0){let ve=R(D,B);o.uniform4fv(ve.rect,te),S(ve,O),o.uniform4fv(ve.plates,x),o.uniform1f(ve.panels,s.panels),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.count)}}}function J(s,u){let{w:O,h:D,scale:B,driftX:re,driftY:V,from:Z,to:j,progress:$,lead:ne}=s,te=t.wall(O/B,D/B,Z,j,$),ce=m(O,D);o.uniform2f(ce.u_center,te[0],te[1]),o.uniform2f(ce.u_radius,te[2],te[3]),o.uniform2f(ce.u_pan,te[4],te[5]),o.uniform1f(ce.u_zoom,1),o.uniform1f(ce.unit,B),o.uniform1f(ce.roll,s.roll),o.uniform1f(ce.depart,s.retreat),o.uniform1f(ce.raised,s.lift),o.uniform1f(ce.radius,s.corner),o.uniform2f(ce.drift,re,V),o.uniform4fv(ce.target,s.frame),o.uniform1f(ce.u_dark,+L()),o.uniform3fv(ce.bands,u);let fe=0;function de(ee){let ie=8+4*ee,ue=te[ie],K=te[ie+1],se=te[ie+2],pe=te[ie+3];if(ee!==ne&&(Math.abs(ue+.5*se+te[4])>O/B*.91+pe*.5+70||Math.abs(K+.5*pe+te[5])>D/B*.89+se*.5+75))return;let he=8*fe++;p[he]=ue,p[he+1]=K,p[he+2]=se,p[he+3]=pe,p[he+4]=Qe(ee,s.tracks),p[he+5]=+(ee===ne),p[he+6]=+(ee===Z)*(1-$)+ +(ee===j)*$}for(let ee=0;ee<te[6];ee++)ee!==ne&&de(ee);de(ne),o.bindBuffer(o.ARRAY_BUFFER,X),o.bufferSubData(o.ARRAY_BUFFER,0,p,0,fe*8),o.drawArraysInstanced(o.TRIANGLES,0,z.length/2,fe)}function q(s,u,O=0){if(O>=1)return;let D=f(s.w,s.h);o.uniform1f(D.scan,O===0?-1:O),o.uniform1f(D.index,u),o.uniform4fv(D.rect,s.frame),o.uniform1f(D.radius,s.corner),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,O>0?Le.COLS**2:1)}function N(s,u){if(s.rack&&!g)for(;C(););o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.enable(o.BLEND),n=s.top,o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),H.draw(s,t.bands(u%144),A)}function A(s,u,O){s.rack?g(s,n,Y,O):(Y(s,!1),s.map&&J(s,u),!s.home&&s.typeIn===1&&(s.cut>0&&q(s,s.next),q(s,s.focus,s.cut)))}function G(s,u,O){n=O;let D=Math.min(devicePixelRatio||1,Math.sqrt(42e5/(s*u)),o.getParameter(o.MAX_RENDERBUFFER_SIZE)/Math.max(s,u));e.width=Math.max(1,Math.round(s*D)),e.height=Math.max(1,Math.round(u*D)),H.resize(s,u,O)}function Q(){_=!0,i.splice(0).reverse().forEach(s=>s())}return{gl:o,draw:N,resize:G,upload:W,dispose:Q,warm:C,get warming(){return!g&&!_}}}var Yt=20,At=9,$o=ze[0]+2*Yt,ut=ze[1]+2*Yt,Tt=.671,Qo=(ke[0]+2*At)*Tt,Zn=51,Wt=$o+Zn+Qo,Ko=($o-Wt)/2,Zo=(Wt-Qo)/2,Jo=(e,t,a)=>e*(t/e)**a;function en(e,t,a,o,n){let i=o%Je,r=i>=Pe,c=r?0:$e((i-1.92)/1.79),E=r?$e((i-Pe)/2.56):1,m=ae(.945,.895,oe((e/t-.84)/.52)),f=Math.min(e*m/Wt,Math.max(1,t-a)*.792/ut),x=a+(t-a)*.48+ut*f*.5,T=1.095*Math.max(e/ze[0],t/ze[1]),v=Ut*Math.max(e,t)/(ke[0]*Tt),l=r?Jo(v,f,E):Jo(f,T,c),z=l*Tt,p=oe(E/.48),X=ae(ke[0],ke[1]*.62,p),y=r?$e((i-Pe-.43)/1.93):1,F=r?e/2+Zo*(f*y-l):e/2+Ko*(f*(1-c)-l),I=(ke[1]*.5+At)*Tt,P=t/2+(ke[1]-X)*z*.5,_=r?ae(P,x-I*f,y)+I*l:ae(x-ut*.5*f,t/2,c)+ut*.5*l,W=F+Ko*l,b=_-ut*.5*l,U=F+Zo*l,k=_-(ke[1]*.5+At)*z,L=(1-c)*96,w=c?Math.min(ze[0],(e+Math.abs(2*W-e)+L)/l):ze[0],H=c?Math.min(ze[1],(t+Math.abs(2*b-t)+L)/l):ze[1],g=ae(1,T*Math.max(640/t,410/e),c),d=w*g,R=H*g,h=a*R/t+12,M=h*oe((i-3.71)/.88)*(1-oe((i-co)/.94)),C=so(d,R-M,o,n,M);return C.camera={enter:c,retreat:E,returning:r,unfold:p,coverH:X,captionTop:h,pad:{x:W,y:b,k:l,edge:Yt,vw:w,vh:H},phone:{x:U,y:k,k:z,edge:At,vw:ke[0],vh:ke[1]}},C}function jt(e,t,a){let o=e.createProgram();for(let[i,r]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,a]]){let c=e.createShader(i);e.shaderSource(c,`#version 300 es
precision highp float;
`+r),e.compileShader(c),e.attachShader(o,c),e.deleteShader(c)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getAttachedShaders(o).map(i=>e.getShaderInfoLog(i)).join(`
`)+e.getProgramInfoLog(o));let n={};for(let i=0;i<e.getProgramParameter(o,e.ACTIVE_UNIFORMS);i++){let{name:r}=e.getActiveUniform(o,i);n[r.replace(/\[0\]$/,"")]=e.getUniformLocation(o,r)}return{use(){return e.useProgram(o),n}}}var mt=`
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;function dt(e,t,a,o=0){for(let[n,i,r]of a)e.vertexAttribPointer(n,i,e.FLOAT,!1,t*4,r*4),e.enableVertexAttribArray(n),e.vertexAttribDivisor(n,o)}var tn=`float archiveAccent(vec3 n){
 if(n.z<.92)return 0.;
 vec2 point=vec2(.6+local.x,.6-local.y);
 vec2 aa=max(fwidth(point),vec2(.00001));
 float left=smoothstep(.03-aa.x*.5,.03+aa.x*.5,point.x);
 vec2 rightBottom=vec2(1.)-smoothstep(-aa*.5,aa*.5,point-vec2(.075,.09));
 return left*rightBottom.x*rightBottom.y;
}
`;var Kt=`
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
`,on=Kt+`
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
`,Zt=Kt+`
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
}`,nn=`
in vec3 local;
flat in vec3 info;
float roundedCut(){
  float dock=info.z;
  float radius=mix(.105,.0,dock);
  vec2 halfSize=vec2(.5)+dock*vec2(.1,1./6.);
  vec2 corner=abs(local.xy+vec2(0.,dock/15.))-halfSize+radius;
  return length(max(corner,0.))-radius;
}
`,an=nn+`
void main(){if(info.z<1. && roundedCut()>.0)discard;}`,rn=Kt+`
uniform sampler2DArray atlas;
uniform highp sampler2DShadow shadow;
${nn}
in vec3 norm,shade,world;
in vec2 screen;
uniform vec3 activeTone;
uniform float night;
${tn}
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
}`;var Ae={VOYAGER_KM_PER_SECOND:16.9994,KM_PER_LIGHT_YEAR:94607304725808e-1,LIGHT_YEAR_FROM:1e-8,CATCH_UP_KM:120,count:1344,drift:[0,0,.012,.052],COUNT_MS:25e3,gap:54,size:86,tilt:7,lift:.11,yaw:50,pitch:17.5};var pt=Math.PI/180,Ce=(e,t,a)=>e+(t-e)*a;function le(e,t,a){let o=Math.max(0,Math.min(1,(a-e)/(t-e)));return o*o*(3-2*o)}var ht=new Map([[0,0]]);for(let e=1;e<=16;e++){let t=(2*e-1)**2;ht.set(t+3*e-1,e),ht.set(t+7*e-1,-e)}function cn(e){let t=new Float32Array(ht.size*20),a=0;for(let o=0;o<e.length;o+=20)ht.has(e[o+19])&&(t.set(e.subarray(o,o+20),a),a+=20);return a===t.length?t:null}function Jn(e,t,a,o,n,i,r,c,E){let m=Math.cos(r),f=Math.sin(r),x=Math.cos(c),T=Math.sin(c),v=Math.cos(E),l=Math.sin(E);e[t]=(m*v+f*T*l)*i,e[t+1]=(m*l-f*T*v)*i,e[t+2]=f*x*i,e[t+4]=l*x*i,e[t+5]=-v*x*i,e[t+6]=-T*i,e[t+8]=(f*v-m*T*l)*i,e[t+9]=(f*l+m*T*v)*i,e[t+10]=-m*x*i,e[t+12]=a,e[t+13]=o,e[t+14]=n}function sn(e,t,a,o){let{p:n,spread:i,w:r,h:c,focusX:E,focusY:m,zoom:f,tall:x,px:T,py:v,night:l,ridge:z}=a,p=Xe(r,c),X=x?6:1,y=Math.min(r/1.75,c/3.5),F=x?5:7,I=pt*Ce(-10,7,le(.11,.58,n)),P=Math.max(r/(x?3.05:4.57),c/(x?5.45:2.94)),_=Ce(-.63,.46,le(.15,.52,n)),W=P+Math.max(7,P*.052),b=Math.max(r*1.05,P*3.7),U=le(.425,.535,n),k=le(.492,.667,n),L=pt*Ae.yaw,w=pt*Ae.pitch,H=Math.tan(L)/Math.cos(w),g=Math.tan(w),d=0,R=-1/0;for(let h=0;h<t*20;h+=20){let M=ht.get(e[h+19]),C=e[h+12],S=e[h+13],Y=e[h+14];if(M===void 0||n>=.745){if(n<=.455)continue;let J=(C-r*.5)/y,q=(S-c*.5)/y;if(Math.abs(J)>r/(y*f)*.74+1.24||Math.abs(Y)>y*7.5||Math.abs(q)>c/(y*f)*.74+1.24)continue;if(n<.737){let N=.53+.024*Math.sin(J*.85)+.036*Math.min(1,Math.abs(Y)/y/4),G=(1-le(N,.732,n))*(c*1.7/f+y*1.45);e[h+13]+=G,e[h+14]+=G*g}if(l>0){let N=e[h+17],A=.034+.043*Math.max(0,Math.min(1,.5-J*.46))+.179*N,Q=le(A,A+.395,l)*(c*(1-m)/f+.97*y-(S-c*.5));e[h+13]+=Q,e[h+14]+=Q*g;let s=N*5-J*J-q*q;if(s>R){R=s;for(let u=0;u<2;u++){let O=u?.589:-.589;z[2*u]=r*E+f*(C-r*.5+O*e[h]+.6*e[h+4]),z[2*u+1]=c*m+f*(e[h+13]-c*.5+O*e[h+1]+.6*e[h+5])}}}e[h+19]=1}else{let J=Math.round(M/F),q=M-F*J,N=.013*Math.abs(J)+.009*Math.abs(q),A=le(.012+N,.339+N,n),G=le(.444+N,.687+N*.73,n),Q=le(.461+N,.698+N*.61,n),s=M===0?X:M===X?0:M,u=Math.round(s/F),O=s-F*u,D=Math.sign(x?u:O)||1,B=M===0,re,V,Z,j,$,ne;if(x){ne=O,$=Math.min(r*.458,c*.234);let nt=$*Ae.gap/Ae.size;Z=pt*(-7+D*3+ne*Ae.tilt),re=r*.5+ne*nt+D*r*.035+T*12,V=c*.51+D*(Math.min(c*.196,r*.31)+$*.52+(Math.abs(u)-1)*$*1.14)-ne*nt*.125+v*14,u||(V=c*(O<0?-.53:1.53)),j=-(ne+3)*.083*$}else{ne=(2-Math.abs(O))*-D,$=Math.min(.195*r,c*.345);let nt=$*Ae.gap/Ae.size;Z=pt*(-6+u*2+ne*Ae.tilt),re=r*(.5+D*.483)+ne*nt+u*$*.14+T*18,V=c*.519+u*$*1.19-ne*nt*.084-D*.035*c+v*15,O||(re=r*.5,V=c*(u<0?-.53:1.53)),j=-(ne+2.1)*$*.097}B&&(j=-.72*$,x?re-=r*.105:re+=r*.009);let te=B?0:.135-.012*Math.abs(ne)+.012*Math.abs(u),ce=le(te,.88+te*.68,i),fe=4*ce*(1-ce)*p.side;re=Ce(p.x,re,ce)+(x?D*fe*.11:0),V=Ce(p.y,V,ce)-(x?0:D*fe*.145),Z=Z*ce+D*fe/p.side*.135,$=Ce(p.side*(B?1:.72),$,ce);let ee=(q+_+Math.sin(J*2.45)*.21)*W/b,ie=Math.asinh(ee)*b,ue=(J+.047*Math.sin(1.63*q))*W,K=Math.cos(I),se=Math.sin(I),pe=r*.5+ie*K-ue*se+T*20,he=c*.516+ie*se+ue*K+v*16,Ee=(-.07+.46*ee*ee-.17*Math.exp(-2*(q*q+J*J)))*P,Te=.991+.045*Math.exp(-1.4*(J*J+q*q)),ye=Ae.lift*P*4*A*(1-A),ge=Ce(re,pe,A),De=Ce(V,he,A)-ye,Oe=Ce($,P*Te,A),tt=(C-r*.5)*f+r*E,_e=(S-c*.5)*f+c*m;ge=Ce(ge,tt,G),De=Ce(De,_e,Q)-Math.sin(Math.PI*Q)*c*.104,Oe=Ce(Oe,y*f,G);let ve=Ce(Ce(-D*.085*ce,Math.atan(ee)*.87,A)*(1-U),L,k),qe=Ce(Ce((x?D*.095:-.042)*ce,.058*J,A)*(1-U),w,k),be=Ce(Z,I,A)*(1-U),Ue=(ge-r*E)/f,ot=(De-c*m)/f,to=Y-(C-r*.5)*H-(S-c*.5)*g,zt=Ue*Math.tan(ve)/Math.cos(qe)+ot*Math.tan(qe),wn=Ce(Ce(j,Ee,A)/f,zt+to*(.36+.64*k),U);Jn(e,h,Ue+r*.5,ot+c*.5,wn,Oe/f,ve,qe,be),e[h+19]=le(.44+N,.675+N*.8,n)}e[h+16]=o[e[h+16]],d!==h&&e.copyWithin(d,h,h+20),d+=20}return d}var He=[15,23,4,13,1,16,25,17,20,10,24,29,5,31,26,19,6,28,21,0,14,18,27,32,11,3,7,22,12,9,30,8,2],Jt=new Date,$n=Math.floor(Date.UTC(Jt.getFullYear(),Jt.getMonth(),Jt.getDate())/864e5);for(let e of[[0,14,16,18,20],[4,10,11,15,19],[8,13,21,22,23],[12,24,26,27,29]]){let t=e[0],a=e[$n%e.length];[He[t],He[a]]=[He[a],He[t]]}function Qn(e){let t=e.querySelector(".song-slot p"),a=e.querySelector(".artist-slot p");function o(){for(let i of[t,a])i.style.fontSize="",i.scrollWidth>i.clientWidth&&(i.style.fontSize=parseFloat(getComputedStyle(i).fontSize)*i.clientWidth/i.scrollWidth*.99+"px")}function n(i,r){let[c,E]=xe[i];for(let[m,f]of[t,a].entries()){let x=m?E:c;if(f.textContent!==x){for(let T of f.getAnimations())T.cancel();f.textContent=x,r&&f.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:460,delay:45*m,easing:"cubic-bezier(.17,.85,.17,1)",fill:"backwards"})}}o()}return{write:n,fit:o}}function ea(e){e.activeTexture(e.TEXTURE3);let a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,1536,1536);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let o=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Rhine depth");return e.bindFramebuffer(e.FRAMEBUFFER,null),{size:1536,fbo:o}}function ln({gl:e,wasm:t,section:a,tones:o,link:n}){let i=He.slice(),r=Qn(a),c=-1;function E(ee){if(c!==ee){c=ee;for(let ie=0;ie<He.length;ie++)i[ie]=He[ie];i[He.indexOf(ee)]=He[0],i[0]=ee}}let m=n(e,mt,on),f=n(e,Zt,an),x=n(e,Zt,rn),T=ea(e);e.activeTexture(e.TEXTURE0);let v=t.start(xe.length),l=e.createVertexArray();e.bindVertexArray(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t.memory.buffer,t.vertices(),v*6),e.STATIC_DRAW),dt(e,6,[[0,3,0],[1,3,3]]);let z=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,z),dt(e,20,[[2,4,0],[3,4,4],[4,4,8],[5,4,12],[6,4,16]],1);let p=e.createTexture(),X=a.querySelector("h2"),y=a.querySelector(".taste-intro"),F=Array.from(y.children),I=Array.from(a.querySelectorAll(".taste-notes p")),P=I.map(ee=>Array.from(ee.children)),_=a.querySelector(".journey-copy"),W=Array.from(a.querySelectorAll(".selection>div")),b=20,U=new Float32Array(4),k,L,w,H,g,d,R=!0,h=0,M=0,C,S=0,Y=0,J,q,N,A=0,G=0,Q=0,s=0,u=-1,O=-1,D=-1,B=new Float32Array(3),re=0,V=0,Z=null,j=null,$=new Float32Array(i.length*20),ne=new Float32Array(3);function te(ee,ie,ue){k=ee,L=ie,d=ee<=ie*1.02,w=d?.53:.69,H=d?.652:.494;let K=Math.min(k/1.75,L/3.5);g=Math.min(d?ee*.82:ee*.44,d?ie*.373:ie*.51)/K,C=K,j=null;let se=document.createElement("canvas"),pe=Math.min(ee*(d?.186:.113),ie*(d?.14:.218));N=d?.462:.445,y.style.top=Math.round(N*ie+pe*.645+.017*ie)+"px";let he=y.hidden;y.hidden=!1,y.style.fontSize="";let Ee=y.clientWidth,Te=Math.max(...F.map(De=>De.getBoundingClientRect().width));Ee>0&&Te>Ee&&(y.style.fontSize=parseFloat(getComputedStyle(y).fontSize)*Ee/Te*.99+"px"),y.hidden=he,J=4.23*pe,q=1.33*pe;let ye=Math.min(3,ue*1.2,3072/J);se.width=Math.ceil(J*ye),se.height=Math.ceil(q*ye);let ge=se.getContext("2d");ge.scale(ye,ye),ge.font="900 "+pe+"px "+getComputedStyle(X).fontFamily,ge.textAlign="center",ge.textBaseline="middle",ge.lineJoin="round",ge.lineWidth=.023*pe,ge.fillText(X.textContent,J*.5,q*.535),ge.strokeText(X.textContent,J*.5,q*.535),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,se),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),R||t.command(14,0,0,0),r.fit()}function ce(ee,ie,ue=!1){let K=ee.use();if(K.viewport&&e.uniform2f(K.viewport,k,L),K.zoom&&e.uniform1f(K.zoom,g),K.focus&&e.uniform2f(K.focus,w,H),K.dark&&e.uniform1f(K.dark,+ie),K.tall&&e.uniform1f(K.tall,+d),K.tint&&e.uniform3fv(K.tint,ne),K.progress&&e.uniform1f(K.progress,S),K.night&&e.uniform1f(K.night,M),K.spread&&e.uniform1f(K.spread,Y),K.feature&&e.uniform1f(K.feature,c),K.unit&&e.uniform1f(K.unit,C),K.activeTone&&e.uniform3fv(K.activeTone,B),K.letters){let se=le(.01,.28,S),pe=le(.37,.91,Y)*(1-se);e.uniform1i(K.letters,2),e.uniform1i(K.atlas,0),e.uniform4f(K.titlePose,.5,N+.037*se,pe*J,pe*q),e.uniform2f(K.drift,.041*Math.sin(Q*.36)+.038*A,.075*Math.sin(Q*.48)+.046*G)}K.shadowPass&&e.uniform1i(K.shadowPass,+ue),K.shadow&&(e.uniform1i(K.shadow,3),e.uniform1i(K.atlas,0))}function fe(ee,ie){let ue=le(.77,.985,Y),K=Math.min(.14,S);(ue!==O||K!==u)&&(F.forEach((pe,he)=>{let Ee=le(.034+.01*he,.121+.011*he,S);pe.style.opacity=.86*ue*(1-Ee),pe.style.transform="translateY("+((1-ue)*(76+he*20)-Ee*68)+"%)"}),O=ue,u=K);let se=ie?+(ee>=.84):le(.826,.883,ee);se!==D&&(I.forEach((pe,he)=>{(D<0||D>=.5!=se>=.5)&&pe.setAttribute("aria-hidden",he===0?se>=.5:se<.5),P[he].forEach((Ee,Te)=>{let ye=le(.105*Te,.895+.105*Te,se),ge=he?1-ye:-ye;Ee.style.transform="translateY("+ge*112+"%)",Ee.style.opacity=.83*(1-le(.02,.53,Math.abs(ge)))})}),D=se)}function de(ee,ie,ue,K,se,pe,he,Ee,Te,ye){if(M=Te,e.disable(e.BLEND),Y=he,Ee!==c&&(E(Ee),r.write(i[re],!1)),S=K?pe<.25?0:pe<.63?.4:1:pe,fe(pe,K),_.style.visibility=S>.606&&M<.216?"visible":"hidden",W.forEach((be,Ue)=>{let ot=be.classList.contains("taste-notes")?le(.641,.718,S):le(.606+.017*Ue,.705+.018*Ue,S),zt=-le(.012*Ue,.163+.013*Ue,M)*k*(d?1.01:.57);be.style.transform="translate3d("+zt+"px,"+(M*L+(1-ot)*22)+"px,0) scale("+ot+")"}),S<.47&&!K){Q+=ie;let be=1-Math.exp(-ie*7);A+=(se.x-A)*be,G+=(se.y-G)*be}if(R)for(let be=0;be<15;be++)t.update(.084,k,L);ue!==Z&&(Z=ue,t.command(31,ue?0:1,0,0),s=ee+.54);let ge=K||S<.791?0:S<.856?4:S<.922?8:12;ge!==h&&(h=ge,t.command(2,h,1,0),t.command(14,0,0,0),V=ee,s=ee+1.74),re!==h&&(ee-V>.105||S<.6||K)&&(re=h,r.write(i[h],!K&&S>.61));let De=i[re],Oe=o[De],tt=Oe[ue?"dark":"light"];for(let be=0;be<3;be++){let Ue=R||K?1:1-Math.exp(-ie*7);ne[be]+=(tt[9+be]-ne[be])*Ue,B[be]+=(Oe.accent[be]/255-B[be])*Ue}R=!1;let _e,ve;(!j||S>.45||ee<s)&&(_e=t.update(K?0:ie,k,L),ve=new Float32Array(t.memory.buffer,t.instances(),_e*b),!j&&h===0&&(j=cn(ve))),S<=.45&&j&&($.set(j),ve=$,_e=j.length/b);let qe=sn(ve,_e,{p:S,spread:Y,w:k,h:L,focusX:w,focusY:H,zoom:g,tall:d,night:M,ridge:U,px:A+.43*Math.sin(Q*.37),py:G+.42*Math.cos(Q*.51)},i);return e.bindVertexArray(l),e.bindBuffer(e.ARRAY_BUFFER,z),e.bufferData(e.ARRAY_BUFFER,ve,e.DYNAMIC_DRAW,0,qe),e.bindFramebuffer(e.FRAMEBUFFER,T.fbo),e.viewport(0,0,T.size,T.size),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.clear(e.DEPTH_BUFFER_BIT),ce(f,ue,!0),e.drawArraysInstanced(e.TRIANGLES,0,v,qe/b),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(null),ce(m,ue),e.drawArrays(e.TRIANGLES,0,3),M>0&&ye(U,B),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.bindVertexArray(l),ce(x,ue),e.drawArraysInstanced(e.TRIANGLES,0,v,qe/b),Y>.3&&S<.47||ee<s}return{resize:te,paint:de}}var $t;function fn(){return $t??($t=ta().catch(e=>{throw $t=null,e}))}async function ta(){let e=await me(new URL("journey.wasm",import.meta.url));if(!e.ok)throw Error("journey.wasm "+e.status);let{instance:t}=await WebAssembly.instantiate(await e.arrayBuffer());return t.exports}var Qt;function un(){return Qt??(Qt=me(new URL("stars.bin",import.meta.url)).then(async e=>{if(!e.ok)throw Error("stars "+e.status);return new Float32Array(await e.arrayBuffer())}).catch(e=>{throw Qt=null,e}))}var mn=`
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
}`,dn=`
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
}`,pn=`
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
`,hn=`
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
`;var{VOYAGER_KM_PER_SECOND:oa,KM_PER_LIGHT_YEAR:na,LIGHT_YEAR_FROM:aa,CATCH_UP_KM:ra}=Ae,ia=new Intl.NumberFormat("en-US"),Ge=(e,t,a)=>e+(t-e)*a,eo=e=>String(e).padStart(2,"0");function Ve(e,t){let a=document.createElement("span");return t&&(a.className=t),e.appendChild(a),a}function vn(e,t){if(e.childElementCount!==t.length){e.replaceChildren();for(let a of t)Ve(e,a===","?"comma":"digit")}for(let a=0;a<t.length;a++)e.children[a].textContent!==t[a]&&(e.children[a].textContent=t[a])}function xn(e){let t=e.querySelector(".sky-frame"),a=q=>t.querySelector(q),o=a(".listening"),n=a(".voyage"),i=a(".hours"),r=i.querySelectorAll("b"),c=a(".distance"),E=a(".distance b"),m=a(".years"),f=a(".years span"),x=a(".years sup"),T=t.querySelectorAll("h2 span"),v=i.querySelectorAll(".unit"),l=a(".flight"),z=a(".distance .unit"),p=a(".sample"),X=a(".listening-note"),y=a(".numerals")||Ve(t,"numerals");y.setAttribute("aria-hidden","true"),y.replaceChildren();let F=[],I=[],P=[],_,W,b=!1,U=[],k=[],L=-1,w=-1,H=-1,g=-1,d="";function R(){let q=Ve(y,"reel"),N=Ve(q),A=Ve(N,"tick"),G=Ve(A);F.unshift({box:q,roll:N,pair:G,old:Ve(G),from:Ve(G),to:Ve(N)})}function h(q,N){let A=45378+q,G=Math.floor(A),Q=Math.trunc(A*oa);if(G===L&&Q===w)return;if(G!==L){let D=[eo(Math.trunc(G/3600)),eo(Math.trunc(G/60)%60),eo(G%60)];D.forEach((re,V)=>vn(r[V],re)),i.setAttribute("aria-label",D[0]+"小时"+D[1]+"分"+D[2]+"秒");let B=D.join("");d.length!==B.length&&(b=!1),d=B}w=w<0||Q<=w||Q-w>ra?Q:w+1;let s=w/na;if(m.hidden=s<aa,!m.hidden){let D=Math.floor(Math.log10(s)),B=(Math.floor(s/10**D*1e3)/1e3).toFixed(3);f.textContent!==B&&(f.textContent=B);let re=String(D).replace("-","−");x.textContent!==re&&(x.textContent=re)}let u=String(w),O=ia.format(w);if(vn(E,O),c.setAttribute("aria-label",O+"公里"),u.length!==F.length){for(;F.length<u.length;)R();k=E.querySelectorAll(".comma"),c.style.setProperty("--fit",6/u.length),b=!1}F.forEach((D,B)=>{if(D.to.textContent!==u[B]&&(D.to.textContent=u[B]),G===L&&b)return;let re=d[B+d.length-F.length]||"";D.from.textContent!==re&&(D.old.textContent=D.from.textContent,D.from.textContent=re,N&&L>=0&&G===L+1&&D.old.textContent&&D.pair.animate([{transform:"translateY(0)"},{transform:"translateY(-50%)"}],{duration:325,easing:"cubic-bezier(.19,.75,.2,1)"}))}),L=G}function M(){let q=t.getBoundingClientRect(),N=s=>{let u=s.getBoundingClientRect();return{x:u.left-q.left,y:u.top-q.top,w:u.width,h:u.height}};for(let s of[X,m,l])s.style.transform="none";let A=Array.from(i.querySelectorAll(".digit"),N),G=Array.from(E.querySelectorAll(".digit"),N),Q=getComputedStyle(r[0]).fontSize;I.length=P.length=0;for(let s of[a("h2"),i,X])I.push(N(s));for(let s of[l,c,m])P.push(N(s));F.forEach((s,u)=>{s.a=A[u+A.length-G.length],s.b=G[u],Object.assign(s.box.style,{width:A[0].w+"px",height:A[0].h+"px",fontSize:Q})});for(let s of t.querySelectorAll(".sky-copy"))s.style.visibility="visible";b=!0,H=g=-1}function C(q,N,A=!1){q.style.visibility=N>0?"visible":"hidden",N&&(q.style.opacity=le(.07,.87,N),q.style.transform=N===1?"none":"translateY("+(A?-58:58)*(1-N)+"%) scale("+(1-.1*(1-N))+")")}function S(q,N,A,G){if(h(q,N>=.95&&A<.13),b||M(),H===N&&g===A&&(N<.383||N>=.675))return;(g<0||g>.45!=A>.45)&&(o.setAttribute("aria-hidden",A>.45),n.setAttribute("aria-hidden",A<=.45)),H=N,g=A;let s=_<=W*1.02?.35:.255;T.forEach((D,B)=>{let re=le(.14+.028*B,.345+.028*B,A);C(D,le(s+B*.051,s+.206+B*.051,N)*(1-re),re>0)}),v.forEach((D,B)=>C(D,le(.674+.045*B,.772+.046*B,N)*(1-le(.095+.035*B,.207+.035*B,A)),A>.095)),C(X,le(.77,.94,N)*(1-le(.076,.245,A)),A>.076),C(l,le(.505,.706,A)),C(z,le(.705,.842,A));for(let D of k)C(D,le(.631,.737,A));C(m,le(.695,.873,A)),C(p,le(.751,.983,N)),U=A>.45?P:I;let u=Math.min(W*.079,_*.047),O=le(.436,.675,N);F.forEach(({box:D,roll:B,a:re,b:V},Z)=>{let j=Z/(F.length-1),$=le(.383+.142*j,.697+.142*j,N),ne=le(.195+.173*j,.604+.173*j,A),te=re||I[1],ce=Ge(Ge(G[0],G[2],.08+.84*j),te.x,O),fe=Ge(Ge(G[1],G[3],.08+.84*j),te.y+W*.14,O),de=Ge(ce,Ge(te.x,V.x,ne),$),ee=Ge(fe,Ge(te.y,V.y,ne),$)-Math.sin(ne*Math.PI)*u,ie=Ge(re?1:0,V.h/te.h,ne)*$;D.style.transform="translate3d("+de+"px,"+ee+"px,0) scale("+ie+")",B.style.transform="translateY("+-50*le(.07,.93,ne)+"%)"})}function Y(q,N,A){let G=A*A;for(let Q of U){let s=Math.max(0,Q.x-q,q-Q.x-Q.w),u=Math.max(0,Q.y-N,N-Q.y-Q.h);G=Math.min(G,s*s+u*u)}return le(0,A,Math.sqrt(G))}function J(q,N){_=q,W=N,b=!1}return{paint:S,clearance:Y,resize:J}}var{count:Fe,drift:yn}=Ae,vt=e=>le(0,1,e),kt=(e,t,a)=>e+(t-e)*a;function bn(e,t,a,o,n,i){let r=[],c=[],E=-1;return(m,f,x,T,v,l,z)=>{let p=Math.floor((e+m)/t),X=(e+m)%t/a;if(X>=1)return;if(p!==E){E=p;let g=o+.085*Math.sin(p*2.4);for(let d=0;d<3;d++)r[d]=v[d+6]-v[d]*.37*f/T+v[d+3]*(g-.5)*x/T,c[d]=v[d]*.97*f/T-v[d+3]*n*x/T}let y=X*(1.34-.34*X),F=(g,d)=>v[g]*d[0]+v[g+1]*d[1]+v[g+2]*d[2],I=F(6,r)+F(6,c)*y;if(I<.05)return;let P=(F(0,r)+F(0,c)*y)/I,_=(F(3,r)+F(3,c)*y)/I,W=F(0,c)-P*F(6,c),b=F(3,c)-_*F(6,c),U=Math.max(1e-4,Math.hypot(W,b)),k=vt(X/.14)*vt((1-X)/.24),L=z*(1.15+.66*k),w=Math.min(i*z,f*.22)/Math.hypot(.97*f,n*x)*k*(1.18-.36*X),H=Math.min(i*z*1.45,f*.32,T*w*U/Math.max(.05,I-w*F(6,c)));l(f*.5+T*P,x*.5+T*_,L,k,W/U,b/U,H/L)}}function ca(e,t){let a=t(e,mt,pn),o=new Uint8Array(1024),n=5599820;for(let m=0;m<o.length;m++)n^=n<<13,n^=n>>>17,n^=n<<5,o[m]=n>>>24;function i(m,f,x){let T=e.createTexture();return e.activeTexture(e.TEXTURE0+m),e.bindTexture(e.TEXTURE_2D,T),e.texImage2D(e.TEXTURE_2D,0,e.R8,f,f,0,e.RED,e.UNSIGNED_BYTE,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),T}let r=i(4,1024,null),c=i(5,32,o),E=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.viewport(0,0,1024,1024),e.uniform1i(a.use().seed,5),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.deleteFramebuffer(E),e.deleteTexture(c),e.activeTexture(e.TEXTURE0)}function gn({gl:e,wasm:t,section:a,link:o,stars:n}){let i=t.sky_buffer(Fe);new Float32Array(t.memory.buffer,i+144,Fe*4).set(n.subarray(0,Fe*4));let r=o(e,mt,hn),c=o(e,mn,dn);ca(e,o);let E=xn(a),m=new Float32Array(64),f=new Float32Array((Fe+2)*8),x=e.createVertexArray(),T=e.createBuffer();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.DYNAMIC_DRAW),dt(e,8,[[0,4,0],[1,4,4]],1),e.bindVertexArray(null);let v,l,z,p,X,y,F=0,I=0,P=0,_=0;function W(g,d){v=g,l=d,z=Math.max(v,l)*.69,p=Math.max(1,Math.min(2.5,Math.min(v,l)/408)),X=bn(.91,4.67,1.85,.38,.31,66),y=bn(3.95,6.13,2.16,1.02,.29,48),E.resize(v,l)}let b=(g,d)=>E.clearance(g,d,17*p);function U(g,d,R,h,M=1,C=0,S=0){let Y=b(g,d);h*=S>0?Y:.065+.935*Y,!(h<.035)&&(f[P++]=g,f[P++]=d,f[P++]=R,f[P++]=h,f[P++]=M,f[P++]=C,f[P++]=S,f[P++]=S>0?b(g-.54*S*R*M,d-.54*S*R*C):1)}let k=0,L=.68,w=0;function H(g,d,R,h,M,C,S,Y){_+=g,E.paint(_,M,C,S);let J=le(.09,.87,C),q=R?0:Math.min(.05,g),N=Math.max(1,Math.ceil(q*240));for(let j=0;j<N;j++)w+=(5.8*5.8*(1-L)-11.6*w)*q/N,L+=w*q/N;k+=L*q;let A=1-Math.exp(-q*8);F=R?0:F+(h.x-F)*A,I=R?0:I+(h.y-I)*A;let G=.23*F,Q=.18*I,s=Math.cos(G),u=Math.sin(G),O=Math.cos(Q),D=Math.sin(Q),B=new Float32Array(t.memory.buffer,i,36+8*Fe);for(let j=0;j<yn.length;j++){let $=k*yn[j],ne=s*Math.cos($)-u*Math.sin($),te=u*Math.cos($)+s*Math.sin($);B.set([ne,0,-te,te*D,-O,ne*D,-te*O,-D,-ne*O],j*9)}let re=t.project(v,l,z);P=0;for(let j=36+4*Fe;j<36+4*(Fe+re);j+=4){let $=B[j],ne=B[j+1],te=B[j+2],ce=n[4*Fe+$],fe=vt(Math.min(ne,v-ne,te,l-te)/(12*p)),de=.79+.21*Math.sin(n[5*Fe+$]+n[6*Fe+$]*k),ee=p*(.49+.96*ce*ce)*(1+.29*(B[j+3]-1)),ie=le(.06+.145*ce,.48+.248*ce,M);if(!ie)continue;let ue=fe*de*(.46+.53*ce)*vt(ie*5);if(ie===1){U(ne,te,ee,ue);continue}let K=.5+.475*Math.sin(n[5*Fe+$]*7.3),se=kt(S[0],S[2],K),pe=kt(S[1],S[3],K),he=4*ie*(1-ie),Ee=kt(se,ne,ie)+he*v*(.12-.046*ce),Te=kt(pe,te,ie)-he*l*(.11+.19*ce);U(Ee,Te,ee*(1+.24*he),ue)}M>=.73&&(X(k,v,l,z,B,U,p),y(k,v,l,z,B,U,p));for(let j=0;j<16;j++){let $=7*Fe+3*j,ne=n[$],te=n[$+1],ce=n[$+2],fe=B[6]*ne+B[7]*te+B[8]*ce;if(fe<=.4){m[4*j+3]=0;continue}let de=z/fe,ee=Math.sin(k*.39+j*3),ie=vt((fe-.4)/.36)*(.91+.09*ee);m[4*j]=v*.5+de*(B[0]*ne+B[1]*te+B[2]*ce),m[4*j+1]=l*.5+de*(B[3]*ne+B[4]*te+B[5]*ce),m[4*j+2]=1/(de*((j<2?.79:.61)+.055*ee)),m[4*j+3]=ie*(j<2?d?75:110:d?44:62)/255}e.bindVertexArray(null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),M<.55?(e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)):e.disable(e.BLEND);let V=r.use();e.uniform2f(V.viewport,v,l),e.uniform1i(V.dark,+d),e.uniform1i(V.grain,4),e.uniform1f(V.entry,M),e.uniform1f(V.turn,J),e.uniform1f(V.phase,k*.076),e.uniform3fv(V.pigment,Y),e.uniform4fv(V.clouds,m),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.BLEND);let Z=c.use();e.uniform2f(Z.viewport,v,l),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferSubData(e.ARRAY_BUFFER,0,f,0,P),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,P/8),e.bindVertexArray(null),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.disable(e.BLEND)}return{paint:H,resize:W}}async function ai(e,t,a){let o=e.querySelector(".artwork"),n=e.querySelector(".need-gl"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=fn();r.catch(()=>{});let c=await Yo(t,a),E=e.querySelector(".interface-stage"),m=e.querySelector("#daily"),f=e.querySelector("#statistics"),x=f.querySelector(".render-error"),T=new Float32Array(4),v=new Float32Array(3),l,z=!1,p,X=0,y=0,F=!1,I=m.querySelector(".render-error"),P=m.querySelector(".journey-copy"),_=m.querySelector(".taste-intro"),W={x:0,y:0},b,U,k=!1,L=!1,w=!1,H=!0,g=!0,d=0,R=0,h=0,M=0,C=0,S=0,Y=0,J=0,q=!1,N=0,A=0,G=0;function Q(){if(q||!b.warming)return;let V=b;q=!0;function Z(){q=!1,V===b&&w&&!A&&!document.hidden&&!i.matches&&V.warm()}window.requestIdleCallback?requestIdleCallback(Z,{timeout:350}):setTimeout(Z,32)}function s(V){if(S=0,!k||!w&&!L||document.hidden)return;if(H||M!==devicePixelRatio){if(d=o.clientWidth,R=o.clientHeight,!d||!R)return;h=document.querySelector("header").offsetHeight,M=devicePixelRatio,b.resize(d,R,h),U?.resize(d,R,M),l?.resize(d,R),H=!1,g=!0}if(g){let K=m.getBoundingClientRect();N=Be((K.top-R)/R+.5)-.5,A=Be((.968-K.top/R)/.935),G=Be(-K.top/Math.max(1,K.height-R));let se=f.getBoundingClientRect();X=se.top>=R-1?0:Be(1-se.top/R),y=Be(-se.top/Math.max(1,se.height-R)),g=!1}let Z=i.matches,j=C&&!Z?Math.min(.065,(V-C)*.001):0;Y+=j;let $=Z?+(A>=.5):A,ne=document.documentElement.dataset.theme==="dark",te=l?Z?+(X>=.5):X:0;F!==te>0&&(F=te>0,f.classList.toggle("showing",F));let ce=(K,se)=>l.paint(j,ne,Z,W,te,Z?+(y>.5):y,K,se);$||(J+=j);let fe=U&&$>=je,de=te>=.735,ee=Z?G:G+1.46*G*(1-G)*(G-.47),ie=!!fe&&te===0&&(Z?ee<.25:ee<.14);_.hidden===ie&&(_.hidden=!ie);let ue=!1;if(de)P.style.visibility="hidden",ce(T,v),ue=!0;else{let K=Z?0:J,se=en(d,R,h,K,Z?0:N);if(se.rack&&c.native.shelf(se.w,se.h,se.top,se.rack,1-oe($/(je*Bt))),fe){let pe=Be(($-je)/(1-je));ue=U.paint(Y,j,ne,Z,W,ee,pe,go(se),te,ce)||te>0,m.classList.contains("ready")||m.classList.add("ready")}else wo(se,se.top,$),b.draw(se,K),w&&!$&&!Z&&Q(),P.style.visibility==="visible"&&(P.style.visibility="hidden"),ue=!$}L=!1,C=w&&ue&&!Z?V:0,C&&u()}function u(){if(!k||!w&&!L||document.hidden){cancelAnimationFrame(S),S=C=0;return}S||(S=requestAnimationFrame(s))}async function O(V){try{let Z=await r;if(b!==V)return;U=ln({gl:V.gl,wasm:Z,section:m,tones:c.tones,link:jt}),I.hidden=!0,d&&U.resize(d,R,M),u()}catch(Z){if(b!==V)return;console.warn("SalamPlayer daily",Z),I.hidden=!1}}async function D(){if(!b||!z||l||p)return;let V=p=b;try{let[Z,j]=await Promise.all([r,un()]);if(b!==V)return;l=gn({gl:V.gl,wasm:Z,stars:j,section:f,link:jt}),d&&l.resize(d,R),x.hidden=!0,u()}catch(Z){if(b!==V)return;console.warn("SalamPlayer sky",Z),x.hidden=!1}finally{p===V&&(p=null)}}new IntersectionObserver(([V])=>{z=V.isIntersecting,z&&D()},{rootMargin:Math.ceil(innerHeight*2.35)+"px 0px"}).observe(f);async function B(){let V=jo(o,c);if(b=V,await V.upload(c.images,()=>w),b!==V||(k=L=H=!0,n.hidden=!0,u(),O(V),D(),!c.upgrade))return;let Z=await c.upgrade;!Z||b!==V||Z===c.images||(await V.upload(Z,()=>w),b===V&&(c.images=Z,c.upgrade=null,L=!0,u()))}function re(){H=!0,u()}new ResizeObserver(re).observe(o),new IntersectionObserver(([V])=>{w=V.isIntersecting,g=!0,u()}).observe(E),new MutationObserver(u).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),addEventListener("scroll",()=>{g=!0,w&&u()},{passive:!0}),addEventListener("resize",re),E.addEventListener("pointermove",V=>{V.pointerType==="touch"||!w||i.matches||A<je||G>=.47&&!F||(W.x=V.clientX/d-.5,W.y=V.clientY/R-.5,u())},{passive:!0}),E.addEventListener("pointerleave",()=>{W.x=W.y=0}),document.fonts.ready.then(re),document.addEventListener("visibilitychange",u),addEventListener("pageshow",re),i.addEventListener("change",u),o.addEventListener("webglcontextlost",V=>{V.preventDefault(),k=!1,b?.dispose(),b=U=l=p=null,u()}),o.addEventListener("webglcontextrestored",()=>{B().catch(V=>{console.warn("SalamPlayer interface",V),n.hidden=!1})}),await B()}export{ai as mount};

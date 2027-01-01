// 빈자리 있는 가게: 화면을 내리면 할 일 여섯 가지가 하나씩 제자리를 채운다. 빈자리는 바닥의 점선으로 보인다.
if(document.documentElement.classList.contains('gl'))(()=>{
const $=i=>document.getElementById(i),view=$('sview'),sec=$('shop'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=THREE,R=new T.WebGLRenderer({canvas:$('sv3'),antialias:true}),lin=c=>new T.Color(c).convertSRGBToLinear();
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene,cam=new T.PerspectiveCamera(20,1,1,200);
S.add(new T.HemisphereLight(0xffffff,0x9cc4e6,.72));const sun=new T.DirectionalLight(0xfff4dd,.66);sun.position.set(-11,11,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:50});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;S.add(sun);
const M={},mat=c=>M[c]??=new T.MeshStandardMaterial({color:lin(c),roughness:.72});
const W=0xffffff,PALE=0xDCEAF5,BLUE=0x2B3990,SEA=0x1775BB,SKY=0x64B5EC,YEL=0xFFC21A,DARK=0x17204F,GR=0xA9BFD4,KRAFT=0xE9C58E;
const mk=(g,c,p,x=0,y=0,z=0)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const rb=(w,h,d,r=.05)=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape,a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-r),bevelEnabled:true,bevelSize:0,bevelThickness:r/2,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-r)/2);return g};
const box=(p,w,h,d,c,x,y,z,r)=>mk(rb(w,h,d,r),c,p,x,y+h/2,z),cyl=(p,r1,r2,h,c,x,y,z,n=28)=>mk(new T.CylinderGeometry(r1,r2,h,n),c,p,x,y+h/2,z);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x),back=x=>x<=0?0:x>=1?1:1+2.2*(x-1)**3+1.2*(x-1)**2,mix=(a,b,t)=>a+(b-a)*t;
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const pic=(p,w,h,t,x,y,z)=>{const m=mk(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}),p,x,y,z);m.castShadow=m.receiveShadow=false;return m};
const rr=(q,x,y,w,h,r)=>{q.beginPath();q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()};
const root=new T.Group;S.add(root);

// ---------- 땅과 가게 ----------
const slab=(w,d,h,c,y)=>{const m=mk(rb(w,d,h,.5),c,root,0,y-h/2,0);m.rotation.x=-Math.PI/2;return m};
slab(10.4,7.4,.5,W,0);slab(10.4,7.4,.35,YEL,-.48);
{const m=mk(rb(10.38,1.25,.02,.01),GR,root,0,.012,2.85);m.rotation.x=-Math.PI/2;for(let i=0;i<7;i++){const k=mk(new T.PlaneGeometry(.6,.07),W,root,-4.2+i*1.4,.03,2.85);k.rotation.x=-Math.PI/2;k.castShadow=false}}
const X0=-.3,Z0=-1.35;{const g=new T.Group;root.add(g);g.position.set(X0,0,Z0);
 box(g,4.5,.12,3,SKY,0,0,0,.02);box(g,4.5,2.85,.14,SEA,0,0,-1.43,.02);box(g,.14,2.85,3,BLUE,-2.18,0,0,.02);box(g,.14,2.85,3,BLUE,2.18,0,0,.02);
 box(g,4.6,.16,3.05,DARK,0,2.85,0,.03);box(g,4.64,.86,.16,W,0,2.5,1.6,.05);
 const n=9,w=4.6/n;for(let i=0;i<n;i++){const s=mk(rb(w-.005,.8,.07,.02),i%2?W:YEL,g,-2.3+w*(i+.5),2.4,2.0);s.rotation.x=-1.12}
 [0].forEach(()=>[.43,.95,1.47].forEach(y=>box(g,3.9,.07,.62,W,0,y,-1.02,.02)));[-1.95,0,1.95].forEach(x=>box(g,.06,1.84,.6,W,x,.05,-1.02,.01));
 box(g,.8,.5,.5,W,-1.6,.1,.95,.04);box(g,.9,.07,.6,DARK,-1.6,.6,.95,.02)}

// ---------- 할 일 여섯. 조각마다 나오는 차례(k: 0~1)를 둔다 ----------
const J=[0,1,2,3,4,5].map(()=>{const g=new T.Group;root.add(g);g.bits=[];return g}),bit=(j,o,k,y=.5)=>{o.k=k;o.by=o.position.y;o.up=y;o.s0=o.scale.x;J[j].bits.push(o);return o};
const grp=(j,x,y,z,k,up)=>{const g=new T.Group;g.position.set(x,y,z);J[j].add(g);return bit(j,g,k,up)};
{// 상품: 선반이 채워지고 간판에 이름표가 붙는다
 const C=[YEL,W,BLUE,KRAFT,DARK,SKY];let n=0;[.5,1.02,1.54].forEach((y,r)=>{for(let i=0;i<7;i++){const g=grp(0,X0-1.62+i*.54,y,Z0-1,n++/21,.25),c=C[(i*2+r*3)%6];
  (i+r)%3==0?(cyl(g,.15,.14,.3,c,0,0,0),mk(new T.TorusGeometry(.09,.026,8,18),c,g,.17,.15,0)):(i+r)%3==1?box(g,.34,.38,.28,c,0,0,0,.03):(cyl(g,.12,.13,.3,c,0,0,0),cyl(g,.05,.06,.1,W,0,.3,0))}});
 const s=grp(0,X0,2.93,Z0+1.695,.7,0);pic(s,3.4,.55,tex(1240,200,(q,w,h)=>{q.fillStyle='#17204F';q.font='800 128px "Pretendard Variable",Pretendard,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('내 스토어',w/2,h/2+6)}),0,0,0)}
{// 광고: 검색 결과 맨 위에 걸리는 판
 const g=grp(1,-4.05,0,-1.2,0,0);g.rotation.y=.34;[-.62,.62].forEach(x=>cyl(g,.06,.06,1.9,DARK,x,0,0));box(g,2,2.35,.16,BLUE,0,1.35,0,.08);
 pic(g,1.82,2.17,tex(728,868,(q,w,h)=>{q.fillStyle='#fff';rr(q,0,0,w,h,36);q.fill();q.lineWidth=16;q.strokeStyle='#1775BB';rr(q,50,50,w-100,130,26);q.stroke();q.beginPath();q.arc(w-130,108,26,0,7);q.stroke();q.beginPath();q.moveTo(w-110,128);q.lineTo(w-84,154);q.stroke();q.fillStyle='#17204F';q.fillRect(90,100,250,30);
  [0,1,2].forEach(i=>{const y=230+i*205;if(!i){q.fillStyle='#FFC91F';rr(q,34,y-18,w-68,196,26);q.fill()}q.fillStyle=['#2B3990','#DCEAF5','#DCEAF5'][i];rr(q,62,y,150,150,18);q.fill();q.fillStyle=i?'#A9BFD4':'#17204F';q.fillRect(250,y+28,360-i*50,30);q.fillRect(250,y+88,220,24)})}),0,2.525,.09);
 [-.55,.55].forEach((x,i)=>{const l=new T.Group;l.position.set(x,3.72,0);g.add(l);box(l,.05,.05,.5,DARK,0,.08,.2,.01);const c=cyl(l,.07,.15,.2,YEL,0,-.05,.45);c.rotation.x=-.5})}
{// 프로모션: 지붕의 깃발과 행사 표시
 const cols=[YEL,W,SKY,BLUE];for(let i=0;i<9;i++){const t=i/8,g=grp(2,X0-2.25+t*4.5,4.4-Math.sin(t*Math.PI)*.34,Z0+1.5,i/14,.3),s=new T.Shape;s.moveTo(-.21,0);s.lineTo(.21,0);s.lineTo(0,-.42);mk(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),cols[i%4],g)}
 [-2.35,2.35].forEach((x,i)=>{const g=grp(2,X0+x*.97,3,Z0+1.5,0,0);cyl(g,.045,.045,1.45,DARK,0,0,0);mk(new T.SphereGeometry(.09,16,12),YEL,g,0,1.5,0)});
 const pts=[];for(let i=0;i<=20;i++){const t=i/20;pts.push(new T.Vector3(X0-2.3+t*4.6,4.42-Math.sin(t*Math.PI)*.34,Z0+1.51))}const r=new T.Group;J[2].add(r);mk(new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,.016,6),DARK,r);bit(2,r,.05,0);r.flat=true;
 const g=grp(2,X0+.15,.12,Z0+1.0,.72,.4);box(g,.72,.56,.6,YEL,0,0,0,.03);box(g,.14,.575,.615,W,0,-.004,0,.01);[-.14,.14].forEach(x=>{const k=mk(new T.TorusGeometry(.12,.04,8,18),W,g,x,.66,0);k.scale.y=.7});
 const d=grp(2,X0-.6,.12,Z0+1.1,.82,.4);box(d,.5,.5,.44,SEA,0,0,0,.03);box(d,.1,.515,.455,YEL,0,-.004,0,.01)}
{// 고객: 묻는 말과 답하는 말
 const say=(x,y,z,c,w,h,k,f,d)=>{const g=grp(3,x,y,z,k,.35);box(g,w,h,.2,c,0,0,0,.14);const s=new T.Shape;s.moveTo(0,.1);s.lineTo(.34,.1);s.lineTo(d*.05+.1,-.24);mk(new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false}),c,g,d<0?-w/2+.22:w/2-.56,0,-.09);pic(g,w,h,tex(w*360|0,h*360|0,f),0,h/2,.108);return g};
 say(1.75,1.2,1.45,YEL,1.15,.95,.0,(q,w,h)=>{q.fillStyle='#17204F';q.font='800 250px "Pretendard Variable",Pretendard,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('?',w/2,h/2+12)},-1);
 say(3.55,1.95,.75,W,1.75,.95,.4,(q,w,h)=>{q.fillStyle='#1775BB';q.fillRect(80,86,w-170,36);q.fillRect(80,160,w-250,36);q.fillStyle='#FFC91F';q.fillRect(80,234,170,36)},1);
 J[3].children.forEach(g=>{g.float=1});
 const m=grp(3,3.1,0,1.5,.7,.2);cyl(m,.06,.06,.75,DARK,0,0,0);box(m,.5,.4,.62,SEA,0,.7,0,.1);box(m,.3,.05,.02,W,0,.92,.32,.004);box(m,.03,.34,.14,YEL,.27,.92,-.1,.01)}
{// 재고와 물류: 상자가 쌓이고 차가 온다
 let n=0;[[0,0,0],[.72,0,.05],[1.44,0,-.02],[.34,.62,0],[1.08,.62,.02],[.7,1.24,0]].forEach(([x,y,z])=>{const g=grp(4,2.75+x,y,-1.9+z,n++/9,.5);box(g,.68,.6,.66,KRAFT,0,0,0,.03);box(g,.14,.612,.672,n%2?SEA:W,0,-.004,0,.01)});
 const v=new T.Group;J[4].add(v);v.position.set(-1.5,.02,2.85);v.truck=1;v.k=0;J[4].bits.push(v);box(v,2.1,1.2,1,W,-.45,.24,0,.07);box(v,.85,.86,.98,YEL,1.02,.24,0,.12);box(v,.42,.36,1,DARK,1.2,.66,0,.04);box(v,1.5,.16,1.012,SEA,-.45,.62,0,.01);[-1,.95].forEach(x=>[-.46,.46].forEach(z=>{const w=mk(new T.CylinderGeometry(.24,.24,.15,22),DARK,v,x,.24,z);w.rotation.x=Math.PI/2}))}
{// 보고: 숫자 판. 오르내림을 그대로 둔다
 const g=grp(5,-3.55,0,1.2,0,0);g.rotation.y=.42;[-.62,.62].forEach(x=>{const l=box(g,.08,2,.08,DARK,x,0,-.12,.01);l.rotation.x=-.07});const b=box(g,1.9,1.35,.1,W,0,.72,0,.06);box(g,2,.1,.2,YEL,0,.64,.02,.02);
 [.42,.7,.52,.86,.64].forEach((h,i)=>{const k=box(g,.2,h,.08,i==3?YEL:i%2?SEA:BLUE,-.64+i*.32,.84,.09,.02);k.bar=1});
 const c=grp(5,-2.35,0,1.55,.6,.4);c.rotation.y=.2;const p=box(c,.62,.86,.06,SEA,0,.02,0,.05);p.rotation.x=-.18;pic(c,.5,.7,tex(250,350,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#17204F';[60,120,180].forEach((y,i)=>{q.fillRect(80,y,[130,100,120][i],18);q.fillStyle=i<1?'#FFC91F':'#A9BFD4';q.fillRect(30,y-8,32,32);q.fillStyle='#17204F'})}),0,.47,.045).rotation.x=-.18}

// ---------- 빈자리 점선 ----------
const dash=(w,d)=>tex(w*160|0,d*160|0,(q,a,b)=>{q.lineWidth=11;q.strokeStyle='#1775BB';q.setLineDash([34,22]);rr(q,12,12,a-24,b-24,34);q.stroke()});
const holes=[[1,-3.95,-1.2,2,1.3],[3,2.7,1.4,2.1,1.05],[4,3.5,-1.9,2.5,1.15],[5,-3.25,1.35,2.5,1.15]].map(([j,x,z,w,d])=>{const m=mk(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:dash(w,d),transparent:true}),root,x,.022,z);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;m.j=j;return m});

// ---------- 배치: 여덟 장면(소개 · 할 일 여섯 · 마무리) ----------
const N=6,A=.1,Bk=.88,step=(Bk-A)/N,at=i=>A+step*i,BG=[0x1775BB,0xDCEAF5,0x2B3990].map(lin),say=[...$('ssay').children],btn=[...$('jobs').children];
// 장면마다 보는 곳 [x, y, z, 보이는 높이, 도는 각, 내려다보는 각]
const V=[[0,1.3,0,10.4,-.5,.42],[-.3,1.75,-1,5.5,-.12,.13],[-2.9,1.9,-1,6.6,.2,.34],[-.2,2.5,-.6,7,-.5,.36],[1.6,1.9,.6,6.8,-.6,.34],[1.3,1.3,.3,8.2,-.5,.42],[-2.5,1.3,.6,6.4,.24,.36],[0,1.5,0,10.6,-.5,.42]];
let W0,H0,port,p=0,cur=-1,vis=true;const bg=BG[0].clone(),bgS=bg.clone(),c0=V[0].slice();S.background=bgS;
const jump=i=>scrollTo({top:sec.offsetTop+(at(i)+step*.72)*(sec.offsetHeight-view.clientHeight),behavior:still?'auto':'smooth'});btn.forEach((b,i)=>b.onclick=()=>jump(i));
const size=()=>{W0=view.clientWidth;H0=view.clientHeight;port=W0<=760||W0/H0<.85;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix()};size();new ResizeObserver(size).observe(view);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);
let last=performance.now();
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;const ez=k=>still?1:1-Math.exp(-dt*k),t=still?0:now/1000;
 const r=sec.getBoundingClientRect();p+=(cl(-r.top/(r.height-H0))-p)*ez(8);
 const i=p<A?0:p>=Bk?7:1+Math.min(5,(p-A)/step|0);if(i!=cur){cur=i;say.forEach((d,k)=>{d.classList.toggle('on',k==i);d.inert=k!=i});const lite=i>0&&i<7;view.classList.toggle('lite',lite);btn.forEach((b,k)=>{b.classList.toggle('did',k<i-1);k==i-1?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})}
 bg.lerp(BG[i==0?0:i==7?2:1],ez(5));bgS.copy(bg).convertLinearToSRGB();
 J.forEach((g,j)=>{const q=cl((p-at(j)-step*.04)/(step*.56));g.visible=q>0;if(!g.visible)return;g.bits.forEach(o=>{if(o.truck){o.position.x=mix(-9,1.3,sm(q));return}
  const k=cl((q-o.k*.62)/.38),s=Math.max(.001,back(k));o.flat?o.scale.setScalar(k>0?1:.001):o.scale.setScalar(s);o.position.y=o.by+(1-sm(k))*o.up+(o.float?Math.sin(t*1.5+o.k*5)*.04:0)})});
 holes.forEach(m=>m.material.opacity=1-cl((p-at(m.j))/(step*.3)));
 V[i].forEach((v,k)=>c0[k]+=(v-c0[k])*ez(2.6));
 const [x,y,z,hh,a,el]=c0,wide=i==0||i==7,h=port?Math.max(hh*1.25,(wide?11.2:7.4)*H0/W0*.98):hh*(W0/H0<1.4?1.4*H0/W0+.12:1),dist=h/2/Math.tan(cam.fov*Math.PI/360),ang=a+(still?0:Math.sin(t*.35)*.03);
 cam.position.set(x+Math.sin(-ang)*Math.cos(el)*dist,y+Math.sin(el)*dist,z+Math.cos(ang)*Math.cos(el)*dist);cam.lookAt(x,y,z);
 cam.setViewOffset(W0,H0,port?0:-W0*.19,port?-H0*(wide?.14:.07):wide?0:H0*.03,W0,H0);
 R.render(S,cam)};
document.fonts?.load('800 40px "Pretendard Variable"','내 스토어').finally(()=>0);requestAnimationFrame(frame);
})();

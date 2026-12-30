// 여정 지도(첫 화면). 3D 를 못 열면 글 목록으로 돌아간다.
try{
// 단계 글은 index.html 의 #plain 목록에 있다. 하는 일은 소싱·스마트스토어 소개 글에 있는 것만 적는다.
const ST=[...document.querySelectorAll('#plain>li')].map(l=>({n:l.dataset.n,say:l.querySelector('h2').textContent,do:[...l.querySelectorAll('li')].map(x=>x.textContent)}));
const $=i=>document.getElementById(i), map=$('map'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=-1;
$('pins').innerHTML=ST.map((s,i)=>`<button class="pin" data-i="${i}"><b>${i+1}</b>${s.say}</button>`).join('');
$('steps').innerHTML=ST.map((s,i)=>`<button data-i="${i}">${s.n}</button>`).join('');
const pins=[...$('pins').children], steps=[...$('steps').children];
const show=i=>{cur=i;const on=i>=0;map.classList.toggle('focus',on);$('panel').hidden=$('steps').hidden=!on;if(!on)return;
 const s=ST[i];if(window.gtag)gtag('event','journey_step',{step:s.n});$('body').innerHTML=`<h2>${s.say}</h2><h3>포트린이 하는 일</h3><ul>${s.do.map(d=>`<li>${d}</li>`).join('')}</ul>`;
 $('next').textContent=i<6?`다음: ${ST[i+1].n}`:'처음으로';
 $('panel').style.animation='none';void $('panel').offsetWidth;$('panel').style.animation='';
 steps.forEach((b,k)=>k==i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
 $('steps').scrollTo({left:steps[i].offsetLeft-40,behavior:still?'auto':'smooth'})};
map.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)});
window.mapShow=show;$('back').onclick=()=>{const p=cur;show(-1);pins[p].focus({preventScroll:true})};$('next').onclick=()=>show(cur<6?cur+1:-1);
addEventListener('keydown',e=>{if(cur<0||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key=='Escape')show(-1);if(e.key=='ArrowRight'&&cur<6)show(cur+1);if(e.key=='ArrowLeft'&&cur>0)show(cur-1)});
// 고른 단계를 문의 칸에 미리 적어 준다. 이미 직접 쓴 글은 건드리지 않는다.
let auto='';$('ask').addEventListener('click',()=>{if(window.gtag)gtag('event','consult_click',{where:'map_'+ST[cur].n});const m=$('ms');if(!m.value||m.value==auto)m.value=auto=`[${ST[cur].n}] ${ST[cur].say}`});

// ---------- 3D ----------
const T=THREE, R=new T.WebGLRenderer({canvas:$('cv'),antialias:true});
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene, SEA=0x1775BB,lin=c=>new T.Color(c).convertSRGBToLinear();S.background=lin(SEA);
const cam=new T.PerspectiveCamera(17,1,1,300);
S.add(new T.HemisphereLight(0xffffff,0x9cc4e6,.78));
const sun=new T.DirectionalLight(0xfff4dd,.5);sun.position.set(-14,26,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun);
const M={},mat=(c,o)=>M[c+(o||'')]??=new T.MeshStandardMaterial({color:lin(c),roughness:o=='g'?.25:.75});
const W=0xffffff,PALE=0xDCEAF5,BLUE=0x2B3990,SKY=0x64B5EC,YEL=0xFFC21A,DARK=0x17204F,GR=0xA9BFD4;
const mk=(g,c,p,x=0,y=0,z=0)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const rb=(w,h,d,r=.08)=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape,a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);
 const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-r),bevelEnabled:true,bevelSize:0,bevelThickness:r/2,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-r)/2);return g};
const box=(p,w,h,d,c,x,y,z,r)=>mk(rb(w,h,d,r),c,p,x,y+h/2,z), cyl=(p,r1,r2,h,c,x,y,z,n=32)=>mk(new T.CylinderGeometry(r1,r2,h,n),c,p,x,y+h/2,z);
const mug=(p,c,s,x,y,z)=>{const g=new T.Group;g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(g,.42,.38,.9,c,0,0,0);const i=mk(new T.CircleGeometry(.35,28),DARK,g,0,.905,0);i.rotation.x=-Math.PI/2;i.castShadow=false;const h=mk(new T.TorusGeometry(.25,.075,10,24),c,g,.47,.45,0);return g};
const parcel=(p,s,x,y,z)=>{const g=new T.Group;g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);box(g,1,.8,.8,YEL,0,0,0,.05);box(g,.2,.815,.815,W,0,-.005,0,.04);return g};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return new T.MeshBasicMaterial({map:t})};
const an=[]; // 매 장면 움직임 (시간, 이 섬이 켜졌는지)
const isl=ST.map((s,i)=>{const g=new T.Group;S.add(g);cyl(g,2.75,2.95,.5,W,0,-.32,0,64);const f=mk(new T.CylinderGeometry(3.25,3.25,.06,64),new T.MeshBasicMaterial({color:lin(0x4FA9E6)}),g,0,-.2,0);f.castShadow=false;return g});
{// 1 제품: 여러 후보 가운데 하나를 돋보기로 고른다
 const g=isl[0];[[-1.5,.55,-.9],[-.1,.9,-1.3],[1.4,.6,-.9]].forEach(([x,h,z])=>cyl(g,.62,.62,h,PALE,x,.18,z));
 cyl(g,.3,.36,.9,SKY,-1.5,.73,-.9);cyl(g,.13,.2,.3,SKY,-1.5,1.63,-.9);
 mk(new T.SphereGeometry(.46,32,20),BLUE,g,1.4,1.24,-.9);
 box(g,.75,.95,.5,GR,-.1,1.08,-1.3,.12);
 cyl(g,.95,1.05,.35,BLUE,-.1,.18,.75);const m=mug(g,YEL,1.05,-.1,.53,.75);
 const L=new T.Group;g.add(L);mk(new T.TorusGeometry(.95,.11,14,48),DARK,L);const gl=mk(new T.CircleGeometry(.9,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,depthWrite:false}),L);gl.castShadow=false;const h=cyl(L,.12,.14,1.2,DARK,0,-2.2,0);L.rotation.z=.6;
 an[0]=(t,on)=>{L.position.set(-.05+Math.sin(t*.9)*.35,1.35+Math.sin(t*1.7)*.08,1.95);m.rotation.y=t*.7}}
{// 2 공장
 const g=isl[1];box(g,3.3,1.5,2,BLUE,.1,.18,-.6);
 for(let i=0;i<3;i++){const s=new T.Shape;s.moveTo(0,0);s.lineTo(1.1,0);s.lineTo(0,.75);const r=mk(new T.ExtrudeGeometry(s,{depth:2,bevelEnabled:false}),i%2?SKY:W,g,-1.55+i*1.1,1.68,-1.6)}
 for(let i=0;i<4;i++)box(g,.45,.45,.06,YEL,-1.15+i*.62,.85,.43,.04);box(g,.75,.95,.08,DARK,1.35,.18,.43,.03);
 const ch=[[-1.95,-1.3],[-1.95,-.5]];ch.forEach(([x,z])=>{cyl(g,.2,.27,2.9,W,x,.18,z);cyl(g,.215,.225,.3,YEL,x,2.6,z)});
 const pf=ch.flatMap(([x,z],k)=>[0,1,2].map(j=>{const m=mk(new T.SphereGeometry(.3,16,12),W,g,x,3.2,z);m.receiveShadow=false;m.castShadow=false;m.u=[x,z,j/3+k*.17];return m}));
 [[-.9,1.5],[.2,1.75]].forEach(([x,z])=>box(g,.75,.6,.6,PALE,x,.18,z));
 an[1]=t=>pf.forEach(m=>{const f=(t*.28+m.u[2])%1;m.position.set(m.u[0]+f*(port?.5:-.5),3.1+f*(port?.7:1.6),m.u[1]);m.scale.setScalar(.35+Math.sin(f*Math.PI)*.95)})}
{// 3 샘플과 양산: 줄지어 나오다 검사 문을 지나면 노란 제품이 된다
 const g=isl[2];box(g,4.7,.3,1.1,DARK,0,.75,.2,.12);[-1.8,0,1.8].forEach(x=>box(g,.22,.6,.8,GR,x,.18,.2));
 box(g,.35,2.1,.35,BLUE,0,.18,-.65);box(g,.35,2.1,.35,BLUE,0,.18,1.05);box(g,.6,.45,2.1,BLUE,0,2.2,.2,.1);const lamp=mk(new T.SphereGeometry(.17,20,14),YEL,g,0,2.8,.2);
 const row=[...Array(5)].map(()=>[mug(g,GR,.72,0,1.06,.2),mug(g,YEL,.72,0,1.06,.2)]);
 an[2]=t=>row.forEach((r,k)=>{const f=((t*.12+k/5)%1),x=-2.1+f*4.2,s=.72*Math.min(1,f*12,(1-f)*12);r.forEach((m,j)=>{m.position.x=x;m.visible=j?x>0:x<=0;m.scale.setScalar(Math.max(.01,s))})})}
{// 4 수입: 컨테이너선과 항구 크레인
 const g=isl[3];const wa=mk(new T.CylinderGeometry(2.62,2.62,.04,64),new T.MeshStandardMaterial({color:lin(0x3C97DA),roughness:.6}),g,0,.18,0);wa.castShadow=false;box(g,3.6,.35,1,PALE,0,.18,-1.75,.05);const sh=new T.Group;g.add(sh);
 const s=new T.Shape;s.moveTo(-2.3,-.62);s.lineTo(1.7,-.62);s.quadraticCurveTo(2.6,-.5,3.1,0);s.quadraticCurveTo(2.6,.5,1.7,.62);s.lineTo(-2.3,.62);const hull=mk(new T.ExtrudeGeometry(s,{depth:.75,bevelEnabled:false}),BLUE,sh,0,0,0);hull.rotation.x=-Math.PI/2;
 box(sh,.8,1.3,1,W,-1.8,.75,0);box(sh,.82,.22,1.02,DARK,-1.8,1.6,0,.02);cyl(sh,.17,.2,.5,YEL,-1.95,2.05,0);
 const C=[W,YEL,SKY,GR,W,SKY];for(let i=0;i<6;i++)box(sh,.85,.55,1.05,C[i],-.75+(i%3)*.95,.75+(i/3|0)*.57,0,.03);sh.scale.setScalar(.92);sh.rotation.y=-.08;
 [[-1.6,-1.9],[-.3,-1.9]].forEach(([x,z])=>box(g,.2,3.4,.2,W,x,.1,z,.03));box(g,1.6,.24,.24,W,-.95,3.4,-1.9,.03);const bm=box(g,.26,.26,4.4,YEL,-.95,3.6,-.4,.03);
 const ct=new T.Group;g.add(ct);box(ct,.9,.55,.6,YEL,0,-.55,0,.03);const rope=mk(new T.CylinderGeometry(.025,.025,1,6),DARK,ct,0,.5,0);
 an[3]=t=>{sh.position.set(0,.02+Math.sin(t*1.3)*.05,1.35);sh.rotation.z=Math.sin(t)*.015;const h=2.55+Math.sin(t*.8)*.45;ct.position.set(-.95,h,.9+Math.cos(t*.8)*.4);rope.scale.y=3.6-h;rope.position.y=(3.6-h)/2}}
{// 5 스토어: 휴대폰 속 가게
 const g=isl[4];const p=new T.Group;p.position.set(-.1,.18,.35);p.scale.setScalar(1.12);p.rotation.set(-.12,.14,0);g.add(p);box(p,2.35,4,.28,DARK,0,0,0,.26);
 const scr=mk(new T.PlaneGeometry(2.08,3.7),tex(520,925,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#DCEAF5';c.fillRect(0,170,w,390);c.fillStyle='#17204F';c.font='800 40px "Pretendard Variable",sans-serif';c.fillText('내 스토어',36,136);c.font='800 46px "Pretendard Variable",sans-serif';c.fillText('첫 번째 상품',36,640);c.fillStyle='#C9D8E6';c.fillRect(36,675,330,22);c.fillRect(36,714,230,22);c.fillStyle='#FFC21A';c.beginPath();c.moveTo(66,790);c.arcTo(484,790,484,880,28);c.arcTo(484,880,36,880,28);c.arcTo(36,880,36,790,28);c.arcTo(36,790,484,790,28);c.fill();c.fillStyle='#17204F';c.textAlign='center';c.font='800 40px "Pretendard Variable",sans-serif';c.fillText('구매하기',w/2,850)}),p,0,2,.16);scr.castShadow=scr.receiveShadow=false;
 for(let i=0;i<6;i++){const a=box(p,.42,.12,.85,i%2?W:SKY,-1.05+i*.42,3.82,.42,.05);a.rotation.x=.35}
 const m=mug(p,YEL,1.05,0,1.85,.75);an[4]=t=>{m.rotation.y=t*.8;m.position.y=1.8+Math.sin(t*1.6)*.07}}
{// 6 광고와 행사: 확성기
 const g=isl[5];const h=new T.Group;h.position.set(-.35,1.95,-.2);h.rotation.set(.15,-.45,.22);g.add(h);
 const c=mk(new T.CylinderGeometry(1.25,.42,1.8,48,1,true),new T.MeshStandardMaterial({color:lin(YEL),roughness:.6,side:T.DoubleSide}),h,.5,0,0);c.rotation.z=-Math.PI/2;const rm=mk(new T.TorusGeometry(1.25,.09,12,48),W,h,1.4,0,0);rm.rotation.y=Math.PI/2;
 const b=mk(new T.CylinderGeometry(.44,.44,.85,32),BLUE,h,-.8,0,0);b.rotation.z=Math.PI/2;box(h,.32,1.1,.32,DARK,-.65,-1.35,0,.1);cyl(g,.75,.9,.45,PALE,-.9,.18,-.1);
 const tg=[...Array(5)].map((_,k)=>{const d=mk(rb(.5,.34,.1,.09),[W,SKY,BLUE,W,SKY][k],g);d.k=k;return d});
 an[5]=t=>{h.rotation.z=.22+Math.sin(t*5)*.018;tg.forEach(d=>{const f=(t*.3+d.k/5)%1;d.position.set(1+f*1.9,2.3+f*1.1+Math.sin(d.k*2.1)*f*1.1,.35+f*.8+Math.cos(d.k*2.6)*f);d.rotation.set(0,-.3,Math.sin(t*2+d.k)*.25);d.scale.setScalar(Math.max(.01,Math.sin(f*Math.PI)*1.35))})}}
{// 7 재고와 고객: 창고 선반과 배송차
 const g=isl[6];[-1.75,0,1.75].forEach(x=>[-1.75,-.95].forEach(z=>box(g,.12,3,.12,BLUE,x,.18,z,.02)));[.45,1.4,2.35].forEach((y,r)=>{box(g,3.7,.12,1,W,0,y,-1.35,.03);for(let i=0;i<5;i++)if((i+r*2)%5!=3)box(g,.56,.52+.12*((i+r)%2),.65,(i*2+r)%4==1?YEL:(i+r)%2?PALE:SKY,-1.35+i*.68,y+.12,-1.35,.04)});
 const v=new T.Group;g.add(v);box(v,1.75,1.15,1,W,-.35,.28,0,.1);box(v,.75,.78,.96,YEL,.88,.28,0,.14);box(v,.3,.34,.98,DARK,1.03,.66,0,.05);const wh=[-.8,.75].flatMap(x=>[-.5,.5].map(z=>{const w=mk(new T.CylinderGeometry(.24,.24,.16,20),DARK,v,x,.24,z);w.rotation.x=Math.PI/2;return w}));
 const pc=parcel(v,.55,-.35,.62,.38);an[6]=t=>{v.position.set(Math.sin(t*.6)*.45,.17+Math.abs(Math.sin(t*9))*.012,1.05)}}

// 자리: 넓은 화면은 옆으로, 휴대폰은 위에서 아래로 두 줄 지그재그
const LAND=[[-13.4,4.6],[-7.3,1.2],[-3.6,6],[.9,-.3],[5.4,5.4],[8.9,-2.6],[13.4,3]], PORT=[[-3.6,-10.6],[3.6,-8],[-3.6,-4.4],[3.6,-1.4],[-3.6,2],[3.6,5],[-3.6,8.6]];
let route=null,dots=null,P=[],port=null;const dotG=new T.SphereGeometry(.2,12,8),dotM=new T.MeshBasicMaterial({color:lin(YEL)});
const place=()=>{const L=port?PORT:LAND;P=L.map(([x,z])=>new T.Vector3(x,0,z));isl.forEach((g,i)=>g.position.copy(P[i]));
 route=new T.CatmullRomCurve3(P,false,'catmullrom',.6);if(dots)S.remove(dots);const pts=route.getSpacedPoints(port?60:84).filter(q=>P.every(c=>c.distanceTo(q)>2.95));dots=new T.InstancedMesh(dotG,dotM,pts.length);const m=new T.Matrix4;pts.forEach((q,i)=>dots.setMatrixAt(i,m.makeScale(1,.4,1).setPosition(q.x,-.12,q.z)));S.add(dots)};
const sea=mk(new T.PlaneGeometry(400,400),new T.MeshBasicMaterial({color:lin(SEA)}),S,0,-.3,0);sea.rotation.x=-Math.PI/2;sea.castShadow=sea.receiveShadow=false;
const shade=mk(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.16}),S,0,-.24,0);shade.rotation.x=-Math.PI/2;shade.castShadow=false;
const wv=new T.InstancedMesh(rb(1,.03,.09,.01),new T.MeshBasicMaterial({color:lin(0x4A9FDB)}),90);S.add(wv);const wp=[...Array(90)].map((_,i)=>[((i*37.7)%64)-32,((i*23.3)%52)-26,.5+((i*7)%10)/9,i]);
const trav=new T.Group;S.add(trav);const tb=parcel(trav,1.15,0,0,0); // 섬 사이를 건너가는 제품 상자

const C0={t:new T.Vector3,d:50,p:.86,sx:0,sy:0},C1={t:new T.Vector3,d:50,p:.86,sx:0,sy:0},v=new T.Vector3;let W0=1,H0=1,ov=null;
const put=c=>{cam.position.set(c.t.x+(c.yaw||0),c.t.y+Math.sin(c.p)*c.d,c.t.z+Math.cos(c.p)*c.d);cam.lookAt(c.t);cam.setViewOffset(W0,H0,c.sx*W0,c.sy*H0,W0,H0);cam.updateMatrixWorld()};
// 일곱 섬과 말풍선이 제목을 가리지 않고 다 들어오는 거리를 찾는다
const fit=()=>{const pit=port?.95:.8,mx=port?.99:.95;let best={t:new T.Vector3(0,0,0),d:160,p:pit,sx:0,sy:0};
 for(let d=50;d<200;d+=2){let lo=1e9,hi=-1e9,ok=true;const c={t:new T.Vector3(0,0,0),d,p:pit,sx:0,sy:0};put(c);
  for(const q of P)for(const[x,y,z]of[[-3,0,0],[3,0,0],[0,0,3],[0,port?4.6:4.8,0]]){v.set(q.x+x,y,q.z+z).project(cam);if(Math.abs(v.x)>mx)ok=false;lo=Math.min(lo,v.y);hi=Math.max(hi,v.y)}
  const top=port?1-2*(238/H0):.62,bot=-.95;if(ok&&hi-lo<=top-bot){c.sy=(bot+(top-bot-(hi-lo))*(port?.5:.25)-lo)/2;best=c;break}}
 ov=best};
const goal=()=>{if(cur<0){Object.assign(C1,ov,{t:C1.t.copy(ov.t)});return}const q=P[cur];C1.t.set(q.x,1.55,q.z);C1.p=.42;C1.d=port?43:28;C1.sx=port?0:-.2;C1.sy=port?.215:-.01};
const size=()=>{if(!map.clientWidth)return;W0=map.clientWidth;H0=map.clientHeight;const p=W0/H0<.85;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix();if(p!==port){port=p;place()}fit();goal();Object.assign(C0,C1,{t:C1.t.clone()})};
size();new ResizeObserver(size).observe(map);
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(map);
let tp=0,last=performance.now(),mx=0;map.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')mx=e.clientX/W0-.5});
const mm=new T.Matrix4;
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;const t=still?1.2:now/1000;goal();
 const k=still?1:1-Math.exp(-dt*3.6);C0.t.lerp(C1.t,k);for(const a of['d','p','sx','sy'])C0[a]+=(C1[a]-C0[a])*k;C0.yaw=still?0:(C0.yaw||0)+(mx*(cur<0?3:4)-(C0.yaw||0))*k*.6;put(C0);
 an.forEach((f,i)=>f(t+i*1.7));isl.forEach((g,i)=>{const on=cur<0||cur==i;g.position.y+=((on?0:-9)-g.position.y)*k;g.scale.setScalar(g.scale.x+((cur<0?.86:1)-g.scale.x)*k);g.visible=g.position.y>-8.5});dots.visible=cur<0;
 // 상자: 전체 보기에서는 계속 여행하고, 단계를 고르면 그 섬으로 간다
 if(cur<0){if(!still)tp=(tp+dt*.22)%6.6}else tp+=(cur-tp)*Math.min(1,k*1.1);
 const a=Math.min(6,tp),f=a%1,e=cur<0?Math.min(1,Math.max(0,(f-.35)/.65)):f,i0=Math.min(5,a|0),ez=a>=6?1:e*e*(3-2*e);
 const A=P[i0],B=P[i0+1];trav.position.set(A.x+(B.x-A.x)*ez,.2+Math.sin(ez*Math.PI)*3,A.z+(B.z-A.z)*ez+2.1*(1-Math.sin(ez*Math.PI)*.4));trav.rotation.y=ez*Math.PI*2+.4;trav.visible=cur<0;
 wp.forEach(([x,z,s,i])=>{const o=Math.sin(t*.8+i);v.set(x,-.26,z).project(cam);const hid=port?(cur<0&&v.y>.4):(cur<0?v.x<-.25&&v.y>-.12:v.x<-.05);wv.setMatrixAt(i,mm.makeScale(hid?.0001:s*(.7+.3*o),1,1).setPosition(x+o*.4,-.26,z))});wv.instanceMatrix.needsUpdate=true;
 if(cur<0)pins.forEach((b,i)=>{v.set(P[i].x,[3,4.5,3.4,4.5,5.2,3.8,3.7][i],P[i].z).project(cam);const w=b.offsetWidth/2+8;b.style.transform=`translate(${Math.max(w,Math.min(W0-w,(v.x+1)/2*W0))}px,${(1-v.y)/2*H0}px) translate(-50%,-100%)`});
 R.render(S,cam)};
requestAnimationFrame(frame);
}catch(e){console.warn(e);document.documentElement.classList.remove('gl');document.getElementById('bar').classList.add('solid')}

// 「처음부터 따라가기」를 누르면 켜지는 제품의 여정. tour.js 가 부른다.
function startTrip(){
const $=i=>document.getElementById(i), view=$('view'), trip=$('trip'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- 그림 도구 (여정 지도 시안과 같은 부품) ----------
const T=THREE,R=new T.WebGLRenderer({canvas:$('cv2'),antialias:true}),lin=c=>new T.Color(c).convertSRGBToLinear();
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene,cam=new T.PerspectiveCamera(20,1,1,300);
S.add(new T.HemisphereLight(0xffffff,0x9cc4e6,.78));const sun=new T.DirectionalLight(0xfff4dd,.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const M={},mat=(c,o)=>M[c+(o||'')]??=new T.MeshStandardMaterial({color:lin(c),roughness:o=='g'?.25:.75});
const W=0xffffff,PALE=0xDCEAF5,BLUE=0x2B3990,SKY=0x64B5EC,YEL=0xFFC21A,DARK=0x17204F,GR=0xA9BFD4;
const mk=(g,c,p,x=0,y=0,z=0)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const rb=(w,h,d,r=.08)=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape,a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);
 const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-r),bevelEnabled:true,bevelSize:0,bevelThickness:r/2,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-r)/2);return g};
const box=(p,w,h,d,c,x,y,z,r)=>mk(rb(w,h,d,r),c,p,x,y+h/2,z), cyl=(p,r1,r2,h,c,x,y,z,n=32)=>mk(new T.CylinderGeometry(r1,r2,h,n),c,p,x,y+h/2,z);
const mug=(p,c,s,x,y,z)=>{const g=new T.Group;g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(g,.42,.38,.9,c,0,0,0);const i=mk(new T.CircleGeometry(.35,28),DARK,g,0,.905,0);i.rotation.x=-Math.PI/2;i.castShadow=false;const h=mk(new T.TorusGeometry(.25,.075,10,24),c,g,.47,.45,0);return g};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.redraw=()=>{const q=c.getContext('2d');q.textAlign='start';f(q,w,h);t.needsUpdate=true};t.encoding=T.sRGBEncoding;t.anisotropy=4;return new T.MeshBasicMaterial({map:t})};
const grp=(x,y=0,z=0)=>{const g=new T.Group;g.position.set(x,y,z);S.add(g);return g};
const ground=mk(new T.PlaneGeometry(500,300),new T.MeshBasicMaterial({color:0xffffff}),S,40,-.02,0);ground.rotation.x=-Math.PI/2;ground.castShadow=false;ground.receiveShadow=false;
const shade=mk(new T.PlaneGeometry(200,60),new T.ShadowMaterial({opacity:.15}),S,40,0,0);shade.rotation.x=-Math.PI/2;shade.castShadow=false;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const an=[],pops=[],pop=(o,a,b)=>{pops.push({o,a,b,v:0});return o}; // a~b: 상자가 이 구간에 있을 때만 땅 위로 솟는다
const belt=(x0,x1)=>{const g=grp((x0+x1)/2),w=x1-x0;box(g,w,.32,1.7,DARK,0,.88,0,.14);for(let x=-w/2+.8;x<w/2;x+=2.4)box(g,.28,.9,1.2,GR,x,0,0);return g};
{// 공장: 회색 제품들 사이로 노란 머그컵 하나가 지나가고, 기계 안에서 상자에 담긴다
 pop(belt(-10,7),-99,9);const f=pop(grp(1.6,0,-6.2),-99,6.4);box(f,9,4.2,4,BLUE,0,0,0);for(let i=0;i<3;i++){const s=new T.Shape;s.moveTo(0,0);s.lineTo(3,0);s.lineTo(0,1.9);mk(new T.ExtrudeGeometry(s,{depth:4,bevelEnabled:false}),i%2?SKY:W,f,-4.5+i*3,4.2,-2)}for(let i=0;i<4;i++)box(f,1.1,1.1,.1,YEL,-3+i*2,1.9,2,.06);
 const m=pop(grp(-.5),-99,7.6);box(m,2.8,3,2.6,W,0,1.05,0,.2);[-1.42,1.42].forEach(x=>box(m,.06,1.55,1.75,DARK,x,1.2,0,.02));box(m,1.3,.7,.1,SKY,0,2.7,1.32,.08);const l=mk(new T.SphereGeometry(.24,20,14),YEL,m,0,4.25,0);
 const a=[-9.4,-7.9,-4.6,-3.1].map((x,i)=>mug(S,GR,1.05,x,1.2,0)),b=[3.6,5.2].map(x=>{const g=grp(x,1.2);box(g,1.25,1,1,PALE,0,0,0,.05);return g});
 [...a,...b].forEach(g=>pop(g,-99,8));an.push(t=>{l.scale.setScalar(1+Math.sin(t*5)*.08);a.forEach((g,i)=>g.position.y=1.2+Math.max(0,Math.sin(t*3+i))*.03)})}
const crane=(x,a,b)=>{const g=pop(grp(x,0,-2.6),a,b);[-1.5,1.5].forEach(d=>box(g,.34,6.9,.34,W,d,0,0,.05));box(g,3.5,.4,.4,W,0,6.7,0,.05);box(g,9.4,.45,.45,YEL,0,7.1,2.6,.05);box(g,.4,.4,3,YEL,0,7.1,1.3,.05)};crane(9.9,-1,14.5);crane(34.6,26,38.6);
const hook=new T.Mesh(new T.CylinderGeometry(.045,.045,1,8),mat(DARK));S.add(hook);
{// 바다
 const s=mk(new T.PlaneGeometry(22,300),new T.MeshBasicMaterial({color:lin(0x1775BB),transparent:true}),S,22.4,-.005,0);s.rotation.x=-Math.PI/2;s.castShadow=s.receiveShadow=false;
 const w=[...Array(34)].map((_,i)=>{const m=mk(rb(1.3,.04,.12,.01),new T.MeshBasicMaterial({color:lin(0x4A9FDB)}),S,0,.02,0);m.castShadow=false;m.u=[12.5+(i*7.3)%20,-14+(i*5.7)%22,i];return m});an.push((t,q,x)=>{s.material.opacity=cl((x-1)/5)*cl((39-x)/3);w.forEach(m=>{m.visible=x>7&&x<37;const o=Math.sin(t+m.u[2]);m.position.set(m.u[0]+o*.4,.02,m.u[1]);m.scale.x=.7+o*.3})})}
const ship=pop(grp(13.5),0,39.5);{const s=new T.Shape;s.moveTo(-4,-1.15);s.lineTo(3,-1.15);s.quadraticCurveTo(4.6,-.9,5.4,0);s.quadraticCurveTo(4.6,.9,3,1.15);s.lineTo(-4,1.15);const h=mk(new T.ExtrudeGeometry(s,{depth:1.5,bevelEnabled:false}),BLUE,ship);h.rotation.x=-Math.PI/2;box(ship,1.5,2.5,1.9,W,-3.1,1.5,0);box(ship,1.54,.42,1.94,DARK,-3.1,3.1,0,.03);cyl(ship,.32,.38,.9,YEL,-3.3,4,0);
 [[-1.35,W],[1.6,SKY]].forEach(([x,c],i)=>[0,1].forEach(k=>box(ship,1.35,.9,1.9,k?(i?W:GR):c,x,1.5+k*.92,0,.04)));box(ship,1.3,.9,1.9,PALE,3.1,1.5,0,.04)}
{// 통관
 pop(belt(36.6,49.5),29,52);const g=pop(grp(43.2),33,51);[-1.35,1.35].forEach(z=>box(g,1,4,.55,BLUE,0,0,z,.1));box(g,1.3,1.1,3.7,BLUE,0,3.7,0,.14);const si=mk(new T.PlaneGeometry(2.9,.8),tex(580,160,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#17204F';c.font='800 92px "Pretendard Variable",sans-serif';c.textAlign='center';c.fillText('인천 통관',w/2,112)}),g,0,5.35,1.9);si.castShadow=false;box(g,3.1,.98,.12,DARK,0,4.86,1.82,.06);
 const b=pop(grp(47,0,-7),34,50.5);box(b,14,3.2,3.6,W,0,0,0);for(let i=0;i<8;i++)box(b,1.2,1.3,.1,SKY,-5.6+i*1.6,1,1.8,.05);[[-3.6,.2],[-2.3,.2],[3.2,.2],[4.6,.2]].forEach(([x],i)=>{if(x<0)return;const q=pop(grp(43.2+x*1.25+.6,1.2),33,51.5);box(q,1.2,.95,1,i%2?PALE:GR,0,0,0,.05)})}
const lampG=pop(new T.Group,33,51);S.add(lampG);const lampM=mk(new T.SphereGeometry(.3,20,14),YEL,lampG,43.2,5.15,-1);
{// 스토어
 const p=pop(grp(56.2,0,-.9),44,61.5);p.rotation.y=-.1;box(p,5,8.4,.55,DARK,0,.1,0,.5);const s=mk(new T.PlaneGeometry(4.5,7.8),tex(675,1170,(c,w,h)=>{const F=(z)=>`800 ${z}px "Pretendard Variable",sans-serif`;c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#17204F';c.font=F(52);c.fillText('내 스토어',46,190);c.fillStyle='#DCEAF5';c.fillRect(0,230,w,520);c.fillStyle='#17204F';c.font=F(58);c.fillText('첫 번째 상품',46,850);c.fillStyle='#C9D8E6';c.fillRect(46,890,430,26);c.fillRect(46,936,300,26);c.fillStyle='#FFC21A';c.fillRect(46,1010,w-92,112);c.fillStyle='#17204F';c.textAlign='center';c.font=F(50);c.fillText('구매하기',w/2,1084)}),p,0,4.3,.3);s.castShadow=s.receiveShadow=false;
 for(let i=0;i<8;i++){const a=box(p,.68,.2,1.5,i%2?W:SKY,-2.38+i*.68,8,.7,.07);a.rotation.x=.35}
 const h=[...Array(7)].map((_,k)=>{const m=mk(rb(.95,.62,.16,.16),k%2?W:SKY,S);m.k=k;return m});an.push((t,q)=>h.forEach(m=>{const f=(t*.2+m.k/7)%1,s=Math.sin(f*Math.PI)*Math.min(1,Math.max(0,(q-.65)*25))*Math.min(1,Math.max(0,(.8-q)*25));m.position.set(56.2+Math.cos(m.k*2.2)*(3.3+f),2.4+f*5.6,1.1);m.rotation.z=Math.sin(t+m.k)*.2;m.scale.setScalar(Math.max(.001,s))}))}
const van=pop(grp(65),50,999);{box(van,3.6,.5,1.9,DARK,-.3,.5,0,.1);box(van,3,.45,.14,W,-.9,1,.88,.04);box(van,3,.45,.14,W,-.9,1,-.88,.04);box(van,.14,.45,1.9,W,-2.4,1,0,.04);box(van,1.5,1.9,1.9,W,1.4,.7,0,.22);box(van,.72,.75,1.94,DARK,1.72,1.6,0,.08)}const wh=[-1.4,1.3].flatMap(x=>[-.95,.95].map(z=>{const w=mk(new T.CylinderGeometry(.48,.48,.3,24),DARK,van,x,.48,z);w.rotation.x=Math.PI/2;cyl(w,.2,.2,.32,W,0,-.16,0,6);return w}));
{// 길가 창고와 집
 const w=pop(grp(71.5,0,-5.8),57,78.5);box(w,11,4.6,4,SKY,0,0,0);box(w,11.4,.5,4.4,W,0,4.6,0);[-3.4,0,3.4].forEach((x,i)=>{box(w,2.5,2.9,.1,i==1?DARK:W,x,0,2,.04)});[[-.5,0],[.5,0],[0,.8]].forEach(([x,y])=>{const q=pop(grp(71.5+x,y,-3.2),57,78.5);box(q,.95,.8,.8,YEL,0,0,0,.05)});
 const h=pop(grp(84.2,0,-3.6),70,999);box(h,7,4.6,4,W,0,0,0);const s=new T.Shape;s.moveTo(-4.1,0);s.lineTo(4.1,0);s.lineTo(0,2.9);mk(new T.ExtrudeGeometry(s,{depth:4.9,bevelEnabled:false}),BLUE,h,0,4.6,-2.4);box(h,1.2,1.3,.12,SKY,2.3,1.9,2,.05);box(h,1.2,1.3,.12,SKY,-2.3,1.9,2,.05);box(h,1.9,3.2,.1,DARK,0,.12,2,.03);box(h,3,.16,2.2,PALE,0,0,3,.05);
 [79.2,89.4].forEach((x,i)=>{const t=pop(grp(x,0,-1.8-i),72,999);cyl(t,.18,.22,1.2,DARK,0,0,0);mk(new T.SphereGeometry(1.15,24,18),0x64B5EC,t,0,2.1,0);mk(new T.SphereGeometry(.8,24,18),0x64B5EC,t,.3,3.1,0)})}
const door=pop(new T.Group,70,999);door.position.set(83.3,.12,-1.48);S.add(door);box(door,1.8,3.1,.14,SKY,.9,0,0,.05);mk(new T.SphereGeometry(.1,12,8),DARK,door,1.55,1.5,.14);
// 주인공
const hero=new T.Group;S.add(hero);const hm=mug(hero,YEL,1.15,0,0,0),hb=new T.Group;hero.add(hb);box(hb,1.6,1.3,1.4,YEL,0,0,0,.05);const tape=box(hb,.34,1.312,1.42,W,0,-.006,0,.04),inn=mk(new T.PlaneGeometry(1.44,1.24),DARK,hb,0,1.306,0);inn.rotation.x=-Math.PI/2;inn.castShadow=false;const flap=[-1,1].map(d=>{const g=new T.Group;g.position.set(.8*d,1.31,0);hb.add(g);box(g,.79,.05,1.38,0xFFD257,-.395*d,0,0,.02);return g});

// ---------- 이동 경로: [시작, 끝, x0,y0, x1,y1, 튀는 높이] ----------
const Z=[[0,.17,-6.6,1.2,6,1.2,0],[.17,.24,6,1.2,13.63,1.5,3.1],[.24,.4,13.63,1.5,31,1.5,0],[.4,.47,31,1.5,38,1.2,3.1],[.47,.6,38,1.2,48.6,1.2,0],[.6,.67,48.6,1.2,56.2,4.4,1.6],[.67,.77,56.2,4.4,56.2,4.4,0],[.77,.82,56.2,4.4,64.2,1,2.4],[.82,.89,64.2,1,78,1,0],[.89,.92,78,1,84.2,.16,2.6],[.92,1,84.2,.16,84.2,.16,0]];
const CUT=[.055,.21,.43,.63,.8,.905,1.01],BG=[0xDCEAF5,0xDCEAF5,0x1775BB,0xE9EEF3,0x2B3990,0xCFE3F3,0xF4F8FB].map(lin),NAMES=['공장','바다','통관','스토어','배송','문 앞'],GO=[.1,.32,.535,.71,.85,.985];
$('tsteps').innerHTML=NAMES.map((n,i)=>`<button data-i="${i}"><i></i>${n}</button>`).join('');const bars=[...$('tsteps').querySelectorAll('i')],say=[...$('say').children];
$('tsteps').onclick=e=>{const b=e.target.closest('button');if(b)scrollTo({top:trip.offsetTop+GO[+b.dataset.i]*(trip.offsetHeight-innerHeight),behavior:still?'auto':'smooth'})};
let W0,H0,port,p=0,cur=-1,vis=true,cx=null,cy=3;const bg=BG[0].clone();ground.material.color=bg;const bgS=bg.clone();S.background=bgS;
const size=()=>{if(!view.clientWidth)return;W0=view.clientWidth;H0=view.clientHeight;port=W0/H0<.85;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix()};size();new ResizeObserver(size).observe(view);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(trip);
let last=performance.now();const sm=x=>x*x*(3-2*x);
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;
 const r=trip.getBoundingClientRect(),want=cl(-r.top/(r.height-H0));p+=(want-p)*(still?1:1-Math.exp(-dt*7));const t=still?1:now/1000;
 const z=Z.find(z=>p<=z[1])||Z[10],f=cl((p-z[0])/(z[1]-z[0])),e=z[6]?sm(f):f,x=z[2]+(z[4]-z[2])*e,y=z[3]+(z[5]-z[3])*e+Math.sin(e*Math.PI)*z[6];
 const i=CUT.findIndex(c=>p<c);if(i!=cur){cur=i;say.forEach((d,k)=>{d.classList.toggle('on',k==i);d.inert=k!=i});const dk=i==2||i==4;view.classList.toggle('dark',dk);$('bar').classList.toggle('on-dark',dk)}
 bg.lerp(BG[i],still?1:1-Math.exp(-dt*5));bgS.copy(bg).convertLinearToSRGB();bars.forEach((b,k)=>{const a=k?CUT[k]:0,c=Math.min(1,CUT[k+1]);b.style.transform=`scaleX(${cl((p-a)/(c-a))})`});
 const store=sm(cl((p-.61)/.05))*sm(cl((.82-p)/.05)),sea=p>.24&&p<.4,open=sm(cl((p-.925)/.03)),rise=sm(cl((p-.945)/.035));
 const bob=p>.17&&p<.47?Math.sin(t*1.5)*.06:0;
 hero.position.set(x,y+(sea?bob:0)+store*Math.sin(t*1.6)*.1,store*1.3+cl((p-.89)/.03)*1.1);
 const boxed=x>-.5;hm.visible=!boxed||open>0;hb.visible=boxed;hm.position.y=boxed?.2+rise*1.75:0;hm.scale.setScalar(boxed?.98:1.15);hm.rotation.y=boxed?rise*t*.6:0;
 hero.rotation.y=store*(p-.6)*42*(p<.77?1:Math.max(0,(.82-p)/.05));if(p>=.82)hero.rotation.y=0;
 flap.forEach((g,k)=>g.rotation.z=(k?-1:1)*open*2.2);tape.visible=open<.02;
 ship.position.set(p<.24?13.5:p>.4?30.87:x-.13,bob,0);ship.rotation.z=Math.sin(t)*.008;van.position.set((p<.82?64.2:p>.89?78:x)+.9,Math.abs(Math.sin(t*11))*(p>.82&&p<.89?.03:0),0);wh.forEach(w=>w.rotation.y=-van.position.x/.48);
 const hang=(p>.17&&p<.24)||(p>.4&&p<.47);hook.visible=hang;if(hang){const top=7.2,b=y+1.3;hook.position.set(x,(top+b)/2,0);hook.scale.y=Math.max(.1,top-b)}
 lampM.scale.setScalar(1+cl(1-Math.abs(x-43.2)/2)*.9);door.rotation.y=-sm(cl((p-.9)/.04))*1.75;
 an.forEach(a=>a(t,p,x));pops.forEach(o=>{const on=x>=o.a&&x<=o.b;o.v+=((on?1:0)-o.v)*(still?1:1-Math.exp(-dt*7));o.o.scale.y=Math.max(.001,o.v);o.o.visible=o.v>.015});
 // 카메라는 상자를 옆에서 따라가고, 문장 자리(왼쪽·위)를 비워 둔다
 const k=still?1:1-Math.exp(-dt*6),end=cl((p-.91)/.05),tx=x+(port?0:1.2);cx=cx===null?tx:cx+(tx-cx)*k;const ty=2.7+store*1.5-end*.6;cy+=(ty-cy)*k;
 const d=(port?50:35)-(port?-13:3)*end+store*(port?2:1);cam.position.set(cx+d*.2,cy+d*.24,d*.95);cam.lookAt(cx,cy,0);cam.setViewOffset(W0,H0,port?0:-W0*.19,port?-H0*(.17+end*.03):-H0*.115,W0,H0);
 sun.position.set(cx-12,24,14);sun.target.position.set(cx,0,0);
 R.render(S,cam)};
requestAnimationFrame(frame);
document.fonts.load('800 40px "Pretendard Variable"','인천통관내스토어첫번째상품구매하기').then(()=>S.traverse(o=>{const m=o.material&&o.material.map;if(m&&m.redraw)m.redraw()})).catch(()=>{});
return {reset(){p=0;cur=-1}};
}

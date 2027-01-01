// 제품값 분해: 화면을 내리면 상자 하나(파는 값)가 일곱 층으로 열리고, 포장을 줄이면 층 두께가 바뀐다. 파는 값(전체 높이)은 그대로다.
if(document.documentElement.classList.contains('gl'))(()=>{
const $=i=>document.getElementById(i),view=$('cview'),sec=$('cost'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=THREE,R=new T.WebGLRenderer({canvas:$('cv3'),antialias:true}),lin=c=>new T.Color(c).convertSRGBToLinear();
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene,cam=new T.PerspectiveCamera(20,1,1,200);
S.add(new T.HemisphereLight(0xffffff,0x9cc4e6,.74));const sun=new T.DirectionalLight(0xfff4dd,.62);sun.position.set(-7,17,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:9,bottom:-9,near:1,far:50});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const M={},mat=c=>M[c]??=new T.MeshStandardMaterial({color:lin(c),roughness:.72});
const W=0xffffff,PALE=0xDCEAF5,BLUE=0x2B3990,SEA=0x1775BB,SKY=0x64B5EC,YEL=0xFFC21A,DARK=0x17204F,GR=0xA9BFD4,KRAFT=0xE9C58E;
const mk=(g,c,p,x=0,y=0,z=0)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const rb=(w,h,d,r=.05)=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape,a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-r),bevelEnabled:true,bevelSize:0,bevelThickness:r/2,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-r)/2);return g};
const box=(p,w,h,d,c,x,y,z,r)=>mk(rb(w,h,d,r),c,p,x,y+h/2,z),cyl=(p,r1,r2,h,c,x,y,z,n=28)=>mk(new T.CylinderGeometry(r1,r2,h,n),c,p,x,y+h/2,z);
const mug=(p,c,s,x,y,z,ry=0)=>{const g=new T.Group;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;p.add(g);cyl(g,.42,.38,.9,c,0,0,0);const i=mk(new T.CircleGeometry(.35,28),DARK,g,0,.905,0);i.rotation.x=-Math.PI/2;i.castShadow=false;mk(new T.TorusGeometry(.25,.075,10,24),c,g,.47,.45,0)};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;

// ---------- 층: [색, 큰 포장일 때 두께, 줄인 포장일 때 두께] 아래에서 위로. 합은 같다 ----------
const BW=3.5,BD=2.5,L=[[BLUE,.95,.95],[W,.3,.24],[SEA,.72,.4],[GR,.36,.36],[SKY,.56,.38],[DARK,.5,.5],[YEL,.36,.92]];
const YL=lin(YEL),PL=lin(0xFFF3CF),root=new T.Group;S.add(root);
const plate=(()=>{const s=new T.Shape,r=.1,a=BW/2-r,b=BD/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:6});g.rotateX(-Math.PI/2);return g})();
// 상자 겉면 인쇄: 로고, 바코드, 위쪽 표시. 층이 벌어지면 인쇄도 함께 갈라진다
const TOT=L.reduce((a,l)=>a+l[1],0),art=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;f(c.getContext('2d'),w,h,t);return t};
const front=art(1400,1500,(q,w,h,t)=>{const im=new Image;im.onload=()=>{const lw=820,lh=lw*im.height/im.width;q.drawImage(im,110,150,lw,lh);t.needsUpdate=true};im.src=document.querySelector('.bar .c').src;
 q.fillStyle='#17204F';let x=110;[9,4,14,6,4,18,8,4,10,16,5,8,20,4,9,12,5,7,16,4,12,6].forEach((b,i)=>{if(i%2==0)q.fillRect(x,h-430,b*1.5,270);x+=b*1.7});
 for(const X of [w-420,w-230]){q.beginPath();q.moveTo(X,h-420);q.lineTo(X+75,h-310);q.lineTo(X-75,h-310);q.fill();q.fillRect(X-22,h-315,44,120)}q.fillRect(w-505,h-172,360,18)});
const side=art(1000,1500,(q,w,h)=>{q.fillStyle='#17204F';q.lineWidth=16;q.strokeStyle='#17204F';q.strokeRect(150,h-560,w-300,390);for(let i=0;i<4;i++)q.fillRect(200,h-490+i*78,[560,400,500,300][i],22)});
const layers=L.map(([c,a,b],i)=>{const g=new T.Group;root.add(g);const m=new T.MeshStandardMaterial({color:lin(YEL),roughness:.8}),s=mk(plate,m,g),ob=new T.Group;g.add(ob);
 const dec=(tx,w,x,z,ry)=>{const gm=new T.PlaneGeometry(w,1);gm.translate(0,.5,0);const lo=L.slice(0,i).reduce((k,l)=>k+l[1],0)/TOT,hi=lo+a/TOT,u=gm.attributes.uv;for(let k=0;k<4;k++)u.setY(k,u.getY(k)?hi:lo);const p=new T.Mesh(gm,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));p.position.set(x,0,z);p.rotation.y=ry;g.add(p);return p};
 return{g,s,m,ob,a,b,c:lin(c),d:[dec(front,BW-.2,0,BD/2+.004,0),dec(side,BD-.2,BW/2+.004,0,Math.PI/2)]}});
const tape=[box(root,BW+.014,.55,.42,W,0,0,0,.004)],tapeM=tape[0].material=new T.MeshStandardMaterial({color:0xffffff,roughness:.5,transparent:true});

// ---------- 층 위에 놓이는 것들 ----------
const O=layers.map(l=>l.ob);
mug(O[0],YEL,.86,-1.05,0,.25,-.5);mug(O[0],W,.86,0,0,.25,-.5);mug(O[0],SKY,.86,1.05,0,.25,-.5); // 제품
const big=new T.Group,small=new T.Group;O[1].add(big,small); // 포장: 같은 자리에 큰 상자 4개 / 작은 상자 12개
const carton=(p,w,h,d,x,z)=>{box(p,w,h,d,KRAFT,x,0,z,.03);box(p,w*.2,h+.012,d+.012,SEA,x,-.004,z,.02)};
[-.62,.62].forEach(x=>[-.46,.46].forEach(z=>carton(big,1.14,.78,.84,x,z)));
[-1.02,-.34,.34,1.02].forEach(x=>[-.68,0,.68].forEach(z=>carton(small,.5,.44,.5,x,z)));
{const g=new T.Group;O[2].add(g);g.scale.setScalar(.34);g.position.set(-.1,.05,.1);const s=new T.Shape;s.moveTo(-4,-1.15);s.lineTo(3,-1.15);s.quadraticCurveTo(4.6,-.9,5.2,0);s.quadraticCurveTo(4.6,.9,3,1.15);s.lineTo(-4,1.15);const h=mk(new T.ExtrudeGeometry(s,{depth:1.1,bevelEnabled:false}),DARK,g);h.rotation.x=-Math.PI/2;box(g,1.3,1.7,1.9,W,-3.1,1.1,0,.08);box(g,1.34,.4,1.94,DARK,-3.1,2.1,0,.03);cyl(g,.3,.36,.6,YEL,-3.3,2.8,0);
 [[-1.4,YEL,W],[.1,W,SKY],[1.6,SKY,YEL],[3.0,YEL,null]].forEach(([x,a,b])=>[a,b].forEach((c,k)=>c!==null&&box(g,1.36,.82,1.9,c,x,1.1+k*.84,0,.04)));O[2].ship=g;
 for(let i=0;i<5;i++)box(O[2],.42,.012,.035,W,-1.3+i*.62,.003,.86-(i%2)*.14,.004)}
{const g=O[3];[0,1,2].forEach(i=>{const p=box(g,1.05,.03,1.35,W,-.72+i*.05,i*.034,.05-i*.03,.012);p.rotation.y=.18-i*.09});for(let i=0;i<4;i++){const b=box(g,[.6,.72,.5,.64][i],.006,.05,GR,-.66,.108,-.36+i*.16,.002);b.rotation.y=0}
 const ring=mk(new T.TorusGeometry(.17,.028,8,28),SEA,g,-.5,.115,.42);ring.rotation.x=Math.PI/2;ring.scale.z=.3;
 cyl(g,.4,.44,.2,DARK,.85,0,.1);cyl(g,.13,.2,.3,BLUE,.85,.2,.1);mk(new T.SphereGeometry(.21,24,16),YEL,g,.85,.6,.1)} // 세관 서류와 도장
{const g=O[4];[-1.5,-.5,.5].forEach(x=>[-.72,-.2].forEach(z=>box(g,.06,.86,.06,DARK,x,0,z,.01)));[.06,.46].forEach(y=>box(g,2.1,.04,.6,W,-.5,y,-.46,.01));[[-1.2,.1],[-.8,.1],[-.2,.1],[.2,.1],[-1.05,.5],[-.6,.5],[.12,.5]].forEach(([x,y],i)=>box(g,.34,.28,.4,i%3?KRAFT:YEL,x,y,-.46,.02));
 const v=new T.Group;g.add(v);v.position.set(.55,0,.62);v.scale.setScalar(.62);box(v,1.5,.95,.85,W,-.35,.18,0,.08);box(v,.6,.66,.82,YEL,.72,.18,0,.1);box(v,.3,.28,.84,DARK,.84,.5,0,.03);[-.75,.65].forEach(x=>[-.4,.4].forEach(z=>{const w=mk(new T.CylinderGeometry(.18,.18,.12,20),DARK,v,x,.18,z);w.rotation.x=Math.PI/2}))}
{const g=O[5];const ph=new T.Group;g.add(ph);ph.position.set(-.55,.44,0);ph.rotation.set(-.28,.12,0);box(ph,.56,.96,.07,W,0,-.48,0,.08);const sc=mk(new T.PlaneGeometry(.48,.86),new T.MeshBasicMaterial({map:art(280,500,(q)=>{q.fillStyle='#F4F8FB';q.fillRect(0,0,280,500);q.fillStyle='#64B5EC';q.fillRect(0,0,280,240);q.fillStyle='#FFC91F';q.fillRect(92,80,96,110);q.fillStyle='#17204F';q.fillRect(24,270,180,26);q.fillRect(24,312,120,18);q.fillStyle='#FFC91F';q.fillRect(24,400,232,66)})}),ph,0,0,.045);sc.castShadow=false;
 const hn=new T.Group;g.add(hn);hn.position.set(.75,.42,.05);hn.rotation.set(0,.5,.12);const c=mk(new T.CylinderGeometry(.36,.12,.62,28),SKY,hn);c.rotation.z=-Math.PI/2;const rm=mk(new T.TorusGeometry(.36,.035,8,28),W,hn,.31,0,0);rm.rotation.y=Math.PI/2;cyl(hn,.13,.13,.16,W,-.36,-.08,0).rotation.z=Math.PI/2;box(hn,.1,.3,.1,W,-.18,-.42,0,.03)} // 스토어와 광고 확성기
const coins=[];[[-.95,.35,3,5],[-.3,-.1,2,8],[.4,.35,1,6],[1.0,-.15,2,9],[.25,-.65,0,4]].forEach(([x,z,n0,n1])=>{for(let k=0;k<n1;k++){const m=cyl(O[6],.27,.27,.085,k%2?0xFFD257:YEL,x+Math.sin(k*2.1)*.015,k*.095,z+Math.cos(k*1.7)*.015);m.k=k<n0?0:(k-n0+1)/(n1-n0+1);coins.push(m)}});

// ---------- 배치 ----------
const CUT=[.13,.5,.84,1.01],BG=[0x2B3990,0xDCEAF5,0xDCEAF5,0x2B3990].map(lin),say=[...$('csay').children],lab=[...$('layers').children].reverse(),txt=lab.map(l=>l.lastElementChild.textContent);
let W0,H0,port,mid,p=0,cur=-1,vis=true,pick=1,des=0,desT=0;const bg=BG[0].clone(),bgS=bg.clone(),v3=new T.Vector3;S.background=bgS;
document.querySelector('.pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;pick=+b.dataset.d;[...b.parentNode.children].forEach(x=>x.setAttribute('aria-pressed',x==b))};
const size=()=>{W0=view.clientWidth;H0=view.clientHeight;port=W0<=760||W0/H0<.85;mid=!port&&W0<1180;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix()};size();new ResizeObserver(size).observe(view);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);
let last=performance.now();
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;const ez=k=>still?1:1-Math.exp(-dt*k),t=still?0:now/1000;
 const r=sec.getBoundingClientRect();p+=(cl(-r.top/(r.height-H0))-p)*ez(8);
 const i=CUT.findIndex(c=>p<c);if(i!=cur){cur=i;say.forEach((d,k)=>{d.classList.toggle('on',k==i);d.inert=k!=i});const dk=i==0||i==3;view.classList.toggle('dark',dk);$('bar')?.classList.toggle('on-dark',dk);$('note').classList.toggle('on',!dk)}
 desT=p<.54?0:p>.84?1:pick;des+=(desT-des)*ez(4);
 bg.lerp(BG[i],ez(5));bgS.copy(bg).convertLinearToSRGB();
 const open=sm(cl((p-.1)/.2))*(1-sm(cl((p-.83)/.1)));let y=0;const tops=[];
 layers.forEach((l,k)=>{const o=sm(cl((p-.1-k*.008)/.17))*(1-sm(cl((p-.82-(6-k)*.006)/.1))),h=mix(l.a,l.b,des);
  l.g.position.y=y+(k?0:0);l.s.scale.y=h;l.d.forEach(d=>{d.scale.y=h;d.material.opacity=1-cl(o*3)});l.m.color.copy(YL).lerp(PL,k==6?0:sm(cl((o-.12)/.25))).lerp(l.c,sm(cl((o-.37)/.3)));
  l.g.position.x=Math.sin(k*2.4)*.16*o;l.g.rotation.y=Math.sin(k*1.9+t*.35)*.05*o;
  l.ob.position.y=h;const s=sm(cl((o-.25)/.65));l.ob.visible=s>.01;l.ob.scale.set(s,s,s);tops.push(y+h/2);y+=h+(k<6?1.08*o:0)});
 big.scale.setScalar(Math.max(.001,1-sm(cl(des*1.8))));small.scale.setScalar(Math.max(.001,sm(cl(des*1.8-.8))));coins.forEach(c=>{const s=c.k?sm(cl((des-c.k*.7)/.3)):1;c.visible=s>.02;c.scale.setScalar(Math.max(.001,s))});
 O[2].ship.position.y=.05+Math.sin(t*1.4)*.025;
 tape[0].position.y=y-.268;tapeM.opacity=1-cl(open*3);tape[0].visible=tapeM.opacity>.02;
 // 카메라: 닫힌 상자는 크게, 열린 층은 전체가 들어오게
 const top=y+open*.75,want=Math.max(mix(port?7.6:6.2,top+(port?.5:1.2),open),open>.01?top+mix(port?.5:1.9,port?.5:1.2,open):0),use=port?mix(.55,.6,open):1,dist=want/use/2/Math.tan(cam.fov*Math.PI/360)+2,ang=mix(-.5,-.42,open)+(still?0:Math.sin(t*.4)*.03),el=mix(.36,.27,open),cy=top/2-(open?0:.1);
 cam.position.set(Math.sin(-ang)*Math.cos(el)*dist,cy+Math.sin(el)*dist,Math.cos(ang)*Math.cos(el)*dist);cam.lookAt(0,cy,0);
 const dx=port?-W0*.225*open:mid?W0/2-350:W0*mix(.2,.205,open),dy=port?H0*mix(.17,.14,open):H0*.02;cam.setViewOffset(W0,H0,-dx,-dy,W0,H0);sun.target.position.set(0,cy,0);sun.position.set(-7,cy+14,11);
 R.render(S,cam);
 // 설명 줄
 const cx=W0/2+dx,px=(BW*.62)*H0/(2*Math.tan(cam.fov*Math.PI/360)*dist),gap=port?20:mid?36:64;
 lab.forEach((el,k)=>{const o=cl((p-(port?.25:.17)-k*.018)/.03)*(1-cl((p-.82)/.03)),left=!port&&!mid&&k%2==1,hot=des>.5&&el.lastElementChild.dataset.b&&p>.5;el.classList.toggle('l',left);el.classList.toggle('hot',!!hot);
  const w=hot?el.lastElementChild.dataset.b:txt[k];if(el.lastElementChild.textContent!=w)el.lastElementChild.textContent=w;
  v3.set(layers[k].g.position.x,tops[k],0).project(cam);const sy=(1-v3.y)/2*H0,X=left?cx-px-gap-el.offsetWidth:cx+px+gap;
  const x=port?W0-12-el.offsetWidth:X,lw=port?16:gap-14;
  el.style.setProperty('--w',lw+'px');el.style.transform=`translate(${x}px,${sy-(port?10:14)}px)`;el.style.opacity=o});
};requestAnimationFrame(frame);
})();

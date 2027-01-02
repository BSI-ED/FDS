(()=>{
if(!T.Object3D.prototype.removeFromParent)T.Object3D.prototype.removeFromParent=function(){this.parent&&this.parent.remove(this);return this};
const $$=(h,css,par=document.body)=>{const d=document.createElement('div');d.innerHTML=h;d.style.cssText=css;par.appendChild(d);return d};
const box='position:fixed;z-index:20;background:#0b1c36ee;color:#fff;border:1px solid #62d9ff;border-radius:14px;padding:10px;font:14px sans-serif;';
let view=0,rain=0,nextRain=60+Math.random()*60,wet=false,cz={x:0,z:0},ph=0,wave=0,umb,drops,SPOTS=[],SH=[],sendT=0,peer,conns=[],others={},calls={},mic,myName='Visiteur',near2=null;
const COLS=[0x1f56b0,0xc9261c,0x2a9a6a,0xf0c24b,0x7a4a9a,0xe07030];let myCol=COLS[Math.random()*6|0];
const M_=(g,c,x,y,z,p)=>{const m=new T.Mesh(g,gmat(c,.8,0));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m},B=(w,h,d)=>new T.BoxGeometry(w,h,d);
const person=(suit,x,z,p)=>{const f=figure({skin:0xd9a882,suit,pants:0x25304a,hair:0x3a2616,kind:x>0?1:0});f.g.position.set(x,0,z);p.add(f.g);return f};
function dress(f,i){const t=f.t;if(i%3===0)M_(B(.28,.36,.15),COLS[i%6],0,0,-.19,t);if(i%4===1){const h=new T.Group();h.position.y=.62;t.add(h);M_(new T.CylinderGeometry(.12,.14,.1,14),COLS[(i+2)%6],0,0,0,h);M_(new T.CylinderGeometry(.21,.21,.015,16),COLS[(i+2)%6],0,-.05,0,h)}if(i%3===2)M_(B(.14,.2,.08),0x6b4a30,0,-.68,.02,f.aR);M_(B(.2,.04,.02),0xeeeeee,0,.3,.13,t)}
const KIMG='images/m28.webp';
let OBS=[],cool=0,bikeHeld=()=>false;
function velo(col){const g=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.5}),F=m(col),K=m(0x16181c),S=m(0xc5ccd6),Y=new T.Vector3(0,1,0);
const add=(geo,mt,y,z)=>{const q=new T.Mesh(geo,mt);q.position.set(0,y,z);q.castShadow=true;g.add(q);return q};
const tube=(y1,z1,y2,z2,mt=F,r=.035)=>{const d=new T.Vector3(0,y2-y1,z2-z1),q=add(new T.CylinderGeometry(r,r,d.length(),8),mt,(y1+y2)/2,(z1+z2)/2);q.quaternion.setFromUnitVectors(Y,d.normalize())};
[-.62,.62].forEach(z=>{add(new T.TorusGeometry(.4,.045,10,28),K,.45,z).rotation.y=Math.PI/2;add(new T.TorusGeometry(.35,.012,6,28),S,.45,z).rotation.y=Math.PI/2;for(let i=0;i<6;i++){const a=i*Math.PI/6,c=Math.cos(a)*.36,n=Math.sin(a)*.36;tube(.45-c,z-n,.45+c,z+n,S,.006)}});
tube(.45,-.62,.42,-.05);tube(.42,-.05,.95,-.24);tube(.45,-.62,.92,-.23);tube(.42,-.05,.9,.42);tube(.93,-.23,.92,.41);tube(.45,.62,1.12,.38);tube(.95,-.24,1.04,-.27,S,.022);
add(B(.14,.07,.32),K,1.07,-.29);add(B(.6,.045,.045),K,1.14,.38);add(B(.34,.04,.08),S,.42,-.05);add(B(.3,.2,.24),m(0x8a6a44),.98,.66);return g}
const rect=(x,z,w,d)=>OBS.push({x,z,w:w/2,d:d/2}),rond=(x,z,r)=>OBS.push({x,z,r});
function bloc(){const R=.45;for(const o of [...OBS,...(AV.in?[]:trees)]){let dx=AV.x-o.x,dz=AV.z-o.z;
if(o.w){const px=o.w+R-Math.abs(dx),pz=o.d+R-Math.abs(dz);if(px>0&&pz>0){if(px<pz)AV.x+=px*(dx<0?-1:1);else AV.z+=pz*(dz<0?-1:1)}}
else{const r=(o.r||.4)+R,d=Math.hypot(dx,dz);if(d<r&&d>0){AV.x=o.x+dx/d*r;AV.z=o.z+dz/d*r}}}}
function lieux(M){const{cx,fz}=AV;OBS=[];[-1,1].forEach(a=>{rect(cx+a*39,fz+2,9,7);rect(cx+a*76,fz+5,6,14)});[-12,-8.5,8.5,12,-5,5].forEach(a=>rect(cx+a,fz+4.5,.8,.8));[-24,-10].forEach(a=>rect(cx+a,fz+34,4,3));[-5,5].forEach(a=>rect(cx+a,fz+35.5,.3,9));[8,13,18,24].forEach(a=>rond(cx-7,fz+a,.15));
[[-1.9,48],[1.9,62]].forEach(([a,z])=>rect(cx+a,fz+z-.2,4,2.6));rect(cx-42,fz+29,16,10);rect(cx-64,fz+29,18,10);[-4,4].forEach(a=>rect(cx+a,fz+71,.2,78));
[-5,5].forEach(a=>rect(cx+a,fz+1,1,1));[-9,9].forEach(a=>rect(cx+a,fz+12,5.8,.4));
{const P=(w,h,d,c,x,y,z,o)=>M_(B(w,h,d),c,cx+x,y,fz+z,M,o);
const n0=M.children.length;P(8,18,44,0x20262e,-86,9,14);P(8,9,40,0xd8d8d4,-85.8,22,14);for(let z=-6;z<34;z+=5){P(.4,6,.4,0x1f56b0,-81.5,20,z);P(.4,.5,5,0x1f56b0,-81.5,23,z+2.5)}
const sg=(t,bg,fg,w,h,y)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1024,c.height);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='800 '+Math.min(c.height*.6,1500/t.length)+'px system-ui';g.fillText(t,512,c.height/2,980);return new T.CanvasTexture(c)})()}));q.position.set(cx-81.3,y,fz+14);q.rotation.y=Math.PI/2;M.add(q)};sg('BOOM BOOM','#d8d8d4','#e3001b',16,6,22);sg('PATHÉ · iFLY · SEVEN SQUARES','#15171c','#fff',22,2,13);sg('KIFFEZ MATIN, MIDI ET SOIR','#e3342f','#fff',14,4,9);sg('ENTRÉE','#9fd4e8','#0b1c3a',8,4,2.5);M.children.slice(n0).forEach(o=>M.remove(o));}
[-3.6,3.6].forEach(x=>[1.8,3.4,5].forEach(z=>{M_(B(.14,1,.14),0xc5ccd6,cx+x,.5,fz+z,M);M_(B(.24,.14,.24),0xc8101c,cx+x,1.05,fz+z,M);rond(cx+x,fz+z,.12)}));[-3.6,3.6].forEach(x=>[2.6,4.2].forEach(z=>M_(B(.07,.07,1.6),0xc8101c,cx+x,.95,fz+z,M)));
{M_(B(.12,1.1,.12),0x55606e,cx+14.3,.55,fz-.3,M);M_(B(.42,.6,.14),0x17202c,cx+14.3,1.3,fz-.3,M);const led=M_(B(.26,.1,.04),0xd01020,cx+14.3,1.47,fz-.21,M);led.material=new T.MeshBasicMaterial({color:0xd01020});led.onBeforeRender=()=>led.material.color.setHex(Math.hypot(AV.x-cx-14,AV.z-fz)<2.6?0x22e06a:0xd01020);const l=plabel('Scannez votre carte',0x17335c);l.scale.set(2.6,.55,1);l.position.set(cx+14.3,2.2,fz-.3);M.add(l);rond(cx+14.3,fz-.3,.25)}
[-4.3,4.3].forEach(x=>rect(cx+x,fz+69,.3,74));rect(cx-13.3,fz+32,18,.3);rect(cx+16.3,fz+32,24,.3);
{const man=(x,z,n,k,ry)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][n%3],suit:[0x2f6fb5,0xd94a3a,0xf0c24b,0x3d8c5a][n%4],pants:0x25304a,hair:0x3a2616,kind:k});f.g.position.set(cx+x,0,fz+z);f.g.rotation.y=ry;M.add(f.g);return f},lb=(t,x,y,z)=>{const l=plabel(t,0x1f56b0);l.scale.set(2.4,.55,1);l.position.set(cx+x,y,fz+z);M.add(l)};
const Q=[];[[-2.2,6],[0,8],[2.2,5]].forEach(([x,n],c)=>{for(let i=0;i<n;i++){const f=man(x,3+i*.95,i+c,[0,1,2][(i+c)%3],Math.PI),kid=c===2&&i%3===1,grp=c<2||i%3!==0;if(kid)f.g.scale.setScalar(.62);Q.push({g:f.g,i,n,x:x+(grp?(i%2?.55:-.35):((i*7)%3-1)*.18),p:i*1.7+c*2.3,grp,side:i%2?-1:1})}});man(4.4,4.6,1,0,0);
const b=document.body.appendChild(document.createElement('div'));b.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);width:min(440px,90vw);z-index:19;display:none;background:#0b1c36ee;color:#fff;border:1px solid #62d9ff;border-radius:14px;padding:12px;font:600 14px system-ui;text-align:center';
const OFF=['🤖 Explora : les grandes expositions, sur deux niveaux.','🤖 La bibliothèque : lecture, prêt et espaces numériques.','🤖 Le planétarium et la Géode : pensez à réserver votre séance.','🤖 Services : consigne, boutique, Café Atmosphère et toilettes.','🤖 Je reste avec vous avant, pendant et jusqu’à la fin de la visite.'];
let wait=0,ok=false,last=0,warn=0;const h=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({visible:true,transparent:true,opacity:0}));h.frustumCulled=false;M.add(h);
const PH=['On y est presque !','Tu as les billets ?','Regarde l’affiche !','Maman, c’est quand ?','On commence par Explora ?','J’ai hâte !','Super, cette expo !'].map(s=>{const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,504,88,40);g.fill();g.fillStyle='#10213f';g.font='700 40px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,50,480);return new T.CanvasTexture(c)});
const talks=[0,1,2].map(k=>{const o=new T.Sprite(new T.SpriteMaterial({map:PH[k]}));o.scale.set(2,.38,1);M.add(o);return{o,tx:PH,n:-1}});
h.onBeforeRender=()=>{const t=performance.now()/1000,dt=Math.min(t-last,.2);last=t;Q.forEach(q=>{const L=q.n*.95,u=t/3.2-q.i*.09,s=Math.floor(u)+Math.min(1,Math.max(0,(u%1-.55)/.45)),z=(((q.i*.95-s*.95)%L)+L)%L,mv=u%1>.55,talk=!mv&&Math.sin(t*.6+q.p)>-.2;
q.g.position.set(cx+q.x+Math.sin(t*.7+q.p)*.07,mv?Math.abs(Math.sin(t*9+q.p))*.07:0,fz+3+z);
const want=mv?Math.PI:talk&&q.grp?Math.PI+q.side*1.15:Math.PI+Math.sin(t*.45+q.p)*.6;q.g.rotation.y+=(want-q.g.rotation.y)*Math.min(1,dt*4);q.g.rotation.z=Math.sin(t*(mv?9:2)+q.p)*(mv?.05:.025)});
talks.forEach((s,k)=>{const n=Math.floor((t+k*1.3)/3.5),q=Q[(n*7+k*5)%Q.length];if(s.n!==n){s.n=n;s.o.material.map=s.tx[(n+k)%s.tx.length]}s.o.position.set(q.g.position.x,2.35*q.g.scale.y+.25,q.g.position.z)});
const x=AV.x-cx,z=AV.z-fz;let m='';if(z>9)ok=true;if(AV.m===2&&!AV.in&&Math.abs(x)<4){if(ok&&z>=6&&z<15)m='Avancez dans la file : au bout, vous êtes à l’intérieur.';else if(ok&&z<6&&z>-1){ok=false;window.MVdoor&&window.MVdoor()}}
b.style.whiteSpace='pre-line';b.textContent=m;b.style.display=m?'block':'none'};
lb('Fin de la file ⬇',0,3.1,11);{const H=new T.Group();H.position.set(cx+36,0,fz+16);H.rotation.y=-Math.PI/2;
const mt=c=>new T.MeshStandardMaterial({color:c,metalness:.45,roughness:.5}),IR=mt(0xd8dcdf),DK=mt(0x1b2129),RF=mt(0x8b9198),GL=new T.MeshStandardMaterial({color:0xbfdcea,transparent:true,opacity:.5});
const a=(g,m,x,y,z,rz=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.z=rz;H.add(q);return q},bx=(w,h,d,m,x,y,z,rz)=>a(new T.BoxGeometry(w,h,d),m,x,y,z,rz);
[0,-7,-14].forEach(z=>{for(let x=-18;x<=18;x+=6){a(new T.CylinderGeometry(.18,.25,7,10),IR,x,3.5,z);a(new T.CylinderGeometry(.38,.4,.6,10),IR,x,.3,z);if(x<18){const r=a(new T.TorusGeometry(2.8,.09,6,24,Math.PI),IR,x+3,4.4,z);r.scale.y=.75}}bx(37,.25,.25,IR,0,6.6,z);bx(37,.25,.25,IR,0,7.5,z);for(let x=-18;x<18;x++)bx(.08,1.2,.08,IR,x+.5,7.05,z,x%2?.7:-.7)});
bx(39,.35,17,RF,0,7.85,-7);bx(11,5.6,.3,DK,-12,2.8,-14.2);
[-13.5,-4.5,4.5,13.5].forEach(x=>{bx(6,2.4,5,GL,x,9.3,-4);for(let u=-3;u<=3;u+=1.5)bx(.14,2.4,.14,IR,x+u,9.3,-1.45);bx(6.8,.3,5.8,RF,x,10.6,-4)});
bx(40,.06,20,mt(0x77716a),0,.04,-6);for(let x=-15;x<=15;x+=6)a(new T.CylinderGeometry(.16,.22,1,8),IR,x,.5,2.6)}
man(17.8,3.4,0,0,0);man(20.2,3.4,0,1,0);lb('Billetterie',19,3.9,3.4)}
[[-7,7],[7,9],[15.5,5],[22,7]].forEach(([x,z],n)=>[0,1,2].forEach(i=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][n%3],suit:[0x2f6fb5,0xd94a3a,0xf0c24b,0x3d8c5a][(n+i)%4],pants:0x25304a,hair:0x3a2616,kind:i});f.g.position.set(cx+x+i*.8,0,fz+z);f.g.rotation.y=Math.PI;if(i===2)f.g.scale.multiplyScalar(.75);M.add(f.g);rond(cx+x+i*.8,fz+z,.25)}));if(AV.rot)rond(AV.rot[0],AV.rot[1],AV.rot[2]);if(AV.fo)rect(AV.fo[0],AV.fo[1],6,3);
M.children.filter(o=>o.isInstancedMesh&&o.geometry.parameters.radiusBottom===.1).forEach(l=>{const m=new T.Matrix4(),v=new T.Vector3();for(let i=0;i<l.count;i++){l.getMatrixAt(i,m);v.setFromMatrixPosition(m);}l.visible=false;});
const sign=(t,col,x,z)=>{const l=plabel(t,col);l.scale.set(8,1.4,1);l.position.set(x,3.8,z);M.add(l)};
sign('Parc à vélos',0x2a9a6a,cx-4.5,fz+32.5);sign('Métro 7 · Porte de la Villette ↑',0x9a4ab9,cx,fz+108);{const x0=28,x1=42,z0=5,z1=16,mx=35,mz=10.5,m=c=>new T.MeshStandardMaterial({color:c,roughness:.8}),q=(w,h,d,c,x,y,z,mt)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mt||m(c));o.position.set(cx+x,y,fz+z);o.userData.pit=1;M.add(o);return o},vg=new T.MeshStandardMaterial({color:0xbfe0ee,transparent:true,opacity:.3,depthWrite:false});
q(14,.2,11,0x8f969f,mx,-3.7,mz);[[14,.2,mx,z0],[14,.2,mx,z1],[.2,11,x0,mz],[.2,11,x1,mz]].forEach(([w,d,x,z])=>{q(w,3.7,d,0xd9d5cb,x,-1.82,z);q(w,1.1,d*.5,0,x,.75,z,vg);q(w+.1,.1,d+.05,0x5a7fb0,x,1.32,z)});
for(let x=30.5;x<=40;x+=3.2)[[z0+1.2,1],[z1-1.2,-1]].forEach(([z,k])=>{q(2,.12,1,0x8a6a4a,x,-2.8,z);q(.9,.6,.08,0x1b2638,x,-2.4,z-k*.3);q(.6,1,.5,0x2f4f7f,x,-3.1,z+k*.9);q(.4,.4,.4,0xe8bd98,x,-2.35,z+k*.9)});rect(cx+mx,fz+mz,14.4,11.4);
const seen=new Set(),vus=new WeakSet(),trou=()=>{let R=M;while(R.parent&&R.parent.parent)R=R.parent;R.updateWorldMatrix(true,true);const k=AV.MS,a=new T.Vector3((cx+x0)*k,0,(fz+z0)*k),b=new T.Vector3((cx+x1)*k,0,(fz+z1)*k);R.traverse(o=>{if(!o.isMesh||o.userData.pit||o.isSkinnedMesh||vus.has(o))return;vus.add(o);const bb=new T.Box3().setFromObject(o);if(bb.max.y>.6*k||bb.min.y<-2*k||bb.max.x<a.x||bb.min.x>b.x||bb.max.z<a.z||bb.min.z>b.z)return;[].concat(o.material).forEach(mt=>{if(seen.has(mt)||mt.isShaderMaterial)return;seen.add(mt);const prevpit=mt.onBeforeCompile,k_pit=mt.customProgramCacheKey();mt.onBeforeCompile=(sh,r)=>{prevpit.call(mt,sh,r);if(!sh.vertexShader.includes('varying vec3 vPit;'))sh.vertexShader='varying vec3 vPit;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvPit=(modelMatrix*vec4(transformed,1.)).xyz;');if(!sh.fragmentShader.includes('varying vec3 vPit;'))sh.fragmentShader='varying vec3 vPit;\n'+sh.fragmentShader;sh.fragmentShader=sh.fragmentShader.replace('void main() {',`void main() {\nif(vPit.x>${a.x.toFixed(2)}&&vPit.x<${b.x.toFixed(2)}&&vPit.z>${a.z.toFixed(2)}&&vPit.z<${b.z.toFixed(2)}&&vPit.y>-1.&&vPit.y<1.)discard;`)};mt.customProgramCacheKey=()=>'pit'+a.x.toFixed(2)+'_'+a.z.toFixed(2)+'_'+k_pit;mt.needsUpdate=true})})};[1500,4000,8000].forEach(d=>setTimeout(trou,d));setInterval(trou,12000)}
sign('Vers les halls',0x1f8a9a,cx+34,fz+6);sign('Vers le boulevard Macdonald',0x5a6ab0,cx+40,fz+34);sign('← Boom Boom et Pathé',0xc9261c,cx-32,fz+3);sign('La Géode →',0x5a6ab0,cx+32,fz-3);sign('Métro Corentin Cariou',0x9a4ab9,cx-20,fz+38);sign('Vers le Parc de la Villette',0x1f8a9a,cx+40,fz+20);{const k=new T.Group(),bx=new T.Mesh(B(8.2,4.8,1),gmat(0x6fce7c,.7,.1)),ph=new T.Mesh(new T.PlaneGeometry(8,4.57),new T.MeshBasicMaterial({map:new T.TextureLoader().load(KIMG)}));bx.position.y=2.4;ph.position.set(0,2.4,.52);const l=plabel('Kiosque libre-service',0x2a9a6a);l.scale.set(8,1.4,1);l.position.y=6;k.add(bx,ph,l);{window.MVporte=()=>{}}k.position.set(cx+19,0,fz+1.5);k.scale.setScalar(.55);M.add(k);rect(cx+19,fz+1.5,4.5,.6)}
{/* parc et plan d'orientation : coordonnées relevées sur le schéma (x vers la droite, y vers le sud) */
const S=.35,W3=(x,y)=>[(425-x)*S,-45-(y-440)*S-Math.max(0,y-600)*S*1.6];
const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
const VOIES=[['#9b59b6',14,'268,155 272,400 262,600 265,800 262,1065'],['#9b59b6',12,'150,592 625,592'],
...['225,355 270,378 292,420 282,470 320,515 302,542 360,535 420,525 470,482 520,500 580,478 645,486',
'200,630 260,618 330,640 390,682 440,710 428,750 462,782 520,772 545,805 600,832 642,810 610,772 578,742 575,702 540,680 560,640 602,610',
'200,630 170,682 200,722 260,742 232,782 188,802 205,850 198,885'].map(p=>['#1f9d55',14,p]),
...['330,615 620,828','362,892 492,968','602,590 540,692','600,488 590,560','385,500 345,545','290,130 420,212','292,208 400,128','280,215 445,215','300,222 630,222 630,385 300,385 300,222','425,385 425,440 425,525','340,545 340,600','600,545 600,600','262,915 440,915','150,745 262,745','262,840 200,885 120,915'].map(p=>['#c8a96a',8,p])];
const EAUX=[[34,'60,570 775,570 850,600 950,645'],[40,'238,130 205,330 190,470 140,555'],[34,'140,575 100,650 75,740 60,830']];
const LIEUX=[['Cité des sciences',465,300,300,140,'#7d8796',0],['La Géode',425,440,50,50,'#8d99a8',0],['Argonaute',348,440,18,55,'#2b2f36',7],['Péniche Cinéma',710,555,50,16,'#2b2f36',4],
['Cabaret Sauvage',708,512,55,40,'#8a2a3a',8],['Zénith',650,665,95,75,'#c9cdd3',12],['Trabendo',645,772,40,36,'#777777',5],['Grande Halle',312,865,88,270,'#4a6a5a',12],
['Théâtre Paris-Villette',232,860,38,60,'#c9a27a',8],['Hall de la Chanson',232,950,38,45,'#c9a27a',8],['Philharmonie de Paris',580,935,110,150,'#8f97a6',18],['Cité de la Musique',405,1060,110,60,'#e8e4da',10],['Conservatoire',190,1045,110,90,'#e8e4da',10]];
const FOLIES=pts('290,135 368,132 255,248 252,365 252,480 366,482 482,482 608,478 160,600 245,603 366,600 482,603 588,600 248,715 366,712 482,712 598,715 245,830 366,828 482,830 598,830 250,945 366,945 482,945 248,1060 368,1064');
window.MVPARC={py:d=>{const y=440-d/S;return y>600?(y+960)/2.6:y},S,pts,EAUX,VOIES,LIEUX,FOLIES};const P=new T.Group();P.position.set(cx,0,fz);P.visible=false;M.add(P);
/* façade sud de la Cité : mur habillé, entrée, parvis, jeu d'eau, visiteurs */
{const mt=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o)),ad=(g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);P.add(q);return q},b=(w,h,d,c,x,y,z,o)=>ad(new T.BoxGeometry(w,h,d),mt(c,o),x,y,z),
cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)},V={transparent:true,opacity:.32,metalness:.5,roughness:.08,depthWrite:false},
txt=(t,bg,fg,w,h)=>{const q=ad(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(1024,Math.round(1024*h/w),g=>{g.fillStyle=bg;g.fillRect(0,0,1024,999);g.fillStyle=fg;g.font='700 54px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t,512,512*h/w,990)})}),0,0,0);q.rotation.y=Math.PI;return q};
const sol=cv(256,256,g=>{g.fillStyle='#9b9ea2';g.fillRect(0,0,256,256);g.strokeStyle='#54575c';g.lineWidth=3;for(let i=0;i<=256;i+=64){g.strokeRect(i,0,0,256);g.strokeRect(0,i,256,0)}});sol.wrapS=sol.wrapT=T.RepeatWrapping;sol.repeat.set(20,7);
ad(new T.PlaneGeometry(80,28),mt(0xffffff,{map:sol}),0,.16,-21).rotation.x=-Math.PI/2;
for(let x=-72;x<=72;x+=6){if(Math.abs(x)<9)continue;b(5.6,6.6,.2,0x9fb4c8,x,3.3,-7.35);b(4.6,4.4,.1,0x2b5578,x,3.1,-7.5,{metalness:.7,roughness:.15});b(.1,4.4,.12,0xdfe8f0,x,3.1,-7.58);b(4.6,.1,.12,0xdfe8f0,x,3.1,-7.58);b(.5,8.2,.7,0x6d7f95,x+3,4.1,-7.6)}
b(150,.5,1,0x53677f,0,7,-7.6);for(let x=-72;x<72;x+=4)b(.18,3.2,.18,0x53677f,x+2,8.6,-7.6).rotation.z=(x/4)%2?.85:-.85;b(150,.3,.5,0x53677f,0,10.1,-7.6);
/* entrée : hall sombre, escalator, portes vitrées, cadre vert */
b(17,6.6,.1,0x26384e,0,3.3,-7.25);b(9,.5,.15,0x8b98a8,1,2.8,-7.4).rotation.z=.6;b(9,.12,.18,0xd01c24,1,3.4,-7.45).rotation.z=.6;
for(const x of[-6,-2,2,6]){b(3.7,4.2,.08,0xbfe6ee,x,2.1,-8.3,V);b(.14,4.3,.16,0x53677f,x-1.95,2.15,-8.3)}
for(const x of[-8.3,8.3]){ad(new T.CylinderGeometry(.55,.55,6.6,20),mt(0x8a96a8,{metalness:.6}),x,3.3,-8.4);b(.35,4.8,.35,0x1f9a6a,x*.5,2.4,-8.5)}b(8.6,.35,.35,0x1f9a6a,0,4.8,-8.5);
txt('Cité des sciences et de l’industrie','#d40022','#fff',17,2.1).position.set(0,6.2,-8.95);txt('Entrée côté sud','#fff','#10213f',5,.7).position.set(0,4.35,-8.8);
for(const x of[-10,10]){b(.12,1,9,0xbfe6ee,x,.65,-13,V);b(.22,.12,9,0x6b4a3a,x,1.18,-13)}
/* jeu d'eau : boucle d'acier, buse et jet, devant l'entrée */
b(9,.12,6,0x1d2a3a,0,.2,-21,{metalness:.85,roughness:.12});
const pts=[[-.6,.5],[-2.6,2.1],[-3.8,1.2],[-3,.2],[-1.2,.4],[0,1.6],[.6,3.8],[2,4.4],[2.8,3],[1.6,.2]].map(([x,y])=>new T.Vector3(x,y,0)),acier=mt(0x1c222b,{metalness:.85,roughness:.25});
ad(new T.TubeGeometry(new T.CatmullRomCurve3(pts),120,.13,10),acier,0,.2,-21);ad(new T.CylinderGeometry(.34,.44,1.2,18),acier,.2,.65,-21).rotation.z=.75;
const n=320,a=new Float32Array(n*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));const eau=new T.Points(geo,new T.PointsMaterial({color:0xdcf4ff,size:.11,transparent:true,opacity:.9}));eau.position.set(0,.2,-21);eau.frustumCulled=false;P.add(eau);
/* visiteurs qui marchent et parlent */
const dire=['On entre par le côté sud ?','Regarde le jeu d’eau !','La Géode est de l’autre côté.','On visite Explora ensuite ?','La bibliothèque est ouverte ?','Quelle belle façade !'];
const gens=dire.map((t,i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:[0xd94a3a,0x2f6fb5,0xf0c24b,0x3d8c5a,0x8a4ab9,0xf1ece0][i],pants:0x25304a,hair:0x3a2616,kind:i%3});P.add(f.g);const s=new T.Sprite(new T.SpriteMaterial({map:cv(640,80,g=>{g.fillStyle='#fff';g.fillRect(0,0,640,80);g.fillStyle='#10213f';g.font='600 34px system-ui';g.textAlign='center';g.fillText(t,320,52,620)})}));s.scale.set(3.8,.48,1);P.add(s);return{f,s,t,i}});
let dit=0;eau.onBeforeRender=()=>{const t=performance.now()/1000;for(let i=0;i<n;i++){const u=(i/n+t)%1,k=Math.sin(i*12.9)*.1*u;a[i*3]=-2.6+2.6*u+k;a[i*3+1]=2.1+.4*u-1.6*u*u+k;a[i*3+2]=Math.cos(i*7.7)*.12*u}geo.attributes.position.needsUpdate=true;
for(const p of gens){const u=t*.25+p.i*1.3,r=p.i%2?-1:1,x=r*(7+p.i)*.5+Math.sin(u)*5,z=-11.5-p.i*2.9,v=Math.cos(u);p.f.g.position.set(x,.16,z);p.f.g.rotation.y=v>0?Math.PI/2:-Math.PI/2;fanim(p.f,Math.abs(v)*2,t*5+p.i);p.s.position.set(x,2.7,z);p.s.visible=Math.floor(t/4+p.i)%3===0;
if(p.s.visible&&Date.now()-dit>15000&&Math.hypot(AV.x-cx-x,AV.z-fz-z)<3){dit=Date.now();try{if(!speechSynthesis.speaking){const m=new SpeechSynthesisUtterance(p.t);m.lang='fr-FR';speechSynthesis.speak(m)}}catch(_){}}}};}
const put=(g,c,x,y,z)=>{const q=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.75}));q.position.set(x,y,z);P.add(q);return q},bx=(w,h,d,c,x,y,z)=>put(new T.BoxGeometry(w,h,d),c,x,y,z);
const ligne=(s,c,w,y)=>pts(s).map(p=>W3(...p)).forEach((b,i,a)=>{if(!i)return;const[x1,z1]=a[i-1],[x2,z2]=b;if(Math.max(z1,z2)>-12)return;const q=bx(w*S,.06,Math.hypot(x2-x1,z2-z1)+w*S*.5,c,(x1+x2)/2,y,(z1+z2)/2);q.rotation.y=Math.atan2(x2-x1,z2-z1)});
bx(340,.1,700,0x5d9148,-30,-.06,-362);
EAUX.forEach(([w,s])=>ligne(s,0x2d7391,w,.02));
VOIES.forEach(([c,w,s],i)=>ligne(s,c,w,.06+i*.001));
LIEUX.forEach(([n,x,y,w,d,c,h])=>{let[X,Z]=W3(x,y);if(Z>-12)return;if(n==='Grande Halle')return;if(h)bx(w*S,h,d*S,c,X,h/2,Z);if(n==='Grande Halle'){const g=new T.BoxGeometry(w*S+3,.6,d*S+3,1,1,160),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+1.8*Math.sin(p.getZ(i)*.6));g.computeVertexNormals();put(g,0x9fb3bd,X,h+1.9,Z);
for(let k=-d*S/2;k<=d*S/2;k+=2.6){const t=1.9+1.8*Math.sin(k*.6);bx(w*S,t,2.6,0x4a6a5a,X,h+t/2-.2,Z+k)}}
const l=plabel(n,0x10213f);l.scale.set(12,2,1);l.position.set(X,(h||18)+(n==='Grande Halle'?7:2.5),Z);P.add(l)});
const[gx,gz]=W3(425,440);put(new T.SphereGeometry(9,40,24),0xdfe6ee,gx,8.5,gz).material=new T.MeshStandardMaterial({color:0xdfe6ee,metalness:.35,roughness:.3,emissive:0x5a6c80,flatShading:true});
FOLIES.forEach(p=>{const[x,z]=W3(...p);if(z>-12)return;bx(3,3,3,0xc9101c,x,1.5,z);bx(.5,5,.5,0xc9101c,x+1.8,2.5,z)});
const css='position:fixed;left:10px;z-index:14;min-height:44px;padding:0 16px;border-radius:22px;border:1px solid #62d9ff;background:#06122acc;color:#fff;font:600 14px system-ui;cursor:pointer';
const btn_=(t,y)=>{const e=document.body.appendChild(document.createElement('button'));e.textContent=t;e.className='mvparc';e.style.cssText=css+';bottom:'+y+'px';return e};
let bb=null,ox_,oz_,timer;const b=btn_('🌳 Visiter le parc',110),m=btn_('🗺 Plan d’orientation',190);
b.onclick=()=>{if(bb){P.visible=false;AV.park=false;AV.bb=bb;bb=null;AV.x=ox_;AV.z=oz_;b.textContent='🌳 Visiter le parc';return}
if(AV.in)return;if(AV.ok&&AV.m===0)AVH.btn.click();b.disabled=true;setTimeout(()=>{b.disabled=false;AV.park=true;bb=AV.bb;ox_=AV.x;oz_=AV.z;P.visible=true;AV.bb=[cx-180,cx+130,fz-660,fz-18];AV.x=cx+18;AV.z=fz-30;AV.cy=0;AV.hd=Math.PI;b.textContent='↩ Revenir devant la Cité'},1500)};
const poly=(s,c,w)=>`<polyline points="${s}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
m.onclick=()=>{const o=document.body.appendChild(document.createElement('div'));o.style.cssText='position:fixed;inset:0;z-index:60;background:#06122ad9;padding:56px 8px 8px';
o.innerHTML='<svg viewBox="40 80 940 1030" width="100%" height="100%" style="font:600 19px system-ui;text-anchor:middle"><rect x="40" y="80" width="940" height="1030" rx="24" fill="#e9edd9"/>'+EAUX.map(([w,s])=>poly(s,'#7fc4e8',w)).join('')+VOIES.map(([c,w,s])=>poly(s,c,w)).join('')+LIEUX.map(([n,x,y,w,d,c])=>`<rect x="${x-w/2}" y="${y-d/2}" width="${w}" height="${d}" rx="6" fill="${c}" opacity=".85"/>`).join('')+FOLIES.map(([x,y])=>`<rect x="${x-7}" y="${y-7}" width="14" height="14" fill="#d0101c"/>`).join('')+LIEUX.concat([['Canal de l’Ourcq',520,563],['Galerie de l’Ourcq',430,617],['Galerie de la Villette',262,665],['Porte de la Villette ↑',470,105],['Porte de Pantin ↓',300,1102]]).map(([n,x,y])=>`<text x="${x}" y="${y+6}" stroke="#fff" stroke-width="5" paint-order="stroke" fill="#10213f">${n}</text>`).join('')+'<circle r="13" fill="#ff2d75" stroke="#fff" stroke-width="4"/></svg>';
const x=o.appendChild(document.createElement('button'));x.textContent='✕ Fermer';x.style.cssText=css+';left:auto;right:10px;top:8px';const dot=o.querySelector('circle');
const maj=()=>{dot.style.display=AV.in?'none':'';dot.setAttribute('cx',425-(AV.x-cx)/S);dot.setAttribute('cy',window.MVPARC.py(AV.z-fz+45))};maj();timer=setInterval(maj,300);x.onclick=()=>{clearInterval(timer);o.remove()}};
setInterval(()=>{const v=!AV.in&&(AV.m===2||bb)?'block':'none';b.style.display=m.style.display=v},300)}
{const P=(g,c,x,y,z,o)=>{const q=new T.Mesh(g,new T.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.4},o)));q.position.set(x,y,z);q.castShadow=true;M.add(q);return q};
P(B(8.6,.03,3.4),0x2f6b55,cx-12,.16,fz+25,{metalness:0,roughness:1});
[-4.2,4.2].forEach(a=>[-1.5,1.5].forEach(d=>P(B(.12,2.7,.12),0x8a96b8,cx-12+a,1.35,fz+25+d)));
P(B(8.9,.1,3.6),0xbfe6ee,cx-12,2.75,fz+25,{transparent:true,opacity:.22,depthWrite:false});[-1.75,1.75].forEach(d=>P(B(8.9,.14,.14),0x2a9a6a,cx-12,2.75,fz+25+d));
AV.vel=[0xc9261c,0x1f56b0,0x2a9a6a].map((c,i)=>{const x=cx-8+i*1.4,v=velo(c);v.position.set(x,.16,fz+30);M.add(v);P(new T.TorusGeometry(.45,.04,8,20,Math.PI),0xc5ccd6,x+.35,.5,fz+30.3).rotation.y=Math.PI/2;return v})}
rect(cx-12,fz+25,8.8,3.2)}
function build(){SPOTS=[];others={};const M=AVW;lieux(M);
/* relier tous les chemins en un seul réseau */
const S=AV.SG,id=S.map((_,i)=>i),root=i=>id[i]===i?i:id[i]=root(id[i]),proj=(p,s)=>{const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],u=Math.max(0,Math.min(1,((p[0]-s.a[0])*dx+(p[1]-s.a[1])*dz)/(dx*dx+dz*dz||1)));const q=[s.a[0]+dx*u,s.a[1]+dz*u];return{q,d:Math.hypot(p[0]-q[0],p[1]-q[1])}};
S.forEach((s,i)=>S.forEach((o,j)=>{if(j>i&&[s.a,s.b].some(p=>proj(p,o).d<1)||j>i&&[o.a,o.b].some(p=>proj(p,s).d<1))id[root(i)]=root(j)}));
const add=[];for(let n=0;n<60;n++){let best;S.forEach((s,i)=>{if(root(i)!==root(0))return;S.forEach((o,j)=>{if(root(j)===root(0))return;[[s,o],[o,s]].forEach(([a,b])=>[a.a,a.b].forEach(p=>{const r=proj(p,b);if(!best||r.d<best.d)best={d:r.d,a:p,b:r.q,j}}))})});if(!best)break;id[root(best.j)]=root(0);add.push(best)}
add.forEach(c=>{S.push({a:c.a,b:c.b,c:-1,i:-1});[[3.4,.12,.065,0x3b4770],[.14,.02,.14,0x9fb4e8]].forEach(([w,h,y,col])=>{const m=new T.Mesh(ribbon(c.a,c.b,w,h,y),gmat(col,.6,.2));m.receiveShadow=true;M.add(m)});[c.a,c.b].forEach(p=>{const m=new T.Mesh(new T.CylinderGeometry(1.7,1.7,.12,20),gmat(0x3b4770,.6,.2));m.position.set(p[0],.062,p[1]);M.add(m)})});
AVNPC.forEach((n,i)=>{if(n.f.w){n.f.g.children.forEach(c=>c.position.y+=.18);}else if(i<22)dress(n.f,i)});
M.traverse(o=>{const m=o.material;if(m&&m.emissive&&!m.emissiveMap)m.emissiveIntensity=.1});
const {cx,fz}=AV;
const stall=(x,z,col,title,msg,waffle)=>{const g=new T.Group();g.position.set(x,0,z);M.add(g);M_(B(4,1.1,1.6),0xf3e6d0,0,.55,0,g);[-1.9,1.9].forEach(a=>M_(B(.12,3,.12),0x666666,a,1.5,.7,g));for(let i=0;i<8;i++)M_(B(.56,.14,2.3),i%2?0xffffff:col,-1.96+i*.56,3.05,0,g);const v=person(col,0,-1.3,g);
for(let i=0;i<5;i++)waffle?M_(B(.4,.09,.3),0xd99a3a,-1.4+i*.7,1.16,.3,g):(M_(new T.ConeGeometry(.12,.35,10),0xd9a860,-1.4+i*.7,1.28,.3,g).rotation.x=Math.PI,M_(new T.SphereGeometry(.15,10,8),[0xf5a0b8,0x7a4a30,0xfff0b0,0x9fe0a0,0xffb060][i],-1.4+i*.7,1.55,.3,g));
const l=plabel(title,col);l.scale.set(6,1.1,1);l.position.y=4.2;g.add(l);SPOTS.push({x,z:z+2,title,msg,v,shop:waffle?'gaufre':'glace'})};
stall(cx-1.9,fz+48,0xc9261c,'Gaufres','« Une gaufre au sucre ou au chocolat ? Elle sort du fer ! »',1);
stall(cx+1.9,fz+62,0x1f8fb0,'Glaces','« Vanille, fraise, chocolat, pistache ou mangue ? »',0);
SH=SPOTS.slice(0,2).map(s=>[s.x,s.z]);const K=M.children.find(o=>o.isInstancedMesh&&o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radiusBottom===.3);if(K){const m=new T.Matrix4(),v=new T.Vector3();for(let i=0;i<K.count;i++){K.getMatrixAt(i,m);v.setFromMatrixPosition(m);SH.push([v.x,v.z])}}
const P=new Float32Array(3600);for(let i=0;i<3600;i+=3){P[i]=Math.random()*60-30;P[i+1]=Math.random()*20;P[i+2]=Math.random()*60-30}const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));drops=new T.Points(G,new T.PointsMaterial({color:0xdcefff,size:2,sizeAttenuation:false,fog:false}));drops.frustumCulled=false;M.add(drops);
umb=new T.Group();M_(new T.ConeGeometry(.75,.3,12),0x111114,0,2.45,0,umb);M_(B(.03,1,.03),0x333333,.15,1.9,0,umb);M.add(umb)}
const b0=AVbuild;AVbuild=function(){b0();if(AV.ok&&AV.SG)build()};
/* interface */
const bar=$$('',box+'left:10px;top:84px;display:flex;flex-direction:column;gap:5px;max-height:calc(100vh - 290px);overflow:auto');bar.classList.add('mvm');
const btn=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='background:#14345c;color:#fff;border:1px solid #62d9ff;border-radius:18px;padding:7px 12px';b.onclick=()=>{fn(b);b.blur()};bar.appendChild(b);return b};
const info=$$('',box+'left:200px;top:90px;max-width:300px;white-space:pre-line;display:none'),chat=$$('',box+'right:12px;bottom:12px;width:260px;display:none'),log=$$('','max-height:130px;overflow:auto',chat),inp=document.createElement('input');
inp.placeholder='Écrire puis Entrée';inp.maxLength=80;inp.style.cssText='width:100%;user-select:text;-webkit-user-select:text';chat.appendChild(inp);
const say=t=>{const d=document.createElement('div');d.textContent=t;log.appendChild(d);log.scrollTop=1e6;chat.style.display='block'};
const enter=()=>{if(AV.ok&&AV.m===0)AVH.btn.click()};
btn('Me promener',()=>promener());
const views=['Vue : derrière','Vue : mes yeux','Vue : à deux'];const vb=btn(views[0],()=>{view=(view+1)%3;vb.textContent=views[view];window.MVview=view;enter()});
btn('Saluer',()=>{wave=2.5});
function bubble(f,t){f.b&&f.g.remove(f.b);const b=f.b=plabel(t,0xffffff);b.scale.set(4,.75,1);b.position.y=3;f.g.add(b);setTimeout(()=>f.g.remove(b),6000)}
inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&inp.value.trim()){const t=inp.value.trim();say('Moi : '+t);send(t);bubble(AVT,t);inp.value='';inp.blur()}if(e.key==='Escape')inp.blur()});
addEventListener('keydown',e=>{if(e.target===inp)return;if(e.code==='KeyV')vb.click();if(e.code==='KeyE'&&near2){info.textContent=near2.title+'\n'+near2.msg;info.style.display='block'}if(e.key==='Enter'&&AV.m===2){e.preventDefault();chat.style.display='block';AV.key={};inp.focus()}});
const sky=new T.Color(0xa9d4f5),grey=new T.Color(0x7d8b99);let lit=false;
const u0_=AVupdate;AVupdate=function(dt,t){const key=AV.key,jx=AV.jx,jy=AV.jy,on=AV.m===2;if(on){AV.key={};AV.jx=AV.jy=0}u0_(dt,t);AV.key=key;AV.jx=jx;AV.jy=jy;
if(AV.m!==2){sc.background=null;info.style.display='none';return}const M=AV.MS;
/* marche libre */
let ix=(key.KeyD||key.ArrowRight?1:0)-(key.KeyA||key.ArrowLeft?1:0)+jx,iy=(key.KeyW||key.ArrowUp?1:0)-(key.KeyS||key.ArrowDown?1:0)+jy,L=Math.min(1,Math.hypot(ix,iy)),sp=0;
if(L>.12){const fx=-Math.sin(AV.cy),fz=-Math.cos(AV.cy);let dx=fx*iy-fz*ix,dz=fz*iy+fx*ix;const n=Math.hypot(dx,dz);dx/=n;dz/=n;sp=(key.ShiftLeft||key.ShiftRight?14:9)*L;const b=[Math.min(AV.bb[0],AV.cx-103),Math.max(AV.bb[1],AV.cx+455),AV.bb[2],Math.max(AV.bb[3],AV.fz+108)];AV.x=Math.max(b[0],Math.min(b[1],AV.x+dx*sp*dt));AV.z=Math.max(AV.in?AV.fz-43:AV.park?AV.bb[2]:AV.fz+2,Math.min(b[3],AV.z+dz*sp*dt));bloc();AV.hd=Math.atan2(dx,dz)}
ph+=sp*dt*2.7;wave-=dt;AVT.g.position.set(AV.x,0,AV.z);AVT.g.rotation.y=AV.hd;fanim(AVT,sp,ph);AVT.aR.rotation.z=wave>0?2.6+Math.sin(t*12)*.3:.07;AVB.visible=false;
/* pluie et abris */
if((nextRain-=dt)<0){wet=!wet;nextRain=wet?20:90+Math.random()*90;toast(wet?'Il pleut : tout le monde s’abrite':'Le soleil revient')}
rain+=((wet?1:0)-rain)*Math.min(1,dt);
AVNPC.forEach(n=>{if(n.f.w)return;const p=n.f.g.position;if(wet){if(!n.sh){let best=1e9;SH.forEach(s=>{const d=Math.hypot(s[0]-p.x,s[1]-p.z);if(d<best){best=d;n.sh=[s[0]+Math.random()*3-1.5,s[1]+Math.random()*2+.5]}});n.len=Math.max(1,best);n.k=0;n.v0=n.v;n.v=0;n.p0=[p.x,p.z]}}else if(n.sh&&n.v===0)n.v=n.v0;
if(!n.sh)return;n.k=Math.max(0,Math.min(1,n.k+(wet?1:-1)*dt*3/n.len));const a=wet?n.p0:[p.x,p.z],x=a[0]+(n.sh[0]-a[0])*n.k,z=a[1]+(n.sh[1]-a[1])*n.k;if(wet){p.set(x,0,z);const moving=n.k<1;n.f.g.rotation.y=Math.atan2(n.sh[0]-x,n.sh[1]-z);fanim(n.f,moving?3:0,t*9)}else{p.set(x,0,z);if(n.k===0)n.sh=null}});
drops.visible=rain>.05;drops.position.set(AV.x,0,AV.z);if(drops.visible){const P=drops.geometry.attributes.position;for(let i=0;i<P.count;i++){let y=P.getY(i)-dt*16;P.setY(i,y<0?y+20:y)}P.needsUpdate=true}
umb.visible=wet&&view===0&&!(AV.in&&AV.z>AV.fz+5.5);if(AV.in&&AV.z>AV.fz+5.5)drops.visible=false;umb.position.copy(AVT.g.position);
/* ciel de jour */
AVSKYM.visible=false;sc.background=sky.clone().lerp(grey,rain);if(sc.fog){sc.fog.color.copy(sc.background);sc.fog.near=120*M;sc.fog.far=700*M}sun.color.set(0xfff2d8);sun.intensity=.85-rain*.5;if(!lit){lit=true;sc.add(new T.AmbientLight(0xffffff,.1))}
near2=SPOTS.find(s=>!s.shop&&Math.hypot(s.x-AV.x,s.z-AV.z)<4.5)||null;if(!near2)info.style.display='none';else if(info.style.display==='none'){info.textContent=near2.title+' : appuyez sur E (ou touchez ici)';info.style.display='block'}
Object.keys(others).forEach(i=>{if(performance.now()-others[i].t>6000)drop(i)});Object.entries(others).forEach(([id,o])=>{const d=Math.hypot(o.tx-o.x,o.tz-o.z);o.x+=(o.tx-o.x)*Math.min(1,dt*10);o.z+=(o.tz-o.z)*Math.min(1,dt*10);o.ph+=d*3*dt*6;o.f.g.position.set(o.x+(Math.hypot(o.x-AV.x,o.z-AV.z)<1.4?(ME>id?-1.6:1.6):0),o.y||0,o.z);o.f.g.rotation.y=o.h;fanim(o.f,d>.1?4:0,o.ph);o.f.aR.rotation.z=o.w?2.6:.07});
if(view){eye(AV.x,AV.z,AV.cy);AVT.g.visible=false}else AVT.g.visible=true};
info.onclick=()=>{if(near2)info.textContent=near2.title+'\n'+near2.msg};
function eye(x,z,yaw){const M=AV.MS,p=.25-AV.cp;cam.position.set(x*M,1.65*M,z*M);cam.lookAt((x-Math.sin(yaw)*10)*M,(1.65+p*8)*M,(z-Math.cos(yaw)*10)*M)}
/* vue à deux : moitié gauche mes yeux, moitié droite ceux de l'autre */
const r0=R.render.bind(R);R.render=(s,c)=>{if(view!==2||AV.m!==2||c!==cam||s!==sc)return r0(s,c);const W=innerWidth,H=innerHeight,o=Object.values(others)[0],a=cam.aspect;cam.aspect=W/2/H;cam.updateProjectionMatrix();R.setScissorTest(true);
[0,1].forEach(i=>{if(i){o?eye(o.x,o.z,o.h+Math.PI):eye(AV.x+Math.cos(AV.cy)*2,AV.z-Math.sin(AV.cy)*2,AV.cy);AVT.g.visible=true;if(o)o.f.g.visible=false}R.setViewport(i*W/2,0,W/2-2,H);R.setScissor(i*W/2,0,W/2-2,H);r0(s,c);if(o)o.f.g.visible=true});
R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=a;cam.updateProjectionMatrix()};
[...document.querySelectorAll('button')].filter(b=>b.textContent.startsWith('Jouer : 1')).forEach(b=>b.remove());
const pop=$$('',box+'left:50%;top:70px;transform:translateX(-50%);display:none;width:min(360px,92vw);text-align:center;z-index:25');
pop.addEventListener('keydown',e=>e.stopPropagation());
const close=()=>pop.style.display='none';pop.classList.add('mvdlg');
function ask(text,choices){pop.textContent='';const p=document.createElement('p');p.textContent=text;p.style.whiteSpace='pre-line';pop.appendChild(p);choices.forEach(([l,fn])=>{const b=document.createElement('button');b.textContent=l;b.style.cssText='margin:4px;padding:8px 14px;border-radius:18px;border:1px solid #62d9ff;background:#14345c;color:#fff';b.onclick=()=>{close();b.blur();fn&&fn()};pop.appendChild(b)});pop.style.display='block'}
let speak=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=MV.en?'en-GB':'fr-FR';speechSynthesis.speak(u)}catch(_){}};
/* visite guidée */
let tour=null;
function stopTour(){if(tour){tour.g.g.removeFromParent();tour=null}close();try{speechSynthesis.cancel()}catch(_){}}
function startTour(){if(AV.m!==2)return setTimeout(startTour,400);stopTour();const{cx,fz}=AV,g=person(0xf06a20,0,0,AVW);g.g.position.set(AV.x+1,0,AV.z-2);const l=plabel('Votre guide',0xf06a20);l.scale.set(3,.56,1);l.position.y=2.4;g.g.add(l);
AV.x=cx;AV.z=fz+20;AV.cy=0;g.g.position.set(cx-2,0,fz+20);
tour={g,i:0,said:false,ph:0,stops:[[cx-4,fz+20,MV.en?'Welcome to the Cité des sciences! The entrance is in the centre, below the sign.':'Bienvenue à la Cité des sciences et de l’industrie ! L’entrée est au centre, sous l’enseigne.',''],[cx-23,fz+19,MV.en?'Here are the exhibition boards.':'Voici les panneaux des expositions.',''],[cx-30,fz+9,MV.en?'This way to Boom Boom, for a film or a meal.':'Par ici, le chemin vers Boom Boom, pour voir un film ou manger.',''],[cx-37,fz+18,MV.en?'And that way, metro line 7.':'Et par là, le métro ligne 7.',''],[cx-12,fz+22,MV.en?'Here is the bike park.':'Voici le parc à vélos.',''],[cx+24,fz+20,MV.en?'Let’s head to the self-service kiosk.':'Allons vers le kiosque libre-service.',''],[cx+19,fz+6,MV.en?'The library kiosk: reserve online, scan your card and collect your items. A selection is also available for self-checkout.':'Le kiosque de la bibliothèque : réservez en ligne, scannez votre carte et récupérez vos documents. Une sélection est aussi en auto-emprunt.',''],[cx+36,fz+20,MV.en?'This path leads to the Parc de la Villette.':'Ce chemin mène au Parc de la Villette.',''],[cx+2,fz+18,MV.en?'The library is free and open to all. Look at my tablet.':'La Bibliothèque est en accès libre et gratuit. Regardez ma tablette.','tab'],[cx+19,fz+18,MV.en?'The tour is over. Enjoy your walk!':'Voilà pour l’extérieur. On continue à l’intérieur ?','']]}}
const DEDANS=[['accueil',0,29,0,0,'Le hall d’accueil : billetterie à droite, boutique à gauche, Explora à l’étage.'],['accueil',-11,23,0,Math.PI/2,'La boutique de la Cité : livres et objets. Entrez et touchez « Voir la boutique ».'],['explora',18.8,7.9,1,Math.PI/2,'Explora, niveau 1 : les grandes expositions.'],['explora',1,32,1,0,'Sous le Solar Impulse. Le planétarium est au niveau 2, par les ascenseurs.'],['geode',-4.6,-24,0,0,'Le parvis sud. La Géode est tout droit, en contrebas.'],['geode',-4.6,-31,0,0,'La palissade vitrée domine l’entrée de La Géode. La visite est terminée, bonne promenade !']];
function interieur(i){const[n,x,z,l,cy,t]=DEDANS[i];window.MVtp(n);if(!AV.in)return;AV.x=AV.cx+400+x;AV.z=AV.fz+20+z;AV.cy=cy;AV.hd=cy+Math.PI;if(!l)window.MVst={y:z<-50?-4:0,dx:x+4.6,z};speak(t);ask(t,i<DEDANS.length-1?[['Suivant',()=>interieur(i+1)],['Arrêter la visite',stopTour]]:[['Fin de la visite',stopTour]])}
function promener(){enter();ask('Voulez-vous une visite guidée avec un agent d’accueil ?',[['Oui, avec le guide',startTour],['Non, je me promène seul',stopTour]])}
/* marchands */
let busy=false,asked=null;
function shop(s){asked=s;const ice=s.shop==='glace',hi=ice?'Bonjour ! Tu veux une glace ?':'Bonjour ! Tu veux une gaufre ?';speak(hi);
ask(hi,[['Oui (2 pièces)',()=>{if(!MV.pay(2))return toast('Pas assez de pièces : ramassez-en sur le parvis');busy=true;speak('Très bien, je la prépare.');ask('Le marchand prépare ta '+s.shop+'…',[]);let k=0;const anim=setInterval(()=>{s.v.aR.rotation.x=-1.2-Math.sin(++k)*.5},150);
setTimeout(()=>{clearInterval(anim);s.v.aR.rotation.x=0;busy=false;give(ice);speak('Et voilà ! Bon appétit.');ask('Voilà ta '+s.shop+' ! Bon appétit.',[['Merci']])},3500)}],['Non',()=>{speak('D’accord, bonne promenade !');toast('Le marchand : « D’accord, bonne promenade ! »')}]])}
let food;
function give(ice){food&&food.removeFromParent();food=new T.Group();food.position.set(0,-.62,.08);if(ice){M_(new T.ConeGeometry(.07,.22,10),0xd9a860,0,0,0,food).rotation.x=Math.PI;M_(new T.SphereGeometry(.09,12,8),0xf5a0b8,0,.16,0,food)}else M_(B(.24,.18,.05),0xd99a3a,0,.04,0,food);AVT.aR.add(food)}
addEventListener('keydown',e=>{if(pop.style.display==='none'||!asked||e.target===inp)return;const i={KeyO:0,KeyN:1}[e.code],b=pop.querySelectorAll('button');if(i!==undefined&&b.length===2)b[i].click()});
addEventListener('blur',()=>{AV.key={};AV.jx=AV.jy=0});
/* arbres : le feuillage proche s'efface et la caméra monte */
let trees=[],F,lift=0,last=[1e9,0],treeFor;
function scan(){const all=AVW.children.filter(o=>o.isInstancedMesh),K=all.find(o=>o.geometry.parameters.radiusBottom===.3);F=all.find(o=>o.geometry.type==='IcosahedronGeometry');if(!K||!F)return;treeFor=F;trees=[];const m=new T.Matrix4(),v=new T.Vector3(),zero=new T.Matrix4().makeScale(0,0,0);
for(let i=0;i<K.count;i++){K.getMatrixAt(i,m);v.setFromMatrixPosition(m);const onPath=near(v.x,v.z).d<4||v.x<AV.cx-28&&v.x>AV.cx-112&&v.z>AV.fz-5&&v.z<AV.fz+45||Math.abs(v.x-AV.cx)<56&&v.z<AV.fz+55||v.z<AV.fz+85&&Math.abs(v.x-AV.cx-Math.max(0,v.z-AV.fz-42)*.55)<8||Math.abs(v.x-AV.cx-400)<34,f=[0,1,2].map(j=>{const q=new T.Matrix4();F.getMatrixAt(i*3+j,q);return q});if(onPath){K.setMatrixAt(i,zero);f.forEach((_,j)=>F.setMatrixAt(i*3+j,zero))}else trees.push({i,x:v.x,z:v.z,f,off:false})}K.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=true}
const zeroM=new T.Matrix4().makeScale(0,0,0);
const u1=AVupdate;AVupdate=function(dt,t){const keep=AV.key,jx=AV.jx,jy=AV.jy;if(tour&&(Math.hypot(jx,jy)>.12||Object.keys(keep).some(k=>keep[k]&&/^(Key[WASD]|Arrow)/.test(k)))){stopTour();cool=3;toast('Visite arrêtée : promenade libre')}if(tour){AV.key={};AV.jx=AV.jy=0}u1(dt,t);AV.key=keep;AV.jx=jx;AV.jy=jy;if(AV.m!==2)return;const M=AV.MS;
if(F!==treeFor||!F||F.parent!==AVW)scan();
if(tour){const s=tour.stops[tour.i],g=tour.g.g.position,d=Math.hypot(s[0]-g.x,s[1]-g.z),far=Math.hypot(g.x-AV.x,g.z-AV.z);let sp=0;if(d>.3&&far<9){sp=3;const st=Math.min(d,sp*dt);g.x+=(s[0]-g.x)/d*st;g.z+=(s[1]-g.z)/d*st;tour.g.g.rotation.y=Math.atan2(s[0]-g.x,s[1]-g.z)}tour.ph+=sp*dt*2.7;fanim(tour.g,sp,tour.ph);
let mv=0;if(far>2.5){mv=Math.min(far-2.5,3.6*dt);const hd=Math.atan2(g.x-AV.x,g.z-AV.z);AV.x+=Math.sin(hd)*mv;AV.z+=Math.cos(hd)*mv;AV.hd=hd;bloc();let c=hd+Math.PI-AV.cy;AV.cy+=Math.atan2(Math.sin(c),Math.cos(c))*Math.min(1,dt*2)}AVT.g.position.set(AV.x,0,AV.z);AVT.g.rotation.y=AV.hd;fanim(AVT,mv?3:0,t*8);
if(d<=.3&&far<3&&!tour.said){tour.said=true;if(s[3])tablette();else if(tab){tab.remove();tab=null}tour.g.g.rotation.y=Math.atan2(AV.x-g.x,AV.z-g.z);speak(s[2]);if(tour.i===tour.stops.length-1){tour.g.g.removeFromParent();tour=null;cool=8;ask(s[2],[['Visiter l’intérieur',()=>interieur(0)],['Terminer la visite']])}else ask(s[2],[['Suivant',()=>{tour.i++;tour.said=false;speechSynthesis.cancel()}],['Arrêter la visite',stopTour]])}}
else if(!busy&&(cool-=dt)<=0){const s=SPOTS.find(s=>{if(!s.shop)return false;const dx=s.x-AV.x,dz=s.z-2-AV.z,d=Math.hypot(dx,dz);return d<5.5&&(Math.sin(AV.hd)*dx+Math.cos(AV.hd)*dz)/d>.6});if(s&&asked!==s)shop(s);else if(!s&&asked&&Math.hypot(asked.x-AV.x,asked.z-AV.z)>7){asked=null;close()}}
let under=false,dirty=false;trees.forEach(r=>{const d=Math.hypot(r.x-AV.x,r.z-AV.z);if(d<6)under=true;const off=d<13;if(off!==r.off){r.off=off;dirty=true;r.f.forEach((m,j)=>F.setMatrixAt(r.i*3+j,off?zeroM:m))}});if(dirty)F.instanceMatrix.needsUpdate=true;
lift+=((under||wet?1:0)-lift)*Math.min(1,dt*2);
if(view===0){const d=AV.dist+lift*7,h=1.45+Math.sin(AV.cp)*AV.dist+lift*9;cam.position.set((AV.x+Math.sin(AV.cy)*d)*M,h*M,(AV.z+Math.cos(AV.cy)*d)*M);cam.lookAt(AV.x*M,1.2*M,AV.z*M)}};
/* avatar et jeu entre PC */
const ME=Math.random().toString(36).slice(2,9);let mq,room,myKind=0;
function dressMe(){const f=figure({skin:0xe8bd98,suit:myCol,pants:0x222831,hair:0x3a2616,kind:myKind,me:1});const p=AVT.g.parent;AVT.g.removeFromParent();food=null;Object.assign(AVT,f);p.add(AVT.g)}
function drop(i){const o=others[i];if(o){o.f.g.removeFromParent();delete others[i]}}
function recv(d){if(!d||d.id===ME||![d.x,d.z,d.h].every(Number.isFinite))return;const i=String(d.id),look=d.c+'/'+d.k,n=String(d.n).slice(0,14);let o=others[i];if(o&&(o.look!==look||o.n!==n||o.f.g.parent!==AVC)){drop(i);o=null}
if(!o){const f=figure({skin:0xe8bd98,suit:COLS.includes(d.c)?d.c:COLS[0],pants:0x222831,hair:0x3a2616,kind:[0,1,2].includes(d.k)?d.k:0}),l=plabel(n,0x62d9ff);l.scale.set(3,.56,1);l.position.y=2.4;f.g.add(l);AVC.add(f.g);f.g.position.set(d.x,0,d.z);o=others[i]={f,n,look,ph:0,x:d.x,z:d.z};say(n+' est là.')}
Object.assign(o,{y:Number.isFinite(d.y)?d.y:0,t:performance.now(),tx:d.x,tz:d.z,h:d.h,w:d.w,pid:d.p});if(d.m){const t=String(d.m).slice(0,80);say(n+' : '+t);bubble(o.f,t)}if(mic&&o.pid&&!calls[o.pid]&&peer&&peer.open&&ME>i)listen(peer.call(o.pid,mic))}
function send(m){if(mq&&mq.connected&&AV.ok)mq.publish(room,JSON.stringify({id:ME,n:myName,c:myCol,k:myKind,x:AV.x,y:AVT.g.position.y,z:AV.z,h:AV.hd,w:wave>0,p:peer&&peer.id,m}))}
setInterval(()=>send(),150);
function connect(code){if(!window.mqtt)return ask('Le module de connexion n’est pas chargé. Vérifiez internet et ouvrez le fichier téléchargé dans Chrome ou Edge.',[['OK']]);mq&&mq.end(true);Object.keys(others).forEach(drop);room='cite-metavers/'+code;say('Connexion au salon '+code+'…');
mq=mqtt.connect(window.CITE_BROKER||'wss://broker.emqx.io:8084/mqtt',{connectTimeout:8000,reconnectPeriod:3000});
const fail=setTimeout(()=>ask('Serveur de jeu inaccessible. Ouvrez le fichier téléchargé (pas l’aperçu) ou essayez un autre réseau, par exemple le partage de connexion d’un téléphone.',[['OK']]),9000);
mq.on('connect',()=>{clearTimeout(fail);mq.subscribe(room);say('Connecté. Code du salon : '+code);enter()});mq.on('message',(_,m)=>{if(!AV.ok)return;try{recv(JSON.parse(m.toString()))}catch(_){}})}
window.MVpanel=()=>panel();function panel(){ask('Mon avatar',[]);const field=(tag,ph,val)=>{const e=document.createElement(tag);e.placeholder=ph||'';e.value=val||'';e.style.cssText='width:80%;margin:4px;padding:6px;user-select:text;-webkit-user-select:text';pop.appendChild(e);return e};
const n=field('input','Prénom',myName==='Visiteur'?'':myName),k=field('select');['Homme','Femme','Enfant'].forEach((t,i)=>k.add(new Option(t,i)));k.value=myKind;const c=field('select');['Bleu','Rouge','Vert','Jaune','Violet','Orange'].forEach((t,i)=>c.add(new Option(t,i)));c.value=COLS.indexOf(myCol);const code=field('input','Code du salon (le même pour vos amis)',room?room.split('/')[1]:'');const lp=field('div');lp.textContent='Ma photo (reste sur cet appareil)';const ph=field('input');ph.type='file';ph.accept='image/*';ph.onchange=()=>{const file=ph.files[0];if(!file)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.beginPath();x.arc(128,128,124,0,7);x.save();x.clip();x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,256,256);x.restore();x.lineWidth=8;x.strokeStyle='#62d9ff';x.stroke();window.MVphoto=c;URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(file)};
const apply=()=>{myName=n.value.trim().slice(0,14)||'Visiteur';myKind=+k.value;myCol=COLS[+c.value];dressMe();enter()};
[['Se connecter',()=>{apply();connect(code.value.trim().toUpperCase()||Math.random().toString(36).slice(2,7).toUpperCase())}],['Changer seulement mon avatar',apply],['Fermer']].forEach(([l,fn])=>{const b=document.createElement('button');b.textContent=l;b.style.cssText='margin:4px;padding:8px 12px;border-radius:18px;background:#14345c;color:#fff;border:1px solid #62d9ff';b.onclick=()=>{close();fn&&fn()};pop.appendChild(b)})}
btn('Entrer dans le métavers',panel);
/* métavers : pièces, missions, téléportation, danse, nuit, photo */
let coins=4,got=0,ice=0,dance=0,night=false,pieces=[];const seen=new Set();
const hud=$$('',box+'right:12px;top:70px;white-space:pre-line;display:none;font-size:13px');hud.classList.add('mvm');
const LIEUX=[['Entrée',0,20],['Parc à vélos',-4.5,28],['Métro',0,106],['Boom Boom',-58,16],['Kiosque',19,6],['Parc de la Villette',36,20],['Glaces',1.9,65],['Gaufres',-1.9,51]];
const draw=()=>hud.textContent='Pièces : '+coins+'\n\nMissions\n'+[[got>=8,'Ramasser 8 pièces ('+Math.min(got,8)+'/8)'],[ice,'Acheter une gourmandise'],[seen.size>=4,'Visiter 4 lieux ('+Math.min(seen.size,4)+'/4)']].map(m=>(m[0]?'✓ ':'○ ')+m[1]).join('\n');
/* les missions se placent sous la fenêtre de connexion */
setInterval(()=>{const r=chat.getBoundingClientRect(),m=hud.parentNode===document.body;hud.style.top=m&&r.height&&r.top<innerHeight/2&&r.right>innerWidth-280?r.bottom+8+'px':'70px'},300);
let tab=null;
function tablette(){if(tab){tab.remove();tab=null}const R_=IN.RM,P=[[0,'Accès libre et gratuit : 8 500 m² d’espaces pour travailler et se détendre.'],[1,'Environ 120 000 ressources en sciences et techniques.'],[2,'Jeunesse, soutien scolaire, aide au numérique, Cité de la santé et Cité des métiers.']];let k=0;
tab=$$('',box+'right:12px;top:200px;width:min(340px,40vw);max-height:calc(100vh - 380px);overflow:auto;border:7px solid #111;border-radius:20px;z-index:4;text-align:center');
const im=tab.appendChild(document.createElement('img')),tx=tab.appendChild(document.createElement('p'));im.style.cssText='width:100%;max-height:22vh;object-fit:cover;border-radius:8px';
const show=()=>{const[r,t]=P[k],q=R_[r]||R_[0]||Object.values(R_)[0];im.src=q.src;tx.textContent=q.n+' — '+t};
[['◀',()=>{k=(k+2)%3;show()}],['▶',()=>{k=(k+1)%3;show()}],['Fermer',()=>{tab.remove();tab=null}]].forEach(([n,fn])=>{const b=tab.appendChild(document.createElement('button'));b.style.cssText='margin:4px;padding:6px 16px;background:#14335e;color:#fff;border:1px solid #5fe8ff;border-radius:14px';b.textContent=n;b.onclick=()=>{fn();b.blur()}});show()}
window.MV={en:false,gain(n){coins+=n;draw()},spend(n){if(coins<n)return false;coins-=n;draw();return true},pay(n){if(coins<n)return false;coins-=n;ice=1;draw();return true}};
btn('Se téléporter',()=>ask('Aller à…',[['🔮\nGéode','geode'],['🎟️\nBilletterie','billetterie'],['ℹ️\nAccueil','accueil'],['🚀\nExplora','explora'],['🏛️\nEntrée Cité','entree'],['🚇\nMétro','metro']].map(([t,k])=>[t,()=>window.MVtp(k)])));
btn('Tablette bibliothèque',()=>tablette());
btn('Photos des expos',()=>{if(!AV.ok)return toast('Lancez d’abord la promenade');ask('Quelle affiche remplacer par votre photo ?',[...['L’autochrome','Magie','Esprit critique','Frontière','Chiens et chats','Planétarium'].map((n,i)=>[n,()=>{const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=1024;c.height=640;const x=c.getContext('2d'),k=Math.min(1024/im.width,640/im.height);x.fillStyle='#0b1c3a';x.fillRect(0,0,1024,640);x.drawImage(im,(1024-im.width*k)/2,(640-im.height*k)/2,im.width*k,im.height*k);const u=c.toDataURL('image/jpeg',.85);try{localStorage.setItem('mcx_expo'+i,u)}catch(e){toast('Photo non mémorisée')}AVW.children.filter(g=>g.userData.expo===i).forEach(g=>{g.userData.m.map=new T.TextureLoader().load(u);g.userData.m.needsUpdate=true})};im.src=URL.createObjectURL(f.files[0])};f.click()}]),['Annuler']])});
btn('Danser',()=>{enter();dance=5});
btn('Jour / nuit',()=>{night=!night});
btn('Photo souvenir',()=>{if(AV.m!==2)return toast('Lancez d’abord la promenade');R.render(sc,cam);const a=document.createElement('a');a.href=R.domElement.toDataURL('image/png');a.download='souvenir-metavers-cite.png';a.click()});
const u2=AVupdate;AVupdate=function(dt,t){u2(dt,t);const on=AV.m===2;hud.style.display=on?'block':'none';if(!on)return;
if(!pieces.length||pieces[0].parent!==AVW){pieces=[[-12,20],[12,20],[0,26],[-34,14],[34,15],[-19,9],[20,25],[0,16]].map(([x,z])=>{const c=M_(new T.CylinderGeometry(.45,.45,.1,20),0xf0c24b,AV.cx+x,1,AV.fz+z,AVW);c.rotation.x=Math.PI/2;return c});draw()}
pieces.forEach(c=>{c.rotation.z=t*2;if(c.visible&&Math.hypot(c.position.x-AV.x,c.position.z-AV.z)<1.3){c.visible=false;coins++;got++;draw();toast('+1 pièce');setTimeout(()=>c.visible=true,45000)}});
LIEUX.forEach(([n,x,z])=>{if(!seen.has(n)&&Math.hypot(AV.cx+x-AV.x,AV.fz+z-AV.z)<4){seen.add(n);draw()}});
if(dance>0){dance-=dt;AVT.g.position.y=Math.abs(Math.sin(t*7))*.35;AVT.g.rotation.y=AV.hd+t*4;AVT.aR.rotation.z=2.4+Math.sin(t*10)*.5}
if(night){sc.background=new T.Color(0x0b1438);if(sc.fog)sc.fog.color.copy(sc.background);sun.intensity=.35;sun.color.set(0x8fa8ff)}};
btn('Micro',async b=>{if(!mq||!mq.connected)return say('Rejoignez d’abord un salon.');if(mic){const tr=mic.getTracks()[0];tr.enabled=!tr.enabled;b.textContent=tr.enabled?'Micro activé':'Micro coupé';return}
if(!window.Peer)return say('Module vocal indisponible.');try{mic=await navigator.mediaDevices.getUserMedia({audio:true})}catch(_){return say('Micro refusé ou absent.')}b.textContent='Micro activé';peer=new Peer();peer.on('call',c=>{c.answer(mic);listen(c)});peer.on('error',()=>say('La voix n’a pas pu se connecter.'))});
function listen(c){if(!c)return;calls[c.peer]=calls[c.peer]||new Audio();c.on('stream',s=>{const a=calls[c.peer];a.srcObject=s;a.play().catch(()=>{})})}

/* v2 : mobile, présence, actions partagées */
{const el=(t,css,par=document.body,txt='')=>{const e=document.createElement(t);e.style.cssText=css;e.textContent=txt;par.appendChild(e);return e};
const bs='min-height:44px;padding:6px 12px;margin:3px;border-radius:22px;border:1px solid #62d9ff;background:#0b1c3aee;color:#fff;font:600 14px sans-serif;touch-action:manipulation;';
const B_=(t,fn,p)=>{const b=el('button',bs,p,t);b.onclick=()=>{b.blur();fn()};return b};
const phone=()=>matchMedia('(pointer:coarse),(max-width:900px)').matches;
/* joystick tactile, toujours au premier plan */
const J=el('div','position:fixed;left:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:128px;height:128px;border-radius:50%;border:2px solid #62d9ff;background:#04182b99;z-index:24;touch-action:none;display:none'),K=el('div','position:absolute;left:36px;top:36px;width:52px;height:52px;border-radius:50%;background:#62d9ffcc;pointer-events:none',J);
let pid=null;const stop=()=>{pid=null;AV.jx=AV.jy=0;K.style.transform=''};
const mv=e=>{if(e.pointerId!==pid)return;const r=J.getBoundingClientRect();let x=(e.clientX-r.left-64)/50,y=(e.clientY-r.top-64)/50;const l=Math.max(1,Math.hypot(x,y));x/=l;y/=l;AV.jx=x;AV.jy=-y;K.style.transform=`translate(${x*38}px,${y*38}px)`};
J.id='mvjoy';J.onpointerdown=e=>{e.preventDefault();pid=e.pointerId;J.setPointerCapture(pid);mv(e)};J.onpointermove=mv;J.onpointerup=J.onpointercancel=J.onlostpointercapture=stop;
/* rotation de l’écran */
const fit=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);if(AV.m===2){cam.clearViewOffset();cam.aspect=w/h;cam.fov=w<h?68:(AV.fov0||50);cam.updateProjectionMatrix()}};
const rot=()=>{stop();[60,300,700].forEach(t=>setTimeout(fit,t))};addEventListener('resize',rot);addEventListener('orientationchange',rot);
/* présence et actions */
const top_=el('div','position:fixed;left:8px;top:calc(60px + env(safe-area-inset-top,0px));z-index:23;max-width:220px;max-height:36vh;overflow:auto;background:#07111fe6;color:#fff;border-radius:14px;padding:6px 10px;font:13px sans-serif;display:none');
let openL=!phone(),sig='';
const bar=el('div','position:fixed;z-index:23;display:none;flex-wrap:wrap;justify-content:flex-end;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));max-width:calc(100vw - 160px)');
const box=el('div','position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:28;width:min(320px,90vw);background:#0b1c3a;color:#fff;border:2px solid #62d9ff;border-radius:16px;padding:14px;text-align:center;font:15px sans-serif;display:none;white-space:pre-line');
const dlg=(t,list)=>{box.textContent=t;box.appendChild(document.createElement('br'));list.forEach(([n,fn])=>B_(n,()=>{box.style.display='none';fn&&fn()},box));box.style.display='block'};
let ev=null,evT=0,num=0;const seenEv={},emit=(t,to,i)=>{ev={n:++num,t,to,i};evT=Date.now();send()};
let talking=false,an=null;const buf=new Uint8Array(256);
send=m=>{if(mq&&mq.connected&&AV.ok)mq.publish(room,JSON.stringify({id:ME,n:myName,c:myCol,k:myKind,x:AV.x,y:AVT.g.position.y,z:AV.z,h:AV.hd,w:wave>0,d:dance>0,s:talking,e:Date.now()-evT<1500?ev:null,p:peer&&peer.id,m}))};
const EXPOS=['L’autochrome (15 ans et +)','Magie (9 ans et +)','Esprit critique (10 ans et +)','Frontière (12 ans et +)'];
let cup=null;
const cafe=side=>{enter();stopTour();AV.x=AV.cx-24+side;AV.z=AV.fz+19;cup&&cup.removeFromParent();cup=new T.Mesh(new T.CylinderGeometry(.11,.08,.22,12),new T.MeshStandardMaterial({color:0xffffff}));cup.position.set(.4,1.2,.35);AVT.g.add(cup);setTimeout(()=>cup&&cup.removeFromParent(),90000);say('☕ Pause café : discutez avec 💬')};
const expo=(i,who,side)=>{if(side!=null){enter();stopTour();AV.x=AV.cx+side;AV.z=AV.fz+14}const go=()=>{const n=(i+1)%EXPOS.length;emit('page',who,n);expo(n,who)};dlg('Visite à deux\n'+EXPOS[i],[['Suivante',go],['Terminer']])};
const NAMES={cafe:'prendre un café ☕',expo:'faire une expo ensemble 🖼️'};
const invite=(t,id,n)=>{emit(t,id);say('Invitation envoyée à '+n)};
const r0=recv;recv=d=>{r0(d);if(!d||d.id===ME)return;const o=others[d.id];if(!o)return;o.d=!!d.d;o.s=!!d.s;const e=d.e;if(!e||e.to!==ME||seenEv[d.id]===e.n)return;seenEv[d.id]=e.n;const id=String(d.id),n=o.n;
if(NAMES[e.t])dlg(n+' vous propose de '+NAMES[e.t],[['Accepter',()=>{emit('ok_'+e.t,id);e.t==='cafe'?cafe(1):expo(0,id,1)}],['Refuser',()=>emit('no',id)]]);
else if(e.t==='ok_cafe')cafe(-1);else if(e.t==='ok_expo')expo(0,id,-1);else if(e.t==='no')say(n+' n’est pas disponible.');else if(e.t==='page'&&EXPOS[e.i])expo(e.i,id)};
/* message écrit */
const line=el('div','position:fixed;left:8px;right:8px;top:35%;z-index:28;display:none;justify-content:center'),inp2=el('input','flex:1;max-width:420px;font:16px sans-serif;padding:10px;border-radius:12px;user-select:text;-webkit-user-select:text',line);inp2.placeholder='Votre message';inp2.maxLength=80;
const sendTxt=()=>{const t=inp2.value.trim();line.style.display='none';inp2.value='';inp2.blur();if(!t)return;send(t);say(myName+' : '+t);AVT&&bubble(AVT,t)};
inp2.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')sendTxt()};B_('Envoyer',sendTxt,line);
B_('👋 Saluer',()=>{wave=2.5;send()},bar);B_('💃 Danser',()=>{dance=5;send()},bar);B_('💬 Parler',()=>{line.style.display='flex';inp2.focus()},bar);
B_('🎤 Voix',()=>{const b=[...document.querySelectorAll('button')].find(b=>/^Micro/.test(b.textContent));b&&b.click()},bar);
B_('👥 En ligne',()=>{openL=!openL;sig=''},bar);
const online=()=>Object.entries(others).filter(([,o])=>performance.now()-o.t<5000);
setInterval(()=>{document.body.classList.toggle('mvok',AV.m===2);const on=AV.m===2,net=!!(mq&&mq.connected);J.style.display=on&&phone()?'block':'none';if(on&&phone())AVH.joy.style.display='none';bar.style.display=on&&net?'flex':'none';
if(net){chat.style.top='60px';chat.style.bottom='auto';chat.style.width=phone()?'46vw':'260px'}
const L=online();top_.style.display=net?'block':'none';const s=openL+JSON.stringify(L.map(([i,o])=>[i,o.n]));if(s===sig)return;sig=s;top_.textContent='';el('b','',top_,'Salon '+(room||'').split('/')[1]+' · En ligne : '+(L.length+1));if(!openL)return;el('div','',top_,myName+' (vous)');
L.forEach(([id,o])=>{const r=el('div','margin-top:4px',top_,o.n+' ');[['☕','cafe'],['🖼️','expo']].forEach(([i,t])=>B_(i,()=>invite(t,id,o.n),r).title=NAMES[t])})},400);
const u9=AVupdate;let told=false;AVupdate=function(dt,t){u9(dt,t);if(AV.m!==2)return;if(Math.abs(cam.aspect-innerWidth/innerHeight)>.02||cam.view&&cam.view.enabled)fit();
if(mic&&!an){const c=new AudioContext();an=c.createAnalyser();an.fftSize=256;c.createMediaStreamSource(mic).connect(an)}
if(an){an.getByteTimeDomainData(buf);talking=mic.getTracks()[0].enabled&&buf.some(v=>Math.abs(v-128)>14)}
for(const[,o]of online()){const f=o.f;f.g.position.y=o.d?Math.abs(Math.sin(t*7))*.35:0;if(o.d)f.g.rotation.y=t*4;if(f.aR)f.aR.rotation.z=o.d?2.4+Math.sin(t*10)*.4:o.w?2.6+Math.sin(t*12)*.3:0;if(f.aL&&o.d)f.aL.rotation.z=-2.4;else if(f.aL)f.aL.rotation.z=0;
if(o.s&&!(o.bt>t)){o.bt=t+2;bubble(f,'🎤 parle…')}}
const near=Math.hypot(AV.x-(AV.cx+397.8),AV.z-(AV.fz+29))<3;told=near};
const c0=connect;connect=code=>{c0(code);mq&&mq.on('connect',()=>{close();box.style.display='none'})};}
if(AV.ok&&AV.m===0)AVbuild();
/* extérieur réaliste, d'après les photos de la façade */
{const BAN=['images/m29.webp','images/m30.webp','images/m31.webp','images/m32.webp'];let real=null;
const tex=(w,h,fn,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t};
const grid=(base,line,nx,ny)=>(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){x.fillStyle=`rgba(255,255,255,${Math.random()*.14})`;x.fillRect(i*w/nx,j*h/ny,w/nx,h/ny);x.strokeStyle=line;x.lineWidth=2;x.strokeRect(i*w/nx,j*h/ny,w/nx,h/ny)}};
const text=(t,bg,fg,w,h,size)=>tex(w,h,x=>{x.clearRect(0,0,w,h);if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.fillStyle=fg;x.font=`700 ${size}px sans-serif`;x.textAlign='center';x.textBaseline='middle';t.split('\n').forEach((l,i,a)=>x.fillText(l,w/2,h*(i+1)/(a.length+1),w-12))});
function build_(){const g=new T.Group(),{cx,fz}=AV;
const mat=(p)=>new T.MeshStandardMaterial(Object.assign({roughness:.8},p));const al=(t,x0,z1)=>{t.offset.set(((x0/4)%1+1)%1,((-z1/4)%1+1)%1);return t};
const col2=c=>tex(8,8,x=>{x.fillStyle=c;x.fillRect(0,0,8,8)});const box=(w,h,d,m,x,y,z)=>{const q=new T.Mesh(B(w,h,d),m);q.position.set(cx+x,y,fz+z);g.add(q);return q};
const plane=(w,h,map,x,y,z,o={})=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({map,fog:false},o)));q.position.set(cx+x,y,fz+z);g.add(q);return q};
const steel=mat({map:tex(512,256,grid('#b9c0c6','#7d868e',8,6)),metalness:.35,roughness:.45}),stone=mat({map:tex(256,512,grid('#9d9a92','#6f6d67',4,12))}),blue=mat({color:0x3f78c4,metalness:.3,roughness:.5}),dark=mat({color:0x17202b,metalness:.6,roughness:.25}),navy=mat({color:0x17335c}),cube=mat({color:0x343b46}),grey=mat({color:0x8d949c,metalness:.5});
box(150,7,.3,mat({color:0xd8c7a4,emissive:0x3a2f1c}),0,3.5,-7);box(150,.1,6,mat({color:0x8d8578}),0,.2,-4);
{const gl=mat({color:0xbfe6ee,transparent:true,opacity:.22,metalness:.5,roughness:.1,depthWrite:false});box(150,7,.1,gl,0,3.5,-1);for(let x=-33;x<=33;x+=3)box(.12,7,.2,grey,x,3.5,-.95);
for(let x=-28;x<=28;x+=7){box(3,2.2,.6,mat({color:0x6a4a2a}),x,1.1,-6.5);const f=figure({skin:0xd9a882,suit:x%2?0x2f6fb5:0xd94a3a,pants:0x25304a,hair:0x3a2616,kind:Math.abs(x)%3});f.g.position.set(cx+x+2,.2,fz-3.5);g.add(f.g)}}
/* auvent profond, porte PRO, blocs de pub */
box(50,.7,6,mat({color:0x3c4550,metalness:.4}),5,7.2,2);for(let x=-18;x<=28;x+=4)plane(1,.3,col2('#fff4cc'),x,6.8,3.5).rotation.x=Math.PI/2;
plane(2.6,4,text('ENTRÉE PRO\nPersonnel','#17335c','#fff',256,400,34),12.5,2,-.8);
[-9,9].forEach(x=>{box(5.8,2.2,.4,dark,x,1.2,12);[-3.1,0,3.1].forEach((u,i)=>plane(1.6,1.95,new T.TextureLoader().load(BAN[(i+(x>0?1:0))%4]),x+u*.58,1.2,12.25))});box(70,7,.6,steel,0,10.5,-.6);box(70,4,.4,dark,0,16,-1);box(70,10,.6,steel,0,23,-.6);
[-1,1].forEach(a=>{box(9,30,7,stone,a*39,15,2);box(6,32,14,stone,a*76,16,5);box(30,22,.6,steel,a*58,18,-1.2);box(9,2,3.2,stone,a*39,30,-.2);for(let i=0;i<9;i++)box(.3,7,.3,grey,a*(12+i*3),3.5,-.4)});
box(150,1,1.2,blue,0,29,.6);box(150,1,1.2,blue,0,37,.6);for(let x=-72;x<72;x+=8){box(.6,8,.6,blue,x,33,.6);[[x+2,1],[x+6,-1]].forEach(([u,d])=>{box(.55,9,.55,blue,u,33,.6).rotation.z=-d*.46})}
plane(18,6.8,tex(512,320,grid('#24384a','#9fb4c4',10,5)),0,3.4,-.2,{transparent:true,opacity:.35,depthWrite:false});
box(48,4.6,.2,mat({color:0xffffff}),0,16,0);plane(47,4.2,text('Cité des sciences et de l’industrie','#ffffff','#d40022',1440,128,84),0,16,.2);box(70,.25,.5,grey,0,14.2,0);
const L_=new T.TextureLoader();[-25,-18.5,18.5,25].forEach((x,i)=>{box(5.6,7.4,.2,grey,x,11,-.2);plane(5,6.8,L_.load(BAN[i]),x,11,0)});
/* panneaux d'orientation, mâts, plots, bancs */
[-12,-8.5,-5,5,8.5,12].forEach(x=>box(.8,.8,.8,cube,x,.4,4.5));
[['#1f3f99','#fff','#d22'],['#039','#039','#039'],['#1f3f99','#fff','#d22']].forEach((c,i)=>{const x=31+i*2.6;box(.14,13,.14,grey,x,6.5,3);plane(1.3,2.6,tex(90,180,k=>c.forEach((v,j)=>{k.fillStyle=v;k.fillRect(j*30,0,30,180)})),x+.75,11.4,3,{side:T.DoubleSide})});
[[-18,23.5],[18,23.5]].forEach(([x,z])=>box(3,.55,.9,mat({color:0xd0342c}),x,.28,z));
box(30,22,.6,steel,-92,18,-1.2);box(30,7,.3,mat({color:0xd8c7a4,emissive:0x3a2f1c}),-90,3.5,-1);[-75,-107].forEach(x=>{box(5,32,2.6,stone,x,16,-.2);box(5,2,3.2,stone,x,32,-.2)});for(const y of[29,37])box(36,1,1.2,blue,-90,y,.6);for(let x=-104;x<-72;x+=8){box(.6,8,.6,blue,x,33,.6);box(.55,9,.55,blue,x+2,33,.6).rotation.z=-.46;box(.55,9,.55,blue,x+6,33,.6).rotation.z=.46}
[['Espace expo',-57],['Espace expo',57]].forEach(([t,x])=>plane(20,3,text(t,'#10213f','#fff',800,120,70),x,24,1.3));plane(20,3,text('Entrée principale','#10213f','#fff',800,120,70),0,24,.2);
/* sol : parvis, lignes jaunes et blanches, pavés, route et passage piéton */
const floor=(w,d,map,x,z,y)=>{const q=new T.Mesh(new T.PlaneGeometry(w,d),mat({map,color:0x5c5955,roughness:1}));q.rotation.x=-Math.PI/2;q.position.set(cx+x,y,fz+z);q.receiveShadow=true;g.add(q)};
floor(110,30,tex(2048,1024,(x,w,h)=>{grid('#aaa59b','#8f8a81',46,23)(x,w,h);[[0,.3],[.7,1]].forEach(([a,b])=>{for(let i=0;i<3500;i++){x.fillStyle=`hsl(${15+Math.random()*25},12%,${38+Math.random()*25}%)`;x.fillRect(w*(a+Math.random()*(b-a-.006)),h*(.55+Math.random()*.44),12,10)}});
const line=(c,lw,p)=>{x.strokeStyle=c;x.lineWidth=lw;x.beginPath();p.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](u*w,v*h));x.stroke()};[-1,1].forEach(s=>{line('#e8b820',9,[[.5+s*.05,0],[.5+s*.09,.45],[.5+s*.17,1]]);[-.008,.008].forEach(o=>line('#eee',5,[[.5+s*.05+o,0],[.5+s*.09+o,.45],[.5+s*.17+o,1]]))});line('#e8b820',7,[[0,.42],[1,.42]])}),0,15,.14);
floor(7,50,tex(64,64,(x)=>{x.fillStyle='#3a3d42';x.fillRect(0,0,64,64)}),-50,25,.15);
for(let i=0;i<6;i++)floor(.6,4,tex(8,8,x=>{x.fillStyle='#f4f4f4';x.fillRect(0,0,8,8)}),-52.7+i*1.1,18,.17);
/* jardin, allée vers Corentin-Cariou, abords de l'entrée */
const col=c=>tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);for(let i=0;i<500;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,200'},.12)`;x.fillRect(Math.random()*64,Math.random()*64,2,2)}},8,8);
floor(110,48,col('#6f9440'),0,54,.13);for(let z=34;z<76;z+=5)[-30,30].forEach(x=>floor(40,1.2,col(z%2?'#a8a24e':'#86a94a'),x,z,.15));
const stone_=col('#c4bfb2');floor(8,13,stone_,0,36,.17);{const L=38,a=Math.atan(.55),q=new T.Mesh(new T.PlaneGeometry(6.5,L),mat({map:stone_,color:0x77736c}));q.rotation.set(-Math.PI/2,0,a);q.position.set(cx+10,.18,fz+58);g.add(q)}
[[-26,34,-6,52],[-6,52,-22,74],[26,34,8,48],[-44,46,-6,52],[14,64,44,46],[-6,52,14,64]].forEach(([a,b,c,d])=>{const q=new T.Mesh(new T.PlaneGeometry(Math.hypot(c-a,d-b),1.5),mat({map:stone_,color:0x8a867c}));q.rotation.set(-Math.PI/2,0,-Math.atan2(d-b,c-a));q.position.set(cx+(a+c)/2,.2,fz+(b+d)/2);g.add(q)});{const pave=(u,v)=>{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#62666c';k.fillRect(0,0,256,256);[0,128].forEach(a=>[0,128].forEach((b,n)=>{k.fillStyle=(a+b)%256?'#a3a7ad':'#999da3';k.fillRect(a+3,b+3,122,122)}));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t};
{const q=new T.Mesh(new T.PlaneGeometry(150,33),mat({map:al(pave(37.5,8.25),cx-80,fz+33),color:0x808080}));q.rotation.x=-Math.PI/2;q.position.set(cx-5,.175,fz+16.5);q.receiveShadow=true;g.add(q)}
const way=(a,b,c,d,w,y=.2)=>{const l=Math.hypot(c-a,d-b),tx=pave(l/4,w/4);const q=new T.Mesh(new T.PlaneGeometry(l,w),mat({map:tx,color:0x808080}));q.rotation.set(-Math.PI/2,0,-Math.atan2(d-b,c-a));q.position.set(cx+(a+c)/2,y,fz+(b+d)/2);g.add(q)},
bx=(w,h,d,c,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),mat({color:c}));q.position.set(cx+x,y,fz+z);g.add(q)},ball=(r,c,x,y,z)=>{const q=new T.Mesh(new T.SphereGeometry(r,8,6),mat({color:c}));q.position.set(cx+x,y,fz+z);g.add(q)};
/* chemin, galerie de la Villette et Grande Halle au bout */
way(43,14,150,14,8,.165);way(8,24,165,92,7,.158);
/* v12 : parvis en gros pavés gris, chemin vers Boom Boom, façade */
{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#6f7276';k.fillRect(0,0,256,256);k.fillStyle='#9fa2a6';[0,128].forEach(a=>[0,128].forEach(b=>k.fillRect(a+3,b+3,122,122)));const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(142/6,33/6);tx.anisotropy=8;
const q=new T.Mesh(new T.PlaneGeometry(142,33),new T.ShaderMaterial({uniforms:{m:{value:tx},r:{value:tx.repeat}},vertexShader:'varying vec2 v;uniform vec2 r;void main(){v=uv*r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;void main(){gl_FragColor=texture2D(m,v);}'}));q.rotation.x=-Math.PI/2;q.position.set(cx-35,.355,fz+16.5);q.userData.dal=true;g.add(q);
/* côté droit : allée pavée vers les halles, pelouses, hautes herbes et arbres */
const M=c=>new T.MeshBasicMaterial({color:c}),sol=(w,d,c,x,z,y)=>{const e=new T.Mesh(new T.BoxGeometry(w,.02,d),M(c));e.position.set(cx+x,y,fz+z);e.userData.dal=true;g.add(e)};
const t2=tx.clone();t2.needsUpdate=true;t2.repeat.set(10,8/6);const al=new T.Mesh(new T.PlaneGeometry(60,8),new T.ShaderMaterial({uniforms:{m:{value:t2},r:{value:t2.repeat}},vertexShader:q.material.vertexShader,fragmentShader:q.material.fragmentShader}));al.rotation.x=-Math.PI/2;al.position.set(cx+66,.37,fz+23);al.userData.dal=true;g.add(al);
sol(30,17.6,0x5f9140,81,9.8,.375);sol(58,9,0x6a9c45,67,31.6,.375);[19,27].forEach(z=>sol(60,.25,0xc9c6be,66,z,.4));
let n=7;const h=()=>(n=(n*16807)%2147483647)/2147483647,O=new T.Object3D(),
semer=(geo,c,nb,y,e)=>{const I=new T.InstancedMesh(geo,M(c),nb);for(let i=0;i<nb;i++){const nord=i%3==0,k=.6+h()*.8;O.position.set(cx+(nord?67+h()*27:39+h()*55),y*k,fz+(nord?2+h()*16:28+h()*(e||6)));O.scale.setScalar(k);O.rotation.set((h()-.5)*.3,h()*6,(h()-.5)*.3);O.updateMatrix();I.setMatrixAt(i,O.matrix)}g.add(I)};
semer(new T.ConeGeometry(.16,.7,5),0x7fae4e,650,.72);semer(new T.ConeGeometry(.09,.9,4),0xa9bd72,350,.82);semer(new T.IcosahedronGeometry(.13,0),0x8a6fc0,220,.85,4);semer(new T.IcosahedronGeometry(.07,0),0xf1f0e4,200,.75);
const tr=new T.CylinderGeometry(.2,.32,2.8,7),fe=new T.IcosahedronGeometry(1,1),verts=[0x4f8a32,0x67a23c,0x82b548].map(M),arbre=(x,z)=>{const mk=(geo,m,px,py,pz,r)=>{const e=new T.Mesh(geo,m);e.position.set(cx+x+px,py,fz+z+pz);e.scale.setScalar(r);g.add(e)};mk(tr,M(0x6b4f38),0,1.75,0,1);[[0,4,0,1.7,0],[-1,3.6,.4,1.2,1],[1.1,3.7,-.3,1.25,0],[.2,5.1,.2,1.15,2],[-.5,4.6,-.8,1,1],[.6,3.9,1,.95,2]].forEach(([a,b,c,r,v])=>mk(fe,verts[v],a,b,c,r))};
/* sol gris partout où l'on voyait le ciel (la fosse reste ouverte) */
const pave=(x0,x1,z0,z1)=>{const t=tx.clone();t.needsUpdate=true;t.repeat.set((x1-x0)/6,(z1-z0)/6);const e=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),new T.ShaderMaterial({uniforms:{m:{value:t},r:{value:t.repeat}},vertexShader:q.material.vertexShader,fragmentShader:q.material.fragmentShader}));e.rotation.x=-Math.PI/2;e.position.set(cx+(x0+x1)/2,.352,fz+(z0+z1)/2);e.userData.dal=true;g.add(e)};
pave(36,43,-12,60);pave(43,65,-12,1);pave(43,65,18,60);pave(65,240,-12,60);pave(-106,36,33,60);
/* retrait des arbres plantés sur le passage */
[2000,6000,14000].forEach(d=>setTimeout(()=>{let R=g;while(R.parent)R=R.parent;R.updateMatrixWorld(true);const v=new T.Vector3(),pts=[];R.traverse(m=>{if(m.isMesh&&m.geometry.type==='SphereGeometry'&&m.material.color&&m.material.color.getHexString()==='3f7a3a'){m.getWorldPosition(v);if(v.x-cx>40&&v.z-fz>-12&&v.z-fz<60){m.visible=false;pts.push([v.x,v.z])}}});R.traverse(m=>{if(m.isMesh&&m.geometry.type==='CylinderGeometry'){m.getWorldPosition(v);if(pts.some(a=>Math.hypot(a[0]-v.x,a[1]-v.z)<1))m.visible=false}})},d));
/* parterres fleuris : allée des halles, métro, côté Géode */
let gr=11;const al2=()=>(gr=(gr*16807)%2147483647)/2147483647,D=new T.Object3D(),teintes=[0xe8485f,0xf5c531,0xffffff,0x9a63c9,0xf28ab2].map(M),tete=new T.IcosahedronGeometry(.14,0),tige=new T.CylinderGeometry(.018,.018,.4,4),vertT=M(0x3f7a35);
const fleurs=(P,x0,x1,z0,z1,y,herbe)=>{const ox=P===g?cx:0,oz=P===g?fz:0,w=x1-x0,d=z1-z0,nb=Math.min(700,Math.round(w*d*.9));if(herbe){const e=new T.Mesh(new T.BoxGeometry(w,.02,d),M(0x5f9140));e.position.set(ox+herbe+(x0+x1)/2,y,oz+(z0+z1)/2);e.userData.dal=true;P.add(e)}
const dx=herbe||0,st=new T.InstancedMesh(tige,vertT,nb),th=teintes.map(m=>new T.InstancedMesh(tete,m,Math.ceil(nb/5)));for(let i=0;i<nb;i++){const x=ox+dx+x0+al2()*w,z=oz+z0+al2()*d;D.position.set(x,y+.2,z);D.updateMatrix();st.setMatrixAt(i,D.matrix);D.position.y=y+.45;D.updateMatrix();th[i%5].setMatrixAt(i/5|0,D.matrix)}P.add(st,...th)};
const vert=(P,x0,x1,z0,z1,y)=>fleurs(P,x0,x1,z0,z1,y,1e-9);
fleurs(g,67,95,2,17,.385);fleurs(g,39,95,28,35,.385);
[[-60,-32],[-14,16],[20,36]].forEach(([a,b])=>vert(g,a,b,43,48,.375));
for(let x=70;x<=94;x+=8){arbre(x,5);arbre(x+3,14)}}
{const M=c=>new T.MeshBasicMaterial({color:c}),b=(w,h,d,c,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),M(c));q.position.set(cx+x,y,fz+z);q.userData.dal=true;g.add(q)};
b(6,.04,44,0x3a3d42,-90,.37,14);for(let z=-6;z<36;z+=4)if(Math.abs(z-18)>5)b(.18,.02,2,0xf4f4f4,-90,.4,z);
for(let x=-92.5;x<=-87.4;x+=1.25)b(.7,.02,5,0xf4f4f4,x,.4,18);
b(8,14,34,0x8d9096,-101,7,15);b(8.4,.5,34.4,0x55606e,-101,14.2,15);
for(const y of[6,9.3,12.4])for(let z=2;z<=30;z+=5.6)b(.1,1.7,2.6,0x34495c,-96.96,y,z);
b(.3,3.6,6,0x10213f,-96.9,1.9,18);[-1.45,1.45].forEach(d=>b(.1,3,2.6,0x9fd4e8,-96.7,1.6,18+d));b(2,.25,7,0x2f5fae,-96,4,18)}
{const dalle=(x1,x2,z1,z2,c,y)=>{const q=new T.Mesh(new T.PlaneGeometry(x2-x1,z2-z1),mat({map:pave((x2-x1)/4,(z2-z1)/4),color:c,roughness:1,metalness:0}));q.rotation.x=-Math.PI/2;q.position.set(cx+(x1+x2)/2,y,fz+(z1+z2)/2);q.receiveShadow=true;g.add(q)};
dalle(-106,-53.5,0,30,0x808080,.31);dalle(-46.5,36,0,30,0x808080,.31);
dalle(-91,-53.5,15,21,0xc4c0b8,.33);dalle(-46.5,-6,15,21,0xc4c0b8,.33);dalle(-95,-87,2,21,0xc4c0b8,.34);
const M=c=>mat({color:c}),clair=M(0xcfccc6),noir=M(0x171b22),vitre=mat({color:0x35506e,metalness:.6,roughness:.2}),metal=mat({color:0x8b939b,metalness:.6,roughness:.4}),treillis=M(0x4f7fb8),beton=M(0xb9b4aa),X=-58;
{const C=c=>mat({color:c,roughness:.6}),alu=C(0xc9c9c4),joint=C(0x8a8c8c),sombre=C(0x23272e),verre=mat({color:0x2b3b4a,metalness:.5,roughness:.2}),bleuV=mat({color:0x3f78b8,metalness:.5,roughness:.2}),jaune=C(0xf0d21c),rose=C(0xb03a7a),pierre=C(0xa8a49c),acier=C(0x3566a8),
ecrit=(t,w,h,x,y,z,fg,bg='rgba(0,0,0,0)')=>plane(w,h,tex(512,Math.round(512*h/w),(k,W,H)=>{k.fillStyle=bg;k.fillRect(0,0,W,H);k.fillStyle=fg;k.textAlign='center';k.textBaseline='middle';const L=t.split('\n');L.forEach((l,n)=>{let f=H/L.length*.85;k.font='900 '+f+'px system-ui';f*=Math.min(1,W*.94/k.measureText(l).width);k.font='900 '+f+'px system-ui';k.fillText(l,W/2,H*(n+.5)/L.length)})}),X+x,y,z,{transparent:true,toneMapped:false});
/* fond, bandeau à panneaux métalliques, retrait sombre */
box(40,19,2.4,sombre,X,9.7,.9);box(34,5.6,.5,alu,X-.5,13.5,2.3);
for(let y=11.7;y<16;y+=.95)box(34,.05,.04,joint,X-.5,y,2.57);for(let x=-16;x<=15;x+=2.6)box(.05,5.6,.04,joint,X+x,13.5,2.57);
for(let x=-13;x<=13;x+=6.5)box(.3,1.6,.3,joint,X+x,9.9,2.4);box(37,.25,.9,joint,X,9.25,2.6);for(let x=-18;x<=18;x+=1.5)box(.05,.7,.05,alu,X+x,9.7,3);box(37,.08,.08,alu,X,10.05,3);
/* verrière : travées vitrées et cadres */
box(37,8.8,.5,sombre,X,4.8,2.4);for(let n=0;n<24;n++){const x=-17.25+n*1.5;[1.6,3.5,5.4,7.3].forEach((y,r)=>{const porte=Math.abs(x)<3.5&&y<4;if(!porte)box(1.38,1.75,.06,r>1&&Math.abs(x)>4.5&&Math.abs(x)<10?bleuV:verre,X+x,y,2.68)})}
[-13.5,13.5].forEach(x=>{box(5,4.6,.3,sombre,X+x,6.6,2.8);for(let u=-2.2;u<=2.3;u+=.4)box(.08,4.2,.08,joint,X+x+u,6.6,2.98)});
/* portes d'entrée */
box(6.4,4,.1,C(0x0c0f13),X,2.3,2.68);[-2.25,-.75,.75,2.25].forEach(x=>{box(1.35,3,.08,verre,X+x,1.9,2.76);box(.06,.8,.08,alu,X+x+.45,1.7,2.84)});box(6.8,.3,1,joint,X,4.45,2.9);
[-4,4].forEach(x=>box(1.3,3.6,.1,rose,X+x,2.3,2.76));ecrit('BIENVENUE',1.2,.5,-4,3.2,2.83,'#fff');
/* affiches jaunes */
[[6.6,2.6,'VENEZ\nVIVRE LE PLEIN\nD’ÉMOTIONS'],[12,4,'VOTRE CINÉMA\nPATHÉ LA VILLETTE\nEST OUVERT']].forEach(([x,w,t])=>{box(w+.6,4.2,.1,jaune,X+x,2.9,2.9);ecrit(t,w+.3,2.6,x,2.7,2.97,'#fff')});
/* enseignes en lettrage simple */
ecrit('BOOM\nBOOM',7,3.6,-.8,14.1,2.64,'#e8432c');ecrit('VILLETTE',6,.7,-.8,11.8,2.64,'#4a4d52');
ecrit('PATHÉ',3.2,1,-3.8,10,3.12,'#fff');ecrit('iFLY',3.6,1.1,2.6,10,3.12,'#fff');
/* charpente bleue en treillis */
[16.4,18.9].forEach(y=>box(42,.4,.6,acier,X,y,3));for(let n=0;n<14;n++){const x=-19.5+n*3;box(.25,2.5,.3,acier,X+x-1.5,17.65,3);box(.22,3.9,.25,acier,X+x,17.65,3).rotation.z=n%2?.88:-.88}
/* pilier de pierre à droite, totem noir à gauche */
box(2.8,18,1.6,pierre,X+18.8,9.2,3);for(let y=1.5;y<18;y+=1.5)box(2.82,.05,1.62,joint,X+18.8,y,3);
box(2.3,14,.6,noir,X-19,7.2,3.3);[['BOOM\nBOOM',12.8,1.6],['VILLETTE',11.6,.4],['FOODMARKET',9.4,.5],['LOISIRS',8.2,.5],['ÉVÉNEMENTS',7,.5],['CINÉMA',5.8,.5],['iFLY',4.3,.6],['PATHÉ',3.2,.6],['➜',2,.9]].forEach(([t,y,h])=>ecrit(t,2,h,-19,y,3.62,'#fff'));
/* passerelle, garde-corps vitrés, plots et barrières */
box(8,.12,12,C(0xbfbcb5),X,.36,8.8);for(let z=3.5;z<14.8;z+=1.2)box(8,.01,.04,joint,X,.425,z);
const gl=mat({color:0xbfe6ee,transparent:true,opacity:.3,depthWrite:false});
[-4,4].forEach(x=>{box(.06,1.1,12,gl,X+x,.95,8.8);box(.12,.08,12,metal,X+x,1.53,8.8)});
[-3.3,-1.1,1.1,3.3].forEach(x=>box(.8,.8,.6,beton,X+x,.75,15.4));
[-1,1].forEach(c=>{[.75,1.15,1.55].forEach(y=>box(9,.07,.07,metal,X+c*8.6,y,14.8));for(let u=4.1;u<=13.2;u+=1.5)box(.08,1.3,.08,metal,X+c*u,.95,14.8)})}
{const jaune=['VOTRE\nCINÉMA','PATHÉ\nLA VILLETTE','EST\nOUVERT'],inox=mat({color:0xd5d8da,metalness:.35,roughness:.4});
box(7,.04,6,mat({color:0xc4c0b8}),-50,.33,18);for(let x=-10;x>-54;x-=7)plane(1.6,.9,text('◀','#c9261c','#fff',192,108,80),x,.37,18,{side:T.DoubleSide}).rotation.x=-Math.PI/2}
plane(5,1.1,text('← Boom Boom','#c9261c','#fff',512,112,70),-20,3.4,18,{side:T.DoubleSide});box(.15,3,.15,metal,-20,1.5,17.9)}

{const vit=mat({color:0x51697c,metalness:.4,roughness:.3}),roof=mat({color:0xe8ecef,metalness:.25}),bois=mat({color:0x6b4a2f}),vert=mat({color:0x3f7a3a}),mur=mat({color:0xd9d2c3});
for(let z=-70;z<=98;z+=12){box(16,9,11.4,vit,172,4.5,z);const G=new T.BoxGeometry(18,.5,11.8,1,1,24),a=G.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+1.2*Math.sin((a.getZ(i)+5.9)*Math.PI/2.95));G.computeVertexNormals();const q=new T.Mesh(G,roof);q.position.set(cx+172,10.4,fz+z);g.add(q)}
for(let x=52;x<=140;x+=22){[0,28].forEach(z=>{box(10,6,8,mur,x,3,z);box(10.6,.4,8.6,grey,x,6.2,z);box(8,1.6,.1,vit,x,3.6,z+(z<14?4.05:-4.05))});[7,21].forEach(z=>{box(.5,3,.5,bois,x+11,1.5,z);const q=new T.Mesh(new T.SphereGeometry(2.2,10,8),vert);q.position.set(cx+x+11,4.4,fz+z);g.add(q)})}}
/* toit ondulé des 4 travées, lanterneaux, chemins du plan */
{const wav=(x0,x1)=>{const L=x1-x0,G=new T.BoxGeometry(L,.6,34,Math.round(L*1.5),1,1),p=G.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+1.4*Math.sin((p.getX(i)+L/2)*Math.PI/4));G.computeVertexNormals();const q=new T.Mesh(G,mat({color:0xe8ecef,metalness:.25,roughness:.5}));q.position.set(cx+(x0+x1)/2,39.4,fz-16);g.add(q)};
[[-105,-77],[-73,-41],[-37,37],[41,73]].forEach(([x0,x1])=>{wav(x0,x1);box(x1-x0,38,.5,steel,(x0+x1)/2,19,-32.5)});
[-9,9].forEach(x=>{const q=new T.Mesh(new T.CylinderGeometry(4.2,6,8,24),mat({color:0xf4f4f2}));q.position.set(cx+x,45,fz-14);q.rotation.z=x<0?.12:-.12;g.add(q)})}
way(-62,88,-7,22,5,.15);way(62,88,7,22,5,.155);
way(-30,14,-82,14,7);{const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d');k.fillStyle='#74787e';k.fillRect(0,0,128,128);k.fillStyle='#9da1a6';[0,64].forEach(a=>[0,64].forEach(b=>k.fillRect(a+2,b+2,60,60)));const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(4,46);
const d=new T.Mesh(new T.BoxGeometry(8,.4,92),mat({map:al(pave(2,23),cx-4,fz+110),color:0x808080}));d.position.set(cx,.06,fz+64);d.userData.keep=1;g.add(d)}
const gl=mat({color:0xbfe6ee,transparent:true,opacity:.25,depthWrite:false,metalness:.4});[-4,4].forEach(x=>{const add=(w,h,d,m,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(cx+x,y,fz+z);q.userData.keep=1;g.add(q)};add(.06,1.15,78,gl,.82,71);add(.1,.08,78,mat({color:0xc5ccd6,metalness:.8}),1.42,71);for(let z=32;z<=110;z+=3)add(.08,1.2,.08,mat({color:0x9aa1aa}),.82,z);for(let z=40;z<110;z+=14)add(.6,3,.6,mat({color:0x8a8f96}),-1.6,z)});
[[-13,18],[16,24]].forEach(([x,w])=>{const q=new T.Mesh(new T.BoxGeometry(w,.2,74),mat({color:x<0?0x4f7d36:0x6f9440}));q.position.set(cx+x,-3.1,fz+69);q.userData.keep=1;g.add(q);const e=new T.Mesh(new T.BoxGeometry(.3,3,74),mat({color:0x6b5a46}));e.position.set(cx+x+(x<0?-w/2:w/2),-1.5,fz+69);g.add(e)});way(22,6,60,6,4,.21);way(26,6,52,42,4,.22);
for(let z=37;z<99;z+=5)for(let x=-18;x<=-8;x+=5)ball(.7,z%2?0x3f6b2a:0x55803a,x,-2.5,z);
bx(14,16,44,0xc9b8a0,-30,8,58);bx(18,9,22,0x8a96a8,-32,4.5,95);for(let y=3;y<15;y+=3)bx(.1,1.2,40,0x2a3f5c,-22.9,y,58);
for(let i=0;i<2;i++){const x=11+i*7%15,z=50+i*11%36;ball(.6,0xf2efe6,x,-2.2,z);ball(.25,0x222222,x+.6,-2,z);bx(.6,.5,.4,0x222222,x,-2.7,z)}for(let i=0;i<8;i++){const x=10+i*5%14,z=49+i*13%38;ball(.22,i%2?0xb5521f:0xffffff,x,-2.75,z);ball(.11,0xc8101c,x+.2,-2.5,z)}
for(let y=3;y<15;y+=3)for(let z=40;z<=76;z+=6){bx(1,.15,3.4,0x1f56c8,-22.6,y,z);bx(.08,.8,3.4,0x2f7be0,-22.15,y+.45,z)}
bx(120,.1,9,0x2b2f36,0,.45,120);for(let x=-56;x<60;x+=7)bx(3,.1,.25,0xffffff,x,.53,120);
[-36,-18,0,18,36].forEach((x,i)=>{bx(18,13,8,i%2?0x8f949b:0xaeb2b8,x,6.5,138);for(let y=4;y<12;y+=3)for(let u=-4.5;u<=4.5;u+=4.5){bx(1.8,1.7,.1,0x2a3a50,x+u,y+.9,133.9);bx(3,.12,.8,0x6d737b,x+u,y,133.6)}bx(13,2.4,.1,0xffd28a,x,1.4,133.9);bx(14,.25,1.8,i%2?0xc8101c:0x1f6b4a,x,2.9,133.1);[-4,4].forEach(u=>{bx(1,.1,1,0xffffff,x+u,.8,131.5);bx(.1,.8,.1,0x444a55,x+u,.4,131.5)})});
[-40,-32,-24,-16,8,16,24,32].forEach((x,i)=>{bx(.1,2.4,.1,0x444a55,x,1.3,130);const u=new T.Mesh(new T.ConeGeometry(1.5,.7,8),mat({color:i%2?0xc8101c:0x1f6b4a}));u.position.set(cx+x,2.8,fz+130);g.add(u);bx(1.1,.1,1.1,0xffffff,x,.95,130);bx(.5,.9,.5,0x2f4f7f,x+1,.6,130)});
bx(120,.1,4,0x9aa0a8,0,.3,130);[123.2,124.8].forEach(z=>bx(120,.08,.14,0xd0d4da,0,.54,z));
const roll=(parts,z,v,x0)=>{const G=new T.Group();g.add(G);parts.forEach(([w,h,d,c,x,y])=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),mat({color:c}));q.position.set(x,y,0);q.frustumCulled=false;G.add(q)});G.position.set(cx+x0,0,fz+z);G.children[0].onBeforeRender=()=>G.position.x=cx+(((x0+v*performance.now()/1000)%110+165)%110)-55};
[[0xc8101c,7,-40],[0x1f56b0,9,-5],[0xf0c24b,6,30]].forEach(([c,v,x])=>roll([[3.6,.8,1.7,c,0,1.1],[2,.7,1.6,0x22303f,-.2,1.8],[3,.5,1.9,0x111111,0,.75]],118,v,x));
roll([[18,2.4,2.4,0xf4f4f0,0,2],[17,.9,2.5,0x22303f,0,2.4],[18,.35,2.5,0x1f8a9a,0,1.2],[16,.4,2,0x222222,0,.75]],124,-5,0);
/* hôtel de 6 étages, large, restaurant en bas */
const h0=g.children.length;
bx(10,20,64,0xf2f0ea,38,10,70);for(let z=42;z<=98;z+=8){bx(.15,12,4.6,0x24415f,32.95,10,z);for(let y=6;y<=15;y+=2.6)bx(.2,.18,4.8,0xf2f0ea,32.9,y,z);bx(.2,1.6,3,0x24415f,32.95,18,z);bx(.2,2.6,5.4,0xffc978,32.95,1.6,z);bx(2,.25,6,0xc8101c,32,3.2,z);bx(1,.1,1,0xffffff,30.5,.9,z);bx(.1,1,.1,0x444a55,30.5,.4,z)}
{const c=document.createElement('canvas');c.width=1024;c.height=128;const k=c.getContext('2d');k.fillStyle='#f2f0ea';k.fillRect(0,0,1024,128);k.fillStyle='#e0218a';k.font='800 80px system-ui';k.textAlign='center';k.fillText('HÔTEL · RESTAURANT',512,92);const q=new T.Mesh(new T.PlaneGeometry(30,3.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));q.rotation.y=-Math.PI/2;q.position.set(cx+32.8,18,fz+70);g.add(q)}
{const G=new T.Group();g.children.slice(h0).forEach(o=>{o.position.x-=cx+38;o.position.z-=fz+70;G.add(o)});G.position.set(cx+44,0,fz+152);G.rotation.y=-Math.PI/2;g.add(G)}
[-18,46].forEach(z=>{bx(10,18,22,0x9fb0c2,-92,9,z);for(let y=2;y<17;y+=3){bx(.2,1.7,20,0x1d3552,-86.9,y+.6,z);for(let u=-8;u<=8;u+=4)bx(.3,1.7,.2,0xe6e9ee,-86.8,y+.6,z+u)}});

for(let z=36;z<106;z+=4){ball(1,0x4f7d2c,8+(z%3)*4,-2.3,z);ball(.8,0x3f6b2a,-7-(z%3)*3,-2.4,z+2)}
[32,106].forEach(z=>{bx(18,3,.3,0x6b5a46,-13,-1.5,z);bx(24,3,.3,0x6b5a46,16,-1.5,z)});[-7,7].forEach(x=>{bx(.4,11,.4,0xf2c400,x,2.4,97);const rot=new T.Group();rot.position.set(cx+x,8,fz+96.6);g.add(rot);for(let i=0;i<5;i++){const arm=new T.Group();arm.rotation.z=i*1.2566;const b=new T.Mesh(new T.BoxGeometry(1,3,.1),mat({color:0xf2c400}));b.position.y=1.7;arm.add(b);rot.add(arm)}const hub=new T.Mesh(new T.SphereGeometry(.35,10,8),mat({color:0xf2c400}));rot.add(new T.Mesh(new T.TorusGeometry(3.3,.16,8,48),mat({color:0xf2c400})));hub.onBeforeRender=()=>rot.rotation.z=performance.now()/500;rot.add(hub)});
[-4.2,4.2].forEach(x=>bx(.4,3,.4,0x2f6b45,x,1.5,111));bx(9,1.2,.4,0x7a3fb0,0,3.4,111)}
const leaf=mat({map:col('#4f7d2c')});[-24,-10].forEach(x=>box(4,3,3,leaf,x,1.5,34));box(10,2.2,.4,leaf,-25,3.7,3);
const glass=mat({color:0xbfe6ee,transparent:true,opacity:.35});[-5,5].forEach(x=>{box(.12,1.1,9,glass,x,.7,35.5);box(.16,.08,9,grey,x,1.28,35.5)});
[8,13,18,24].forEach(z=>{box(.14,6,.14,grey,-7,3,z);box(.6,.3,.4,cube,-6.7,6,z)});
[9,11,13].forEach((x,i)=>{const b=new T.Mesh(new T.SphereGeometry(1.1,10,8),mat({color:i%2?0x8a2f2a:0x6d3b2c,flatShading:true}));b.position.set(cx+x+22,.8,fz+33);g.add(b)});
plane(3.4,6,text('LA GÉODE\n\ncinéma\nà la Cité','#1d3f9e','#fff',256,452,38),33,10.5,-.2);
const s_=plabel('Métro · Corentin-Cariou',0x9a4ab9);s_.scale.set(8,1.4,1);s_.position.set(cx+4,3.6,fz+43);g.add(s_);box(.15,3,.15,grey,4,1.5,43);
/* piste cyclable */
floor(110,2.6,tex(2048,64,(x,w,h)=>{x.fillStyle='#2f7d55';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(0,2,w,3);x.fillRect(0,h-5,w,3);for(let i=0;i<w;i+=60)x.fillRect(i,h/2-2,30,4)}),0,28.5,.19);
floor(2.4,1.6,col('#2f7d55'),-12,26.9,.185);
for(let i=0;i<6;i++)floor(.5,2.6,col('#f4f4f4'),-2.5+i,28.5,.2);
[-40,-22,14,34].forEach(x=>plane(1.3,1.3,text('🚲','#2f7d55','#fff',128,128,88),x,.38,28.5).rotation.x=-Math.PI/2);
return g}
const u4=AVupdate;AVupdate=function(dt,t){u4(dt,t);const walk=AV.m!==0;
if(walk&&(!real||real.parent!==AVW)){real=build_();AVW.add(real)}if(real)real.visible=walk;
AVW.children.forEach(o=>{if(o.userData.old)o.visible=!walk;if(o.userData.pave){const m=o.material;m.color.set(walk?0x6a665e:0x3b4770);m.emissive.set(walk?0x000000:0x0d1530);m.metalness=walk?0:.25}})}}
/* activités et accessibilité */
{const el=(tag,css,par=document.body)=>{const e=par.appendChild(document.createElement(tag));e.style.cssText=css;return e};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('mcx_'+k));localStorage.setItem('mcx_'+k,JSON.stringify(v))}catch(e){}return null};
const L=(fr,en)=>MV.en?en:fr,PX=[-30,-23,-4,4,-37,-44],walking=()=>AV.m===2||(toast(L('Lancez d’abord la promenade','Start the walk first')),false),go=(x,z)=>{stopTour();AV.x=AV.cx+x;AV.z=AV.fz+z;AV.cy=0;AV.hd=Math.PI};
const card=el('div','position:fixed;left:50%;top:90px;transform:translateX(-50%);width:min(440px,70vw);max-height:65vh;overflow:auto;background:#0b1c3a;color:#fff;border:2px solid #62d9ff;border-radius:16px;padding:14px;z-index:30;display:none;white-space:pre-line');
card.classList.add('mvdlg');const open=(text,list=[])=>{card.textContent='';card.style.display='block';el('p','margin:0 0 8px',card).textContent=text;[...list,[L('Fermer','Close'),null]].forEach(([n,fn])=>{const b=el('button','margin:3px;padding:6px 12px;border-radius:14px;border:1px solid #62d9ff;background:#14345c;color:#fff',card);b.textContent=n;b.onclick=()=>{card.style.display='none';b.blur();fn&&fn()}})};
/* 1. chasse au trésor */
const Q=[['Qui a commercialisé l’autochrome ?','Who marketed the autochrome?',['Les frères Lumière','Niépce','Daguerre'],0],['Qu’est-ce qu’une illusion d’optique trompe ?','What does an optical illusion fool?',['La perception','La gravité','La lumière'],0],['Avant de partager une information, il faut…','Before sharing a piece of information, you should…',['Vérifier la source','Aller vite','Compter les « j’aime »'],0],['Quel élément naturel sert souvent de frontière ?','Which natural feature often marks a border?',['Un fleuve','Un nuage','Le vent'],0],['Quel animal a des griffes rétractiles ?','Which animal has retractable claws?',['Le chat','Le chien','Le cheval'],0],['Quelle est l’étoile la plus proche de la Terre ?','Which star is closest to Earth?',['Le Soleil','Sirius','L’étoile Polaire'],0]];
let hunt=false,done=new Set(store('hunt')||[]),near_=-1;
const quiz=i=>{const[fr,en,r]=Q[i];open(L(fr,en),r.map((t,j)=>[t,()=>{if(j)return open(L('Pas tout à fait. Réessayez !','Not quite. Try again!'),[[L('Réessayer','Retry'),()=>quiz(i)]]);done.add(i);store('hunt',[...done]);MV.gain(2);open(done.size<6?L('Bravo ! +2 pièces. Énigmes : ','Well done! +2 coins. Riddles: ')+done.size+'/6':L('🏅 Badge « Explorateur des sciences » obtenu !','🏅 “Science explorer” badge earned!'))}]).sort(()=>Math.random()-.5))};
/* 2. avatar */
const SHOP=[['Tenue rouge','Red outfit',2,'c',0xc0392b],['Tenue verte','Green outfit',2,'c',0x1e8a55],['Casquette','Cap',3,'h'],['Lunettes','Glasses',2,'g'],['Ballon','Balloon',3,'b']];let worn=store('worn')||[],dressed=null;
const wear=()=>{const m=(g,c,x,y,z)=>{const q=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));q.position.set(x,y,z);AVT.t.add(q);return q};
if(worn.includes(2)){m(new T.CylinderGeometry(.14,.15,.1,16),0xf0c24b,0,.66,0);m(B(.18,.02,.16),0xf0c24b,0,.62,.16)}if(worn.includes(3))[-.045,.045].forEach(x=>m(new T.TorusGeometry(.033,.007,8,16),0x111111,x,.52,.135));if(worn.includes(4)){m(B(.01,.9,.01),0xffffff,.4,.5,0);m(new T.SphereGeometry(.22,16,12),0xff4f81,.4,1.1,0)}dressed=AVT.t};
const buy=()=>{if(!walking())return;open(L('Ma tenue (achetée une seule fois)','My outfit (pay once)'),SHOP.map(([fr,en,p,t,c],i)=>{const own=(store('own')||[]).includes(i);return[L(fr,en)+(own?(worn.includes(i)?' ✓':''):' · '+p+L(' pièces',' coins')),()=>{if(!own){if(!MV.spend(p))return toast(L('Pas assez de pièces','Not enough coins'));store('own',[...(store('own')||[]),i])}worn=own&&worn.includes(i)?worn.filter(x=>x!==i):[...worn.filter(x=>t!=='c'||SHOP[x][3]!=='c'),i];store('worn',worn);if(t==='c')myCol=c;dressMe();wear()}]}))};
/* 3. scène */
const PROG=[[L('Mini-conférence : pourquoi le ciel est-il bleu ?','Short talk: why is the sky blue?'),L(['La lumière du Soleil contient toutes les couleurs.','L’air diffuse davantage le bleu que le rouge.','Ce bleu diffusé nous arrive de tout le ciel.'],['Sunlight contains every colour.','Air scatters blue more than red.','That scattered blue reaches us from the whole sky.'])],[L('L’heure du conte : la petite comète','Story time: the little comet'),L(['Il était une fois une petite comète très curieuse.','Elle voulait voir la Terre de près.','Elle passa, fit un clin d’œil, et promit de revenir.'],['Once upon a time there was a curious little comet.','She wanted to see the Earth up close.','She flew by, winked, and promised to come back.'])]];
let show=null,stage=null;
const sub=el('div','position:fixed;left:50%;bottom:215px;transform:translateX(-50%);max-width:70vw;background:#000c;color:#fff;padding:8px 14px;border-radius:10px;z-index:25;display:none;text-align:center');
let subs=store('subs')!==false,read=store('read')!==false,hide;
const sp0=speak,say=t=>{if(read)sp0(t);if(subs){sub.textContent=t;sub.style.display='block';clearTimeout(hide);hide=setTimeout(()=>sub.style.display='none',7000)}};speak=say;
const scene=()=>{if(!walking())return;go(18,37);open(L('Scène virtuelle (programme enregistré)','Virtual stage (pre-written programme)'),[['🎬 Projeter un documentaire',()=>window.MVtv()],...PROG.map(([n,l])=>[n,()=>{show={l,i:0,t:0}}])])};
/* 5. mur */
const wall=()=>{const all=store('wall')||[],ok=all.filter(m=>m.ok);open(L('Mur des coups de cœur\n\n','Reading favourites wall\n\n')+(ok.map(m=>'• '+m.t).join('\n')||L('Aucun message validé.','No approved message yet.')),[[L('Ajouter','Add'),()=>{open(L('Votre coup de cœur (relu avant publication)','Your favourite (reviewed before publishing)'),[[L('Envoyer','Send'),()=>{const t=a.value.trim();if(!t)return;if(/https?:|www\.|@|\d{8}|merde|connard|putain/i.test(t))return toast(L('Message refusé : lien, contact ou grossièreté','Rejected: link, contact or bad language'));store('wall',[...all,{t,ok:false}]);toast(L('En attente de validation','Awaiting approval'))}]]);const a=el('textarea','width:100%;height:70px',card);a.maxLength=160;a.onkeydown=e=>e.stopPropagation()}],[L('Modérer','Moderate'),mod]])};
const mod=()=>{const all=store('wall')||[],i=all.findIndex(m=>!m.ok);if(i<0)return open(L('Rien à modérer.','Nothing to review.'),[[L('Tout effacer','Clear all'),()=>store('wall',[])]]);const set=v=>{v?all[i].ok=true:all.splice(i,1);store('wall',all);mod()};open(all[i].t,[[L('Publier','Publish'),()=>set(true)],[L('Refuser','Reject'),()=>set(false)]])};
/* 6. accessibilité */
let big=!!store('big');const FR=['Me promener','Vue : derrière','Saluer','Entrer dans le métavers','Se téléporter','Tablette bibliothèque','Photos des expos','Danser','Jour / nuit','Photo souvenir','Micro','Activités','Accessibilité'],EN=['Walk','View: behind','Wave','Play across PCs','Teleport','Library tablet','Exhibition photos','Dance','Day / night','Souvenir photo','Mic','Activities','Accessibility'];
const apply=()=>{[card,sub,pop,bar].forEach(e=>e.style.zoom=big?1.3:1);[...bar.querySelectorAll('button')].forEach(b=>{let i=FR.indexOf(b.textContent);if(i<0)i=EN.indexOf(b.textContent);if(i>=0)b.textContent=(MV.en?EN:FR)[i]})};
btn('Activités',()=>open(L('Activités','Activities'),[[L('Tablette bibliothèque','Library tablet'),()=>{const e=[...document.querySelectorAll('button')].find(b=>/^(Tablette bibliothèque|Library tablet)$/.test(b.textContent));e&&e.click()}],[L('Photos des expos','Exhibition photos'),()=>{const e=[...document.querySelectorAll('button')].find(b=>/^(Photos des expos|Exhibition photos)$/.test(b.textContent));e&&e.click()}],[L('Chasse au trésor','Treasure hunt'),()=>{if(!walking())return;hunt=true;near_=-1;open(L('Approchez-vous des 6 affiches. Trouvées : ','Walk up to the 6 boards. Solved: ')+done.size+'/6')}],[L('Ma tenue','My outfit'),buy],[L('Scène en direct','Live stage'),scene],[L('Mur collaboratif','Collaborative wall'),wall],[L('Navette volante','Flying shuttle'),()=>{if(walking())bot=!bot}],[L('Atelier scientifique','Science workshop'),()=>atelier()],[L('Mon passeport','My passport'),()=>passeport()],[window.MVstaff!==false?L('Rôle : personnel (changer)','Role: staff (change)'):L('Rôle : visiteur (changer)','Role: visitor (change)'),()=>{window.MVstaff=window.MVstaff===false;toast(window.MVstaff?'Avatar personnel : badge activé':'Avatar visiteur')}]]));
btn('Accessibilité',function a11y(){const t=(k,v)=>v?'✓ '+k:k;open(L('Accessibilité','Accessibility'),[[t(L('Sous-titres','Subtitles'),subs),()=>{subs=!subs;store('subs',subs);sub.style.display='none';a11y()}],[t(L('Lecture vocale','Read aloud'),read),()=>{read=!read;store('read',read);if(!read)speechSynthesis.cancel();a11y()}],[t(L('Gros caractères','Large text'),big),()=>{big=!big;store('big',big);apply();a11y()}],[MV.en?'Français':'English',()=>{MV.en=!MV.en;stopTour();apply();toast(L('Français','English: new features and guided tour'))}]])});apply();
/* barres contextuelles */
const all=[...bar.querySelectorAll('button')],find=p=>all.find(b=>b.textContent.startsWith(p));
const B_={go:find('Me promener')||find('Walk'),view:find('Vue')||find('View'),hi:find('Saluer')||find('Wave'),multi:find('Jouer')||find('Play'),tp:find('Se téléporter')||find('Teleport'),tab:find('Tablette')||find('Library'),expo:find('Photos des')||find('Exhibition'),dance:find('Danser')||find('Dance'),night:find('Jour')||find('Day'),photo:find('Photo souvenir')||find('Souvenir'),mic:find('Micro')||find('Mic'),act:find('Activ'),acc:find('Access')||find('Accessib')};
const bar2=el('div','');bar2.classList.add('mvm');bar2.style.cssText=bar.style.cssText+';flex-direction:row;flex-wrap:wrap;justify-content:center;left:50%;top:52px;transform:translateX(-50%);max-height:none;width:max-content;max-width:62vw;z-index:6';
const ctx=el('div','');ctx.classList.add('mvm');ctx.style.cssText=bar2.style.cssText+';top:auto;bottom:150px';
const mk=(fr,en,fn)=>{const b=el('button',B_.dance.style.cssText,bar);b.onclick=()=>{fn();b.blur()};b._t=[fr,en];return b};
const FAQ=[[/horaire|ouvert|open|hour/i,'Les horaires changent selon les espaces : consultez cite-sciences.fr.','Opening hours vary: please check cite-sciences.fr.'],[/tarif|gratuit|prix|free|price/i,'La bibliothèque est en accès libre et gratuit.','The library is free and open to all.'],[/kiosque|réserv|reserv|emprunt|retour|borrow|return/i,'Réservez en ligne puis retirez au kiosque libre-service, à droite, derrière le bloc de béton, en scannant votre carte.','Reserve online, then collect at the self-service kiosk on the right, behind the concrete block, by scanning your card.'],[/métro|metro/i,'Métro ligne 7 : à gauche du parvis, ou par l’allée du jardin vers Corentin-Cariou.','Metro line 7: left of the forecourt, or along the garden path towards Corentin-Cariou.'],[/manger|film|ciné|cine|food|eat|movie/i,'Boom Boom, à gauche de l’entrée.','Boom Boom, to the left of the entrance.'],[/vélo|velo|bike/i,'Le parc à vélos est devant le parvis, côté gauche.','The bike park is on the left side of the forecourt.'],[/expo|exhibit/i,'Les affiches sur le parvis présentent les expositions. Le détail est sur cite-sciences.fr.','The boards on the forecourt show the exhibitions. Details on cite-sciences.fr.']];
const question=()=>{open(L('Posez votre question (horaires, kiosque, métro, repas…)','Ask a question (hours, kiosk, metro, food…)'),[[L('Demander','Ask'),()=>{const q=inpq.value,r=FAQ.find(x=>x[0].test(q)),a=r?L(r[1],r[2]):L('Je ne sais pas répondre. Adressez-vous à l’accueil.','I don’t know. Please ask at the welcome desk.');open(a);say(a)}]]);const inpq=el('input','width:100%;padding:8px;border-radius:8px',card);inpq.onkeydown=e=>e.stopPropagation()};
const askB=mk('Poser une question','Ask a question',question);
const rideB=mk('Récupérer un vélo','Pick up a bike',()=>{ride=!ride;toast(ride?L('Vélo récupéré. Roulez sur la piste cyclable ; ailleurs, on le pousse.','Bike collected. Ride on the cycle lane; push it elsewhere.'):L('Vélo posé au parc','Bike parked'))});
bikeHeld=()=>ride;window.MVbot=v=>bot=v;let ride=false,bot=false,bikeG=null,botG=null,px=0,pz=0;
const layout=walk=>{const near=walk&&(PX.some(x=>Math.hypot(AV.cx+x-AV.x,AV.fz+14-AV.z)<7)),guide=walk&&!!tour,kiosk=walk&&Math.hypot(AV.cx+19-AV.x,AV.fz+4-AV.z)<7;
const put=(b,box,show)=>{if(!b)return;if(b.parentNode!==box)box.appendChild(b);b.style.display=show?'':'none'};
[B_.dance,B_.tp,B_.hi,askB,B_.photo,B_.act].forEach(b=>put(b,bar,walk));
put(B_.go,bar2,true);[B_.view,B_.night,B_.multi,B_.mic].forEach(b=>put(b,bar2,walk));put(B_.acc,bar2,true);
put(B_.expo,ctx,false);put(B_.tab,ctx,false);
if(B_.go){const t=walk?L('Visite guidée','Guided tour'):L('Me promener','Walk');if(B_.go.textContent!==t)B_.go.textContent=t}
askB.textContent=askB._t[MV.en?1:0];
bar.style.display=walk?'flex':'none';bar2.style.display='flex';const park=walk&&Math.hypot(AV.cx-12-AV.x,AV.fz+22-AV.z)<7;put(rideB,ctx,park);rideB.textContent=ride?L('Poser le vélo','Park the bike'):rideB._t[MV.en?1:0];if(AV.vel)AV.vel[0].visible=!ride;
ctx.style.display=near||guide||kiosk||park?'flex':'none';bar2.style.zoom=ctx.style.zoom=big?1.3:1};
let pic=null,src=null,holed=0;const extras=(walk,t)=>{if(walk&&!holed){holed=1;let root=AVW;while(root.parent)root=root.parent;root.updateMatrixWorld(true);const V=(x,z)=>AVW.localToWorld(new T.Vector3(AV.cx+x,0,AV.fz+z)),box=(a,b)=>{const p=V(a,32),q=V(b,106);return new T.Vector4(Math.min(p.x,q.x),Math.min(p.z,q.z),Math.max(p.x,q.x),Math.max(p.z,q.z))},A=box(-22,-4),Bb=box(4,28),u=Math.abs(V(1,0).x-V(0,0).x),done=new Set();
{const m4=new T.Matrix4(),v=new T.Vector3(),zero=new T.Matrix4().makeScale(0,0,0);root.traverse(o=>{if(!o.isInstancedMesh)return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);AVW.worldToLocal(v);if(Math.abs(v.x-AV.cx)<45&&v.z>AV.fz+30&&v.z<AV.fz+150)o.setMatrixAt(i,zero)}o.instanceMatrix.needsUpdate=true})}
root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.keep||!o.geometry||!o.geometry.attributes||!o.geometry.attributes.position)return;let b;try{b=new T.Box3().setFromObject(o)}catch(_){return}if(b.max.y-b.min.y>.6*u||b.max.y<-.5*u||Math.max(b.max.x-b.min.x,b.max.z-b.min.z)<8*u)return;[].concat(o.material).forEach(m=>{if(done.has(m)||m.isShaderMaterial)return;done.add(m);const prevhole=m.onBeforeCompile,k_hole=m.customProgramCacheKey();m.onBeforeCompile=(sh,r)=>{prevhole.call(m,sh,r);sh.uniforms.hA={value:A};sh.uniforms.hB={value:Bb};sh.vertexShader='varying vec2 vH;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvH=(modelMatrix*vec4(transformed,1.0)).xz;');sh.fragmentShader='varying vec2 vH;uniform vec4 hA,hB;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif((vH.x>hA.x&&vH.x<hA.z&&vH.y>hA.y&&vH.y<hA.w)||(vH.x>hB.x&&vH.x<hB.z&&vH.y>hB.y&&vH.y<hB.w))discard;')};m.customProgramCacheKey=()=>'hole'+k_hole;m.needsUpdate=true})})}if(window.MVphoto){if(src!==window.MVphoto){src=window.MVphoto;pic&&pic.parent&&pic.parent.remove(pic);pic=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(src)}));pic.scale.set(.7,.7,1)}if(pic.parent!==AVW)AVW.add(pic);pic.position.set(AV.x,2.4,AV.z);pic.visible=walk}if(!walk){px=AV.x;pz=AV.z;return}
const dx=AV.x-px,dz=AV.z-pz;const piste=Math.abs(AV.z-AV.fz-28.5)<1.3&&Math.abs(AV.x-AV.cx)<55;if(ride&&piste&&!tour&&Math.hypot(dx,dz)<1){AV.x+=dx*.8;AV.z+=dz*.8;bloc()}px=AV.x;pz=AV.z;
if(!bikeG||bikeG.parent!==AVW){bikeG=velo(0xc9261c);AVW.add(bikeG);
botG=new T.Group();botG.scale.setScalar(.8);const P=(g,c,x,y,z)=>M_(g,c,x,y,z,botG);P(new T.SphereGeometry(.3,32,24),0xf4f7ff,0,0,0);const an=P(new T.TorusGeometry(.46,.05,12,48),0x2fc4ff,0,-.03,0);an.rotation.x=1.72;an.material=new T.MeshBasicMaterial({color:0x2fc4ff});AVW.add(botG)}
bikeG.visible=ride;const off=piste&&!tour?0:.65;bikeG.position.set(AV.x+Math.cos(AV.hd)*off,.15,AV.z-Math.sin(AV.hd)*off);bikeG.rotation.y=AV.hd;
if(ride&&!off){const p=Math.hypot(dx,dz)>.01?Math.sin(t*8)*.4:0;AVT.g.position.y=.12;[[AVT.lL,p],[AVT.lR,-p]].forEach(([l,v])=>{l.rotation.x=-.9+v;if(l.userData.k)l.userData.k.rotation.x=1.1-v*.5});AVT.aL.rotation.x=AVT.aR.rotation.x=-.9}botG.visible=bot;botG.position.set(AV.x+Math.cos(AV.hd)*.9,AVT.g.position.y+2.15+Math.sin(t*2)*.08,AV.z-Math.sin(AV.hd)*.9);botG.rotation.y=AV.hd};
/* vues */
const VUES=[['Vue normale','Normal view',1],['Vue proche','Close view',.6],['Vue large','Wide view',1.8],['Vue drone','Drone view',3.6]];let vue=0,dist0=null;
const camB=mk('Vue normale','Normal view',()=>{vue=(vue+1)%4;dist0=dist0||AV.dist;AV.dist=dist0*VUES[vue][2];AV.cp=vue===3?.55:.3;camB._t=[VUES[vue][0],VUES[vue][1]]});
/* design */
el('style','').textContent='.mx{backdrop-filter:blur(10px);background:linear-gradient(160deg,rgba(14,32,66,.82),rgba(8,18,40,.72))!important;box-shadow:0 8px 24px #0006;border-color:#62d9ff66!important}.mx button{transition:transform .15s,background .15s;font-weight:600;cursor:pointer}.mx button:hover{transform:translateY(-1px);background:#1e5a8c!important;color:#fff}';
[bar,bar2,ctx,card,hud].forEach(e=>e.classList.add('mx'));
/* circulation : voies à droite, contournement des obstacles, distance entre les gens */
const ROUTES=[[[0,4],[0,30],[0,42],[18,75]],[[-42,18],[-6,19],[0,4]],[[-32,8],[-19,19],[2,21],[40,20]],[[46,8],[39,19],[8,19],[0,4]]];let pieds=[],busyT=0;
const libre=(p,R)=>{for(const o of OBS){const dx=p.x-o.x,dz=p.z-o.z;if(o.w){const px=o.w+R-Math.abs(dx),pz=o.d+R-Math.abs(dz);if(px>0&&pz>0){if(px<pz)p.x+=px*(dx<0?-1:1);else p.z+=pz*(dz<0?-1:1)}}else{const r=o.r+R,d=Math.hypot(dx,dz);if(d<r&&d>0){p.x=o.x+dx/d*r;p.z=o.z+dz/d*r}}}};
const foule=dt=>{const{cx,fz}=AV;
if(!pieds.length||pieds[0].f.g.parent!==AVW)pieds=Array.from({length:12},(_,i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:[0x2f6fb5,0x2b8c91,0xd96b5f,0xd5a64a,0x344c70,0xe7edf3][i%6],pants:[0x222831,0x3b4a68,0x5a4636][i%3],hair:[0x2a1c12,0x6b4a2a,0x111111,0xc9a05a][i%4]});AVW.add(f.g);const r=ROUTES[i%4];return{f,r,k:1+(i>>2)%(r.length-1),d:i%2?1:-1,v:1+Math.random()*.7,ph:i,x:cx+r[(i>>2)%(r.length-1)][0],z:fz+r[(i>>2)%(r.length-1)][1]}});
pieds.forEach(n=>{let[tx,tz]=n.r[n.k];const a=n.r[Math.max(0,n.k-1)],ux=tx-a[0],uz=tz-a[1],l=Math.hypot(ux,uz)||1;tx+=cx-uz/l*.8*n.d;tz+=fz+ux/l*.8*n.d;const dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);
if(d<1.6){if(n.k+n.d<0||n.k+n.d>=n.r.length)n.d*=-1;n.k+=n.d;return}
const st=n.v*dt;n.x+=dx/d*st;n.z+=dz/d*st;const p={x:n.x,z:n.z};[...pieds,{x:AV.x,z:AV.z}].forEach(m=>{if(m===n)return;const ex=p.x-m.x,ez=p.z-m.z,e=Math.hypot(ex,ez);if(e<1&&e>0){p.x+=ex/e*(1-e)*.5;p.z+=ez/e*(1-e)*.5}});libre(p,.4);n.x=p.x;n.z=p.z;n.f.g.position.set(n.x,0,n.z);n.f.g.rotation.y=Math.atan2(dx,dz);n.ph+=st*2.7;fanim(n.f,n.v*2,n.ph)});
if(typeof AVNPC!=='undefined')AVNPC.forEach(n=>{n.o+=((n.v>0?.8:-.8)-n.o)*Math.min(1,dt);libre(n.f.g.position,.4)});if(typeof AVNPC!=='undefined'){let j=0;AVNPC.forEach(n=>{if(!n.f.w)return;if(n.bx===undefined){n.bx=-50+(j*23)%100;n.bd=j%2?1:-1}j++;n.bx+=n.bd*4*dt;if(Math.abs(n.bx)>52){n.bx=52*Math.sign(n.bx);n.bd*=-1}n.f.g.position.set(cx+n.bx,0,fz+28.5+n.bd*.6);n.f.g.rotation.y=n.bd*Math.PI/2;fanim(n.f,4,t_+=dt*1.5)})}};let t_=0;
/* passeport, atelier, tableau de bord */
const TAMP=[['entree','Entrée de la Cité','Entrance'],['kiosque','Kiosque','Kiosk'],['velos','Parc à vélos','Bike park'],['metro','Métro','Metro'],['boom','Boom Boom','Boom Boom'],['jardin','Jardin','Garden'],['scene','Scène en direct','Live stage'],['atelier','Atelier','Workshop'],['prisme','Expérience du prisme','Prism experiment'],['circuit','Expérience du circuit','Circuit experiment']];
const POS={entree:[0,6],kiosque:[19,6],velos:[-12,22],metro:[-37,18],boom:[-58,16],jardin:[0,50],scene:[18,37],atelier:[-30,40]};
let pass=new Set(store('pass')||[]),dedans=null,stand=null;
const stats=()=>Object.assign({visites:0,secondes:0,lieux:{},actions:{}},store('stats')),noter=(k,n)=>{const d=stats();d[k][n]=(d[k][n]||0)+1;store('stats',d)};
const tampon=id=>{if(pass.has(id))return;pass.add(id);store('pass',[...pass]);const t=TAMP.find(x=>x[0]===id);toast('🔖 '+L('Nouveau tampon : ','New stamp: ')+L(t[1],t[2]))};
const certificat=nom=>{const c=document.createElement('canvas');c.width=1200;c.height=850;const x=c.getContext('2d');x.fillStyle='#fdfaf2';x.fillRect(0,0,1200,850);x.strokeStyle='#17335c';x.lineWidth=18;x.strokeRect(30,30,1140,790);x.textAlign='center';x.fillStyle='#17335c';
const t=(v,y,px,col)=>{x.fillStyle=col||'#17335c';x.font=`700 ${px}px sans-serif`;x.fillText(v,600,y,1050)};t(L('Certificat d’exploration','Certificate of exploration'),170,64);t(nom||L('Visiteur curieux','Curious visitor'),300,56,'#c2185b');t(L('a réuni les '+TAMP.length+' tampons du Métavers Cité','collected all '+TAMP.length+' Métavers Cité stamps'),390,34);
TAMP.forEach((v,i)=>t('✓ '+L(v[1],v[2]),470+i*30,22));t(new Date().toLocaleDateString(MV.en?'en-GB':'fr-FR'),790,24);const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='certificat-metavers-cite.png';a.click();noter('actions','Certificat')};
function passeport(){const fini=pass.size>=TAMP.length;open(L('Mon passeport : ','My passport: ')+pass.size+'/'+TAMP.length+'\n\n'+TAMP.map(v=>(pass.has(v[0])?'✅ ':'⬜ ')+L(v[1],v[2])).join('\n'),fini?[[L('Télécharger mon certificat','Download my certificate'),()=>certificat(champ.value.trim())]]:[]);let champ;if(fini){champ=el('input','width:100%;padding:8px;margin-top:8px',card);champ.placeholder=L('Prénom (facultatif, non enregistré)','First name (optional, not saved)');champ.onkeydown=e=>e.stopPropagation()}}
const toile=()=>{const c=el('canvas','display:block;position:static;width:100%;height:auto;background:#050b18;border-radius:10px;margin:6px 0',card);c.width=420;c.height=220;return c};
const trait=(x,p,col,w=3)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();p.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a,b));x.stroke()};
const prisme=()=>{open(L('Le prisme : faites varier l’angle du rayon. La lumière blanche se sépare en couleurs (écart agrandi pour être visible).','Prism: change the ray angle. White light splits into colours (spread enlarged to be visible).'),[[L('Atelier','Workshop'),()=>atelier()]]);const c=toile(),r=el('input','width:100%',card),x=c.getContext('2d');r.type='range';r.min=35;r.max=75;r.value=50;
const dess=()=>{const i=r.value*Math.PI/180,A=Math.PI/3,dev=n=>i+Math.asin(n*Math.sin(A-Math.asin(Math.sin(i)/n)))-A,m=dev(1.52);x.clearRect(0,0,420,220);trait(x,[[210,30],[120,185],[300,185],[210,30]],'#9fe8ff');const h=i-Math.PI/6;trait(x,[[165-170*Math.cos(h),108+170*Math.sin(h)],[165,108]],'#fff');trait(x,[[165,108],[255,108]],'#fff',2);
['#f33','#f90','#fe0','#3d5','#39f','#94f'].forEach((col,k)=>{const d=m+(dev(1.51+k*.004)-m)*7,a=d-h;trait(x,[[255,108],[255+180*Math.cos(a),108+180*Math.sin(a)]],col)})};
r.oninput=()=>{dess();tampon('prisme')};r.onkeydown=e=>e.stopPropagation();dess();noter('actions','Prisme')};
let dess;const circuit=()=>{open(L('Le circuit : choisissez le matériau qui ferme le circuit. L’ampoule s’allume-t-elle ?','Circuit: pick the material that closes the loop. Does the bulb light up?'),[...[['Cuivre','Copper',1],['Mine de crayon','Pencil lead',.4],['Plastique','Plastic',0],['Bois sec','Dry wood',0]].map(([fr,en,v])=>[L(fr,en),()=>{circuit();dess(v,L(fr,en));if(v)tampon('circuit')}]),[L('Atelier','Workshop'),()=>atelier()]]);const c=toile(),x=c.getContext('2d');
dess=(v,n)=>{x.clearRect(0,0,420,220);trait(x,[[60,90],[60,40],[360,40],[360,180],[260,180]],'#d98b45');trait(x,[[160,180],[60,180],[60,130]],'#d98b45');trait(x,[[40,90],[80,90]],'#fff',5);trait(x,[[48,130],[72,130]],'#fff',9);
x.fillStyle=`rgba(255,225,80,${v||0})`;x.beginPath();x.arc(210,40,26,0,7);x.fill();trait(x,[[197,27],[223,53]],'#fff',2);trait(x,[[223,27],[197,53]],'#fff',2);x.beginPath();x.arc(210,40,18,0,7);x.stroke();x.fillStyle='#fff';x.font='15px sans-serif';x.textAlign='center';if(n){trait(x,[[160,180],[260,180]],'#8fd0ff',8);x.fillText(n+' : '+(v===1?L('conducteur','conductor'):v?L('conduit un peu','conducts a little'):L('isolant','insulator')),210,160)}else{trait(x,[[160,180],[245,145]],'#8fd0ff',5);x.fillText(L('circuit ouvert','open circuit'),210,210)}};dess();noter('actions','Circuit')};
function atelier(){if(!walking())return;go(-30,40);open(L('Atelier scientifique','Science workshop'),[[L('Le prisme','The prism'),prisme],[L('Le circuit électrique','The electric circuit'),circuit]])}
const bord=()=>{const d=stats(),barres=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v],i,a)=>k.padEnd(2)+'  '+'▮'.repeat(Math.ceil(v/a[0][1]*14))+' '+v).join('\n')||'—';
open('Tableau de bord équipe (ce poste)\nAucune donnée personnelle\n\nVisites : '+d.visites+'\nDurée moyenne : '+Math.round(d.secondes/(d.visites||1)/6)/10+' min\n\nLieux fréquentés\n'+barres(d.lieux)+'\n\nActivités et boutons\n'+barres(d.actions),
[['Exporter',()=>{const a=document.createElement('a');a.href='data:application/json,'+encodeURIComponent(JSON.stringify(d));a.download='stats-metavers.json';a.click()}],['Cumuler un fichier',()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const n=JSON.parse(await i.files[0].text()),t=stats();t.visites+=+n.visites||0;t.secondes+=+n.secondes||0;['lieux','actions'].forEach(k=>Object.entries(n[k]||{}).forEach(([a,v])=>t[k][a]=(t[k][a]||0)+(+v||0)));store('stats',t);bord()}catch(e){toast('Fichier illisible')}};i.click()}],['Remettre à zéro',()=>open('Effacer les statistiques de ce poste ?',[['Effacer',()=>{store('stats',null);bord()}]])]])};
const reg=document.querySelector('#set');if(reg){const b=el('button','',reg);b.textContent='Tableau de bord équipe';b.onclick=()=>{reg.classList.remove('on');bord()}}
[bar,bar2,ctx].forEach(z=>z.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.textContent;noter('actions',/^(Vue|.* view)/.test(n)?'Changer de vue':n)},true));
let compte=false,cumul=0;
const suivi=dt=>{if(!compte){compte=true;const d=stats();d.visites++;store('stats',d)}cumul+=dt;if(cumul>=5){const d=stats();d.secondes+=Math.round(cumul);store('stats',d);cumul=0}
if(!stand||stand.parent!==AVW){stand=new T.Group();const p=(w,h,d,c,x,y,z)=>{const q=new T.Mesh(B(w,h,d),gmat(c,.6,.2));q.position.set(x,y,z);stand.add(q)};p(5,1,1.6,0x2a6f9a,0,.5,0);[-2.4,2.4].forEach(x=>p(.15,3,.15,0x8a96b8,x,1.5,-.7));p(5.4,.15,2.4,0xf0c24b,0,3.1,0);const pr=new T.Mesh(new T.CylinderGeometry(.45,.45,.8,3),new T.MeshStandardMaterial({color:0xbfefff,transparent:true,opacity:.6}));pr.position.set(-1.2,1.45,0);stand.add(pr);const am=new T.Mesh(new T.SphereGeometry(.3,16,12),new T.MeshBasicMaterial({color:0xffe566}));am.position.set(1.2,1.4,0);stand.add(am);const l=plabel('Atelier scientifique',0xf0c24b);l.scale.set(8,1.4,1);l.position.y=4.4;stand.add(l);stand.position.set(AV.cx-30,0,AV.fz+36);AVW.add(stand);rect(AV.cx-30,AV.fz+36,5.2,1.8)}
const z=Object.keys(POS).find(k=>Math.hypot(AV.cx+POS[k][0]-AV.x,AV.fz+POS[k][1]-AV.z)<6)||null;if(z!==dedans){dedans=z;if(z){noter('lieux',TAMP.find(t=>t[0]===z)[1]);tampon(z)}}};
let kio=false,tags=null;const u3=AVupdate;AVupdate=function(dt,t){u3(dt,t);
if(!tags)tags=[['Entrée de la Cité',810,300],['Vers Boom Boom',390,362],['Métro ligne 7',255,455],['Parc à vélos',665,447],['Kiosque libre-service',1140,425],['Vers le Parc de la Villette',1525,562],['Parvis',790,352],['Métro · Corentin-Cariou',880,610]].map(([n,x,y])=>{const l=plabel(n,0x62d9ff);l.scale.set(3,.55,1);l.material.depthTest=false;l.renderOrder=20;sc.add(l);return{l,x:x/1855*2-1,y:1-y/830*2}});
layout(AV.m===2);extras(AV.m===2,t);put(camB,bar2,AV.m===2);camB.textContent=camB._t[MV.en?1:0];if(AV.m===2){foule(dt);suivi(dt)}
cam.updateMatrixWorld();const mn=document.querySelector('.mvpic'),mo=!!mn&&mn.style.display!=='none';tags.forEach(g=>{g.l.visible=AV.m===0&&!mo;const d=new T.Vector3(g.x,g.y,.5).unproject(cam).sub(cam.position).normalize();g.l.position.copy(cam.position).addScaledVector(d,20)});
if(AV.m!==2)return;if(AVT.t!==dressed&&worn.length)wear();
if(!stage||stage.parent!==AVW){stage=new T.Group();const p=(w,h,d,c,x,y,z)=>{const q=new T.Mesh(B(w,h,d),gmat(c,.6,.2));q.position.set(x,y,z);stage.add(q)};p(10,.3,4,0x5b3b8c,0,.15,0);p(8,3.5,.2,0x101830,0,3,-1.8);const l=plabel('Scène en direct',0x9a4ab9);l.scale.set(8,1.4,1);l.position.set(0,5.6,-1.8);stage.add(l);const h=figure({skin:0x8d5a3b,suit:0x9a4ab9,pants:0x222222,hair:0x111111,kind:1});h.g.position.set(0,.3,0);stage.add(h.g);stage.position.set(AV.cx+18,0,AV.fz+32);AVW.add(stage)}
if(show){show.t-=dt;if(show.t<=0){if(show.i<show.l.length){say(show.l[show.i++]);show.t=6}else show=null}}
if(hunt){const i=PX.findIndex((x,i)=>!done.has(i)&&Math.hypot(AV.cx+x-AV.x,AV.fz+14-AV.z)<4);if(i>=0&&i!==near_&&!tour)quiz(i);near_=i}
const k=Math.hypot(AV.cx+48-AV.x,AV.fz+6-AV.z)<4;if(k&&!kio&&!tour)open(L('Kiosque libre-service, 24h/24 et 7j/7\n• Réservez en ligne, puis scannez votre carte pour retirer vos documents.\n• Empruntez dans la sélection en libre-service.\n• Retournez vos emprunts.','Self-service kiosk, 24/7\n• Reserve online, then scan your card to collect.\n• Borrow from the self-service selection.\n• Return your loans.'));kio=k}}
/* intérieur : hall d'accueil (niveau 0) et Explora (niveau 1), reliés par un escalator */
{let W=null,rooms={},under={},up1=[],up2=[],steps2=[],ramp2=false,lane2=-4,O2=[],up=[],benches=[],people=[],seat=null,sas=0,agents=[],lane=7.9,inside=false,lvl=0,ramp=false,y=0,ox=0,oz=0,bb0=null;const H=7;let tente=null,pano=false;const walk=[],O0=[],O1=[];
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o));
const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t};
const floorT=(bg,joint,band)=>tex(1024,1024,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=joint;x.lineWidth=2;for(let i=0;i<=16;i++){x.strokeRect(i*w/16,0,1,h);x.strokeRect(0,i*h/16,w,1)}x.fillStyle=band;[.28,.34,.66,.72].forEach(u=>x.fillRect(u*w,0,10,h))});
const sign=(t,bg,fg,w,h,size,deco)=>tex(w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(deco){x.strokeStyle='#222';x.lineWidth=14;for(let i=0;i<7;i++){x.beginPath();x.moveTo(i*w/7,Math.random()*h);x.bezierCurveTo(i*w/7+200,0,i*w/7-90,h,i*w/7+150,Math.random()*h);x.stroke()}}x.fillStyle=fg;x.font=`700 ${size}px sans-serif`;x.textAlign='center';x.textBaseline='middle';t.split('\n').forEach((l,i,a)=>x.fillText(l,w/2,h*(i+1)/(a.length+1),w-20))});
const ZN={
1:[[-18.5,-8,10,13,'Des transports et des hommes','Se déplacer hier et aujourd’hui.',12091418],[-8,-9,9,11,'La Serre','Cultures sous verre.',7313962,'green'],[2.5,-8,11,13,'Exposition temporaire','Espace renouvelé.',3105464],[14.5,-9,12,12,'Objectifs Terre','La planète et ses changements.',2001530],[23.5,-8,5,13,'Exposition temporaire','Espace renouvelé.',3105464],[-21,17,6,13,'Énergies','Sources et usages de l’énergie.',2001530],[22.5,17,7,13,'Mathématiques','Formes et nombres.',13119548],[-19,32,9,13,'Exposition temporaire','Espace renouvelé.',3105464],[-10,33,8,11,'Cerveau','Perception, mémoire, apprentissage.',12601466],[-3,34,5,9,'Sténopé','Image par un petit trou.',7313962],[3.5,32,7,13,'L’homme et les gènes','Génétique et diversité.',2001530],[11.5,32,8,13,'Science actualités','La science dans l’actualité.',2788032,'pc'],[20.5,32,9,13,'Sons','Écouter et produire des sons.',12091418],[-9,1,5,4,'Snack','Pause et boissons.',9067058,'food'],[9,1,5,4,'Toilettes','Toilettes du niveau 1.',5592405,'wc']],
2:[[-17,-6,13,15,'Exposition temporaire','Grand plateau.',3105464],[-17,23,12,11,'Jeux de lumière','Ombres et couleurs.',9083434,'seats'],[-3,18,11,11,'Exposition temporaire','Espace renouvelé.',3105464],[7,18,5,6,'Espace de médiation','Animations avec un médiateur.',7829367,'seats'],[18.5,18,14,13,'Le grand récit de l’univers','De la matière aux étoiles.',2001530],[11,-1,5,4,'Toilettes','Toilettes du niveau 2.',5592405,'wc'],[10,-12,4,4,'Billetterie automatique','Bornes du planétarium.',1520476,'pc']],
'-1':[[-16.3,-3,14.6,18,'Bibliothèque des sciences et de l’industrie','Lecture, prêt et salle Louis-Braille.',0x7a9a2a,'lib','e'],[17.5,-3,17,18,'Carrefour numérique','Ateliers et postes numériques.',0xd87a2a,'pc','w'],[-16.3,13,14.6,13,'Cité de la santé','Information santé en accès libre.',0x8a4a9a,'pc','e'],[17.5,13,17,13,'Cité des métiers','Orientation et emploi.',0xc0487a,'pc','w'],[0,33,18,12,'Centre des congrès de la Villette','Conférences et grands événements.',0xc8303c,'seats','n'],[-17.5,30,12,17,'Bibliothèque d’histoire des sciences','Histoire des sciences.',0x1e8a7a,'lib','e'],[19,31,13,15,'Salles EF','Réunions et ateliers.',0x777777,'seats','w'],[1,15,7,6,'Aire de pique-nique','Tables pour déjeuner.',0xc8a020,'food']],
'-2':[[-16.3,3,14.6,28,'Bibliothèque des sciences et de l’industrie','Grand niveau de la bibliothèque.',0x7a9a2a,'lib','e'],[17.5,-3,17,18,'Aquarium','Observer la vie marine.',0x2a8ac0,'aqua','w'],[17.5,14,17,15,'Restaurant','Pause repas.',0x8a5a32,'food','w'],[-16.3,24,14.6,12,'Cinéma Jean-Painlevé','Projections de la bibliothèque.',0xc8901a,'seats','e'],[0,33,16,12,'La Géode','Salle de projection sous la sphère miroir.',0x9aa0a8,'geode','n'],[17.5,31,17,16,'Parking P1 · P2','Accès aux stationnements.',0x555555,'park','w'],[-16.3,35,14.6,9,'Sous-marin Argonaute','Ancien sous-marin de la Marine.',0x3a6a7a,'sub','e'],[1,14,7,6,'Snack','Restauration rapide.',0x8a5a32,'food']]};
const Od=[],Oc=[],OB={'-2':Od,'-1':Oc,0:O0,1:O1,2:O2};
const build=()=>{W=new T.Group();walk.length=Od.length=Oc.length=steps2.length=O2.length=O0.length=O1.length=benches.length=people.length=0;const X=AV.cx+400,Z=AV.fz+20;W.position.set(X,0,Z);
const add=(g,m,x,yy,z)=>{const q=new T.Mesh(g,m);q.position.set(x,yy,z);W.add(q);return q};
const box=(w,h,d,c,x,yy,z,o)=>add(B(w,h,d),M(c,o),x,yy,z);
const cyl=(r,h,c,x,yy,z,o)=>add(new T.CylinderGeometry(r,r,h,20),M(c,o),x,yy,z);
const pl=(w,h,map,x,yy,z,ry=0,o={})=>{const q=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({map},o)),x,yy,z);q.rotation.y=ry;return q};
const floor=(w,d,map,x,yy,z)=>{const q=add(new T.PlaneGeometry(w,d),M(0x747474,{map,side:T.DoubleSide}),x,yy,z);q.rotation.x=-Math.PI/2;return q};
const col=(L,x,z,w,d)=>L.push({x:X+x,z:Z+z,w:w/2,d:d/2}),rnd=(L,x,z,r)=>L.push({x:X+x,z:Z+z,r});
const sg=(t,bg,fg,w,h,size,deco)=>deco||/EXPOSITION|^ $/.test(t)?sign(t,bg,fg,w,h,size,deco):sign(t,'#fff','#111',w,h,size);
/* enveloppe */
floor(51,52,floorT('#a9acb0','#93969c','#33343a'),1.3,.02,26);floor(22,56,floorT('#a9acb0','#93969c','#e8b820'),37.5,.018,12);
const wall=sg(' ','#e9e7e1','#222',64,64,10),glass=tex(512,256,(x,w,h)=>{x.fillStyle='#9cc4e0';x.fillRect(0,0,w,h);x.strokeStyle='#34506b';x.lineWidth=5;for(let i=0;i<=w;i+=42)x.strokeRect(i,0,1,h);for(let j=0;j<=h;j+=51)x.strokeRect(0,j,w,1)});
floor(72.4,16,floorT('#a9acb0','#93969c','#33343a'),12,.012,-8);[[9,-5.5],[9,8.3],[23.2,28.4]].forEach(([w,z])=>pl(w,H,wall,-24.2,H/2,z,Math.PI/2));[[-1,3.8,'5-12 ans →','#2a9a6a'],[12.8,16.8,'← 2-7 ans','#f08a00']].forEach(([p,q,t,c])=>{const m=(p+q)/2,w=q-p;pl(w,H-4,wall,-24.2,(H+4)/2,m,Math.PI/2);pl(w,.9,sg(t,c,'#fff',480,100,64),-24.1,4.5,m,Math.PI/2);floor(12,w,floorT('#c9a878','#a98a5c','#e8b820'),-30.2,.03,m);[p,q].forEach(z=>box(12,4,.2,0xd5d0c4,-30.2,2,z));box(12,.2,w+.2,0xdedbd2,-30.2,4.1,m);[p+.1,q-.1].forEach(z=>box(.3,4,.2,0x17335c,-24.1,2,z))});/* entrée d'ascenseur */box(.15,3.6,4.6,0x2a2f38,-24.1,1.8,8.3);[-1,1].forEach(k=>box(.1,3.1,1.9,0xc9ced3,-23.98,1.55,8.3+k*.98,{metalness:.6,roughness:.3}));box(.12,.4,.25,0x3fae5a,-23.95,1.4,10.9);pl(4.6,.8,sg('🛗 Ascenseurs','#111','#fff',560,100,60),-23.95,4.1,8.3,Math.PI/2);{const P=(t,c,x,y,z,ry,w=6)=>pl(w,w*.17,sg(t,c,'#fff',720,120,54),x,y,z,ry),W_=0xf0ede4,R_=Math.PI/2;floor(16,48,floorT('#d9b98a','#c9a878','#3a7bd9'),-44,.04,9);box(16,.2,48,0xdedbd2,-44,5.6,9);box(.2,5.6,48,W_,-52.1,2.8,9);[-15.1,33.1].forEach(z=>box(16,5.6,.2,W_,-44,2.8,z));[[-8,14],[8.3,9],[24.9,16.2]].forEach(([z,d])=>box(.2,5.6,d,W_,-36.1,2.8,z));[[1.4,4.8],[14.8,4]].forEach(([z,d])=>box(.2,1.6,d,W_,-36.1,4.8,z));[-4,4,12.6,22].forEach(w=>{box(6,4,.25,W_,-49,2,w);box(6,4,.25,W_,-39,2,w)});P('Espace d’attente','#17335c',-51.9,3.6,9,R_,9);P('Cité des enfants 2-7 ans','#f08a00',-44,4.6,21.8,Math.PI);P('Cité des enfants 5-12 ans','#2a9a6a',-44,4.6,-3.8,0);P('← 2-7 ans','#f08a00',-39,3,12.4,Math.PI,4);P('5-12 ans →','#2a9a6a',-39,3,4.2,0,4);[5,11.6].forEach(z=>[-50,-39].forEach(x=>{box(3,.45,1,0x2f4f7f,x,.45,z);box(3,.8,.2,0x2f4f7f,x,1,z+(z<9?-.4:.4))}));for(let i=0;i<5;i++)box(.6,2,1.4,[0xd94a3a,0xf0c24b,0x3a7bd9][i%3],-51.6,1,5.2+i*1.5);const C=[0xd94a3a,0x3a7bd9,0xf0c24b,0x3fae5a,0x8a4ab9];/* 2-7 : cubes, table à eau, maison, toboggan */for(let i=0;i<12;i++)box(.7,.7,.7,C[i%5],-50+(i%4)*.75,.35+Math.floor(i/4)*.7,30);box(3.4,.7,1.8,0x4aa8e8,-40,.35,28);for(let i=0;i<6;i++)add(new T.SphereGeometry(.22,12,10),M(C[i%5]),-41.2+i*.5,.9,28);box(2.4,1.8,2,0xf6e3b4,-49,.9,25);add(new T.ConeGeometry(2,1.3,4),M(0xd8261c),-49,2.45,25).rotation.y=Math.PI/4;box(3.6,.15,1,0xf0c24b,-39,1,31).rotation.z=.5;box(.9,1.9,1,0x3fae5a,-37.4,.95,31);/* 5-12 : globe, engrenages, chantier, studio TV */add(new T.SphereGeometry(1.3,32,20),M(0x2f8fd8),-49,2,-11);box(.4,.8,.4,0x444a55,-49,.4,-11);[[-43,2,1.2],[-41.2,2.9,.9],[-39.7,1.8,.75]].forEach(([x,y,r],i)=>{add(new T.TorusGeometry(r,.22,8,12),M(C[i]),x,y,-14.8)});for(let i=0;i<15;i++)box(.9,.4,.5,C[i%5],-40+(i%5)*.6-1,.2+Math.floor(i/5)*.4,-7);box(.2,4,.2,0xf0a000,-37.5,2,-9);box(3,.2,.2,0xf0a000,-38.8,4,-9);box(3,.9,1,0x1b1f27,-49,.45,-6);box(2.6,1.5,.1,0x3a7bd9,-49,2,-5);[[-50,30,4,1],[-40,28,3.6,2],[-49,25,2.6,2.2],[-39,31,3.6,1.2],[-49,-11,2.6,2.6],[-39.8,-7,3.4,.8],[-49,-6,3,1]].forEach(([x,z,w,d])=>col(O0,x,z,w,d))}pl(56,H,wall,48,H/2,12,-Math.PI/2);pl(51,H,glass,1.3,H/2,40,Math.PI);
pl(51,11,glass,1.3,H+5.5,-16);pl(16,11,glass,-24,H+5.5,-8,Math.PI/2);pl(16,11,glass,26.6,H+5.5,-8,-Math.PI/2);
for(let z=14;z<=38;z+=6){box(50,.18,.25,0x15171c,1.3,6.7,z);for(let x=-20;x<=20;x+=8){cyl(.3,.55,0x9aa0a8,x,5.9,z,{metalness:.6});add(new T.CircleGeometry(.26,16),new T.MeshBasicMaterial({color:0xfff3cf}),x,5.6,z).rotation.x=Math.PI/2}}
box(20,.8,.8,0xf2f2ee,0,6.2,26);
/* accueil : grande banque ovale au centre */
{const sc=(q,y)=>{q.scale.y=.39;q.rotation.x=-Math.PI/2;q.position.set(0,y,19)};
[7.5,5].forEach(r=>{const d=add(new T.CylinderGeometry(r,r,1.25,64,1,true),new T.MeshBasicMaterial({color:0xed1c24,side:T.DoubleSide}),0,.625,19);d.scale.z=.39;sc(add(new T.TorusGeometry(r,.14,8,96),new T.MeshBasicMaterial({color:0xed1c24}),0,0,0),1.27)});
sc(add(new T.RingGeometry(5,7.5,96),new T.MeshBasicMaterial({color:0xc3c3c3,side:T.DoubleSide}),0,0,0),1.26);
pl(1,1,sg('i','#ed1c24','#fff',120,120,100),0,.65,21.95)}
for(let a=-6;a<=6;a+=2)rnd(O0,a,19,3*Math.sqrt(1-(a*a)/60));
pl(4,1,sg('Accueil','#c8101c','#fff',400,100,66),0,3.6,22);setTimeout(()=>[-4,0,4].forEach((x,i)=>{const f=sit(x,19.3,i+1);if(f&&f.g)f.g.position.y=.05;else{}box(.8,.55,.08,0x1b2638,x,1.75,20.9);box(.1,.25,.1,0x444a55,x,1.4,20.9);box(.7,.05,.25,0x333a44,x,1.3,20.55);box(.8,.12,.8,0x2f4f7f,x,.6,19.1);box(.8,.9,.1,0x2f4f7f,x,1.1,18.7)}),0);
const mb=[W.children.length,O0.length];
/* boutique */
const shelves=tex(700,180,(x,w,h)=>{x.fillStyle='#fbfbf8';x.fillRect(0,0,w,h);for(let j=0;j<4;j++){x.fillStyle='#999';x.fillRect(0,40+j*40,w,4);for(let i=0;i<w;i+=13){x.fillStyle=`hsl(${Math.random()*360},60%,55%)`;x.fillRect(i,12+j*40+Math.random()*8,10,28)}}});
floor(9.2,16,floorT('#c9a878','#a98a5c','#c8101c'),-19.4,.04,20);
const GM={metalness:.1,roughness:.05,transparent:true,opacity:.16,depthWrite:false};[.06,3.4].forEach(h=>{[[14.25,4.5],[23.75,8.5]].forEach(([z,d])=>box(.34,.12,d,0x2a2f38,-14.8,h,z));[12,28].forEach(z=>box(9.2,.12,.34,0x2a2f38,-19.4,h,z))});[12,16.5,19.5,23.75,28].forEach(z=>box(.34,3.4,.1,0x2a2f38,-14.8,1.7,z));[[14.25,4.5],[23.75,8.5]].forEach(([z,d])=>{box(.3,3.4,d,0xc9ced3,-14.8,1.7,z,GM);col(O0,-14.8,z,.4,d)});[12,28].forEach(z=>{box(9.2,3.4,.3,0xc9ced3,-19.4,1.7,z,GM);col(O0,-19.4,z,9.2,.3)});
[18].forEach(z=>{[-1.3,1.3].forEach(k=>box(.25,2.6,.25,0x15171c,-14.8,1.3,z+k));box(.25,.25,2.85,0xc8101c,-14.8,2.6,z)});
const C=[0xd94a3a,0x3a7bd9,0xf0c24b,0x3fae5a,0x8a4ab9];
[[-20.5,15,'Livres'],[-20.5,26,'Objets']].forEach(([x,z,n],k)=>{box(3.4,.9,1.6,0xf4f2ec,x,.45,z);col(O0,x,z,3.4,1.6);for(let i=0;i<7;i++){const xx=x-1.4+i*.47,c=C[(i+k)%5];if(n==='Livres')box(.3,.55,.5,c,xx,1.18,z);else add(i%2?new T.SphereGeometry(.2,12,10):new T.ConeGeometry(.2,.5,12),M(c),xx,1.15,z)}pl(2,.55,sg(n,'#c8101c','#fff',360,100,60),x,2,z,Math.PI/2)});
[13,19,25].forEach(z=>{box(.6,2.6,3,0x5a3b22,-23.6,1.3,z);for(let j=0;j<3;j++)for(let i=0;i<6;i++)box(.2,.45,.35,C[(i+j)%5],-23.2,.7+j*.7,z-1.2+i*.48)});
box(1,1.1,3.6,0x17335c,-20.3,.55,21);col(O0,-20.3,21,1,3.6);pl(2.4,.55,sg('Caisse','#17335c','#fff',360,90,56),-20.3,2.6,21,Math.PI/2);
[20,22].forEach((z,i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b][i],suit:0xc8101c,pants:0x222831,hair:0x2a1c12});f.g.position.set(-21.5,0,z);f.g.rotation.y=Math.PI/2;W.add(f.g)});
pl(9,1.3,sg('La boutique de la Cité','#c8101c','#fff',900,130,70),-15.5,4.2,24,Math.PI/2);
[14,28].forEach(z=>{cyl(.6,H,0xd8261c,-14.6,H/2,z);rnd(O0,-14.6,z,.6)});
W.children.slice(mb[0]).forEach(o=>o.position.z+=5);O0.slice(mb[1]).forEach(o=>o.z+=5);

{const im=new Image(),x=new T.Texture(im);im.onload=()=>x.needsUpdate=true;im.src='images/m33.webp';}
pl(8,1.6,sg('← Cité des enfants','#111','#fff',800,160,80),-24,4,30,Math.PI/2);
const mt=[W.children.length,O0.length];
/* billetterie */
const desk=(z,d)=>{box(1.4,1.1,d,0x17335c,24.6,.55,z);col(O0,24.6,z,1.4,d)},agent=(z,i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:0x2f6fb5,pants:0x222831,hair:0x2a1c12});f.g.position.set(26,0,z);f.g.rotation.y=-Math.PI/2;W.add(f.g);box(.12,.45,.7,0x15171c,24.7,1.42,z);box(.1,.34,.6,0x62d9ff,24.78,1.42,z)};
desk(15.5,5.4);[14.3,16.7].forEach(agent);desk(28.2,17);for(let i=0;i<7;i++)agent(21+i*2.4,i);
const rope=(x0,x1,z)=>{[x0,x1].forEach(x=>{cyl(.07,1,0xc5ccd6,x,.5,z,{metalness:.7});cyl(.22,.06,0x444a55,x,.03,z)});box(x1-x0,.09,.05,0xc8101c,(x0+x1)/2,.93,z);col(O0,(x0+x1)/2,z,x1-x0,.15)};
[13.4,17.4].forEach(z=>rope(17,23.4,z));[21.6,25.4,29.2,33].forEach(z=>[[17,18.8],[19.4,21.2],[21.8,23.4]].forEach(([a,b])=>rope(a,b,z)));
pl(5,1.1,sg('Billetterie groupe','#c8101c','#fff',800,170,70),23.8,3.4,15.5,-Math.PI/2);pl(8,1.4,sg('BILLETTERIE','#17335c','#fff',900,150,90),23.8,3.6,28,-Math.PI/2);
W.children.slice(mt[0]).forEach(o=>o.position.z+=3);O0.slice(mt[1]).forEach(o=>o.z+=3);
/* sas d'entrée et portes */
[12.4].forEach(x=>{box(.15,3,5.7,0xbfe6ee,x,1.5,37.15,{transparent:true,opacity:.3});col(O0,x,37.15,.3,5.7)});
for(let x=-6;x<=12;x+=6){box(.25,5.8,.25,0x8a96b8,x,2.9,30.6);rnd(O0,x,30.6,.15)}box(26.7,.4,.3,0x17335c,-.9,5.8,30.6);
pl(8,1,sg('SAS D’ENTRÉE','#17335c','#fff',700,90,60),-1,5.2,30.4,Math.PI);
pl(6,1.2,sg('← SORTIE','#1e8a55','#fff',500,100,70),-19,4,39.8,Math.PI);pl(5,1,sg('Personnel','#555','#fff',400,80,50),22.5,3.6,39.8,Math.PI);
/* ===== deux escalators qui montent vers le centre ===== */
const escalator=(x0,z0,x1,z1,dir,label)=>{const dx=x1-x0,dz=z1-z0,run=Math.hypot(dx,dz),ux=dx/run,uz=dz/run,yaw=Math.atan2(ux,uz),len=Math.hypot(run,H),pit=Math.atan2(H,run),metal={metalness:.75,roughness:.28};
const part=(w,h,d,c,side,u,y,rx,o)=>{const q=box(w,h,d,c,x0+ux*u+uz*side,y,z0+uz*u-ux*side,o);q.rotation.order='YXZ';q.rotation.set(rx,yaw,0);return q},slope=(w,h,c,side,dy,o)=>part(w,h,len,c,side,run/2,H/2+dy,-pit,o);
slope(1.9,.34,0x4a515c,0,-.34,metal);
[-1,1].forEach(k=>{slope(.16,.46,0xc9ced6,k*1.02,-.08,metal);slope(.05,.9,0xcdeaf4,k*1.02,.6,{transparent:true,opacity:.22,depthWrite:false});slope(.16,.12,0x101216,k*1.02,1.1);slope(.14,.14,0x2f62b8,k*.9,-1.05,metal);
for(let i=0;i<9;i++)part(.09,.1,1.15,0x2f62b8,k*.9,run*(i+.5)/9,H*(i+.5)/9-.7,i%2?.75:-.75-pit);
[[0,0,-1],[run,H,1]].forEach(([u,y,e])=>{part(.16,.12,1.3,0x101216,k*1.02,u+e*.6,y+1.1,0);part(.05,.9,1.3,0xcdeaf4,k*1.02,u+e*.6,y+.6,0,{transparent:true,opacity:.22,depthWrite:false});part(.18,1.1,.18,0x101216,k*1.02,u+e*1.22,y+.57,0)})});
[[0,0,-1],[run,H,1]].forEach(([u,y,e])=>part(1.9,.07,1.2,0xaab0b9,0,u+e*.55,y+.05,0,metal));
const a=new T.Vector3(x0,.1,z0),b=new T.Vector3(x1,H+.1,z1);for(let i=0;i<22;i++){const st=box(1.76,.2,run/22+.06,0x767d87,x0,0,z0,metal),nez=new T.Mesh(new T.BoxGeometry(1.76,.03,.07),new T.MeshBasicMaterial({color:0xf2c81e}));nez.position.set(0,.11,-run/44);st.add(nez);st.rotation.y=yaw;walk.push({step:st,i,dir,a,b})}
if(label)pl(2,.55,sg(dir>0?'↑ Montée':'⛔ Descente',dir>0?'#1e8a55':'#c8101c','#fff',340,100,50),x0-ux*1.4,2.7,z0-uz*1.4,yaw+Math.PI)};
[-1,1].forEach(s=>{escalator(s*8,7.9,s*18,7.9,1,1);escalator(s*8,10.5,s*18,10.5,-1,1)});
/* ===== Explora ===== */
floor(51,16,floorT('#7a6658','#a8978a','#e8b820'),1.3,H,-8);up=[[50.6,6.8,1.3,3.4],[16,11.3,-16,17.35],[15.6,11.3,18.8,17.35],[50.6,17,1.3,31.5],[6,4.9,-21,9.25],[8,4.9,0,9.25],[8.6,4.9,22.3,9.25]].map(([w,d,x,z])=>floor(w,d,floorT('#7a6658','#a8978a','#e8b820'),x,H,z));
[[50.6,6.8,1.3,3.4],[16,11.3,-16,17.35],[15.6,11.3,18.8,17.35],[50.6,17,1.3,31.5],[6,4.9,-21,9.25],[8,4.9,0,9.25],[8.6,4.9,22.3,9.25]].forEach(([w,d,x,z])=>box(w,.4,d,0xb8bec6,x,H-.23,z));
[-1,1].forEach(s=>{box(6.4,.4,5.4,0x8f98a8,s*21,H-.2,9.25);[6.9,11.6].forEach(z=>{box(.35,H,.35,0x8a96b8,s*18.4,H/2,z);rnd(O0,s*18.4,z,.25)});box(.1,1,4.9,0xbfe6ee,s*24,H+.5,9.25,{transparent:true,opacity:.35})});
const rail=(w,d,x,z)=>{box(w,1,d,0xbfe6ee,x,H+.5,z,{transparent:true,opacity:.35});box(w+.06,.1,d+.06,0xc5ccd6,x,H+1.05,z,{metalness:.7})};
[-1,1].forEach(s=>{rail(14,.1,s*11,6.8);rail(14,.1,s*11,11.7);rail(.1,4.9,s*4,9.25)});
const blue=0x2f62b8;[-22,22].forEach(x=>{for(let z=-12;z<36;z+=11){cyl(.28,7,0xe9ecef,x,H+3.5,z);rnd(O1,x,z,.4)}});
const zone=(Y,O,[x,z,w,d,n,ds,c,k])=>{const hx='#'+c.toString(16).padStart(6,'0');box(w,.1,d,c,x,Y+.06,z);[-1,1].forEach(i=>box(.12,2.6,.12,0x333333,x+i*(w/2-.3),Y+1.3,z-d/2+.3));const q=pl(Math.min(w,8),1.2,sg(n,hx,'#fff',800,120,n.length>28?34:52),x,Y+2.7,z-d/2+.3);
const ob=(a,b,c2,e)=>col(O,a,b,c2,e);
for(let i=0;i<6;i++){const a=x+(i%3-1)*w*.28,b=z+(i<3?-.18:.22)*d;
if(k==='lib'){box(w*.2,1.8,.5,0x6a4a2a,a,Y+.9,b);[0,1,2].forEach(j=>box(w*.19,.3,.52,[0xc8303c,0x2f62b8,0xf0c24b][(i+j)%3],a,Y+.45+j*.55,b));ob(a,b,w*.2,.5)}
else if(k==='pc'){box(1.4,.75,.7,0xf4f0e4,a,Y+.4,b);box(.7,.45,.06,0x15171c,a,Y+1.05,b);ob(a,b,1.4,.7)}
else if(k==='food'){add(new T.CylinderGeometry(.7,.7,.08,16),M(0xf4f0e4),a,Y+.8,b);cyl(.08,.8,0x555555,a,Y+.4,b);[-1,1].forEach(j=>box(.45,.5,.45,0xc8101c,a+j,Y+.25,b));ob(a,b,1.4,1.4)}
else if(k==='seats'){for(let j=-1;j<=1;j++){box(.6,.45,.6,0xa01822,a+j*.75,Y+.25,b);box(.6,.6,.12,0xa01822,a+j*.75,Y+.75,b+.3)}}
else if(k==='green'){cyl(.35,.5,0x8a5a32,a,Y+.3,b);add(new T.IcosahedronGeometry(.75,1),M(0x3a8a3a),a,Y+1.2,b);ob(a,b,.8,.8)}
else if(!k){box(1.5,.9,1,0xf4f0e4,a,Y+.5,b);add(i%3===0?new T.TorusGeometry(.45,.14,10,24):i%3===1?new T.IcosahedronGeometry(.5,0):new T.ConeGeometry(.4,.9,16),M(c,{metalness:.5}),a,Y+1.5,b);pl(1.4,.3,sg('Manipulation '+(i+1),'#222','#fff',350,70,36),a,Y+.7,b+.52);ob(a,b,1.5,1)}}
if(k==='geode'){add(new T.SphereGeometry(3.4,32,20),M(0xdfe7f0,{metalness:.9,roughness:.15}),x,Y+3.4,z+1);rnd(O,x,z+1,3.4)}
if(k==='sub'){const h=add(new T.CylinderGeometry(1,1,8,20),M(0x4a5560),x,Y+1.1,z+.5);h.rotation.z=Math.PI/2;[-4,4].forEach(i=>add(new T.SphereGeometry(1,16,12),M(0x4a5560),x+i,Y+1.1,z+.5));box(1.4,1.2,.8,0x4a5560,x,Y+2.6,z+.5);ob(x,z+.5,10,2)}
if(k==='aqua'){box(w*.8,2.2,d*.5,0x3aa0d8,x,Y+1.2,z,{transparent:true,opacity:.35});for(let i=0;i<14;i++)add(new T.ConeGeometry(.18,.55,8),M([0xf0a020,0xf4f4f4,0xe04040][i%3]),x+((i*37)%70/10-3.5),Y+.5+(i*13)%17/10,z+((i*7)%30/10-1.5)).rotation.z=Math.PI/2;ob(x,z,w*.8,d*.5)}
if(k==='park')for(let i=-1;i<=1;i++){box(2,.7,3.6,[0xc8303c,0x2f62b8,0xdddddd][i+1],x+i*3,Y+.55,z);box(1.8,.6,1.8,0x333a44,x+i*3,Y+1.2,z);ob(x+i*3,z,2,3.6)}};
const view=paris=>tex(1024,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ec5ee');g.addColorStop(1,'#e8f2fa');x.fillStyle=g;x.fillRect(0,0,w,h);
if(paris){x.fillStyle='#b9a991';for(let i=0;i<w;i+=38){const t=30+(i*37)%34;x.fillRect(i,h-t,34,t);x.fillStyle='#68707c';x.fillRect(i,h-t,34,6);x.fillStyle='#b9a991'}x.fillStyle='#4a4038';x.beginPath();x.moveTo(470,h);x.lineTo(512,8);x.lineTo(554,h);x.lineTo(530,h);x.lineTo(512,70);x.lineTo(494,h);x.fill();x.fillRect(493,75,38,5)}
else{x.fillStyle='#5f9a48';x.fillRect(0,h-34,w,34);for(let i=10;i<w;i+=34){x.fillStyle=i%3?'#3f7a34':'#2f662c';x.beginPath();x.arc(i,h-38-(i*7)%14,19,0,7);x.fill()}x.fillStyle='#d8dde4';x.beginPath();x.arc(700,h-46,34,0,7);x.fill()}
x.fillStyle='#2c3e52';for(let i=0;i<=w;i+=64)x.fillRect(i,0,4,h);x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5);x.font='700 20px sans-serif';x.fillText(paris?'Vue sur Paris':'Vue sur le parc',24,28)}),
views=Y=>{pl(56,6,view(false),-23.9,Y+3,12,Math.PI/2);pl(56,6,view(true),26.5,Y+3,12,-Math.PI/2);pl(50.6,6,wall,1.3,Y+3,-15.9);pl(50.6,6,wall,1.3,Y+3,39.9,Math.PI)};
const lifts=(Y,O,list)=>list.forEach(q=>{const[x,z]=q.o;box(2.4,4,1.4,0xaeb3bb,x,Y+2,z,{metalness:.6});pl(2.4,.7,sg('🛗 Ascenseur','#17335c','#fff',400,110,52),x,Y+4.4,z+.75);col(O,x,z,2.4,1.4)});
const n1=W.children.length;ZN[1].forEach(q=>zone(H,O1,q));
[[-8,11.7,0,11.3],[11,11.7,0,11.3]].forEach(([x])=>box(.1,1,11.3,0xbfe6ee,x,H+.5,17.35,{transparent:true,opacity:.4}));[11.7,23].forEach(z=>box(19,1,.1,0xbfe6ee,1.5,H+.5,z,{transparent:true,opacity:.4}));
lifts(H,[],BIG);
{const V3=(x,y,z)=>new T.Vector3(x,y,z),metal={metalness:.6,roughness:.35},
beam=(a,b,r,c,par)=>{const d=b.clone().sub(a),q=add(new T.CylinderGeometry(r,r,d.length(),6),M(c,{metalness:.4}),0,0,0);q.position.copy(a).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());if(par)par.add(q);return q};
/* charpentes bleues */
const truss=(a,b,n,h)=>{const up_=V3(0,h,0);beam(a,b,.24,0x2456b0);beam(a.clone().add(up_),b.clone().add(up_),.24,0x2456b0);for(let i=0;i<=n;i++){const p=a.clone().lerp(b,i/n),q=a.clone().lerp(b,Math.min(1,(i+1)/n));beam(p,p.clone().add(up_),.12,0x2456b0);if(i<n)beam(i%2?p.clone().add(up_):p,i%2?q:q.clone().add(up_),.13,0x2456b0)}};
truss(V3(-22,H+7,-15),V3(-22,H+7,39),14,3);truss(V3(22,H+7,-15),V3(22,H+7,39),14,3);truss(V3(-22,H+7,-15),V3(22,H+7,-15),11,2.4);
/* toiture en toile et verrière ovale */
tente=new T.Group();W.add(tente);const cz=12,N=28,ring=[],rim=[],pos=[];for(let i=0;i<=N;i++){const g=i/N*Math.PI*2,c=Math.cos(g),s_=Math.sin(g),k=1/Math.max(Math.abs(c),Math.abs(s_));ring.push(V3(1+c*8,H+17,cz+s_*10));rim.push(V3(1+c*k*25.3,H+10.2+(i%4?0:.9),cz+s_*k*28))}
for(let i=0;i<N;i++)pos.push(ring[i],rim[i],rim[i+1],ring[i],rim[i+1],ring[i+1]);const geo=new T.BufferGeometry().setFromPoints(pos);const toile=add(geo,new T.MeshBasicMaterial({color:0xe6e2c9,side:T.DoubleSide}),0,0,0);tente.add(toile);
const ciel_=add(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:0xf6fbff,side:T.DoubleSide}),1,H+17.1,cz);ciel_.rotation.x=-Math.PI/2;ciel_.scale.set(8,10,1);tente.add(ciel_);
for(let i=0;i<N;i++){beam(ring[i],ring[i+1],.18,0xffffff,tente);beam(ring[i].clone().setY(H+16.8),rim[i].clone().setY(rim[i].y-.25),.06,0xffffff,tente);if(!(i%2))beam(ring[i],V3(1,H+13,cz),.045,0xffffff,tente)}
beam(V3(1,H+17,cz),V3(1,H+13,cz),.12,0xffffff,tente);
/* vue du haut de l'escalator droit : avion à gauche, voiture au milieu, hélicoptère et stands à droite */
{const X_=0,Z_=19,Y_=H+4;const fus=add(new T.CylinderGeometry(.6,.16,15,16),M(0xf4f6f8),X_,Y_,Z_);fus.rotation.x=-Math.PI/2;const nez=add(new T.SphereGeometry(.6,18,14),M(0xf4f6f8),X_,Y_,Z_+7.5);nez.scale.z=2.4;
box(22,.14,2.3,0xdfe3e8,X_-3,Y_+.65,Z_+5,metal);[-11,-6,2,6].forEach(d=>{const p=add(new T.SphereGeometry(.45,14,10),M(0xf2b518),X_+d,Y_+.1,Z_+5);p.scale.z=3.4});
box(7,.1,1.2,0xdfe3e8,X_,Y_+.2,Z_-7.2);box(.14,3.6,1.5,0xf4f6f8,X_,Y_+1.1,Z_-7.6);const sw=sg('+','#d0161c','#fff',96,96,90);pl(1,1,sw,X_+.1,Y_+2.3,Z_-7.6,Math.PI/2);
pl(10,.75,sg('★ SOLARIMPULSE ACROSS AMERICA ★','#f4f6f8','#1b2a55',1000,75,46),X_+.65,Y_,Z_,Math.PI/2);[14,24].forEach(z=>beam(V3(X_,Y_,z),V3(X_,H+13,z),.025,0x555a62));}
/* passerelle noire et garde-corps vitré */
box(5,.5,30,0x161a21,0,H-.28,8,metal);box(.08,1,30,0xcdeaf4,2.5,H+.5,8,{transparent:true,opacity:.22,depthWrite:false});box(.1,.09,30,0xc9ced6,2.5,H+1.05,8,metal);
/* voiture blanche sur sa rampe, au milieu */
{const z=9.4,W_=0xf6f6f3,g=new T.Group();W.add(g);const add_=(q)=>{g.add(q);q.position.y-=H;q.position.z-=z;return q};
add_(box(2.8,.2,5.6,0x2b303a,0,H+.14,z));add_(box(1.8,.65,4.3,W_,0,H+1.05,z));add_(box(1.7,.75,2.2,W_,0,H+1.7,z-.4));
[-.86,.86].forEach(x=>{add_(box(.04,.48,.85,0x23384e,x,H+1.78,z+.08));add_(box(.04,.48,.85,0x23384e,x,H+1.78,z-.9));[-1.35,1.35].forEach(d=>{const w=add_(add(new T.CylinderGeometry(.46,.46,.34,20),M(0x15171c),x,H+.72,z+d));w.rotation.z=Math.PI/2;const e=add_(add(new T.CylinderGeometry(.2,.2,.36,14),M(0xc9ced6,metal),x,H+.72,z+d));e.rotation.z=Math.PI/2})});
g.position.set(0,H,z);g.rotation.x=-.07;col(O1,0,z,3,6)}
/* hélicoptère rouge, à droite : nez vers la voiture */
{const g=new T.Group();W.add(g);const R_=0xd0161c,put=q=>{g.add(q);return q};
const h=put(add(new T.SphereGeometry(1.2,30,20),M(R_,{metalness:.35,roughness:.3}),0,1.7,0));h.scale.set(.95,1.05,1.45);const b=put(add(new T.SphereGeometry(.9,24,16),M(0x1e3450,{metalness:.9,roughness:.08}),0,1.85,1.15));b.scale.set(.98,.95,1.05);
const q=put(add(new T.CylinderGeometry(.5,.14,4.4,12),M(R_),0,2.35,-3));q.rotation.x=Math.PI/2+.14;put(box(.12,1.5,.65,R_,0,3,-5.2));put(box(.04,1.3,.12,0xe8e8e8,.14,2.85,-5.25));
put(cyl(.14,.8,0x333a44,0,3.15,0));[0,1,2].forEach(i=>{put(box(7.4,.05,.2,0x2a2d33,0,3.6,0)).rotation.y=i*Math.PI/3+.35});
[-.9,.9].forEach(x=>{beam(V3(x,.15,-1.5),V3(x,.15,1.7),.07,0x2a2d33,g);[-.9,.9].forEach(z=>beam(V3(x,.15,z),V3(x*.5,1,z),.06,0x2a2d33,g))});
[1,-1].forEach(k=>put(pl(2.6,.42,sg('SÉCURITÉ CIVILE',"#d0161c",'#fff',500,84,50),k*1.17,1.55,0,k*Math.PI/2)));g.position.set(0,H,3);col(O1,0,3,3,5.5)}
/* stands d'exposition et rampe de projecteurs, à droite */
[[-5,-1,'Aéronautique','#17335c'],[-3,-4.5,'Espace','#5b2a86'],[3,-3,'Innovation','#c0487a']].forEach(([x,z,n,c])=>{box(.5,3.4,2.2,0xf4f4f2,x,H+1.7,z);pl(2,1,sg(n,c,'#fff',400,200,58),x+.27,H+2.3,z,Math.PI/2);box(1.2,.9,1.4,0xffffff,x+1.6,H+.45,z+.4);add(new T.IcosahedronGeometry(.4,0),M(0x3aa0d8,{metalness:.5}),x+1.6,H+1.3,z+.4);col(O1,x+.8,z,2.4,2.2)});
{const y=H+6.4;beam(V3(3,y,-9),V3(3,y,5),.08,0xaeb3bb);beam(V3(3,y+.6,-9),V3(3,y+.6,5),.08,0xaeb3bb);for(let z=-9;z<5;z+=1){beam(V3(3,y,z),V3(3,y+.6,z+1),.04,0xaeb3bb);const p=add(new T.CylinderGeometry(.24,.18,.45,12),M(0x15171c),3.1,y-.35,z+.4);p.rotation.z=.5}}
/* balcons ronds vitrés, poutres noires et diagonales autour du vide */
[[-8,11.7],[11,11.7],[-8,23],[11,23]].forEach(([x,z])=>{add(new T.CylinderGeometry(1.7,1.5,.55,28),M(0x2a2f38,metal),x,H-.15,z);add(new T.CylinderGeometry(1.65,1.65,1,28,1,true),new T.MeshBasicMaterial({color:0xcdeaf4,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}),x,H+.62,z);const r=add(new T.TorusGeometry(1.66,.06,8,36),M(0xc9ced6,metal),x,H+1.14,z);r.rotation.x=Math.PI/2;rnd(O1,x,z,1.7)});
[-8,11].forEach(x=>{box(.4,.75,11.3,0x181b21,x,H-.6,17.35,metal);beam(V3(x,H-.6,12),V3(x,2.6,17.3),.16,0x181b21);beam(V3(x,2.6,17.3),V3(x,H-.6,22.7),.16,0x181b21)});box(19,.75,.4,0x181b21,1.5,H-.6,23,metal);
/* bannières, lettres ROBOTS et globes lumineux */
[[-8.3,'niveau 1\nRobots','#1f7a5c'],[11.3,'Bibliothèque\nniveau -1','#2f8a3a']].forEach(([x,t,c])=>[1,-1].forEach(k=>pl(2.4,3.8,sg(t,c,'#fff',360,570,58),x+k*.04,H-2.4,20,k*Math.PI/2)));
[...'ROBOTS'].forEach((l,i)=>pl(.9,.9,sg(l,'#f4c81e','#15171c',96,96,66),14,H+5.4-i*.95,24));box(.12,6.2,.12,0x333a44,14,H+3,23.9);rnd(O1,14,24,.5);
[[-14,30],[-4,34],[6,30],[14,34],[-12,-4],[8,-6],[17,6],[-18,14]].forEach(([x,z],i)=>{const y=H+6+(i%3)*.6;add(new T.SphereGeometry(.62,20,14),new T.MeshBasicMaterial({color:0xfff8e6}),x,y,z);beam(V3(x,y+.6,z),V3(x,H+11,z),.015,0x777b82)});}
up1=W.children.slice(n1);
pl(5,3,sg('Planétarium\nniveau 2 🪐','#5b2a86','#fff',500,300,70),-8,H+2.6,-15.8);pl(9,2,sg('EXPLORA','#111','#fff',900,200,130),7,H+4,-15.8);

/* visiteurs */
[[-5,30,1],[6,27,1],[-22,20,0],[-10,-11,1,H],[6,-13,1,H],[0,-11,1,H]].forEach(([x,z,m,h=0],i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:[0x222831,0x2f6fb5,0xb8433a,0x3d8c5a][i%4],pants:0x222831,hair:0x2a1c12});f.g.position.set(x,h,z);W.add(f.g);if(h)up2.push(f.g);if(m)walk.push({f,x,z,h,ph:i})});
AVW.add(W);
const guy=(i,suit)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:suit||[0xd94a3a,0x2f6fb5,0xf0c24b,0x3d8c5a,0x8a4ab9][i%5],pants:0x222831,hair:0x2a1c12});W.add(f.g);return f},sit=(x,z,i)=>{const f=guy(i);f.g.position.set(x,-.35,z);[f.lL,f.lR].forEach(l=>{if(!l)return;l.rotation.x=-1.5;if(l.userData.k)l.userData.k.rotation.x=1.5})};
/* couloir vers le parvis et la Géode */
/* murs prolongés vers le hall, 2 ascenseurs à l'avant, baie sur le café */
[-11.6,2].forEach(x=>{const g=x<-5,i=g?.2:-.2,a=g?-8:-14,L=-2-a;box(.2,3.4,L,0xd9dde3,x,1.7,(a-2)/2);col(O0,x,-8,.3,12);
[-6,-3.6].forEach(z=>{box(.08,2.5,1.7,0x8b929c,x+i,1.25,z,{metalness:.6});box(.1,2.5,.05,0x2b3440,x+i*1.1,1.25,z);box(.1,.18,.5,0x22e06a,x+i*1.1,2.75,z)});box(.12,.08,L,0xfff2c0,x+i,3.3,(a-2)/2,{emissive:0xffe9a0})});
box(.2,.5,6,0xd9dde3,-11.6,.25,-11);box(.2,.5,6,0xd9dde3,-11.6,3.15,-11);box(.06,2.4,6,0x9fd4f0,-11.6,1.7,-11,{transparent:true,opacity:.25,depthWrite:false});for(let z=-14;z<=-8;z+=1.5)box(.14,2.4,.08,0x55606e,-11.6,1.7,z);
box(1,1.1,4,0x8a5a3a,-15,.55,-11);pl(3,.6,sg('☕ Café','#5a3320','#fff',400,80,50),-15.4,2.6,-11,Math.PI/2);[-12.6,-10.6,-8.8].forEach(z=>{cyl(.5,.08,0xf1ece0,-13.2,.75,z);cyl(.07,.75,0x55606e,-13.2,.37,z);[-.75,.75].forEach(d=>box(.45,.5,.45,0xc8553d,-13.2+d,.25,z))});
[[-13.7,4.2],[5,6]].forEach(([x,w])=>{box(w,3.4,.25,0xe9e7e1,x,1.7,-2);col(O0,x,-2,w,.3)});

/* ascenseurs du hall */
BIG.forEach(q=>{const[x,z]=q.h;[[-1.1,-.6],[1.1,-.6],[-1.1,.6],[1.1,.6]].forEach(([i,k])=>cyl(.3,H+3,0xaeb3bb,x+i*.5,H/2+1.5,z+k*.5,{metalness:.6}));pl(2.6,.7,sg('🛗 Niv. 1 et 2','#17335c','#fff',400,110,48),x,H/2,z+1.15);rnd(O1,q.o[0],q.o[1],1.6);rnd(O0,x,z,.7)});
SMALL.forEach(q=>{const[x,z]=q.h;const i=x<-5?1:-1;pl(1.9,.5,sg('🛗 -1 et -2','#17335c','#fff',350,110,48),i>0?-11.38:1.78,3.08,-4.8,i*Math.PI/2)});
[23.8,26].forEach(x=>{cyl(.8,3.4,0xaeb3bb,x,1.7,5,{metalness:.6});rnd(O0,x,5,.8)});
/* niveau 2 (groupe affiché seulement en haut) */
const n0=W.children.length,F=floorT('#8a8f99','#b9bec8','#e8b820'),Y=H*2;
[[14,44,-17,6],[36.6,20,8.3,18],[18.6,24,17.3,-4]].forEach(([w,d,x,z])=>floor(w,d,F,x,Y,z));
ZN[2].forEach(q=>zone(Y,O2,q));lifts(Y,O2,BIG);views(Y);
cyl(4.6,3,0x6b7488,18,Y+1.5,-9);add(new T.SphereGeometry(4.2,32,16,0,Math.PI*2,0,Math.PI/2),M(0x56607a,{metalness:.4}),18,Y+3,-9);rnd(O2,18,-9,4.8);pl(5,1,sg('PLANÉTARIUM','#1d3557','#fff',600,110,66),18,Y+2,-4.3);
[[0,19,6],[14,21,4],[-17,6,4]].forEach(([x,z,r],i)=>{const f=guy(i);people.push({f,x,z,r,l:2,k:i*2})});
up2=W.children.slice(n0);
[['-1',Oc,'NIVEAU -1'],['-2',Od,'NIVEAU -2']].forEach(([l,O,t])=>{const n=W.children.length,G=new T.Group();rooms[l]=[];floor(50.6,56,floorT('#a9acb0','#93969c','#33343a'),1.3,.02,12);
[[50.6,.3,1.3,-16],[50.6,.3,1.3,40],[.3,56,-24,12],[.3,56,26.6,12]].forEach(([w,d,x,z])=>box(w,1.4,d,0xe9e7e1,x,.7,z));
ZN[l].forEach(q=>{zone(0,O,q);const[x,z,w,d,name,,c,,door]=q;if(!door)return;const mat=new T.MeshStandardMaterial({color:0xd9d4c8,transparent:true}),hx='#'+c.toString(16).padStart(6,'0');rooms[l].push({x,z,w,d,mat});
const wall=(a,b,p,q2)=>{add(new T.BoxGeometry(p,6,q2),mat,a,3,b);col(O,a,b,p,q2)};
['n','s','e','w'].forEach(side=>{const hor=side==='n'||side==='s',len=hor?w:d,fx=side==='e'?x+w/2:side==='w'?x-w/2:x,fz=side==='s'?z+d/2:side==='n'?z-d/2:z,at=(u,size,fn)=>fn(fx+(hor?u:0),fz+(hor?0:u),hor?size:.3,hor?.3:size);
if(side!==door)return at(0,len,wall);const seg=(len-4.4)/2;[-1,1].forEach(i=>{at(i*(2.2+seg/2),seg,wall);at(i*2.2,.4,(a,b)=>box(.4,4,.4,c,a,2,b))});at(0,4.4,(a,b,p,q2)=>{box(p,.4,q2,c,a,4.1,b);box(p,1.7,q2,c,a,5.15,b)});
const out=side==='e'||side==='s'?.25:-.25;pl(4.3,1.4,sg(name,hx,'#fff',800,260,name.length>28?34:52),fx+(hor?0:out),5.15,fz+(hor?out:0),side==='e'?Math.PI/2:side==='w'?-Math.PI/2:side==='n'?Math.PI:0)})});lifts(0,O,SMALL);pl(8,1.6,sg(t,'#111','#fff',800,160,90),1,4,-15.7);
ZN[l].forEach((q,i)=>queue.push({f:guy(i+1),x:q[0],z:q[1],k:i*1.3}));[[0,2],[0,22],[-4,8]].forEach(([x,z],i)=>queue.push({f:guy(i+2),x,z,k:i*2.4}));
W.children.slice(n).forEach(m=>G.add(m));W.add(G);G.visible=false;under[l]=G});[...up,...up1,...up2].forEach(m=>m.visible=false);
/* bandeau des expositions et portiques à l'entrée */
{const z0=AV.fz-(AV.fz+20);box(19,5.9,.5,0x0b1c3a,-400,6.6,z0+.6);add(new T.PlaneGeometry(18.4,5.52),new T.MeshBasicMaterial({map:new T.TextureLoader().load('images/m34.webp'),toneMapped:false}),-400,6.6,z0+.87);
[-6.9,-2.3,2.3,6.9].forEach(x=>{[-.9,.9].forEach(k=>box(.22,2.3,.5,0x333a44,x+k-400,1.15,z0+1.7));box(2,.2,.5,0x333a44,x-400,2.4,z0+1.7);box(.14,.14,.05,0x2ecc71,x+.9-400,2.1,z0+1.97)})}
/* porte du personnel, près de la billetterie */
[12.9,16.1].forEach(x=>box(.25,3.4,.3,0x555555,x,1.7,39.6));box(3.45,.25,.3,0x555555,14.5,3.4,39.6);
queue.length=0;[[19.5,23.5],[20,27.3],[19,31.1],[18,19],[8,29]].forEach(([x,z],i)=>queue.push({f:guy(i+1),x,z,k:i*1.9}));
/* sortie Géode */

/* portiques à l'entrée */
[-9,-3,3,9].forEach((x,i)=>{[-.8,.8].forEach(k=>{box(.2,2.3,.45,0x444a55,x+k,1.15,38.3);col(O0,x+k,38.3,.2,.45)});box(1.8,.2,.45,0x444a55,x,2.4,38.3);box(.7,.9,.8,0x9aa0a8,x+1.7,.45,38.4);const g=guy(i,0x111a2e);g.g.position.set(x+2.6,0,38);g.g.rotation.y=Math.PI});
/* vigiles billets au pied des escalators */
[-1,1].forEach((k,i)=>{const g=guy(i,0x111a2e);g.g.position.set(k*3.6,0,6.3)});
/* affiches d'expos et bancs */
{const x=-18.3;box(2.6,.18,.8,0x8a5a32,x,.55,-8.7);[-1,1].forEach(k=>box(.15,.55,.7,0x333333,x+k,.27,-8.7));col(O0,x,-8.9,2.6,.7);benches.push(x);sit(x-.6,-8.6,0)}
/* espaces du hall */
rooms[0]=[];const room=(x,z,w,d,door,name,c)=>{const mat=new T.MeshStandardMaterial({color:0xd9d4c8,transparent:true});rooms[0].push({x,z,w,d,mat});const wall=(a,b,p,q)=>{add(new T.BoxGeometry(p,4.6,q),mat,a,2.3,b);col(O0,a,b,p,q)};
['n','s','e','w'].forEach(sd=>{const hor=sd==='n'||sd==='s',len=hor?w:d,fx=sd==='e'?x+w/2:sd==='w'?x-w/2:x,fz=sd==='s'?z+d/2:sd==='n'?z-d/2:z,at=(u,l)=>wall(fx+(hor?u:0),fz+(hor?0:u),hor?l:.25,hor?.25:l);if(sd!==door)return at(0,len);const g=(len-3)/2;at(-1.5-g/2,g);at(1.5+g/2,g);
const o=sd==='s'?.2:sd==='n'?-.2:sd==='e'?.2:-.2;box(hor?3:.3,.3,hor?.3:3,c,fx,3.3,fz);pl(Math.min(len,5),1.1,sg(name,'#'+c.toString(16).padStart(6,'0'),'#fff',700,160,54),fx+(hor?0:o),4,fz+(hor?o:0),sd==='n'?Math.PI:sd==='w'?-Math.PI/2:sd==='e'?Math.PI/2:0)})};
[[6,4],[20.5,3],[33.75,5.5],[47.75,.5]].forEach(([x,w])=>{box(w,H,.25,0xe9e7e1,x,H/2,-10);col(O0,x,-10,w,.25)});
room(13.5,-13,11,6,'s','Lab des bébés',0xc0487a);[0,1,2,3,4,5].forEach(i=>add(i%2?new T.SphereGeometry(.45,16,12):new T.BoxGeometry(.8,.8,.8),M([0xf0c24b,0x3fae5a,0x3a7bd9][i%3]),9.5+i*1.6,.45,-14.5));
room(26.5,-13,9,6,'s','Espace VR',0x5b2a86);[23.5,26.5,29.5].forEach(x=>{cyl(.7,.12,0x15171c,x,.06,-14);add(new T.TorusGeometry(.3,.1,8,20),M(0x62d9ff),x,1.5,-14)});
/* partie droite d'après le schéma */
{const V={transparent:true,opacity:.28,depthWrite:false},wl=(x1,z1,x2,z2,gl,h=3.2)=>{const w=Math.max(.25,x2-x1),d=Math.max(.25,z2-z1),x=(x1+x2)/2,z=(z1+z2)/2;const inox=!gl&&d>w;const q_=box(w,h,d,0xbfe6ee,x,h/2,z,gl?V:undefined);if(!gl){const c=document.createElement('canvas');c.width=256;c.height=8;const k=c.getContext('2d');for(let i=0;i<256;i+=2){const v=inox?178+Math.random()*40|0:0;k.fillStyle=inox?`rgb(${v},${v+2},${v+4})`:'#eeeade';k.fillRect(i,0,2,8)}q_.material=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)})}if(gl)box(w,.1,d,0x333a44,x,h,z);col(O0,x,z,w,d)},
lab=(t,x,y,z,ry=0,w=4)=>pl(w,w/4,sg(t,'#fff','#111',640,160,t.length>18?44:60),x,y,z,ry),man=(x,z,ry,i)=>{const f=guy(i);f.g.position.set(x,0,z);f.g.rotation.y=ry;rnd(O0,x,z,.3)};
/* bloc des 4 ascenseurs : contrôle des billets à gauche, vitrage à droite */
wl(22.5,-4.8,27.4,-4.8);wl(22.5,7.8,27.4,7.8);wl(22.5,-4.8,22.5,.8);wl(22.5,3.2,22.5,7.8);wl(27.4,-4.8,27.4,7.8,1);
man(22,-.3,-Math.PI/2,1);lab('Contrôle des billets · Ascenseurs',22.3,3.9,2,-Math.PI/2,6);
/* bureau d'accueil et auditorium */
box(.9,1.1,4.4,0xf4f2ec,29.3,.55,5.2);col(O0,29.3,5.2,.9,4.4);man(29.95,4,-Math.PI/2,2);lab('Accueil',28.8,.7,5.2,-Math.PI/2,2);
wl(30.3,-5,48,-5);wl(30.3,7,48,7);wl(30.3,-5,30.3,-.5);wl(30.3,3,30.3,7);wl(48,-5,48,7,1);lab('Auditorium',30.1,3.8,1.2,-Math.PI/2);
[.375,2.125].forEach((z,i)=>{box(.16,2.9,1.72,0x1f5fae,30.3,1.45,z,{emissive:0x0c2547});const c=add(new T.CircleGeometry(.36,32),new T.MeshBasicMaterial({color:0xbfe6ee}),30.2,2.2,z);c.rotation.y=-Math.PI/2;const r=add(new T.TorusGeometry(.37,.05,8,32),M(0xc3c7ca,{metalness:.5,emissive:0x333333}),30.19,2.2,z);r.rotation.y=Math.PI/2;box(.08,.5,.06,0xd9dde0,30.18,1.2,i?z-.65:z+.65)});col(O0,30.3,1.25,.3,3.5);
for(let i=0;i<6;i++)for(let j=0;j<6;j++)box(.6,.8,.8,0xa01822,34+i*2,.4,-3+j*1.8);box(8,2.6,.15,0x15171c,40,1.8,-4.7);
[-11.5,1.9].forEach(x=>{box(.2,2.8,.3,0x55606e,x,1.4,-14);rnd(O0,x,-14,.15)});box(13.6,.25,.3,0x55606e,-4.8,2.9,-14);lab('Sortie vers le parvis et la Géode',-4.6,3.5,-14,0,6);
col(O0,12,-34,72,.6);box(6,H,.4,0xe9e7e1,5,H/2,-14);col(O0,5,-14,6,.4);
const mc=[W.children.length,O0.length];
{const st=M(0x8d949c,{metalness:.9,roughness:.25}),P=[[-.3,1],[-1.2,1.75],[-2.4,1.2],[-1.8,.15],[-.5,.3],[.3,1.3],[.6,2.8],[1.8,3.3],[2.6,2.2],[1.8,.5]].map(([x,y])=>new T.Vector3(x,y,0));add(new T.TubeGeometry(new T.CatmullRomCurve3(P),140,.1,10),st,-4.6,.1,-21);
const nz=add(new T.CylinderGeometry(.22,.32,.9,16),st,-3.1,.4,-21);nz.rotation.z=-.75;
const n=260,a=new Float32Array(n*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));const w=new T.Points(geo,new T.PointsMaterial({color:0xcdeeff,size:.09,transparent:true,opacity:.85}));w.position.set(-4.6,.1,-21);w.frustumCulled=false;W.add(w);
w.onBeforeRender=()=>{const t=performance.now()/900;for(let i=0;i<n;i++){const u=(i/n+t)%1,k=Math.sin(i*12.9)*.08*u;a[i*3]=-1.2+2.5*u+k;a[i*3+1]=1.75+.3*u-1.55*u*u+k;a[i*3+2]=Math.cos(i*7.7)*.1*u}geo.attributes.position.needsUpdate=true};lab('Fontaine',-4.6,4.6,-21,0,3);box(7.4,.08,3.6,0x8d9094,-4.6,.04,-21,{metalness:.85,roughness:.12});window.MVeau=W.children.slice(mc[0]);window.MVeau.forEach(o=>{if(o.position.z>-24&&o.position.z<-18)o.position.z-=6})}
{const fl=(c,w,h,d,x,y,z,col_)=>{const q=box(w,h,d,c,x,y,z);q.material=new T.MeshBasicMaterial({color:c});q.castShadow=false;return q},who=(x,z,ry,i,c)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:c,pants:0x25304a,hair:0x3a2616,kind:i%2});f.g.position.set(x,0,z);f.g.rotation.y=ry;W.add(f.g)};
fl(0xb08968,11.8,.08,9.9,-18,.08,-11);fl(0xffffff,.2,3.6,10,-23.9,1.8,-11);fl(0xffffff,11.8,3.6,.2,-18,1.8,-15.9);
const vit=(w,d,x,z)=>{box(w,3,d,0xbfe6ee,x,1.5,z,{transparent:true,opacity:.16,depthWrite:false});col(O0,x,z,Math.max(w,.2),Math.max(d,.2))};
fl(0xffffff,.2,3.6,9.9,-12,1.8,-11);col(O0,-12,-11,.3,9.9);fl(0xffffff,12,.7,.2,-18,3.45,-6.15);[-21,-15.6].forEach(x=>{fl(0xe9e2d0,1.3,.1,1.3,x,1,-9);fl(0x444a55,.15,1,.15,x,.5,-9);[-1,1].forEach(k=>{fl(0x8a4a2a,.7,.1,.7,x+k*1.1,.65,-9);fl(0x8a4a2a,.1,.8,.7,x+k*1.42,1.1,-9);fl(0x444a55,.1,.65,.1,x+k*1.1,.32,-9)});col(O0,x,-9,2.6,1.3)});vit(.8,.08,-23.6,-6.1);vit(6,.08,-18,-6.1);vit(.8,.08,-12.4,-6.1);
[-23.2,-21,-19,-17,-15,-12.8,-12].forEach(x=>fl(0x2b3440,.12,3,.14,x,1.5,-6.1));fl(0x2b3440,12,.14,.16,-18,3.05,-6.1);
lab('Entrée',-22.1,2.7,-5.9,0,1.6);lab('Sortie',-13.9,2.7,-5.9,0,1.6);lab('Café Atmosphère',-18,3.7,-5.9,0,3.4);
setTimeout(()=>W.children.filter(o=>o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.z+9.9)<.3&&o.position.x<-9&&o.position.x>-23).forEach(o=>W.remove(o)),0);
/* présentoir de nourriture à gauche */
fl(0x5b4634,1.1,.8,5,-23.2,.4,-10.6);col(O0,-23.2,-10.6,1.1,5);[1.25,1.85].forEach((y,n)=>{fl(0xf4efe4,.8,.06,5,-23.3,y-.2,-10.6);for(let i=0;i<10;i++)add(new T.CylinderGeometry(.18,.18,.16,n?3:12),new T.MeshBasicMaterial({color:[0xe8b96a,0x4f9a3a,0xc8402c,0xf0c24b][(i+n)%4]}),-23.2,y-.05,-12.8+i*.48)});
/* comptoir face à la vitre : café, bouteilles, machine à jeu */
fl(0x6a4a2a,6,1.1,1.1,-18,.55,-13.8);fl(0xf4f2ec,6.2,.1,1.3,-18,1.15,-13.8);col(O0,-18,-13.8,6.2,1.3);fl(0x23272e,1,.8,.6,-19.8,1.6,-13.8);fl(0xc8101c,.6,.15,.05,-19.8,1.8,-13.48);
[1.9,2.6].forEach(y=>{fl(0x4a3323,6,.08,.4,-18,y,-15.65);for(let i=0;i<16;i++)add(new T.CylinderGeometry(.09,.11,.5,8),new T.MeshBasicMaterial({color:[0x2e8b57,0xb5521f,0x4a90d9,0xf2c14e][i%4]}),-20.7+i*.36,y+.29,-15.6)});
fl(0x7a2fb0,1.2,2.3,1,-13.6,1.15,-14.9);fl(0x10c8ff,.9,.8,.06,-13.6,1.6,-14.37);col(O0,-13.6,-14.9,1.2,1);lab('Jeux',-13.6,2.8,-14.3,0,1.4);
who(-18,-14.9,0,0,0x222831);[0x2f6fb5,0xd94a3a,0x3d8c5a].forEach((c,i)=>who(-19+i*1.1,-12.5,Math.PI,i+1,c))}
/* consigne */
wl(27.4,12.7,28,12.7);wl(30.5,12.7,32.6,12.7);wl(27.4,12.7,27.4,32);wl(32.6,12.7,32.6,32);wl(27.4,32,32.6,32);lab('Consigne',28.75,3.7,12.7,Math.PI);
box(.9,1.1,5,0x6a4a2a,30.6,.55,22);col(O0,30.6,22,.9,5);man(31.5,22,-Math.PI/2,3);
[[29,18],[29,22],[29,27],[31,27.5]].forEach(([x,z])=>{box(1.3,.12,1,0x444a55,x,.3,z);box(1.2,.07,.07,0x8a96b8,x,2,z);[-.6,.6].forEach(k=>box(.07,1.7,.07,0x8a96b8,x+k,1.15,z));[0x2f6fb5,0xd94a3a,0x3d8c5a].forEach((c,i)=>box(.3,.9,.7,c,x-.36+i*.36,1.45,z));col(O0,x,z,1.3,1)});
W.children.slice(mc[0]).forEach(o=>o.position.z+=3);O0.slice(mc[1]).forEach(o=>o.z+=3);
/* toilettes H, F et cinéma */
[[33,37,34.4,36.6,'Toilettes H'],[37.4,41,38.2,40.4,'Toilettes F']].forEach(([a,b,p,q,n])=>{wl(a,12.7,p,12.7);wl(q,12.7,b,12.7);wl(a,12.7,a,27);wl(b,12.7,b,27);wl(a,27,b,27);lab(n,(a+b)/2,3.7,12.7,Math.PI,3);for(let i=0;i<=6;i++){const z=15.4+i*1.85;box(1.3,2.1,.08,0x9aa8b8,a+.75,1.05,z);col(O0,a+.75,z,1.3,.1);if(i<6){box(.08,2,1.4,0x2f6fb5,a+1.4,1.05,z+.92);box(.5,.45,.55,0xffffff,a+.45,.23,z+.92)}}box(.7,.18,8.4,0xf4f6f8,b-.45,.85,20.5);col(O0,b-.45,20.5,.7,8.4);for(let i=0;i<6;i++){const z=17+i*1.4;cyl(.04,.35,0xc5ccd6,b-.25,1.1,z,{metalness:.9});box(.25,.05,.05,0xc5ccd6,b-.37,1.27,z)}});
wl(41.4,12.7,43.5,12.7);wl(46,12.7,48,12.7);wl(41.4,12.7,41.4,28);wl(48,12.7,48,28,1);wl(41.4,28,48,28);lab('Cinéma',44.75,3.7,12.7,Math.PI);
box(5,2.6,.15,0x15171c,44.7,1.8,27.7);for(let i=0;i<4;i++)for(let j=0;j<5;j++)box(.8,.8,.6,0xa01822,42.3+i*1.6,.4,16+j*2);
/* bibliothèque, meuble au livre animé, toilettes */
wl(26.5,-16,31,-16,1);wl(41,-16,42,-16);[31.4,40.6].forEach(x=>box(.05,.05,1.4,0xc8101c,x,.93,-13.9));[31.4,40.6].forEach(x=>[-14.6,-13.2].forEach(z=>{cyl(.07,1,0xc5ccd6,x,.5,z,{metalness:.7});rnd(O0,x,z,.15)}));wl(44,-16,48,-16);pl(22,H+11,wall,37.5,(H+11)/2,-16.1);pl(56,H+11,wall,48.1,(H+11)/2,12,-Math.PI/2);lab('Bibliothèque',36,3.6,-15.6);lab('Toilettes',43,3.6,-15.6,0,3);
box(1.9,.12,1.2,0x3b2314,29,.06,-14.8);box(1.5,.8,.9,0x6a4a2a,29,.5,-14.8);box(1.9,.12,1.2,0x3b2314,29,.96,-14.8);box(1.7,.75,1,0xbfe6ee,29,1.4,-14.8,{transparent:true,opacity:.18,depthWrite:false});box(1.76,.05,1.06,0xc5ccd6,29,1.8,-14.8,{metalness:.8});col(O0,29,-14.8,1.7,1);[-.28,.28].forEach(k=>box(.55,.06,.6,0xfffaf0,29+k,1.05,-14.8));
const g=B(.52,.015,.58);g.translate(.26,0,0);const p=add(g,M(0xfff3d6),29,1.1,-14.8);p.onBeforeRender=()=>{p.rotation.z=(performance.now()/3500%1)*Math.PI};
/* SAS vitré : sortie uniquement à gauche, côté boutique */
wl(-9.5,30.6,12.6,30.6,1,3.4);for(let z=31;z<40;z+=.55){const g=B(.04,3,.5);g.translate(0,-1.5,0);const q=add(g,M(0xdff3ff,{transparent:true,opacity:.35}),-9.5,3,z);q.onBeforeRender=()=>{const t=Math.abs(AV.z-Z-z)<1&&Math.abs(AV.x-X+9.5)<1.3?(AV.x-X<-9.5?.8:-.8):0;q.rotation.z+=(t-q.rotation.z)*.12}};wl(12.6,30.6,12.6,40,1,3.4);lab('Sortie du SAS vers le hall ←',-6,3.9,30.8,0,6);
[-6.9,-2.3,2.3,6.9].forEach((x,i)=>{[-.75,.75].forEach(k=>{box(.18,2.4,.6,0x55606e,x+k,1.2,37.4);col(O0,x+k,37.4,.18,.6)});box(1.68,.22,.6,0x55606e,x,2.45,37.4);box(.7,.08,1.2,0xd8d2c4,x+1.3,.85,36.6);box(.6,.8,1,0x55606e,x+1.3,.4,36.6);col(O0,x+1.3,36.6,.7,1.2);man(x+1.3,35.5,0,i)})}
[-1,1].forEach(s=>{[6.7,9.1].forEach(z=>{const a=s<0?-7.8:5.2;[a,a+2.6].forEach(x=>cyl(.07,1,0xc5ccd6,x,.5,z,{metalness:.7}));box(2.6,.08,.05,0xc8101c,a+1.3,.93,z);col(O0,a+1.3,z,2.6,.15)});{const f=guy(s+2);f.g.position.set(s*6.5,0,5.9);W.add(f.g)}});
{const P=[[-2.3,39],[-2.3,28],[13.5,28],[13.5,-10.5],[36,-10.5],[36,-16]];P.slice(1).forEach(([x,z],i)=>{const[a,b]=P[i],h=a===x;[[.8,0x111111,.04],[.14,0xf4c20d,.05]].forEach(([w,c,y])=>box(h?w:Math.abs(x-a)+w,.02,h?Math.abs(z-b)+w:w,c,(x+a)/2,y,(z+b)/2))})}
/* foule */
for(let i=0;i<8;i++){const f=guy(i),s=i<4?-1:1,d=i%2?-1:1;people.push({f,esc:1,s,d,k:i*3.7})}
[[-9,3.6,7,0],[9,4.4,7,0],[0,28,9,0],[17,31,4,0],[-9,30,3,0],[-8,15,5,1],[3,26,6,1],[-6,35,6,1],[14,-10,6,1],[-15,6,4,1]].forEach(([x,z,r,l],i)=>people.push({f:guy(i+2),x,z,r,l,k:i}));
agents=[-5,0,5].map((x,i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i],suit:0x10446a,pants:0x222831,hair:0x2a1c12});f.g.position.set(x,.35,19);W.add(f.g);return{f,x}});
/* porte de sortie */
[-21,-17].forEach(x=>box(.3,3.6,.3,0x1e8a55,x,1.8,39.6));box(4.3,.3,.3,0x1e8a55,-19,3.6,39.6);box(3.6,3.4,.05,0xbfe6ee,-19,1.7,39.75,{transparent:true,opacity:.5});
[[-6.9,'Entrée 1'],[-2.3,'Entrée 2'],[2.3,'Entrée 3'],[6.9,'Entrée 4'],[-19,'Sortie'],[14.5,'Entrée personnel']].forEach(([x,n])=>{if(/\d/.test(n)){add(new T.PlaneGeometry(3.6,3.2),M(0x9fd4e8,{transparent:true,opacity:.45}),x-400,1.6,AV.fz+.4-(AV.fz+20));return}const s=n==='Sortie'?'#1e8a55':n[7]==='p'?'#555':'#17335c',q=add(new T.PlaneGeometry(4,.8),new T.MeshBasicMaterial({map:sg(n,s,'#fff',400,80,48)}),x-400,3.7,AV.fz+.5-Z);const p=add(new T.PlaneGeometry(3.6,3.2),M(0x9fd4e8,{transparent:true,opacity:.45}),x-400,1.6,AV.fz+.4-Z)});
rt=new T.WebGLRenderTarget(1024,364);if(T.SRGBColorSpace)rt.texture.colorSpace=T.SRGBColorSpace;else rt.texture.encoding=R.outputEncoding;
vcam=new T.PerspectiveCamera();
const glassMat=new T.MeshBasicMaterial({map:rt.texture,toneMapped:false});glassMat.onBeforeCompile=sh=>{sh.uniforms.uRes={value:res};sh.fragmentShader='uniform vec2 uRes;\n'+sh.fragmentShader.replace('#include <map_fragment>','diffuseColor*=texture2D(map,gl_FragCoord.xy/uRes);')};
for(let i=0;i<6;i++){const q=add(new T.PlaneGeometry(1.45,3.2),glassMat,10.75+i*1.5-400,1.6,AV.fz+.48-Z);box(.08,3.3,.1,0x333a44,10-400+i*1.5,1.65,AV.fz+.5-Z)}
box(.08,3.3,.1,0x333a44,19-400,1.65,AV.fz+.5-Z);for(let x=-24;x<9;x+=1.5){add(new T.PlaneGeometry(1.45,3.2),glassMat,x+.75-400,1.6,AV.fz+.52-Z);box(.08,3.3,.1,0x333a44,x-400,1.65,AV.fz+.55-Z)}};
const bt=document.body.appendChild(document.createElement('button'));bt.className='mvact';bt.style.cssText=box+'left:50%;bottom:215px;transform:translateX(-50%);display:none;cursor:pointer;font-weight:700;z-index:8';
window.MVwait=(cb,after)=>{
  const started=performance.now();
  const s=document.body.appendChild(document.createElement('div'));
  s.className='mv-loading';
  s.setAttribute('role','status');
  s.setAttribute('aria-live','polite');
  s.innerHTML='<div class="mv-loading-avatar" aria-hidden="true"><svg viewBox="0 0 80 110" width="104" height="144"><ellipse cx="40" cy="106" rx="22" ry="3" fill="none" stroke="#62d9ff" stroke-width="1.5"/><path d="M40 40V66M40 68V98" stroke="#17336f" stroke-width="10" stroke-linecap="round"/><rect x="30" y="35" width="20" height="36" rx="9" fill="#2f6fb5"/><circle cx="41" cy="21" r="12" fill="#d9a882"/><path d="M29 20a12 12 0 0 1 23-5c-8 2-15 0-17 9z" fill="#4a2f1c"/><path d="M29 22a12 14 0 0 1 22-10" fill="none" stroke="#5fe8ff" stroke-width="3"/><circle cx="34" cy="23" r="4.5" fill="#5fe8ff"/></svg></div><strong>Préparation de votre visite…</strong><span>Votre avatar arrive dans la Cité.</span><div class="mv-loading-track"><i></i></div>';
  s.style.cssText='position:fixed;inset:0;z-index:999999;background:linear-gradient(145deg,#071426,#102b4b 60%,#171c3a);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#eaf8ff;font:600 16px system-ui;text-align:center;padding:24px';
  let called=false,n=0;const t0=performance.now();
  const finish=()=>{s.classList.add('mv-loading-out');setTimeout(()=>s.remove(),260)};
  const tick=()=>{const e=performance.now()-t0,av=typeof AV!=='undefined'?AV:null;
    try{
      if(!called){if(!av||av.ok||e>30000){called=true;cb&&cb()}}
      else{const pret=(!av||av.m===0||av.m===2)&&(typeof AVH==='undefined'||!(+AVH.fade.style.opacity>.05));n=pret&&e>1800?n+1:0}
      /* 30 images réellement dessinées avant de retirer l'avatar, puis seulement la fenêtre suivante */
      if(n>30||e>60000){finish();after&&after();return}
    }catch(err){console.error('Initialisation de la visite :',err);finish();return}
    requestAnimationFrame(tick)};
  requestAnimationFrame(()=>requestAnimationFrame(tick));
};
const enter_=()=>{if(bikeHeld())return toast('Posez d’abord votre vélo au parc');stopTour();inside=true;AV.in=true;lvl=0;ramp=ramp2=false;bb0=AV.bb;AV.bb=[AV.cx+376,AV.cx+448,Math.min(bb0[2],AV.fz-20),AV.fz+59];AV.x=AV.cx+400;AV.z=AV.fz+57.5;AV.cy=0;AV.hd=Math.PI;ox=AV.x;oz=AV.z;toast('Bienvenue dans le hall d’accueil');window.MVload&&window.MVload('Entrée dans la Cité…')};window.MVdoor=enter_;
window.MVtp=n=>{if(AV.m!==2)return toast('Lancez d’abord la promenade');stopTour();const P={geode:[-4.6,-24,0],billetterie:[23,28,0],accueil:[0,29,0],explora:[18.8,7.9,1]}[n];
if(P){if(!inside){enter_();if(!inside)return}AV.x=ox=AV.cx+400+P[0];AV.z=oz=AV.fz+20+P[1];lvl=P[2];ramp=ramp2=false;window.MVst={y:0,dx:P[0]+4.6,z:P[1]}}else{if(inside)leave();AV.x=AV.cx;AV.z=AV.fz+(n==='metro'?106:58)}AV.cy=0;AV.hd=Math.PI};
const leave=()=>{window.MVramp=false;AVT.g.visible=true;if(atr)atr.visible=false;ramp2=false;inside=false;AV.in=false;AV.bb=bb0;y=0;lvl=0;ramp=false};
let couloir=false,greeted=false;let act=null;
const open=(t,l=[])=>ask(t,[...l,['Fermer']]);
const PRETS=[],mvFace=k=>{const d=AVT.g.getWorldDirection(new T.Vector3()),x=AV.x-AV.cx-k,z=AV.z-AV.fz-1.5;return Math.abs(x)<3&&z>0&&z<5&&d.z<-.7},scanCarte=()=>{window.MVporte&&window.MVporte();open('✅ Carte adhérent reconnue : la vitre du kiosque s’ouvre.',[['📕 Prendre un livre',()=>open('Choisissez un livre :',['Le ciel étoilé','Les robots et nous','Voyage au cœur de l’océan'].filter(n=>!PRETS.includes(n)).map(n=>[n,()=>{if(!mvFace(19)&&!mvFace(48))return open('Placez-vous face au kiosque pour emprunter.');PRETS.push(n);window.MVtote=true;window.MVporte();open('📚 Vous avez pris « '+n+' » (démonstration).')}]))],['↩ Rendre un livre',()=>PRETS.length?open('Quel livre rendez-vous ?',PRETS.map(n=>[n,()=>{PRETS.splice(PRETS.indexOf(n),1);window.MVtote=PRETS.length>0;window.MVporte();open('✅ « '+n+' » est rendu. Merci !')}])):open('Vous n’avez aucun livre à rendre.')]])};
const boutique=()=>open('La boutique de la Cité (démonstration)',[['📘 Livre · 3 pièces','Livre',3],['🪐 Objet · 2 pièces','Objet',2]].map(([t,n,p])=>[t,()=>toast(window.MV.pay(p)?n+' acheté, merci !':'Pas assez de pièces : ramassez-en sur le parvis')]));
const scanBadge=()=>{if(window.MVstaff===false)return toast('Accès réservé au personnel');if(bikeHeld())return toast('Posez d’abord votre vélo au parc');enter_();AV.x=AV.cx+414.5;ox=AV.x;toast('✅ Badge accepté : vous entrez près de la billetterie')};
bt.onclick=()=>act&&act();const BIG=[{h:[23.8,-2],o:[-21.5,4.5],l:[0,1,2]},{h:[26,-2],o:[23,4.5],l:[0,1,2]}],SMALL=[-8.4,-1.2].map(x=>({h:[x,-10],o:[x,-10],l:[0,-1,-2]})),LIFTS=BIG.concat(SMALL);
const queue=[];let rt=null,vcam=null,fr=0;
let hooked=false;const staffView=(dt,t)=>{if(!hooked&&rt){hooked=true;const main=R.render.bind(R);const ground=AVW.children.find(m=>m.geometry&&m.geometry.parameters&&m.geometry.parameters.width===3000&&m.material.isMeshStandardMaterial);R.render=(a,b)=>{if(a===sc&&b===cam){if(ground)ground.visible=false;portal();if(ground)ground.visible=!inside}main(a,b)}}queue.forEach(n=>{const a=t*.45+n.k,v=Math.cos(a);n.f.g.position.set(n.x+Math.sin(a)*3.2,0,n.z);n.f.g.rotation.y=v>0?Math.PI/2:-Math.PI/2;fanim(n.f,Math.abs(v)*2,t*5+n.k)});
fr++};
/* fenêtre : la scène est rendue depuis le point de vue du visiteur, décalé jusqu'à la porte intérieure */
let done=-1;const res=new T.Vector2(),portal=()=>{if(done===fr||inside||!rt||Math.hypot(AV.x-AV.cx,AV.z-AV.fz)>60)return;done=fr;R.getDrawingBufferSize(res);
const w=Math.max(2,Math.round(res.x*.75)),h=Math.max(2,Math.round(res.y*.75));if(rt.width!==w||rt.height!==h)rt.setSize(w,h);
const Z=AV.fz+20,o=W.localToWorld(new T.Vector3()),d=W.localToWorld(new T.Vector3(400,0,39.6-(AV.fz+.48-Z))).sub(o);
cam.updateMatrixWorld();vcam.copy(cam,false);cam.getWorldPosition(vcam.position);cam.getWorldQuaternion(vcam.quaternion);vcam.position.add(d);vcam.updateMatrixWorld(true);
const old=R.getRenderTarget(),cp=R.clippingPlanes,au=R.shadowMap.autoUpdate;vcam.near=Math.max(cam.near,vcam.position.z-W.localToWorld(new T.Vector3(0,0,39.4)).z);vcam.updateProjectionMatrix();R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.clear();R.render(sc,vcam);R.setRenderTarget(old);R.clippingPlanes=cp;R.shadowMap.autoUpdate=au};
const cap=document.body.appendChild(document.createElement('div'));cap.className='mvcap';cap.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);width:min(420px,88vw);background:rgba(12,22,40,.9);color:#fff;border-radius:12px;padding:10px 14px;font:14px/1.4 sans-serif;white-space:pre-line;text-align:center;pointer-events:none;display:none;z-index:7';
/* vue panoramique calée sur la photo : repères en pixels (1600 × 1200) et profondeur en mètres */
let atr;function atrium(T,par,X,Z,H){const g=new T.Group();g.position.set(X,H,Z);par.add(g);
const m=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o)),GR=m(0xaeb2b6),BL=m(0x2458a8),NO=m(0x1b1f27),ALU=m(0xc9ced4),IN=m(0xd8c9a8),V=m(0xbfe3ee,{transparent:true,opacity:.22,depthWrite:false}),Y=new T.MeshBasicMaterial({color:0xd9b64a});
const add=(geo,mt,x,y,z)=>{const q=new T.Mesh(geo,mt);q.position.set(x,y,z);g.add(q);return q},B=(w,h,d,mt,x,y,z)=>add(new T.BoxGeometry(w,h,d),mt,x,y,z);
const aff=(w,h,bg,lines,x,y,z,ry,fg='#fff')=>{const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const k=c.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,256,c.height);k.fillStyle=fg;k.textAlign='center';lines.forEach((t,i)=>{k.font=(i?'600 22px':'800 28px')+' system-ui';k.fillText(t,128,44+i*38,240)});const q=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}),x,y,z);q.rotation.y=ry};
const bay=(x,y,z,ry,nom,col)=>{const b=new T.Group();b.position.set(x,y,z);b.rotation.y=ry;g.add(b);const p=(geo,mt,a,c,d)=>{const q=new T.Mesh(geo,mt);q.position.set(a,c,d);b.add(q)};
p(new T.PlaneGeometry(6,3.4),m(0x232a45,{emissive:0x10152a}),0,1.7,0);[-1.8,0,1.8].forEach((a,i)=>{p(new T.BoxGeometry(1,.9,.3),ALU,a,.45,.2);p(new T.SphereGeometry(.42,16,12),m(col,{emissive:col,emissiveIntensity:.35}),a,1.35+i%2*.3,.25)});p(new T.PlaneGeometry(6,3.4),V,0,1.7,.75);for(let a=-3;a<=3;a+=1.5)p(new T.BoxGeometry(.06,3.4,.06),ALU,a,1.7,.76);
const c=Math.cos(ry),n=Math.sin(ry);aff(1.4,2.2,'#a92f22',['Exposition',nom,'permanente'],x+c*3.6+n*.85,y+1.9,z-n*3.6+c*.85,ry)};
[-1,1].forEach(s=>{const face=-s*Math.PI/2,x=s*31,zc=9.2;
B(.3,10,70,GR,s*34.2,5,12);
[-3.6,3.6].forEach(d=>add(new T.CylinderGeometry(1.5,1.5,10,28),GR,x,5,zc+d));
B(.2,10,3.4,V,s*30.6,5,zc);[-1.7,0,1.7].forEach(d=>B(.12,10,.12,ALU,s*30.5,5,zc+d));B(1.6,2.6,2.2,m(0xe8c33a),s*32,1.35,zc);B(.1,2.3,.06,NO,s*30.9,1.35,zc);
B(2.6,10,2.6,m(0x9a9c9e),x+s,5,zc+12);
aff(2.6,3.6,'#f4f1e6',['Cité des sciences','Expo du moment','Niveau 1 ↓'],s*29.2,6.6,zc,face,'#1d3a8a');
aff(2.4,3,'#a92f22',['← Jeux de lumière','L’Homme et les gènes','Sténopé','Cerveau'],s*29.4,6.6,zc-3.6,face);
aff(2.4,3,'#a92f22',['La serre →','Des transports','et des hommes','Énergie'],s*29.4,6.6,zc+3.6,face);
[[-7,'Jeux de lumière',0xffb12a],[23,'Énergie',0x3ac07a],[31,'La serre',0x4aa8e8]].forEach(([z,n,c])=>bay(s*33.9,0,z,face,n,c));
B(3,.3,70,NO,s*32.6,4.4,12);B(.06,1,70,V,s*31.1,5.1,12);B(.08,.08,70,ALU,s*31.1,5.65,12);
for(let i=0;i<16;i++)B(1.7,.12,.42,ALU,s*30.3,.28*(i+1),-12+i*.4);[-.85,.85].forEach(d=>{const r=B(.07,.07,7.8,NO,s*30.3+d,3.3,-9);r.rotation.x=-Math.atan(.7)});
aff(1.6,.8,'#1d3a8a',['Niveau 2 ↑'],s*30.3,3.6,-12.6,0);
[[5.5,'Bibliothèque']].forEach(([y,n])=>[-6,25,33].forEach((z,i)=>aff(3,1.6,['#0f6a73','#6b3a86','#c4571b'][i],[['Cerveau','Transports','Planétarium'][i],'Niveau 2'],s*34,6.8,z,face)));
for(let i=0;i<3;i++)B(.07,.03,68,Y,s*(20+i*.18),.02,12)});
[[-23,0],[47,Math.PI]].forEach(([z,ry])=>{B(68,10,.3,GR,0,5,z);const d=ry?-1:1;
[-15,0,15].forEach((x,i)=>bay(x,0,z+d*.2,ry,['Mathématiques','Sons','Images'][i],[0xe84a6a,0x62d9ff,0xc08aff][i]));
for(let k=0;k<3;k++)B(58,.025,.08,Y,0,.02,z+d*(3.4+k*.18))});
for(let x=-32;x<=32;x+=8){B(.45,.6,70,BL,x,9.5,12);for(let z=-14;z<36;z+=8){const b=B(.16,.16,8.6,BL,x,9,z+4);b.rotation.x=z%16?.12:-.12}}
[-6,12,30].forEach(z=>B(68,.35,.35,BL,0,9.8,z));B(68,.2,70,m(0x3a4250),0,10.2,12);
const SOL=m(0x8f8275);[-1,1].forEach(s=>B(10,.2,70,SOL,s*29,-.12,12));[-19.4,43.2].forEach(z=>B(49,.2,7.6,SOL,0,-.12,z));
return g}
const panoVue=(()=>{let S_,C_;const F=1100,P=(x,y,d)=>new T.Vector3((x-800)*d/F,(680-y)*d/F,-d),G=-5.65,sol=(x,y)=>P(x,y,-G*F/(y-680));
const build=()=>{S_=new T.Scene();S_.background=new T.Color(0x2a3038);C_=new T.PerspectiveCamera(60,4/3,.5,200);
S_.add(new T.HemisphereLight(0xffffff,0x555a66,1.05));const su=new T.DirectionalLight(0xfff4e0,.55);su.position.set(3,10,4);S_.add(su);
const mat=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c,side:T.DoubleSide},o)),flat=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c,side:T.DoubleSide},o)),put=m=>(S_.add(m),m),
poly=(pts,d,c,o,unlit)=>{const v=pts.map(p=>P(p[0],p[1],p[2]||d)),a=[];for(let i=1;i<v.length-1;i++)a.push(v[0],v[i],v[i+1]);const g=new T.BufferGeometry().setFromPoints(a);g.computeVertexNormals();return put(new T.Mesh(g,(unlit?flat:mat)(c,o)))},
rect=(x1,y1,x2,y2,d,c,o,u)=>poly([[x1,y1],[x2,y1],[x2,y2],[x1,y2]],d,c,o,u),
bar=(a,b,r,c,o)=>{const v=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c,o));m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return put(m)},
L=(x1,y1,d1,x2,y2,d2,r,c)=>bar(P(x1,y1,d1),P(x2,y2,d2),r,c),
txt=(t,x,y,d,w,h,fg,bg,fs)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.max(32,Math.round(1024*h/w));const k=c.getContext('2d');if(bg){k.fillStyle=bg;k.fillRect(0,0,c.width,c.height)}k.fillStyle=fg;k.textAlign='center';k.textBaseline='middle';const l=t.split('\n');fs=fs||c.height*.6/l.length;k.font='700 '+fs+'px system-ui,sans-serif';l.forEach((s,i)=>k.fillText(s,512,c.height/2+(i-(l.length-1)/2)*fs*1.15,990));const tx=new T.CanvasTexture(c);tx.anisotropy=4;const m=put(new T.Mesh(new T.PlaneGeometry(w*d/F,h*d/F),new T.MeshBasicMaterial({map:tx,transparent:true,side:T.DoubleSide})));m.position.copy(P(x,y,d));return m},
ball=(x,y,d,rx,ry,rz,c,o)=>{const m=put(new T.Mesh(new T.SphereGeometry(1,28,18),mat(c,o)));m.position.copy(P(x,y,d));m.scale.set(rx*d/F,ry*d/F,rz);return m};
const BLEU=0x2458a8,BLANC=0xf2f3ee,NOIR=0x1b1f27,ALU=0xb9bec6;
/* fond et toiture en toile */
rect(-200,300,1800,900,34,0x363c47);
const ov=(i,rx,ry)=>{const a=i/36*Math.PI*2;return[640+Math.cos(a)*rx,45+Math.sin(a)*ry]},bord=[[-250,-100],[-250,240],[180,305],[560,335],[960,365],[1060,330],[1500,20],[1600,-100]];
const ext=i=>{const a=i/36*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return s<0?[640+c*1200,45+s*500]:[640+c*(c>0?720:900),45+s*(c>0?290:285)]};
for(let i=0;i<36;i++){const a=ov(i,260,115),b=ov(i+1,260,115),e=ext(i),f=ext(i+1);poly([[a[0],a[1],30],[b[0],b[1],30],[f[0],f[1],32],[e[0],e[1],32]],30,i%2?0xdedcc4:0xd5d3ba,null,true);
L(a[0],a[1],29.5,e[0],e[1],31.5,.035,BLANC);L(a[0],a[1],29.5,b[0],b[1],29.5,.16,BLANC);const c=ov(i,225,90),d_=ov(i+1,225,90);L(c[0],c[1],29.4,d_[0],d_[1],29.4,.08,BLANC);L(a[0],a[1],29.5,c[0],c[1],29.4,.05,ALU)}
poly(Array.from({length:36},(_,i)=>ov(i,225,90)),29.9,0xf7fbff,null,true);
[[310,0,210,285],[365,90,285,370],[455,0,405,215],[515,165,485,425],[690,180,700,440],[760,0,775,240],[830,140,875,415],[880,80,935,330]].forEach(([a,b,c,d])=>L(a,b,27,c,d,27,.13,BLANC));
[[0,85,775,238],[1270,40,775,238],[210,285,515,165],[875,300,690,180]].forEach(([a,b,c,d])=>L(a,b,26.5,c,d,26.5,.035,BLANC));
/* charpentes bleues */
const poutre=(h0,h1,b0,b1,n,r)=>{const at=(p,q,t)=>P(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,1/(1/p[2]+(1/q[2]-1/p[2])*t));bar(P(...h0),P(...h1),r,BLEU);bar(P(...b0),P(...b1),r*1.15,BLEU);for(let i=0;i<=n;i++){const t=i/n,u=Math.min(1,(i+1)/n);bar(at(h0,h1,t),at(b0,b1,t),r*.6,BLEU);if(i<n)bar(i%2?at(h0,h1,t):at(b0,b1,t),i%2?at(b0,b1,u):at(h0,h1,u),r*.65,BLEU)}};
poutre([1440,-20,13],[950,385,28],[1640,90,13],[958,525,28],9,.2);poutre([1590,-40,11.5],[1010,390,27],[1720,60,11.5],[1015,470,27],8,.1);
poutre([-60,110,14],[205,345,27],[-60,335,14],[190,500,27],5,.2);poutre([205,330,27.5],[955,395,27.5],[200,405,27.5],[955,450,27.5],20,.09);
[[1060,180],[1130,190],[1045,265],[995,335]].forEach(([x,y])=>{L(x,y,19,x+110,y+14,19,.16,0xdfe2e4);ball(x+20,y+28,19,18,13,.3,0x8d939b)});
[[10,170],[60,255],[120,265]].forEach(([x,y])=>{L(x-60,y,18,x+55,y+8,18,.17,0xdfe2e4);ball(x+45,y+26,18,18,13,.3,0x8d939b)});
/* gaines, piliers et affiches du fond */
L(180,425,29,955,465,29,.3,ALU);rect(195,462,945,535,27,0xcfd3d6);rect(195,528,945,545,26.9,0x6d737c);
[[488,450,80],[646,610,76]].forEach(([x,_,w])=>{bar(P(x,535,26),P(x,745,26),w*13/F,0xc3c8ce)});
rect(880,545,1032,750,21,0x9b9d9f);rect(885,545,940,750,20.9,0x86888b);rect(982,552,1006,645,20.8,0x33373d);
txt('urgence\nclimatique\nexposition permanente',570,627,24,80,86,'#3a3520','#ecd983',150);txt('Bio-inspirée\nUrgence climatique',775,628,24,60,96,'#24405e','#f4f5f5',120);
for(let x=200;x<1000;x+=55){L(x,680,31,x,745,31,.05,0x8d949e)}for(let x=240;x<900;x+=140)ball(x,668,30,9,6,.1,0xfff2c4,{emissive:0xffe9a8});
L(345,745,23,395,665,23,.14,0xa8204a);L(370,745,23,420,665,23,.14,0xa8204a);
/* galerie vitrée, plantes et rampe de projecteurs */
rect(1050,585,1660,760,23,0x8fb7c4,{transparent:true,opacity:.38,depthWrite:false});for(let x=1055;x<1650;x+=42)L(x,590,22.8,x,755,22.8,.035,ALU);[585,675,760].forEach(y=>L(1050,y+12,22.8,1660,y-6,22.8,.07,0xdfe3e6));
for(let i=0;i<34;i++)ball(1190+(i*47)%300,625+(i*29)%55,23.5,20+(i%4)*5,18,.4,[0x4f7a32,0x6a9a3c,0xa8b040,0x3c6a30][i%4]);ball(1276,612,21,12,55,.25,0xe8c24a);
[[1262,515,1600,415],[1262,538,1600,445],[1290,560,1600,530],[1290,545,1600,505]].forEach(([a,b,c,d])=>L(a,b,18,c,d,18,.065,0xc9ced4));
for(let i=0;i<16;i++){const x=1265+i*22;L(x,538-i*6.3,18,x+22,509-i*6.6,18,.03,0xc9ced4);L(x,515-i*6.6,18,x,538-i*6.2,18,.03,0xc9ced4)}
for(let i=0;i<13;i++){const x=1285+i*25,y=548-i*4+(i%2)*22;L(x,y-25,17.8,x,y,17.8,.03,NOIR);ball(x,y+8,17.6,13,18,.25,0x17191f)}
for(let x=1060;x<1600;x+=60)L(x,585,22,x,560,22,.04,ALU);L(1050,590,22,1600,545,22,.06,ALU);
/* plateau, garde-corps et passerelle noire */
poly([[-200,790,19],[1215,798,19],[1215,825,14.5],[-200,818,14.5]],17,0x8f8a80);
rect(-200,815,1000,840,14.6,NOIR);rect(-200,840,945,895,14.7,0x232833);rect(-200,892,945,900,14.5,0x0d0f14);L(0,826,14.3,990,830,14.3,.05,0x454c58);
rect(20,752,1215,800,15,0xcfe8f0,{transparent:true,opacity:.13,depthWrite:false});L(-20,744,15,1215,752,15,.045,0xdfe3e8);for(let x=20;x<1220;x+=104)L(x,746,15,x,815,15,.03,0x8c929b);
rect(-40,505,22,760,17,0xf4f4f2);L(85,682,16,85,800,16,.05,0x8c929b);L(85,682,16,240,682,16,.05,0x8c929b);L(120,695,16,115,790,16,.06,NOIR);ball(121,700,16,8,10,.15,NOIR);
poly([[142,682],[245,695],[245,790],[136,802]],16.2,0x34507c);poly([[150,745],[200,715],[242,735],[242,750]],16.1,0x222c44);rect(245,668,298,795,18,0xf1f1ee);
[[225,683],[240,690],[253,688],[833,688],[851,689]].forEach(([x,y])=>ball(x,y,17,9,9,.2,0xffb12a,{emissive:0xff8a00}));L(822,695,17,822,795,17,.06,NOIR);L(846,695,17,846,795,17,.06,NOIR);
rect(853,760,925,803,15.5,0xe9ebee);rect(925,708,995,800,17,0xe2e6e8);for(let x=930;x<995;x+=11)L(x,710,16.9,x,798,16.9,.012,0x8c929b);
/* avion solaire : ailes, fuselage, dérive */
poly([[-90,405,14.5],[215,530,19],[262,552,19],[-90,522,14.5]],17,0xdadde2);poly([[-90,522,14.5],[262,552,19],[200,548,19],[-90,535,14.5]],17,0x2d3444);
const nac=(x,y,d,l,h)=>ball(x,y,d,l,h,.38,0xf0ae1c);nac(70,541,16,130,21);nac(322,654,21,48,11);
poly([[235,594],[300,592],[405,640],[385,652]],19,0xcfd3da);poly([[235,600],[350,636],[362,650],[285,642]],19.1,0xb9bec8);
ball(95,594,18,80,36,.6,BLANC);poly([[60,565],[265,553],[830,555],[830,580],[265,592],[130,625],[28,618]],17.9,0xf4f5f7,null,true);
txt('★  SOLARIMPULSE ACROSS AMERICA  ★',434,571,17.7,310,24,'#1b2a55',null,62);ball(240,571,17.6,15,12,.06,0xc8303c);txt('HB · SIA',90,606,17.5,90,16,'#24304a',null,120);
L(110,625,18,190,625,18,.09,NOIR);L(120,632,18,112,685,18,.02,0x555a62);
poly([[710,553],[748,500],[822,503],[795,530],[778,553]],17.8,0xc9cdd4);poly([[712,553],[830,557],[822,580],[726,578]],17.6,0x8a9099);
rect(789,436,836,676,17.9,0xf2f3f5,null,true);rect(836,438,862,672,18.4,0xd5d9de);rect(800,437,824,456,17.7,0xd0161c,null,true);txt('+',812,446,17.6,22,22,'#fff',null,900);
txt('HB-SIA',818,667,17.6,44,18,'#1b1f27',null,300);[485,610].forEach(y=>L(790,y,17.6,836,y,17.6,.015,0x8c929b));[[60,600],[440,560],[800,440]].forEach(([x,y])=>L(x,y,18,x+60,150,27,.012,0x50555d));
/* voiture blanche sur sa rampe */
poly([[361,762],[440,757],[712,800],[708,806],[361,798]],15.4,0x2b303b);
const carro=(pts,c,d)=>poly(pts,d,c,null,true);
carro([[443,733],[466,716],[497,714],[519,715],[560,716],[590,744],[618,752],[622,776],[480,764],[474,750],[448,745]],0xeef0f0,15);
carro([[497,719],[520,720],[520,740],[490,738]],0x26313f,14.95);carro([[526,720],[556,721],[575,741],[526,740]],0x26313f,14.95);carro([[474,752],[622,764],[620,776],[480,764]],0xc9ccd0,14.94);
[[496,768],[578,778]].forEach(([x,y])=>{ball(x,y,14.8,14,14,.18,0x17191d);ball(x,y,14.6,6,6,.06,0xb9bec6)});ball(617,760,14.8,5,6,.05,0xffe9a0);
/* hélicoptère rouge */
const R_=0xd21f26,rouge={emissive:0x3a0508};ball(1048,750,15,53,48,.85,R_,rouge);ball(1018,752,14.5,26,34,.45,0x1c2c44);ball(1090,735,15.1,45,40,.7,R_,rouge);
poly([[1070,712],[1140,689],[1222,697],[1224,712],[1160,718],[1105,765]],15,0xc81c24);poly([[1222,694],[1238,694],[1242,732],[1222,732]],14.9,0xd8252c);
L(1223,672,14.8,1225,742,14.8,.025,0xe8e8e8);ball(1096,688,15,24,15,.35,0x8a1a1e);ball(1103,688,14.6,10,10,.1,NOIR);
L(1068,652,15,1068,712,15,.07,0x2a2d33);L(750,686,16,1068,656,15,.035,0x33363d);L(1068,656,15,1245,681,13.5,.035,0x33363d);L(1068,656,15,965,640,18,.035,0x33363d);
[[1012,683],[1040,682],[1095,670]].forEach(([x,y])=>L(x,y,14.9,1068,672,15,.035,0x33363d));
L(1010,780,14.6,998,817,14.6,.045,0x8a1a1e);L(1110,765,14.6,1155,815,14.6,.05,R_);L(1060,790,14.6,1138,806,14.6,.04,R_);[[998,819],[1050,808],[1156,818]].forEach(([x,y])=>ball(x,y,14.5,10,12,.12,0x14161a));
txt('SAPEURS · SÉCURITÉ CIVILE',1080,735,14.3,115,15,'#fff',null,78).rotation.z=.42;L(1000,742,14.3,1070,748,14.3,.018,BLANC);ball(1046,762,14.2,11,11,.03,0x1f4fa8);ball(1046,762,14.15,6,6,.03,0xf4f4f4);
const an=put(new T.Mesh(new T.TorusGeometry(34*14.4/F,.035,8,30),mat(0xe8b81c)));an.position.copy(P(1158,745,14.4));an.scale.x=.4;
rect(985,818,1215,832,14.5,NOIR);[1000,1060,1120,1180].forEach(x=>L(x,822,14,x+20,880,14,.07,NOIR));
/* bloc blanc, cloisons et balcon rond à droite */
rect(1247,645,1330,893,12,0xf3f4f4);rect(1330,634,1405,905,11.9,0xe2e5e8);rect(1420,715,1480,800,14,0xf2f3f3);rect(1482,714,1550,800,14,0xe6e8ea);rect(1552,655,1640,780,13,0x2aa6d8);
ball(1418,722,13,10,14,.15,0x2a2420);rect(1406,736,1428,815,13,0x23272f);
rect(1205,878,1640,905,12,0x3a8fd0,null,true);
const balc=(y,h,c,o)=>{const a=P(1200,y,11.6),b=P(1400,y+38,10.4),e=P(1640,y+38,10.6),g=new T.BufferGeometry(),pts=[a,P(1270,y+30,10.7),b,e],v=[];for(let i=0;i<3;i++){const p=pts[i],q=pts[i+1],p2=p.clone(),q2=q.clone();p2.y-=h;q2.y-=h;v.push(p,p2,q,q,p2,q2)}g.setFromPoints(v);g.computeVertexNormals();put(new T.Mesh(g,mat(c,o)));for(let i=0;i<3;i++)bar(pts[i],pts[i+1],.05,0xc3c8cf)};
balc(778,.9,0xcfe8f0,{transparent:true,opacity:.2,depthWrite:false});balc(868,.85,0x2a2f38);[1210,1274,1344,1424,1505,1590].forEach((x,i)=>L(x,i?808:782,i?10.7:11.5,x,i?912:885,i?10.7:11.5,.032,0x9aa0a8));
/* charpente sombre sous le plateau */
poly([[-100,895],[60,895],[200,1010],[-100,1150]],14.5,0x14171d);[[40,895,110,1060],[110,895,40,1040],[150,900,235,1000],[950,895,1070,1100],[1060,905,985,1130]].forEach(([a,b,c,d])=>L(a,b,13.5,c,d,13.5,.14,0x1a1d24));
[[0,1060,370,905],[0,1130,250,1010],[935,880,1600,1100],[940,900,1600,1135],[960,840,1215,905]].forEach(([a,b,c,d])=>L(a,b,13,c,d,13,.09,0x11141a));
/* hall en contrebas */
const dalle=(a,c,o)=>{const v=a.map(([x,y])=>sol(x,y)),t=[];for(let i=1;i<v.length-1;i++)t.push(v[0],v[i],v[i+1]);const g=new T.BufferGeometry().setFromPoints(t);return put(new T.Mesh(g,flat(c,o)))};
dalle([[-300,1300],[430,885],[820,885],[1500,1300]],0x8d8a85);
for(let y=900;y<1220;y+=(y-680)*.16){dalle([[200,y],[900,y],[900,y+2.5],[200,y+2.5]],0x6a6863)}
[[250,1210,385,955],[305,1210,415,965],[785,1210,700,975],[820,1200,722,962]].forEach(([a,b,c,d],i)=>dalle([[a,b],[a+11,b],[c+5,d],[c,d]],i%2?0x33353a:0xc8a630));
[[468,66],[636,76]].forEach(([x,w])=>{bar(P(x,860,27),sol(x,985),w*13/F,0x3c414b);txt(x<500?'Cité des enfants →':'← Cité des enfants',x,933,25,44,15,'#222','#fff',110)});
[[232,1142],[262,1105],[795,1088],[818,1118]].forEach(([x,y])=>{const q=sol(x,y);bar(q,q.clone().setY(q.y+3.4),.17,0x171a21)});
[[208,900,262,995],[254,900,295,1036]].forEach(([a,b,c,d],i)=>{rect(a,b,c,d,17-i,i?0xeceeef:0x6a5240)});
[[785,895,805,1020],[803,895,835,978]].forEach(([a,b,c,d],i)=>rect(a,b,c,d,18-i*2,i?0x7a5234:0xeef0f0));
poly([[835,895,20],[882,895,14],[882,1135,14],[835,1055,20]],16,0x4a4f59);rect(884,893,984,1125,12.5,0xf0f1f1);rect(1070,962,1285,1240,10.5,0xeef0f2);rect(1305,1070,1620,1240,9.5,0xf2f3f4);
txt('ATTRACTION\nune série photographique',1400,1125,9.3,170,90,'#17191d',null,130);rect(873,1108,930,1170,12,0xe4e6e8);ball(902,1118,12,30,12,.35,0xc9ced4);txt('sortie →',945,1150,11.8,42,30,'#fff','#17a04a',260);
[[315,1045,.8],[380,1055,1],[333,935,.7],[672,992,.9]].forEach(([x,y,k],i)=>{const q=sol(x,y+22),h=1.35*k+.2,c=[0x24405e,0x9a2b2b,0x2a2d33,0x30343c][i];bar(q.clone().setY(q.y+h*.45),q.clone().setY(q.y+h*.82),.17,c);bar(q,q.clone().setY(q.y+h*.45),.09,0x20242c);const t=put(new T.Mesh(new T.SphereGeometry(.14,12,10),mat(0xd8a682)));t.position.copy(q).y+=h})};
return(rd,R_)=>{if(!S_)build();const w=innerWidth,h=innerHeight,as=w/h;
/* écran large : toute la hauteur utile de la photo ; écran étroit : toute sa largeur */
let vw=1600,vh=1600/as;if(vh<1100){vh=1100;vw=vh*as}const fh=vh,fw=vw;C_.aspect=fw/fh;C_.fov=2*Math.atan(fh/2/F)*180/Math.PI;C_.updateProjectionMatrix();C_.projectionMatrix.elements[9]=(680-600)/(fh/2);C_.projectionMatrixInverse.copy(C_.projectionMatrix).invert();rd(S_,C_)}})();
{const rd=R.render.bind(R),hud=on=>{if(!on){if(document.body.classList.contains('mvpano')){document.body.classList.remove('mvpano');document.querySelectorAll('.mvhid').forEach(e=>e.classList.remove('mvhid'))}return}document.body.classList.add('mvpano');for(let n=R.domElement;n&&n!==document.body;n=n.parentElement)for(const e of n.parentElement.children)if(e!==n&&e!==vb&&!/^(SCRIPT|STYLE)$/.test(e.tagName))e.classList.add('mvhid')},st=document.createElement('style');st.textContent='.mvhid{visibility:hidden!important}.mvhid *{visibility:hidden!important}';document.head.append(st);
R.render=(sn,c)=>{if(c===cam&&sn===sc)hud(pano&&inside&&lvl===1);if(pano&&c===cam&&sn===sc){if(!inside||lvl!==1||Math.hypot(AV.jx,AV.jy)>.12||['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].some(k=>AV.key[k]))pano=false;else return panoVue(rd)}rd(sn,c)}}
const vb=document.body.appendChild(document.createElement('button'));vb.className='mvact';vb.style.cssText=bt.style.cssText+';display:none;top:72px;bottom:auto';vb.onclick=()=>{pano=!pano};
const lb=[0,1,2,3].map(i=>{const b=document.body.appendChild(document.createElement('button'));b.className='mvact';b.style.cssText=bt.style.cssText;b.style.bottom=(265+i*48)+'px';b.onclick=()=>{lvl=+b.dataset.l;ramp=false;if(b.lift){const[a,c]=lvl?b.lift.o:b.lift.h;AV.x=ox=AV.cx+400+a;AV.z=oz=AV.fz+20+c+2.2}toast(lvl?'Ascenseur : niveau '+lvl:'Ascenseur : hall')};return b});
const u9=AVupdate;AVupdate=function(dt,t){staffView(dt,t);if(!inside&&AV.bb)AV.bb[1]=Math.max(AV.bb[1],AV.cx+56);u9(dt,t);if(AV.m!==2||AVH.map.style.display==='none'){cap.style.display='none';lb.forEach(b=>b.style.display='none');bt.style.display='none';return}
if(!W||W.parent!==AVW)build();
if(inside&&AV.x<AV.cx+300)leave();
act=null;
if(inside){const X=AV.cx+400,Z=AV.fz+20;let x=AV.x-X,z=AV.z-Z;const px=ox-X,pz=oz-Z,band=Math.abs(z-9)<1.7;
if(lvl===2){if(!(x<=-10||(z>=8&&z<=28)||(x>=8&&z<=28))){x=px;z=pz}x=Math.max(-23,Math.min(25.8,x));z=Math.max(-15,Math.min(39,z))}
else if(lvl<0){x=Math.max(-23,Math.min(25.8,x));z=Math.max(-15,Math.min(39,z))}
else if(lvl===1&&!ramp&&x>-8&&x<11&&z>11.5&&z<23){x=px;z=pz}
if(!ramp&&(lvl===0||lvl===1)){
const ax=Math.abs(x),ap=Math.abs(px);
if(lvl===0){
if(Math.abs(z-7.9)<1&&ax>8&&ax<10&&ap<=8.01){ramp=true;lane=7.9;toast('Vigile : billet vérifié, bonne montée !')}
else{if(z>6.6&&z<11.8&&ax>8&&ax<11.5){x=px;z=pz}const inC=v=>v>-.8&&v<3.6?[-.6,3.4]:v>13&&v<16.6?[13.2,16.4]:null;x=Math.max(pz<-15.5?-49.6:(px<-35.5?-51.4:(inC(z)?-36.5:-23.7)),Math.min(47.5,x));if(pz>-15.5){if(px<-36&&x>=-36&&!inC(pz))x=px;if(x<-23.7){if(x<-36&&px<-35.5){z=Math.max(-14.6,Math.min(32.6,z));[-4,4,12.6,22].forEach(w=>{if((pz-w)*(z-w)<=0&&!(x>-45.6&&x<-42.4))z=pz})}else{const c=inC(pz)||inC(z);if(c)z=Math.max(c[0],Math.min(c[1],z));else x=px}}}if(z<-13.6&&z>-15.5&&Math.abs(px+4.6)<2.1)x=Math.max(-6.4,Math.min(-2.8,x));z=Math.max(Math.abs(x+4.6)<4.7||pz<-15.5?-130:-15.5,Math.min(39.3,z))}}
else{
if(Math.abs(z-10.5)<1&&ax<18&&ax>15&&ap>=17.99){ramp=true;lane=10.5}
else{if(z>6.5&&z<12&&ax>8&&ax<18){x=px;z=pz}x=Math.max(-29,Math.min(29,x));z=Math.max(-21,Math.min(45,z))}}}
if(ramp){const s=Math.sign(x)||1,dir=lane<9?1:-1;let u=Math.abs(px)+dir*1.1*dt;z=lane;
if(dir>0&&u>=18){ramp=false;lvl=1;u=18.8;toast('Bienvenue dans Explora');AV.cy=s*Math.PI/2;AV.hd=-s*Math.PI/2}else if(dir<0&&u<=8){ramp=false;lvl=0;u=7.4;AV.cy=AV.hd=-s*Math.PI/2}x=s*u}
AV.x=X+x;AV.z=Z+z;
if(!ramp&&!ramp2){const keep=OBS;OBS=OB[lvl];{const sx=ox,sz=oz,vx=AV.x-sx,vz=AV.z-sz,n=Math.min(12,Math.ceil(Math.hypot(vx,vz)/.25));if(n>1){AV.x=sx;AV.z=sz;for(let i=0;i<n;i++){AV.x+=vx/n;AV.z+=vz/n;bloc()}}else bloc()}OBS=keep}
{const c=!lvl&&AV.x-X>27&&AV.z-Z>-15.5;if(c!==couloir){couloir=c;AV.cy=c?-Math.PI/2:0}}y=ramp2?H+H*(AV.x-X+7)/14:ramp?H*(Math.abs(AV.x-X)-8)/10:Math.max(0,lvl)*H;ox=AV.x;oz=AV.z;
AVT.g.position.x=AV.x;AVT.g.position.z=AV.z;AVT.g.position.y+=y;
const d=cam.position,S=AV.MS;d.x=Math.max((X-(z<-15.5?52:23))*S,Math.min((X+47)*S,d.x));d.y+=y*S;cam.lookAt(AV.x*S,(y+1.2)*S,AV.z*S);
{if(!atr)atr=atrium(T,AVT.g.parent,X,Z,H);atr.visible=lvl===1||(ramp&&y>H*.45);
const lx=AV.x-X,lz=AV.z-Z,fp=ramp||ramp2;
if(lvl===0&&!fp&&lz>-15.5&&lx<-36){const c=(v,a,b)=>Math.max(a,Math.min(b,v)),w=[-15,-4,2,16,22,33],k=Math.max(0,w.findIndex(q=>q>lz)-1);d.set((X+c(lx+Math.sin(AV.cy)*5,-51.5,-36.6))*S,4.8*S,(Z+c(lz+Math.cos(AV.cy)*5,w[k]+.4,w[k+1]-.4))*S);cam.lookAt(AV.x*S,1.2*S,AV.z*S)}else if(lvl===0&&!fp&&lz>6&&lz<12&&lx<-21){d.set((X+lx+5)*S,3*S,(Z+9)*S);cam.lookAt(AV.x*S,1.3*S,AV.z*S)}if(lvl===1&&!fp){const c=(v,a,b)=>Math.max(a,Math.min(b,v)),px=c(lx+Math.sin(AV.cy)*6,-29.8,29.8),pz=c(lz+Math.cos(AV.cy)*6,-22,46),h=Math.hypot(px-lx,pz-lz);d.set((X+px)*S,(y+2.8+(6-h)*.5+(AV.cp-.25)*4)*S,(Z+pz)*S);cam.lookAt(AV.x*S,(y+1.4)*S,AV.z*S)}
window.MVramp=!!fp;window.MVesc=null;if(fp){let vx=Math.sin(AV.hd),vz=Math.cos(AV.hd),vy=0;if(ramp){vx=(Math.sign(lx)||1)*(lane<9?1:-1);vz=0;vy=lane<9?1:-1}window.MVesc=[(AV.x-vx*3)*S,(y+(vy<0?4.9:2.8))*S,(AV.z-vz*3)*S,AV.x*S,(y+1)*S,AV.z*S]}}
drops.visible=false;
W.children.forEach(m=>m.visible=lvl<0?m===under[lvl]:m!==under['-1']&&m!==under['-2']);up.forEach(m=>m.visible=lvl>0||ramp);up1.forEach(m=>m.visible=lvl>0||ramp);up2.forEach(m=>m.visible=lvl===2||ramp2);if(tente)tente.visible=lvl===1||ramp;
steps2.forEach(n=>{const k=((n.i+n.dir*t*2.2)%28+28)%28;n.m.position.set(k/2-7,H+H*k/28+.02,n.m.position.z)});
people.forEach(n=>{const g=n.f.g;if(n.l>0)g.visible=lvl>0;if(n.esc){const c=(((t*1.1*n.d+n.k*2)%10)+10)%10;g.position.set(n.s*(8+c),H*c/10,n.d>0?7.9:10.5);g.rotation.y=n.s*n.d*Math.PI/2;fanim(n.f,0,0)}else{const a=t*.18+n.k,v=Math.cos(a);g.position.set(n.x+Math.sin(a)*n.r,n.l*H,n.z);g.rotation.y=v>0?Math.PI/2:-Math.PI/2;fanim(n.f,Math.abs(v)*2,t*4+n.k)}});
if(lvl===0&&Math.abs(z-38.3)<.5&&x>-14&&x<12){if(!sas){sas=1;toast('Vigile : votre sac, s’il vous plaît… Merci, bonne visite !')}}else sas=0;
const bench=lvl===0&&!ramp&&z<-6.8&&benches.find(b=>Math.abs(x-b)<2.2);
if(seat&&Math.hypot(AV.x-seat.x,AV.z-seat.z)>.15)seat=null;
if(seat){AVT.g.position.y-=.35;[AVT.lL,AVT.lR].forEach(l=>{l.rotation.x=-1.5;if(l.userData.k)l.userData.k.rotation.x=1.5})}
walk.forEach(n=>{if(n.step){n.step.position.lerpVectors(n.a,n.b,(((n.i/22+n.dir*t*.11)%1)+1)%1)}else{const u=n.x===0?0:Math.sin(t*.25+n.ph)*3;n.f.g.position.set(n.x+u,n.h,n.z);const c=Math.cos(t*.25+n.ph);n.f.g.rotation.y=c>0?Math.PI/2:-Math.PI/2;fanim(n.f,n.x===0?0:Math.abs(c)*2,t*4+n.ph)}});
const near=lvl===0&&!ramp&&(x/14)**2+((z-19)/7.5)**2<1;
agents.forEach(g=>{g.f.g.rotation.y=near?Math.atan2(x-g.x,z-19):0;fanim(g.f,0,0)});
if(near&&!greeted)toast('Agent d’accueil : bonjour ! Billetterie à droite, Explora par les escalators « Montée », boutique à gauche.');greeted=near;
if(bench!==false&&bench!==undefined){act=()=>{seat={x:AV.x,z:AV.z};AV.hd=0};bt.textContent=seat?'Marchez pour vous relever':'S’asseoir sur le banc'}
else if(lvl===0&&x>13&&x<16&&z>38.9)leave2(14.5);
else if(lvl===0&&x<-14.5&&x>-23.8&&z>38.6)leave2(-19);
else if(lvl===0&&x<-14.8&&x>-24&&z>17&&z<=33){act=boutique;bt.textContent='🛍️ Voir la boutique'}
else if(lvl===0&&x>=-14.5&&x<-7.8&&z>35){act=()=>leave2(-19);bt.textContent='Porte de sortie'}
else if(lvl===0&&x<-14.5&&z>33){act=()=>leave2(-19);bt.textContent='Sortir sur le parvis'}
else if(lvl===0&&Math.hypot(x-36,z+14)<3){act=()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent==='Entrer dans la bibliothèque');b&&b.click()};bt.textContent='Entrer dans la bibliothèque'}}
else if(Math.abs(AV.x-AV.cx)<10&&AV.z-AV.fz<9&&AV.z-AV.fz>-1){act=enter_;bt.textContent='Entrer par les portes de la Cité'}
else if(Math.hypot(AV.x-AV.cx-14.5,AV.z-AV.fz-1.5)<4){act=scanBadge;bt.textContent='🪪 Scanner mon badge (personnel)'}
else if(mvFace(48)||mvFace(19)){act=scanCarte;bt.textContent='💳 Scanner ma carte adhérent'}
bt.style.display=act?'block':'none';
const lx=AV.x-AV.cx-400,lz=AV.z-AV.fz-20,lift=inside&&!ramp&&LIFTS.find(q=>{const[a,b]=lvl?q.o:q.h;return q.l.includes(lvl)&&Math.hypot(lx-a,lz-b)<2.9});
if(inside&&rooms[lvl])rooms[lvl].forEach(r=>r.mat.opacity=Math.abs(lx-r.x)<r.w/2&&Math.abs(lz-r.z)<r.d/2?.18:1);
{const ok=inside&&lvl===1;vb.style.display=ok?'block':'none';const t_=pano?'↩ Revenir à mon avatar':'👁 Vue panoramique';if(vb.textContent!==t_)vb.textContent=t_}
(lift?lift.l:[0,1,2]).filter(l=>l!==lvl).forEach((l,i)=>{lb[i].dataset.l=l;lb[i].lift=lift;lb[i].textContent='🛗 '+(l?'Niveau '+l:'Hall');lb[i].style.display=lift?'block':'none'});
const zx=AV.x-AV.cx-400,zz=AV.z-AV.fz-20,here=inside&&lvl!==0&&ZN[lvl].find(([a,b,w,d])=>Math.abs(zx-a)<w/2&&Math.abs(zz-b)<d/2);cap.style.display=inside&&lvl!==0?'block':'none';if(inside&&lvl!==0){const tx='Niveau '+lvl+(here?' · '+here[4]+'\n'+here[5]:'\nAscenseurs : changez de niveau');if(cap.textContent!==tx)cap.textContent=tx}};
const leave2=a=>{leave();AV.x=AV.cx+a;AV.z=AV.fz+10;AV.cy=0;AV.hd=0};
/* v5 : roue, visite, repères, Géode */
{const X=AV.cx+400,Z=AV.fz+20,el=(t,css,p=document.body,x='')=>{const e=document.createElement(t);e.style.cssText=css;e.textContent=x;p.appendChild(e);return e};
const bs='margin:4px;padding:9px 14px;border-radius:20px;border:1px solid #62d9ff;background:#14345c;color:#fff;font:600 14px sans-serif';
const card=el('div','position:fixed;left:50%;bottom:12px;transform:translateX(-50%);width:min(430px,94vw);max-height:48vh;overflow:auto;z-index:29;background:#fff;color:#111;border-radius:16px;padding:14px;font:15px/1.45 sans-serif;display:none;white-space:pre-line;box-shadow:0 8px 30px #0008');
let guide=null,robot=null,holo=null,hi=0,htx=null;
const talk=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';speechSynthesis.speak(u)}catch(_){}};
card.classList.add('mvdlg');const show=(t,list)=>{card.textContent=t;card.classList.toggle('mvpic',t==='Comment voulez-vous visiter ?');card.style.display='block';el('div','',card);list.forEach(([n,f])=>{el('button',bs,card,n).onclick=f})};
const INF={'Expos actuelles':'• L’autochrome, jusqu’en octobre 2027 (15 ans et +)\n• Magie, jusqu’au 18 juillet 2027 (9 ans et +)\n• Esprit critique, jusqu’au 29 août 2027 (10 ans et +)\n• Frontière, jusqu’au 7 novembre 2027 (12 ans et +)',
'Les espaces':'Accueil au centre. Boutique à gauche, billetterie à droite. Explora à l’étage par les escalators. Bibliothèque et auditorium dans l’aile droite. La Géode au fond, par la passerelle.',
'Acheter son billet':'1. En ligne sur cite-sciences.fr, ou à la billetterie à droite du hall.\n2. Choisissez l’exposition, la date et le tarif.\n3. Présentez le billet au contrôle avant de monter.\nVérifiez les tarifs sur le site.'};
const FAQ=[[/billet|tarif|prix|pay/i,'Acheter son billet'],[/expo|magie|voir/i,'Expos actuelles'],[/o[uù]|espace|toilet|biblio|g[ée]ode|boutique|ascens/i,'Les espaces']];
const stop=()=>{[guide,robot].forEach(o=>o&&o.removeFromParent());guide=robot=holo=null;card.style.display='none';try{speechSynthesis.cancel()}catch(_){}};
const say_=t=>{show(t,menu);talk(t)};
const ask_=()=>{show('Quelle est votre question ?',[['Retour',()=>say_('Que voulez-vous savoir ?')]]);const i=el('input','width:100%;font:16px sans-serif;padding:8px;user-select:text;-webkit-user-select:text',card);i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok()};const ok=()=>{const f=FAQ.find(([r])=>r.test(i.value));say_(f?INF[f[1]]:'Je n’ai pas la réponse. Demandez à l’accueil, au centre du hall.')};el('button',bs,card,'Envoyer').onclick=ok;i.focus()};
const menu=[...Object.keys(INF).map(k=>[k,()=>say_(INF[k])]),['Poser une question',ask_],['Terminer',stop]];
const label=(t,w,h,bg,fg,size)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:sign(t,bg,fg,256,Math.round(256*h/w),size),side:T.FrontSide}));
const startG=()=>{const f=figure({skin:0xc68a62,suit:0xd0161c,pants:0x222831,hair:0x2a1c12,kind:0});guide=f.g;const a=label('Cité\ndes sciences',.34,.22,'#d0161c','#fff',38),b=label('i',.34,.34,'#d0161c','#fff',200);a.position.set(0,1.12,.23);b.position.set(0,1.1,-.23);b.rotation.y=Math.PI;guide.add(a,b)};
const startR=()=>{robot=new T.Group();window.MVbot(true);return;const m=c=>new T.MeshStandardMaterial({color:c,metalness:.6,roughness:.35});[[new T.CylinderGeometry(.25,.32,.7,20),0xdfe6ee,.65],[new T.SphereGeometry(.26,20,16),0xffffff,1.25],[new T.BoxGeometry(.3,.09,.08),0x38d8ff,1.27]].forEach(([g,c,y],i)=>{const q=new T.Mesh(g,m(c));q.position.set(0,y,i===2?.23:0);robot.add(q)});holo=new T.Group();holo.position.set(.9,1.9,0);robot.add(holo);hi=-1;htx=0};
const mvTalk=(m='Bonjour et bienvenue ! Qu’est-ce qui vous ferait plaisir aujourd’hui ?')=>show(m,[['Voir une expo',()=>mvTalk('Bonne idée ! L’expo Magie plaît dès 9 ans. Plutôt curieux ou rêveur ?')],['Avec des enfants',()=>mvTalk('La Cité des enfants est à gauche dans le hall. Quel âge ont-ils ?')],['Une petite pause',()=>mvTalk('Le café et la boutique sont près de l’entrée. Envie d’un moment au calme ?')],['Autre chose',()=>mvTalk('Dites-moi : sciences, espace ou océan ?')]]);const HOLO=['L’autochrome\n📷 🧑‍🎨','Magie\n🎩 ✨ 🧙','Esprit critique\n🗣️ ❓','Frontière\n🧑‍🤝‍🧑 🌍'];
const parle=()=>{card.style.display='none';try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Bonjour, je suis votre compagnon. Dites-moi, que cherchez-vous ? Une exposition, la bibliothèque, ou une activité avec des enfants ?');u.lang='fr-FR';speechSynthesis.speak(u)}catch(_){}};const begin=robo=>{stop();window.MVbot&&window.MVbot(false);enter();setTimeout(()=>{stopTour();robo?startR():startG();holo=null;AVW.add(guide||robot);robo?parle():mvTalk();0&&say_(robo?'Bonjour, je suis votre compagnon robot. Je projette les expositions en hologramme. Que voulez-vous savoir ?':'Bonjour, je suis votre agent d’information. Restons ici : que voulez-vous savoir ?')},600)};
const bub=el('button','position:fixed;z-index:13;'+bs+';background:#fff;color:#111;border-radius:20px 20px 20px 4px',document.body,'💬 Je découvre le métavers');const ami=el('button',bub.style.cssText,document.body,'👥 Je rejoins mes amis');ami.onclick=()=>window.MVwait(()=>enter(),()=>window.MVpanel());
let picked=false;const visitAsk=()=>show('Comment voulez-vous visiter ?',[['Avec un guide',()=>{picked=true;window.MVwait(()=>begin(false))}],['Avec la navette volante',()=>{picked=true;window.MVwait(()=>begin(true))}],['Sans guide',()=>{picked=true;window.MVwait(()=>{stop();enter();stopTour()})}],['Avec mes amis',()=>{picked=true;window.MVwait(()=>enter(),()=>window.MVpanel())}]]);bub.onclick=()=>robot?parle():window.MVwait(visitAsk);window.MVvisit=()=>bub.onclick();
/* réglages dans la roue */
el('style','',document.head,'button[data-h]{display:none!important}');
let marks=true;const tidy=()=>{const set=document.getElementById('set');if(!set)return;set.style.maxHeight='70vh';set.style.overflow='auto';
document.querySelectorAll('button').forEach(b=>{if(b.closest('#set'))return;const t=b.textContent.trim(),m=t.match(/^(Vue|Jour|Micro|Accessibilité)/);if(m||/^(Me promener|Visite guidée)$/.test(t))b.setAttribute('data-h','');if(m&&!set.querySelector('[data-p="'+m[1]+'"]')){const c=el('button',bs,set,t);c.dataset.p=m[1];c.onclick=e=>{e.stopPropagation();b.click();setTimeout(()=>c.textContent=b.textContent,300)}}});
if(!set.querySelector('.rep'))el('button',bs,set,'Repères : oui').onclick=e=>{marks=!marks;e.target.textContent='Repères : '+(marks?'oui':'non')},set.lastChild.className='rep'};
setInterval(()=>{tidy();const r=AVH.btn.getBoundingClientRect();bub.style.display=(robot?AV.m===2:!guide&&!picked&&!AV.in&&AV.m===0)?'block':'none';ami.style.display='none';bub.textContent=robot?'🤖 Compagnon':'▶ Rentrez dans le métavers';bub.style.left=ami.style.left=(innerWidth>900?innerWidth/2-125:8)+'px';bub.style.top='60px';ami.style.top='112px'},500);
/* repères fléchés */
const PTS=[['Accueil',0,3,19],['Boutique',-17,3,26],['Billetterie',23,3.5,25],['Escalator vers Explora',8,3,8],['Ascenseur −1 / −2',-10.7,2,-4.8],['Ascenseur −1 / −2',1.1,2,-4.8],['Vue sur La Géode',-4.6,1.2,-12]].map(([t,x,y,z])=>{const d=el('div','position:fixed;z-index:5;pointer-events:none;display:none;transform:translate(-50%,-100%);text-align:center;font:600 13px sans-serif');el('div','background:#fff;color:#111;border:1px solid #111;border-radius:8px;padding:4px 9px;white-space:nowrap',d,t);el('div','width:2px;height:22px;background:#111;margin:auto',d);el('div','border:6px solid transparent;border-top-color:#111;width:0;margin:auto',d);return{d,x,y,z}}),v=new T.Vector3();
/* Géode, parc et passerelle vus par les portes vitrées */
let vie=null,done=false;const scenery=()=>{done=true;const O=-4.6,add=(g,c,x,y,z,o)=>{const q=new T.Mesh(g,new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o)));q.position.set(x,y,z);W.add(q);return q},bx=(w,h,d,c,x,y,z,o)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,o),
tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)},
ciel=g=>{const d=g.createLinearGradient(0,0,0,256);d.addColorStop(0,'#1f5fae');d.addColorStop(1,'#cfe6f7');g.fillStyle=d;g.fillRect(0,0,512,256);g.fillStyle='#ffffffcc';for(let i=0;i<70;i++){g.beginPath();g.ellipse((i*137)%512,30+(i*53)%110,14+i%5*6,6+i%3*3,0,0,7);g.fill()}},
glass={transparent:true,opacity:.3,metalness:.4,roughness:.05,depthWrite:false},eau={metalness:.85,roughness:.08},beton=0x8798ad,clair=0xd6e0ed,acier=0x53677f,rouge=0xc54852;
{const O=-4.6,beige=0xb9b4a8,dalle=0xa4a7ab,
ciel2=tex(1024,512,g=>{const d=g.createLinearGradient(0,0,0,512);d.addColorStop(0,'#1c5aa8');d.addColorStop(1,'#cfe4f4');g.fillStyle=d;g.fillRect(0,0,1024,512);g.fillStyle='#ffffffb0';for(let i=0;i<260;i++){g.beginPath();g.ellipse((i*137)%1024,90+(i*53)%260+(i%7)*6,16+i%6*8,8+i%4*4,0,0,7);g.fill()}});
const fond=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshBasicMaterial({map:ciel2,fog:false}));fond.position.set(O,45,-160);W.add(fond);
const b=(w,h,d,c,x,y,z,o)=>bx(w,h,d,c,O+x,y,z,o),verre=(w,h,d,x,y,z)=>{b(w,h,d,0xbfe0ee,x,y,z,glass);b(w+.05,.08,d+.05,0x7f8b96,x,y+h/2,z)},
/* dalle : bords x0..x1, z0..z1, hauteur y */
sol=(x0,x1,z0,z1,y=0)=>{const t=tex(256,256,g=>{g.fillStyle='#6f7276';g.fillRect(0,0,256,256);[0,128].forEach(a=>[0,128].forEach(d=>{g.fillStyle=(a+d)%256?'#a6a9ad':'#9b9ea2';g.fillRect(a+3,d+3,122,122)}))});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set((x1-x0)/2,(z1-z0)/2);const q=new T.Mesh(new T.BoxGeometry(x1-x0,.3,z1-z0),new T.MeshBasicMaterial({map:t,toneMapped:false}));q.position.set(O+(x0+x1)/2,y-.15,(z0+z1)/2);W.add(q)};
sol(-65,65,-143,-13,-5.6);
/* niveau haut : parvis, passerelle, terrasse, allées latérales, parc */
sol(-22,22,-34,-14);sol(-3.5,3.5,-64,-34);sol(-22,22,-68,-64);[-1,1].forEach(k=>sol(k*20-2,k*20+2,-64,-34));
[[-46,-22,-68,-14],[22,46,-68,-14],[-46,46,-131,-68]].forEach(([a,c,d,e])=>sol(a,c,d,e,-.02));
sol(-20,-15,-130,-68,.02);sol(15,20,-130,-68,.02);sol(-45,45,-110,-105,.03);sol(-45,-20,-84,-80,.03);sol(20,45,-84,-80,.03);
/* passerelle centrale (niveau 0), bassins et quais (niveau −2), escaliers latéraux */
[-12.75,12.75].forEach(x=>{b(18.5,1.1,.1,0xbfe0ee,x,.55,-34,glass);b(18.5,.1,.16,0x7f8b96,x,1.14,-34)});b(44,.12,.9,0xa4a7ab,0,-.05,-33.8);
[-1,1].forEach(k=>{const m=(a,c)=>k>0?[a,c]:[-c,-a];

0;b(14,4.1,.4,beige,k*11,-2.25,-33.8);
/* quai devant l'entrée */
sol(...m(0,18),-64,-50,-4,0xc9c6be);
sol(...m(0,18),-50,-34,-5.2);
/* escalier : haut côté allée, bas vers la passerelle */
verre(.1,1.1,34,k*18,.55,-51);
/* mur et entrée vitrée sous la terrasse */
b(14,3.7,.3,beige,k*11,-2.15,-64.7);b(9,3,.1,0x1d3448,k*9,-2.5,-64.5,{metalness:.7,roughness:.2});for(let x=4.5;x<=13.5;x+=1.5)b(.12,3,.2,0xd9dde3,k*x,-2.5,-64.35);
b(3.5,.4,44,dalle,k*25,3.2,-44);verre(.1,.9,44,k*23.3,3.85,-44);for(let z=-24;z>=-64;z-=8)b(.45,3.2,.45,beige,k*25,1.6,z);
b(6,11,6,0xaaa69c,k*31,5.5,-30);b(6.4,.3,6.4,dalle,k*31,11.1,-30);
for(let i=0;i<22;i++){const x=k*(24+(i*7)%22),z=-72-i*2.7;b(.5,3,.5,0x6b5040,x,1.5,z);add(new T.IcosahedronGeometry(2.2+i%3*.5,1),[0x4f8a3c,0x3f7a35,0x659a45][i%3],O+x,4.2,z)}});
/* côté Géode : bordures et pelouses fleuries */
{let n=23;const h=()=>(n=(n*16807)%2147483647)/2147483647,D=new T.Object3D(),tete=new T.IcosahedronGeometry(.16,0),cols=[0xe8485f,0xf5c531,0xffffff,0x9a63c9,0xf28ab2].map(c=>new T.MeshBasicMaterial({color:c}));
[-1,1].forEach(k=>[[13,17,-32,-16,60],[23,36,-132,-70,500]].forEach(([x0,x1,z0,z1,nb])=>{b(x1-x0,.04,z1-z0,0x5f9140,k*(x0+x1)/2,.05,(z0+z1)/2);cols.forEach(m=>{const I=new T.InstancedMesh(tete,m,nb/5);for(let i=0;i<nb/5;i++){D.position.set(O+k*(x0+h()*(x1-x0)),.35,z0+h()*(z1-z0));D.updateMatrix();I.setMatrixAt(i,D.matrix)}W.add(I)})}))}
/* palissade vitrée face à la Géode */
verre(36,1.1,.08,0,.6,-33.6);b(36,.09,.16,0xd9dde3,0,1.18,-33.6);for(let x=-18;x<=18;x+=2)b(.09,1.2,.12,0x8b929c,x,.6,-33.6);
/* façade de la Cité, côté extérieur de la porte */
b(76,17,.1,0x6f9fc4,0,13.5,-14.3,{metalness:.5,roughness:.2});[-24,24].forEach(x=>b(30,4,.1,0xb8b4aa,x,2,-14.3));
for(let x=-38;x<=38;x+=4)b(.25,17,.1,0xe6eaee,x,13.5,-14.4);for(let y=7;y<=22;y+=3)b(76,.2,.1,0xe6eaee,0,y,-14.4);
[-36,-18,18,36].forEach(x=>b(3,23,.6,0x8f8c86,x,11.5,-14.7));b(78,1.6,.6,0x2f5fae,0,22.6,-14.7);
/* à gauche : grand bâtiment rouge et sous-marin Argonaute */
b(12,11,10,0xc22a2a,-37,5.5,-58);b(13,.5,11,0xd84040,-37,11.2,-58);for(let y=2;y<10;y+=3)for(let z=-61;z<=-55;z+=3)b(.2,1.6,1.6,0xf1ece0,-30.9,y,z);
add(new T.CylinderGeometry(1.6,1.6,13,20),0x30343b,O-31,2,-42,{metalness:.5}).rotation.x=Math.PI/2;[-48.5,-35.5].forEach(z=>add(new T.SphereGeometry(1.6,20,12),0x30343b,O-31,2,z,{metalness:.5}).scale.z=1.7);b(1.2,2,3,0x30343b,-31,4.2,-43);b(.15,1.8,.15,0x777777,-31,5.8,-43);[-46,-38].forEach(z=>b(2,1,1,beige,-31,.5,z));
[0,1,2].forEach(i=>add(new T.CylinderGeometry(.9,.9,3,16),0xf2c400,O+28+i*2.2,1.5,-58));
/* la Géode : bassin, sphère miroir qui reflète réellement la Cité */
const rond=(r,c,y)=>add(new T.CylinderGeometry(r,r,.1,64),c,O,y,-80,{metalness:.7,roughness:.1});rond(12.6,beige,0);rond(11.8,0x93969a,.08);
const rt=new T.WebGLCubeRenderTarget(512),cc=new T.CubeCamera(1,20000,rt),boule=new T.Mesh(new T.SphereGeometry(10,96,64),new T.MeshBasicMaterial({envMap:rt.texture,color:0xdde4ec,toneMapped:false}));boule.position.set(O,11.5,-86);
{const e=tex(2048,1024,k=>{const R=(c,x,y,w,h)=>{k.fillStyle=c;k.fillRect(x,y,w,h)},G=(a,b,c,d)=>{const g=k.createLinearGradient(0,a,0,b);g.addColorStop(0,c);g.addColorStop(1,d);return g};
R(G(0,520,'#3d78b8','#dcebf5'),0,0,2048,520);R(G(520,1024,'#d8d9d6','#5d6975'),0,520,2048,504);
k.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<70;i++){const x=(i*331)%2048,y=60+(i*97)%330;k.beginPath();k.ellipse(x,y,30+i%5*16,10+i%3*7,0,0,7);k.fill()}
for(let x=0;x<2048;x+=46){k.fillStyle=x%92?'#4f8a32':'#3f7a35';k.beginPath();k.arc(x,505,30,0,7);k.fill()}
/* la Cité : verrières, piliers de béton, charpente bleue */
k.save();k.translate(0,525);k.scale(1,1.5);k.translate(0,-525);R('#a9a69e',1036,390,1000,135);R('#2d4357',1060,415,952,105);for(let x=1060;x<2012;x+=28)R('#9fb6c6',x,415,4,105);for(let y=445;y<520;y+=28)R('#9fb6c6',1060,y,952,3);
for(let x=1040;x<=2010;x+=194)R('#bcb8ae',x,376,34,149);R('#1f55b0',1030,352,1012,9);R('#1f55b0',1030,388,1012,11);k.strokeStyle='#1f55b0';k.lineWidth=7;k.beginPath();for(let x=1030;x<2040;x+=40){k.moveTo(x,390);k.lineTo(x+20,357);k.lineTo(x+40,390)}k.stroke();
k.restore();R(G(540,760,'#8fb3cc','#3f6f95'),1100,545,340,110);R(G(540,760,'#8fb3cc','#3f6f95'),1632,545,340,110);k.fillStyle='#f1efe8';k.beginPath();k.moveTo(1505,525);k.lineTo(1567,525);k.lineTo(1640,900);k.lineTo(1432,900);k.fill()});
e.mapping=T.EquirectangularReflectionMapping;boule.material.envMap=e;boule.material.color.set(0xe8ebef);boule.material.needsUpdate=true}boule.scale.setScalar(1.8);W.add(boule);
const joints=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(10.02,4)),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.12}));joints.position.copy(boule.position);joints.scale.setScalar(1.8);W.add(joints);
let last=0;window.MVreflet=()=>{return;if(Date.now()-last<4000)return;last=Date.now();let sc=W;while(sc.parent)sc=sc.parent;boule.getWorldPosition(cc.position);cc.updateMatrixWorld();boule.visible=joints.visible=false;cc.update(R,sc);boule.visible=joints.visible=true};
b(8,3.7,.3,0x081a30,0,-2.15,-64.7);const pan=(t,y,z)=>{const q=new T.Mesh(new T.PlaneGeometry(8,1),new T.MeshBasicMaterial({map:tex(512,64,g=>{g.fillStyle='#10213f';g.fillRect(0,0,512,64);g.fillStyle='#fff';g.font='700 34px system-ui';g.textAlign='center';g.fillText(t,256,44)}),toneMapped:false}));q.position.set(O,y,z);W.add(q)};pan('Entrée de La Géode · Niveau −2',-.7,-64);pan('La Géode',3.4,-34);[-1,1].forEach(k=>{const q=new T.Mesh(new T.PlaneGeometry(5,.9),new T.MeshBasicMaterial({map:tex(512,92,g=>{g.fillStyle='#d40022';g.fillRect(0,0,512,92);g.fillStyle='#fff';g.font='700 40px system-ui';g.textAlign='center';g.fillText('Escaliers Niveau −2 ↓',256,60)}),toneMapped:false}));q.position.set(O+k*20,2.6,-50);W.add(q)});
txt:{const q=new T.Mesh(new T.PlaneGeometry(6,.9),new T.MeshBasicMaterial({map:tex(512,76,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,76);g.fillStyle='#10213f';g.font='700 44px system-ui';g.textAlign='center';g.fillText('Parvis sud',256,54)})}));q.position.set(O,3.5,-14.6);q.rotation.y=Math.PI;W.add(q)}
}
/* promeneurs qui parlent de la Cité et de la Géode */
const DIRE=['La Géode brille comme un miroir !','On descend voir la séance ?','La Cité des sciences est juste derrière nous.','Sa surface en inox reflète le ciel.','Après la Géode, on visite Explora ?','L’entrée est en bas des escaliers.'];
const bulle=t=>{const q=new T.Sprite(new T.SpriteMaterial({map:tex(640,80,g=>{g.fillStyle='#fff';g.roundRect(2,2,636,76,36);g.fill();g.fillStyle='#10213f';g.font='600 30px system-ui';g.textAlign='center';g.fillText(t,320,51,610)})}));q.scale.set(3.6,.45,1);W.add(q);return q};
const gens=[[-9,0,-24,5],[9,0,-24,5],[0,0,-49,12],[-17,0,-28,3],[-6,-4,-61,3],[6,-4,-61,3],[-6,0,-19,4],[5,0,-22,3],[-12,0,-29,3],[12,0,-29,3],[3,0,-32,2],[-4,0,-29,3],[18,0,-22,3],[-3,-4,-56,4],[4,-4,-53,3],[-8,-4,-52,2],[-17,0,-75,5],[17,0,-78,6]].filter(q=>q[2]>-34).map(([x,y,z,l],i)=>{const f=figure({skin:[0xe8bd98,0x8d5a3b,0xc68a62][i%3],suit:[0xd94a3a,0x2f6fb5,0xf0c24b,0x3d8c5a,0x8a4ab9,0xf1ece0][i%6],pants:0x25304a,hair:0x3a2616,kind:i%2});f.g.scale.setScalar(1);W.add(f.g);return{f,x:O+x,y,z,l,i,b:i>5||i%2?null:bulle(DIRE[i]),b2:i<6&&i%2?bulle(DIRE[i]):null}});
let dit=0;vie=t=>gens.forEach(p=>{const u=t*.3+p.i*1.7,alongX=p.y<0,d=Math.sin(u)*p.l,x=p.x+(alongX?d:0),z=p.z+(alongX?0:d),v=Math.cos(u);p.f.g.position.set(x,p.y,z);p.f.g.rotation.y=alongX?(v>0?Math.PI/2:-Math.PI/2):(v>0?0:Math.PI);fanim(p.f,Math.abs(v)*2,t*5+p.i);
const q=p.b||p.b2;if(!q)return;q.position.set(x,p.y+2.4,z);q.visible=Math.floor(t/4+p.i)%3===0;
if(q.visible&&Date.now()-dit>15000&&Math.hypot(AV.x-X-x,AV.z-Z-z)<3){dit=Date.now();try{if(!speechSynthesis.speaking){const m=new SpeechSynthesisUtterance(DIRE[p.i]);m.lang='fr-FR';speechSynthesis.speak(m)}}catch(_){}}});
[-9.4,-12.8].forEach(x=>{const q=(w,h,d,c,dx,y,o=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o}));m.position.set(x+dx,y,38.7);W.add(m)};[-1.2,0,1.2].forEach(d=>q(.16,3.4,.25,0x223049,d,1.7));q(2.56,.2,.25,0x223049,0,3.4);q(2.3,3.3,.05,0xbfe0ee,0,1.65,.45);q(1.8,.55,.12,0x1f8a4c,0,3.9);[-.25,.25].forEach(d=>q(.08,.7,.3,0xd9dde0,d,1.5))});
/* retour : façade de la Cité, poutres d'acier, serres vitrées et entrée (photo 2) */
{const expo=tex(1024,384,g=>{g.fillStyle='#efe6d6';g.fillRect(0,0,1024,384);g.fillStyle='#8d8f92';g.fillRect(0,310,1024,74);
[60,300,560,800].forEach((x,i)=>{g.fillStyle=['#c0453c','#d98b2b','#3d8c5a','#7a4a9a'][i];g.fillRect(x,70,130,120);g.fillStyle='#fff';g.fillRect(x+15,90,100,8);g.fillRect(x+15,110,70,8);g.fillStyle='#6b5a48';g.fillRect(x+150,250,60,60)});
g.fillStyle='#d9a12b';g.beginPath();g.arc(240,230,42,0,7);g.fill();g.fillStyle='#f4f4f4';g.fillRect(480,180,34,130);g.beginPath();g.moveTo(480,180);g.lineTo(497,135);g.lineTo(514,180);g.fill();
g.fillStyle='#fff4';for(let x=0;x<1024;x+=256){g.beginPath();g.moveTo(x+30,0);g.lineTo(x+80,0);g.lineTo(x+20,384);g.lineTo(x-30,384);g.fill()}
g.fillStyle='#3f4750';for(let x=0;x<=1024;x+=128)g.fillRect(x-4,0,8,384);[0,180,376].forEach(y=>g.fillRect(0,y,1024,8))});
[[-19.4,19],[9.4,18],[O+29.2,21.6]].forEach(([x,w])=>{const q=new T.Mesh(new T.PlaneGeometry(w,8),new T.MeshBasicMaterial({map:expo,toneMapped:false}));q.position.set(x,4,-14.5);q.rotation.y=Math.PI;W.add(q)})}bx(10,4,.3,0xc9bfa8,O,6,-14.35);
for(const y of[8.2,10.4])bx(48,.3,.4,acier,O,y,-15);for(let x=-24;x<=24;x+=2.4){bx(.2,2.2,.2,acier,O+x,9.3,-15);bx(.16,3,.16,acier,O+x+1.2,9.3,-15).rotation.z=(Math.round(x/2.4)%2?1:-1)*.83}
const grille=tex(256,256,g=>{g.fillStyle='rgba(170,215,230,.35)';g.fillRect(0,0,256,256);g.strokeStyle='#e8f0f4';g.lineWidth=3;for(let i=0;i<=256;i+=32){g.strokeRect(i,0,0,256);g.strokeRect(0,i,256,0)}});
[-13,13,23].forEach(k=>add(new T.BoxGeometry(8,8,2.8),0xffffff,O+k,4,-17.6,{map:grille,transparent:true,depthWrite:false,metalness:.5,roughness:.1}));
[-5.2,5.2].forEach(k=>bx(.25,3.6,.25,acier,O+k,1.8,-16.3));
const ens=new T.Mesh(new T.PlaneGeometry(9,1.2),new T.MeshBasicMaterial({map:tex(512,68,g=>{g.fillStyle='#d40022';g.fillRect(0,0,512,68);g.fillStyle='#fff';g.font='bold 30px system-ui';g.textAlign='center';g.fillText('Cité des sciences et de l’industrie',256,44)})}));ens.position.set(O,4.6,-14.6);ens.rotation.y=Math.PI;W.add(ens);
const pan=(t,w,x,y,z)=>{const q=new T.Mesh(new T.PlaneGeometry(w,1.3),new T.MeshBasicMaterial({map:tex(640,96,g=>{g.fillStyle='#10213f';g.fillRect(0,0,640,96);g.fillStyle='#fff';g.font='700 44px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t,320,50,620)})}));q.position.set(O+x,y,z);q.rotation.y=Math.PI;W.add(q)};
[40,24,8,-8,-24].forEach(x=>bx(2,13,1,0x8f8d88,O+x,6.5,-15));
for(const y of[11,13])bx(64,.3,.4,0x2f66b0,O+8,y,-15.6);for(let i=0;i<32;i++)bx(.2,2.7,.2,0x2f66b0,O-23+i*2,12,-15.6).rotation.z=i%2?.7:-.7;
[['Boom Boom',32],['Espace expo',16],['Entrée principale',0],['Espace expo',-16]].forEach(([t,x])=>pan(t,9,x,9.4,-19.3));
bx(16,11,6,0xb9bec4,O-33,5.5,-17.4);
[['Bureaux · niveau 0',1.8],['Expo · niveau 1',5.4],['Expo · niveau 2',9]].forEach(([t,y])=>{bx(15,2.2,.1,0x2b5578,O-33,y,-20.45);bx(16.4,.3,6.4,0xe4e0d4,O-33,y+1.7,-17.4);pan(t,8,-33,y,-20.6)})};
let asked=0;const u10=AVupdate;AVupdate=function(dt,t){u10(dt,t);const walk_=AV.m===2;
if(inside&&W&&!done)scenery();
if(inside&&!lvl&&vie){vie(t);(window.MVeau||[]).forEach(o=>o.visible=true);
{const C=X-4.6,p=window.MVst||{y:0,dx:0,z:0};let dx=AV.x-C,z=AV.z-Z,yy=0;if(z<-14.5){
const Q=[[0,22,-34,-14,()=>0],[0,3.3,-64,-33,()=>0]];
const h=(x,z)=>{let r=null;for(const[a0,a1,z0,z1,f]of Q){const a=Math.abs(x);if(Math.abs(x)<3.9&&z<-25.2&&z>-28.8)return null;if(z<-67&&Math.hypot(x,z+86)<14.5)return null;for(let i=0;i<22;i++)if(Math.hypot(a-24-(i*7)%22,z+72+i*2.7)<.9)return null;if(a>=a0&&a<=a1&&z>=z0&&z<=z1){const y=f(z,a);if(Math.abs(y-p.y)<.8&&(r===null||Math.abs(y-p.y)<Math.abs(r-p.y)))r=y}}return r};
let y=h(dx,z);if(y===null&&(y=h(dx,p.z))!==null)z=p.z;if(y===null&&(y=h(p.dx,z))!==null)dx=p.dx;if(y===null){dx=p.dx;z=p.z;y=p.y}
yy=y;AV.x=C+dx;AV.z=Z+z}
window.MVst={y:yy,dx,z};AVT.g.position.y=yy+(ramp?y:0);{const base=innerWidth<innerHeight?68:(AV.fov0||50),fv=z<-14.5?base-8:base;if(Math.abs(cam.fov-fv)>.1){cam.fov+=(fv-cam.fov)*.12;cam.updateProjectionMatrix()}}if(z<-14.5){const S=AV.MS;const a=new T.Vector3(AV.x*S,(yy+1.2)*S,AV.z*S);cam.position.y+=yy*S;cam.lookAt(a);if(window.MVreflet)window.MVreflet()}}}
if(inside&&!lvl&&Math.abs(AV.x-X)<7&&AV.z-Z<6)AV.cp+=(.07-AV.cp)*.05;
for(const p of PTS){let ok=marks&&walk_&&inside&&!lvl&&Math.hypot(AV.x-X-p.x,AV.z-Z-p.z)<17;if(ok){v.set((X+p.x)*AV.MS,p.y*AV.MS,(Z+p.z)*AV.MS).project(cam);ok=v.z<1&&Math.abs(v.x)<.9&&v.y<.95&&v.y>-.6}p.d.style.display=ok?'block':'none';if(ok){p.d.style.left=(v.x+1)/2*innerWidth+'px';p.d.style.top=(1-v.y)/2*innerHeight+'px'}}
if(inside&&!lvl&&AV.z-Z<-60&&Math.abs(AV.x-X+4.6)<15&&window.MVst&&window.MVst.y<-3.5&&Date.now()-asked>20000){asked=Date.now();show('Entrée de La Géode\nBienvenue devant la porte de la Géode.',[['Fermer',()=>card.style.display='none']])}
const g=guide||robot;if(g){const s=guide?1.6:1.3;g.position.set(AV.x-s,AVT.g.position.y,AV.z-.4);g.rotation.y=Math.atan2(AV.x-g.position.x,AV.z-g.position.z)*(card.style.display==='none'?1:.4);g.visible=walk_}
if(holo){const n=Math.floor(t/4)%4;if(n!==hi){hi=n;holo.clear();const q=label(HOLO[n],1.4,.9,'#0a4a6a','#bff4ff',30);q.material.transparent=true;q.material.opacity=.82;q.material.side=T.DoubleSide;const c=new T.Mesh(new T.ConeGeometry(.6,.9,24,1,true),new T.MeshBasicMaterial({color:0x38d8ff,transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false}));c.position.y=-.9;c.rotation.x=Math.PI;holo.add(q,c)}holo.rotation.y=-robot.rotation.y}};}
}
})();

/* parvis d'accueil : un seul pavage gris, sans variation de teinte */
/* palissades infranchissables, même à grande vitesse ou à basse fréquence d'images */
{const u=AVupdate;AVupdate=function(dt,t){const x0=AV.x,z0=AV.z;u(dt,t);if(AV.m!==2||AV.in||Math.hypot(AV.x-x0,AV.z-z0)>5)return;
const a=x0-AV.cx,c=z0-AV.fz,x=AV.x-AV.cx,z=AV.z-AV.fz;
if(z>31.6&&z<110.4)for(const r of[-4,4])if((a-r)*(x-r)<.36&&Math.abs(a-r)>=.55)AV.x=AV.cx+r+Math.sign(a-r)*.6;
AVT.g.position.x=AV.x;AVT.g.position.z=AV.z}}
{let ok=0,last=0,L=[],len=0;const u=AVupdate,ry=new T.Raycaster(),A=new T.Vector3(),D_=new T.Vector3(),P=new T.Vector3(),Q=new T.Vector3();const seen=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};const scan=S=>{L=[];sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||[].concat(o.material).some(m=>m.transparent))return;for(let p=o;p;p=p.parent)if(p===AVT.g)return;const g=o.geometry;if(!g||!g.computeBoundingSphere)return;if(!g.boundingSphere)g.computeBoundingSphere();o.getWorldScale(Q);if(g.boundingSphere.radius*Math.max(Q.x,Q.y,Q.z)>1.5*S)L.push(o)})};const place=()=>{const S=AV.MS,now=performance.now();if(now-last>1500){last=now;scan(S)}AVT.g.getWorldPosition(A);A.y+=1.5*S;const yaw=window.MVramp?AV.hd+Math.PI:AV.cy,D=Math.max(3,Math.min(AV.dist,AV.in?7:AV.dist))*S,base=Math.max(.3,AV.cp),M_=L.filter(seen);let best=-1;for(const p of [base,.65,1,1.35]){if(p<base)continue;Q.set(Math.sin(yaw)*Math.cos(p),Math.sin(p),Math.cos(yaw)*Math.cos(p));ry.set(A,Q);ry.far=D;const h=ry.intersectObjects(M_,false)[0],f=h?h.distance:D;if(f>best){best=f;D_.copy(Q)}if(f>=Math.min(D,3.5*S))break}const want=Math.max(1.2*S,best<D?best-.35*S:D);len=want<len?want:len+(want-len)*.12;P.copy(A).addScaledVector(D_,len);cam.position.copy(P);cam.lookAt(A);cam.updateMatrixWorld();AVT.g.visible=true};AVupdate=function(dt,t){u(dt,t);if(ok||!AV.init)return;ok=1;const r0=R.render.bind(R);R.render=(sn,c)=>{if(c===cam&&sn===sc&&AV.m===2&&!window.MVview)place();r0(sn,c)}}}
{let parti=false;const u=AVupdate;AVupdate=function(dt,t){u(dt,t);if(parti||AV.m!==2||AV.in)return;parti=true;AV.x=AV.cx;AV.z=AV.fz+30;AV.cy=0;AV.hd=Math.PI;AVT.g.position.x=AV.x;AVT.g.position.z=AV.z}}
{let mat=null,vitres=null,nb=-1;const u=AVupdate;AVupdate=function(dt,t){u(dt,t);if(AV.m!==2||AVW.children.length===nb)return;nb=AVW.children.length;
if(!mat){const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#6f7276';k.fillRect(0,0,256,256);k.fillStyle='#9fa2a6';[0,128].forEach(a=>[0,128].forEach(b=>k.fillRect(a+2,b+2,124,124)));
const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;mat=new T.MeshBasicMaterial({map:tx,toneMapped:false,side:T.DoubleSide});
mat.onBeforeCompile=sh=>{sh.uniforms.uMS={value:AV.MS};sh.vertexShader='uniform float uMS;varying vec2 vP;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvP=(modelMatrix*vec4(transformed,1.)).xz/uMS;');sh.fragmentShader='varying vec2 vP;\n'+sh.fragmentShader.replace('#include <map_fragment>','diffuseColor*=texture2D(map,vP/6.);')}}
const gris=m=>{const i=m.map&&m.map.image;if(!i||!i.getContext)return true;const k=document.createElement('canvas').getContext('2d');k.drawImage(i,0,0,1,1);const q=k.getImageData(0,0,1,1).data;return q[0]>85&&Math.abs(q[0]-q[1])<30};
AVW.updateMatrixWorld(true);const inv=AVW.matrixWorld.clone().invert();
/* plaque verte retirée */
AVW.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry;g.computeBoundingBox();const b=g.boundingBox.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld));if(b.min.x>AV.cx-31&&b.max.x<AV.cx-19&&b.min.y>2&&b.max.y<5.5&&b.min.z>AV.fz+2&&b.max.z<AV.fz+4)o.visible=false});
if(!vitres){vitres=new T.Group();AVW.add(vitres);const c=document.createElement('canvas');c.width=512;c.height=512;const k=c.getContext('2d');k.fillStyle='#efe6d6';k.fillRect(0,0,512,512);k.fillStyle='#8d8f92';k.fillRect(0,420,512,92);
[40,200,360].forEach((x,i)=>{k.fillStyle=['#c0453c','#d98b2b','#3d8c5a'][i];k.fillRect(x,90,110,150);k.fillStyle='#fff';k.fillRect(x+12,112,86,9);k.fillRect(x+12,134,60,9);k.fillStyle='#6b5a48';k.fillRect(x+25,340,60,80)});
k.fillStyle='#d9a12b';k.beginPath();k.arc(95,315,34,0,7);k.fill();k.fillStyle='#fff3';k.beginPath();k.moveTo(90,0);k.lineTo(170,0);k.lineTo(60,512);k.lineTo(-20,512);k.fill();k.fillStyle='#3f4750';for(let x=0;x<=512;x+=128)k.fillRect(x-4,0,8,512);[0,256,504].forEach(y=>k.fillRect(0,y,512,8));
const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),toneMapped:false,side:T.DoubleSide});
const bloc_=(x,w,nom)=>{const add=(g,mm,px,py,pz,ry=0)=>{const q=new T.Mesh(g,mm);q.position.set(AV.cx+px,py,AV.fz+pz);q.rotation.y=ry;vitres.add(q)};
const F_=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=660;const k=c.getContext('2d'),R=(col,a,b,w_,h_)=>{k.fillStyle=col;k.fillRect(a,b,w_,h_)};
if(nom){R('#5d7890',0,0,1024,660);for(let i=0;i<1024;i+=64){R('rgba(255,255,255,.14)',i+6,20,26,640);R('#2f5fae',i,0,7,660)}[0,130,260].forEach(y=>{R('#2f5fae',0,y,1024,10);R('#e4e2dc',0,y+105,1024,22);R('#8b939b',0,y+80,1024,6)})}
else{R('#a7a9a8',0,0,1024,660);for(let y=28;y<640;y+=62){R('#8f9291',0,y-16,1024,5);for(let i=14;i<1000;i+=42){R('#dadbd8',i-3,y-3,26,36);R('#34495c',i,y,20,30)}}}
return new T.MeshBasicMaterial({map:new T.CanvasTexture(c)})})();
add(new T.BoxGeometry(w,11,10),F_,x,5.5,29);
if(nom){const bl=new T.MeshBasicMaterial({color:0x2f5fae});for(let i=-w/2;i<=w/2;i+=w/4)add(new T.BoxGeometry(.25,12.4,.25),bl,x+i,6.2,23.5);add(new T.BoxGeometry(w+.3,.25,.25),bl,x,12.3,23.5)}
else{add(new T.BoxGeometry(w*.8,2,8),F_,x,12.4,29.5);add(new T.BoxGeometry(1.6,14,1.6),new T.MeshBasicMaterial({color:0xa8a49c}),x+w/2+.9,7,24.5)}add(new T.BoxGeometry(w+.6,.4,10.6),new T.MeshStandardMaterial({color:0x55606e}),x,11.2,29);
[[x,23.9,w-.4,0],[x,34.1,w-.4,0],[x-w/2-.1,29,9.6,1],[x+w/2+.1,29,9.6,1]].forEach(([px,pz,l,r])=>{if(nom)add(new T.PlaneGeometry(l,4.6),m,px,2.4,pz,r*Math.PI/2);});
if(nom){const t=document.createElement('canvas');t.width=512;t.height=128;const g=t.getContext('2d');g.fillStyle='#10213f';g.fillRect(0,0,512,128);g.fillStyle='#fff';g.font='800 84px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(nom,256,66);
add(new T.PlaneGeometry(8,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(t),toneMapped:false}),x,3.5,23.7,Math.PI)}};
bloc_(-64,18,'Monge');
{const M=c=>new T.MeshBasicMaterial({color:c}),beton=M(0xa9a8a3),clair=M(0xbdbbb6),sombre=M(0x3a3f45),verre=M(0x8fa3ad),vitre=M(0x34495c),blanc=M(0xe6e8e8),bleu=M(0x5f7fb0),vert=M(0x4f7a42);
const b=(w,h,d,m,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(AV.cx-42+x,y,AV.fz+z);vitres.add(q)};
/* rez-de-chaussée en retrait, piliers, dalle */
b(11,2.4,6.5,sombre,0,1.2,29.7);[-5.3,-1.8,1.8,5.3].forEach(x=>b(.8,2.4,.9,beton,x,1.2,25.3));b(12.4,.5,8.4,clair,0,2.6,29);
/* corps et dernier étage en retrait */
b(11.6,5,6.6,beton,0,5.35,29.8);b(5.5,2,5,clair,1.5,8.85,30.3);
const fen=(x,y,z)=>{b(1.5,1.2,.08,blanc,x,y,z);b(1.3,1,.1,vitre,x,y,z-.02);b(.07,1,.12,blanc,x,y,z-.03)};
fen(0,4.2,26.45);fen(0,6.6,26.45);fen(.4,9,27.75);fen(2.7,9,27.75);
const balcon=(x,y)=>{b(3.4,.18,1.6,clair,x,y,25.7);[.55,.8,1.05].forEach(h=>b(3.4,.06,.06,blanc,x,y+h,24.95));for(let i=-1.65;i<=1.7;i+=.55)b(.05,1.05,.05,blanc,x+i,y+.55,24.95);b(.7,.4,.4,sombre,x+1,y+.3,25.4);b(.6,.5,.4,vert,x+1,y+.7,25.4)};
balcon(0,2.9);balcon(3.7,2.9);balcon(0,5.35);balcon(-3.7,5.35);
/* cubes vitrés à armature bleue */
const cube=(x,y)=>{b(3.4,2.4,1.9,verre,x,y+1.2,25.6);[0,.8,2.4].forEach(h=>b(3.55,.1,2.05,bleu,x,y+h,25.6));for(let i=-1.7;i<=1.75;i+=.85)b(.08,2.4,.08,bleu,x+i,y+1.2,24.62)};
cube(-3.7,2.85);cube(3.7,5.35);
/* montants et pergolas */
[-5.55,-1.85,1.85,5.55].forEach(x=>b(.12,5.6,.12,bleu,x,5.5,24.75));
[-3.7,0].forEach(x=>{[24.75,25.6,26.45].forEach(z=>b(3.7,.1,.1,bleu,x,8.25,z));[-1.8,-.6,.6,1.8].forEach(i=>b(.1,.1,1.8,bleu,x+i,8.25,25.6))})}}
AVW.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent||o.userData.dal)return;const g=o.geometry;g.computeBoundingBox();const b=g.boundingBox.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),w=b.max.x-b.min.x,d=b.max.z-b.min.z;
if(b.max.y-b.min.y<.5&&b.max.y>-.1&&b.max.y<.4&&w*d>25&&b.min.x<AV.cx+35&&b.max.x>AV.cx-110&&gris(o.material)&&b.min.z<AV.fz+29&&b.max.z>AV.fz-10){o.material=mat;o.userData.pave=false}})}}

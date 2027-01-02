
const DATA={"img": {"station": "images/m01.webp", "ilot": "images/m02.webp", "plan": "images/m03.jpeg", "c0": "images/m04.jpeg", "c1": "images/m05.jpeg", "c2": "images/m06.jpeg", "c3": "images/m07.jpeg", "c4": "images/m08.jpeg", "c5": "images/m09.jpeg", "c6": "images/m10.jpeg", "c7": "images/m11.jpeg", "c8": "images/m12.jpeg", "c9": "images/m13.jpeg", "c10": "images/m14.jpeg", "c11": "images/m15.jpeg", "c12": "images/m16.jpeg"}, "cards": [{"img": "c0", "t": "RIP Pluton. On t’aimait bien comme planète.", "n": "RIP Pluton", "r": "Un mobile du système solaire où Pluton a retrouvé sa place de neuvième planète.", "e": "Un astre change-t-il quand les scientifiques changent sa classification ?", "m": "Comparer des cartes du ciel et des documents de différentes époques. Comprendre comment observations, définitions et nouvelles connaissances font évoluer les catégories scientifiques."}, {"img": "c1", "t": "This is fine. On avait dit mollo sur le thermostat.", "n": "This is fine", "r": "Le mème « This is fine » et les récits de catastrophe.", "e": "À quel moment passe-t-on de « tout va bien » à « il faut agir » ?", "m": "Distinguer une impression, une information, une donnée et une incertitude. Comprendre ce qui nous inquiète, nous rassure ou retarde une décision. Les livres et les données climatiques prolongent la discussion."}, {"img": "c2", "t": "Seul sur Mars. La fiction tient-elle debout ?", "n": "Seul sur Mars", "r": "Seul sur Mars, quelques pommes de terre et une serre miniature.", "e": "Pourrait-on vraiment vivre sur Mars ? De quoi aurait-on besoin pour respirer, se nourrir, se protéger et coopérer ?", "m": "Comparer les solutions imaginées dans le roman avec les connaissances sur l’environnement martien. Puis imaginer les règles d’une société isolée."}, {"img": "c3", "t": "La potion magique n’a pas de groupe témoin.", "n": "La potion magique", "r": "La potion magique d’Astérix et les personnages qui prétendent en ressentir les effets.", "e": "Comment savoir si une potion est vraiment efficace ?", "m": "Imaginer un test équitable : comparer des situations, identifier ce qui change, prévoir un groupe témoin et discuter les biais. Une entrée ludique pour découvrir comment se construit une expérience."}, {"img": "c4", "t": "Cette robe a divisé l’humanité. Merci de ne pas régler le problème à main levée.", "n": "La robe", "r": "La photographie de la robe qui divise les observateurs entre bleu et noir, blanc et doré.", "e": "Comment partager un constat lorsque nous ne percevons pas la même image ?", "m": "Faire varier l’éclairage et l’écran, observer les conditions de prise de vue et découvrir les mécanismes de la vision. Distinguer ce que l’on perçoit, ce que montre l’image et ce que l’on peut vérifier."}, {"img": "c5", "t": "3 cochons, 0 assurance habitation.", "n": "3 cochons", "r": "Les trois petits cochons et leurs maisons de paille, de bois et de briques.", "e": "Quelle maison résistera le mieux au souffle du loup ?", "m": "Construire des modèles et comparer les résultats en gardant les mêmes conditions : distance, intensité du souffle et dimensions. Recommencer, observer les limites et découvrir les propriétés des matériaux."}, {"img": "c6", "t": "Harry Potter, côté moldu", "n": "Harry Potter", "r": "Harry Potter, la cape d’invisibilité, les portraits animés et la lévitation.", "e": "Quels prodiges de Poudlard peut-on approcher par la science et la technologie ?", "m": "Essayer un jeu de miroirs, observer les illusions et comparer les effets recherchés avec leurs explications. Repérer ce qui fonctionne, dans quelles conditions et avec quelles limites."}, {"img": "c7", "t": "Erreur 404 : réalité introuvable. Et si le monde n’était qu’une simulation ?", "n": "Erreur 404", "r": "Les univers de Matrix, les codes du jeu vidéo et les illusions perceptives.", "e": "Comment distinguer une hypothèse séduisante d’une affirmation démontrable ?", "m": "Confronter les arguments, identifier ce qui pourrait être vérifié et séparer connaissances scientifiques, croyances et spéculations. Un écho direct à l’exposition Esprit critique."}, {"img": "c8", "t": "Urgence climatique", "n": "Urgence climatique", "r": "Urgence climatique", "e": "Comprendre les enjeux d’aujourd’hui dans le temps long.", "m": "Des archives aux scénarios d’avenir, des données aux récits : explorer comment les sociétés comprennent, racontent et transforment le climat."}, {"img": "c9", "t": "Ici, c’est pas Versailles ! L’électricité ne tombe pas du ciel.", "n": "Versailles", "r": "Ici, c’est pas Versailles !", "e": "Pourquoi ne peut-on pas simplement produire toute l’électricité qu’on veut ?", "m": "À chaque instant, la production et la consommation doivent être en équilibre. Sinon, le réseau se met en danger."}, {"img": "c10", "t": "Hé ho, hé ho, on rentre du boulot !", "n": "Hé ho", "r": "Hé ho, hé ho, on rentre du boulot !", "e": "D’où viennent nos objets ? Des ressources pour quoi faire ?", "m": "Des défis à relever ensemble."}, {"img": "c11", "t": "Faut pas mettre la charrue avant les bœufs !", "n": "La charrue", "r": "Faut pas mettre la charrue avant les bœufs !", "e": "Du croquis à la réalité : tous les objets ont une histoire.", "m": "Tous les objets ont une histoire, du croquis à la réalité. Et demain ?"}, {"img": "c12", "t": "Ça ne pousse pas dans les arbres.", "n": "Pas dans les arbres", "r": "Des expressions et personnages familiers : « Ici, c’est pas Versailles ! », « On ne met pas la charrue avant les bœufs » et les sept nains à la mine.", "e": "Que se cache-t-il derrière l’énergie que l’on consomme, les objets que l’on fabrique et les ressources que l’on extrait ?", "m": "Trois entrées : l’équilibre du réseau électrique, les étapes de conception et de fabrication, les matières premières et les enjeux miniers. Des sujets industriels rendus concrets par des récits du quotidien."}]},IMG=DATA.img,CARDS=DATA.cards,T=THREE,$=s=>document.querySelector(s);
const STEPS=[['Je reconnais','Une histoire, un objet ou une référence familière.'],['Je m’étonne','Un décalage fait surgir une question.'],['Je mets à l’épreuve','Explorer, croiser les discours et confronter les points de vue.'],['Je prends du recul','Interroger mes représentations et faire évoluer mon regard.'],['Je contribue','Discuter, laisser une trace, partager une idée ou une question.']];
const QS=[['Comment construit-on un savoir scientifique ?','Méthode · expérimentation · preuve'],['Jusqu’où faut-il douter ?','Incertitude · sources · confiance'],['Comment les sciences changent-elles notre regard ?','Modèles · catégories · représentations'],['Comment construit-on un savoir commun ?','Critique · reproduction · consensus'],['Pouvoir le faire, est-ce une raison de le faire ?','Choix · démocratie · usages des sciences']];
const RX=['Ça m’étonne','Je ne suis pas d’accord','J’ai une question','J’en parle autour de moi'];
const INFO=[{n:'Une station',img:'station',it:[['Accueil','Un espace consacré pour se repérer, être conseillé et découvrir les ressources.'],['Questionnement','Une entrée stimulante et accessible pour susciter la curiosité et ouvrir le champ des possibles.'],['Simulation','Des expériences, des outils et des mises en situation pour tester, prendre du recul et se projeter.'],['Discussion','Des espaces de temps et de lieux, collectifs ou intimes, pour échanger et confronter les points de vue.'],['Ressources documentaires','Une sélection d’ouvrages, de sources et de médias pour approfondir, s’inspirer et nourrir ses idées.'],['Se poser','Un lieu où l’on peut lire, observer, trier ses idées, se recentrer, seul ou à plusieurs.']]},
{n:'Un îlot',img:'ilot',it:[['Une actualité','Expositions, découvertes, débats… Une fenêtre ouverte sur ce qui se vit ici et maintenant.'],['S’étonner','Une question, une image, un objet ou un fait insolite pour susciter la curiosité et prendre un pas de côté.'],['Explorer','Un accès en un clic aux catalogues, aux bases de données et à une variété d’outils pour tous les profils.'],['Réagir','Des propositions simples pour participer, s’exprimer, donner un avis ou une idée en toute liberté.'],['Faire une pause','Un coin chaleureux pour déconnecter, discuter simplement de soi, d’idées ou d’histoires.']]},
{n:'Une famille au planétarium',img:'plan',it:[['1 · Au planétarium','Une question surgit : « Pourquoi les humains ont-ils toujours dessiné des histoires dans le ciel ? »'],['2 · Îlot','La curiosité s’éveille : cartes du ciel, récits du monde, courte enquête et premiers livres à feuilleter.'],['3 · Station','La famille explore : astronomie, histoire des savoirs et représentations du ciel se répondent.'],['4 · Conversation','L’échange approfondit : un bibliothécaire accompagne la réflexion et propose un livre, une source ou une autre offre de la Cité.'],['5 · Au départ','Chacun emporte quelque chose : un livre emprunté, une idée discutée, une contribution laissée… ou une nouvelle question.']]}];
const SC=[0x38c8ff,0xb78cff,0xff9a4a,0x59e2b4],SH=s=>'#'+SC[s].toString(16).padStart(6,'0');
/* ---------- scène : table 3D, Bibliothèque au centre ---------- */
const cv=$('#c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});const coarse=matchMedia('(pointer:coarse)').matches;R.setPixelRatio(Math.min(devicePixelRatio||1,coarse?1.15:1.75));
const sc=new T.Scene();
const cam=new T.PerspectiveCamera(38,1,1,700),TG=new T.Vector3();let VIEW=0,vk=0;
function pose(t){const as=innerWidth/innerHeight,tn=Math.tan(cam.fov*Math.PI/360),e=vk*vk*(3-2*vk),dO=Math.max(55/(tn*as)+27,42/tn),dT=Math.max(45/tn,59/(tn*as)),el=.8;
cam.position.set(0,dO*Math.sin(el)*(1-e)+dT*.985*e,dO*Math.cos(el)*(1-e)+dT*.17*e);TG.set(0,0,-3*(1-e));cam.lookAt(TG)}
const LIEUX=[[62,352],[165,335],[265,350],[378,368],[705,385],[105,425],[212,405],[322,430],[448,420],[560,398],[668,440],[195,495],[325,512],[462,500],[590,505],[395,548]];
function poser(){if(AV.m===0)AVbuild();const W=innerWidth,H=innerHeight,k=Math.max(W/800,H/600),r=new T.Raycaster(),sol=new T.Plane(new T.Vector3(0,1,0),0),p=new T.Vector3();cam.updateMatrixWorld();
OB.forEach((o,i)=>{const[x,y]=LIEUX[i%16];r.setFromCamera(new T.Vector2(((W-800*k)/2+x*k)/W*2-1,1-((H-600*k)/2+y*k)/H*2),cam);if(r.ray.intersectPlane(sol,p)){o.hx=o.x=p.x;o.hz=o.z=p.z;o.k=.85+Math.max(0,y-330)/240*.35}})}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,-h*.09,w,h);pose(0);cam.updateProjectionMatrix();poser();layout()}
sc.add(new T.AmbientLight(0xa8c8ff,.6));const dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(-30,70,40);sc.add(dl);
const pl=new T.PointLight(0xffc880,.9,95);pl.position.set(0,20,4);sc.add(pl);const pl2=new T.PointLight(0x38a8ff,.6,130);pl2.position.set(0,30,-30);sc.add(pl2);
const m=(g,c,x={})=>new T.Mesh(g,new T.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.15},x)));
const Sp=(r,s=24)=>new T.SphereGeometry(r,s,s*.6|0),Cy=(a,b,h,s=24)=>new T.CylinderGeometry(a,b,h,s),Bx=(x,y,z)=>new T.BoxGeometry(x,y,z),Co=(r,h,s=16)=>new T.ConeGeometry(r,h,s),To=(r,t,rs=10,ts=48)=>new T.TorusGeometry(r,t,rs,ts);
const GLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const spr=(col,sz,op)=>{const s=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,fog:false}));s.scale.set(sz,sz,1);return s};
const disc=(col,r,op)=>{const d=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:GLOW,color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false}));d.rotation.x=-Math.PI/2;return d};
function tableTex(){const c=document.createElement('canvas');c.width=2048;c.height=1536;const x=c.getContext('2d');x.scale(2048/110,1536/70);
const g=x.createRadialGradient(55,35,2,55,35,70);g.addColorStop(0,'#0f4a80');g.addColorStop(.45,'#082a52');g.addColorStop(1,'#030d1c');x.fillStyle=g;x.fillRect(0,0,110,70);
x.lineWidth=.07;for(let i=0;i<=110;i+=5){x.strokeStyle=i%25?'rgba(90,180,255,.10)':'rgba(120,210,255,.24)';x.beginPath();x.moveTo(i,0);x.lineTo(i,70);x.stroke()}for(let j=0;j<=70;j+=5){x.strokeStyle=j%25?'rgba(90,180,255,.10)':'rgba(120,210,255,.24)';x.beginPath();x.moveTo(0,j);x.lineTo(110,j);x.stroke()}
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
for(let k=0;k<70;k++){let px=Math.round(rnd()*22)*5,py=Math.round(rnd()*14)*5;x.beginPath();x.moveTo(px,py);for(let q=0;q<2+rnd()*3;q++){if(rnd()<.5)px+=(rnd()<.5?-1:1)*5*(1+(rnd()*3|0));else py+=(rnd()<.5?-1:1)*5*(1+(rnd()*3|0));x.lineTo(px,py)}x.strokeStyle='rgba(95,205,255,.4)';x.lineWidth=.12;x.stroke();x.fillStyle='rgba(190,240,255,.95)';x.beginPath();x.arc(px,py,.32,0,6.283);x.fill()}
x.lineCap='round';[[14,.2,2.2],[22,2.6,5.4],[30,4.2,1.2],[38,.7,3]].forEach(([r,a0,a1],i)=>{x.strokeStyle=`rgba(255,${180+i*8},80,${.9-i*.14})`;x.lineWidth=.32-i*.04;for(const o of[0,Math.PI]){x.beginPath();x.ellipse(55,35,r,r*.78,0,a0+o,a1+o);x.stroke()}});
const t=new T.CanvasTexture(c);t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t}
const TX=tableTex(),slabTop=new T.MeshStandardMaterial({map:TX,emissiveMap:TX,emissive:0xffffff,emissiveIntensity:.5,roughness:.2,metalness:.5}),edgeM=new T.MeshStandardMaterial({color:0x07182e,roughness:.25,metalness:.8,emissive:0x0a4a8a,emissiveIntensity:.35});
const slab=new T.Mesh(Bx(110,2.6,82.5),[edgeM,edgeM,slabTop,edgeM,edgeM,edgeM]);slab.position.y=-1.3;sc.add(slab);
const metal=new T.MeshStandardMaterial({color:0x0b121e,roughness:.35,metalness:.9});
[[0,42.85,116,3.2,3.2],[0,-42.85,116,3.2,3.2],[56.6,0,3.2,3.2,82.5],[-56.6,0,3.2,3.2,82.5]].forEach(([x,z,a,b,c])=>{const o=new T.Mesh(Bx(a,b,c),metal);o.position.set(x,-1,z);sc.add(o)});
[[0,40.95,110,.5],[0,-40.95,110,.5],[54.7,0,.5,82.5],[-54.7,0,.5,82.5]].forEach(([x,z,a,c])=>{const o=new T.Mesh(Bx(a,.2,c),new T.MeshBasicMaterial({color:0x62d9ff}));o.position.set(x,.12,z);sc.add(o)});
const body=m(Bx(112,13,84.5),0x050b16,{roughness:.5,metalness:.7});body.position.y=-9.1;sc.add(body);
const bs=new T.Mesh(Bx(112.4,.35,84.9),new T.MeshBasicMaterial({color:0x2a9aff}));bs.position.y=-2.9;sc.add(bs);
[[-50,-36],[50,-36],[-50,36],[50,36]].forEach(([x,z])=>{const l=m(Bx(5,8.4,5),0x050b16,{metalness:.7});l.position.set(x,-19.8,z);sc.add(l)});
[[0,39.75,24,1],[53.5,0,1,24],[0,-39.75,24,1],[-53.5,0,1,24]].forEach((b,i)=>{const o=m(Bx(b[2],.2,b[3]),SC[i],{emissive:SC[i],emissiveIntensity:.9});o.position.set(b[0],.12,b[1]);sc.add(o)});
/* ---------- la Bibliothèque (maquette 3D centrale) ---------- */
const lib=new T.Group();sc.add(lib);
const ENV=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#3f7fc4');g.addColorStop(.48,'#dcecf2');g.addColorStop(.52,'#5d7a3a');g.addColorStop(1,'#2f4420');x.fillStyle=g;x.fillRect(0,0,1024,512);for(let i=0;i<90;i++){x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(Math.random()*1024,60+Math.random()*170,20+Math.random()*60,6+Math.random()*14,0,0,7);x.fill()}const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;return t})();
const put=(g,mt,y)=>{const o=new T.Mesh(g,mt);o.position.y=y;lib.add(o);return o};
const GEODE=new T.Group();lib.add(GEODE);GEODE.scale.setScalar(.95);
let par=GEODE;const AD=(g,mt,x,y,z)=>{const o=new T.Mesh(g,mt);o.position.set(x,y,z);par.add(o);return o},S=c=>new T.MeshStandardMaterial({color:c,roughness:.7});
const TL=u=>{const t=new T.TextureLoader().load(u);t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t},FA=new T.MeshBasicMaterial({map:TL('images/m17.webp'),color:0xeeeeee}),beton=S(0xb9bcbc),blanc=S(0xeef0f0),bleu=S(0x1f56b0);
AD(new T.BoxGeometry(34,8.4,9),[FA,FA,blanc,beton,FA,FA],0,4.4,0);
const barre=(a,b,r=.13,mt=bleu)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),o=AD(new T.CylinderGeometry(r,r,d.length(),6),mt,0,0,0);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
[4.7,-4.7].forEach(z=>{barre([-17,8.8,z],[17,8.8,z],.22);barre([-17,6.6,z],[17,6.6,z],.22);for(let x=-17;x<16.9;x+=2){barre([x,6.6,z],[x+1,8.8,z]);barre([x+1,8.8,z],[x+2,6.6,z])}});
[-1,3.6].forEach(x=>AD(new T.CylinderGeometry(1.2,1.9,2,32),blanc,x,9.6,0));
par=new T.Group();GEODE.add(par);const Z=z=>4.5+(z+4)*14/19;AD(new T.PlaneGeometry(34,14),new T.MeshBasicMaterial({map:TL('images/m18.webp'),color:0xeeeeee}),0,.25,11.5).rotation.x=-Math.PI/2;
[[-16.4, 2.8], [-14.0, 3.4], [-11.2, 2.2], [-9.1, 2.3], [-6.6, 2.6], [-7.9, 7.7], [-5.2, 6.9], [-3.4, 5.5], [-8.9, 10.5], [-5.0, 11.6], [-2.4, 10.5], [-0.0, 8.8], [1.0, 2.5], [2.8, 0.6], [4.7, -0.3], [6.3, -0.8], [0.6, 4.5], [-6.4, 5.4], [-10.3, 7.2], [-2.4, 12.8], [-15.4, 5.3], [-4.2, 3.6]].forEach(([x,v],i)=>{const z=Z(v);barre([x,.2,z],[x,1.3,z],.1,S(0x6a4a30));AD(new T.IcosahedronGeometry(.65+(i%3)*.12,2),S([0x5d8a32,0x76a043,0x8aa84a][i%3]),x,1.7,z)});
const [fx,fv]=[-12.1, 7.8],rouge=S(0xc9261c),fz=Z(fv);[-1.3,0,1.3].forEach(a=>[-.8,.8].forEach(b=>barre([fx+a,.2,fz+b],[fx+a,3.2,fz+b],.14,rouge)));
[-.8,.8].forEach(b=>{[1.7,3.2].forEach(y=>barre([fx-1.5,y,fz+b],[fx+1.5,y,fz+b],.17,rouge));barre([fx-1.5,3.2,fz+b],[fx+1.8,4.1,fz+b],.17,rouge)});
const [px,pv]=[12.4, 7.2];const pz=Z(pv);AD(new T.CylinderGeometry(2.4,2.4,2.4,8),S(0xd9d8d0),px,1.4,pz);AD(new T.ConeGeometry(2.7,2,8),S(0xa9aca8),px,3.6,pz);
const dos=par.clone();dos.rotation.y=Math.PI;GEODE.add(dos);
const fin=put(Sp(.01),new T.MeshStandardMaterial({color:0xffffff}),1);
const rA=new T.Mesh(new T.RingGeometry(.985,1,128),new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.8,side:T.DoubleSide}));rA.rotation.x=-Math.PI/2;rA.position.y=.1;rA.scale.set(18.5,13.5,1);sc.add(rA);
const rB=rA.clone();rB.material=new T.MeshBasicMaterial({color:0x62d9ff,transparent:true,opacity:.35,side:T.DoubleSide});rB.scale.set(23,17,1);sc.add(rB);
const au=disc(0xffb060,26,.5);au.position.y=.08;au.scale.set(1,.75,1);sc.add(au);const au2=disc(0x38a8ff,36,.22);au2.position.y=.07;au2.scale.set(1,.75,1);sc.add(au2);
const gl0=spr(0xfff0c0,7,.9);gl0.position.set(0,14.4,0);sc.add(gl0);
const R2=(a,b)=>a+Math.random()*(b-a);
function herbe(w,h,paths){const c=document.createElement('canvas');c.width=1536;c.height=1152;const x=c.getContext('2d');x.fillStyle='#4f7a33';x.fillRect(0,0,1536,1152);
for(let i=0;i<26000;i++){x.fillStyle=`hsla(${R2(70,120)},${R2(35,60)}%,${R2(20,48)}%,.55)`;x.beginPath();x.ellipse(R2(0,1536),R2(0,1152),R2(1,7),R2(1,4),R2(0,3),0,7);x.fill()}
if(paths){x.lineCap='round';[['#8d7b58',34],['#d9c79c',26]].forEach(([col,l])=>{x.strokeStyle=col;x.lineWidth=l;x.beginPath();x.ellipse(768,576,520,390,0,0,7);x.stroke();[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>{x.beginPath();x.moveTo(768+a*368,576+b*276);x.lineTo(768+a*768,576+b*576);x.stroke()})})}
return new T.CanvasTexture(c)}
slabTop.map=herbe(0,0,true);slabTop.emissiveMap=null;slabTop.emissive.set(0);slabTop.metalness=0;slabTop.roughness=.95;slabTop.needsUpdate=true;
[edgeM,metal].forEach(k=>{k.color.set(0x7a5232);k.metalness=.1;k.roughness=.55;k.emissive.set(0)});body.material.color.set(0x5a3b24);body.material.metalness=.1;bs.visible=false;
[rA,rB,au,au2,gl0].forEach(o=>o.visible=false);
sc.fog=new T.Fog(0xa9c9d8,170,420);sc.children.filter(o=>o.isLight).forEach(o=>sc.remove(o));
sc.add(new T.HemisphereLight(0xdcefff,0x55682f,.85));const sun=new T.DirectionalLight(0xffe6b8,.75);sun.position.set(-12,120,10);sun.castShadow=true;sun.shadow.mapSize.set(matchMedia('(pointer:coarse)').matches?1024:2048,matchMedia('(pointer:coarse)').matches?1024:2048);Object.assign(sun.shadow.camera,{left:-90,right:90,top:70,bottom:-70,far:250});sc.add(sun);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;slab.receiveShadow=true;
const sol=new T.Mesh(new T.PlaneGeometry(900,700),new T.MeshStandardMaterial({map:herbe(0,0,true),roughness:1}));sol.material.map.wrapS=sol.material.map.wrapT=T.RepeatWrapping;sol.material.map.repeat.set(3,3);sol.rotation.x=-Math.PI/2;sol.position.y=-24;sc.add(sol);
const EAU=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#2d7391';x.fillRect(0,0,256,256);for(let i=0;i<260;i++){x.strokeStyle=`rgba(220,245,255,${R2(.1,.5)})`;x.beginPath();const a=R2(0,256),b=R2(0,256);x.moveTo(a,b);x.quadraticCurveTo(a+9,b-4,a+R2(12,28),b);x.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,2);return t})();
const eauM=new T.MeshStandardMaterial({map:EAU,roughness:.15,metalness:.3,envMap:ENV});
const bassin=new T.Mesh(new T.RingGeometry(9,12,96),eauM);bassin.rotation.x=-Math.PI/2;bassin.position.y=.08;
const canal=new T.Mesh(new T.RingGeometry(1,1.2,128),eauM);canal.rotation.x=-Math.PI/2;canal.position.set(0,-23.8,0);canal.scale.set(86,68,1);sc.add(canal);
const D=new T.Object3D(),C=new T.Color();
function miroir(f){let p;return i=>{if(i%4===0)p=f(i);return[p[0]*(i%4&1?-1:1),p[1],p[2]*(i%4&2?-1:1)]}}
function arbres(n,pos,taille){const fg=new T.IcosahedronGeometry(1,3),p=fg.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.multiplyScalar(1+.22*Math.sin(v.x*9)*Math.sin(v.y*8+1)*Math.sin(v.z*10+2));p.setXYZ(i,v.x,v.y,v.z)}fg.computeVertexNormals();
const F=new T.InstancedMesh(fg,new T.MeshStandardMaterial({roughness:1}),n*4),K=new T.InstancedMesh(Cy(.18,.3,1.6,6),new T.MeshStandardMaterial({color:0x6a4a30,roughness:1}),n);
for(let i=0;i<n;i++){const[x,y,z]=pos(i),k=taille*R2(.65,1.35),h=R2(75,115);D.rotation.set(0,0,0);D.position.set(x,y+.8*k,z);D.scale.setScalar(k);D.updateMatrix();K.setMatrixAt(i,D.matrix);
for(let j=0;j<4;j++){D.position.set(x+R2(-.7,.7)*k,y+(1.8+R2(-.3,.9))*k,z+R2(-.7,.7)*k);D.scale.setScalar(k*R2(.6,1));D.rotation.set(R2(0,3),R2(0,3),0);D.updateMatrix();F.setMatrixAt(i*4+j,D.matrix);F.setColorAt(i*4+j,C.setHSL(h/360,R2(.4,.6),R2(.2,.38)))}}F.castShadow=K.castShadow=true;sc.add(F,K)}
arbres(640,miroir(()=>{let x,z,e;do{x=R2(0,200);z=R2(0,180);e=Math.hypot(x/86,z/68)}while((x<64&&z<50)||(e>.95&&e<1.26));return[x,-24,z]}),3.2);
arbres(72,miroir(i=>i%8?[R2(49,52),0,R2(3,36)]:[R2(3,53),0,R2(37,39.5)]),.8);
const GENS=Array.from({length:70},(_,i)=>{const g=new T.Group(),c=[0xc94a3a,0x35679a,0xe2b04a,0x4d4d55,0xf1ece0,0x7a4f8a][i%6],corps=m(Cy(.16,.3,.9,8),c),tete=m(Sp(.2,10),[0xf0c8a0,0xc68a62,0x8d5a3c][i%3]);corps.position.y=.65;tete.position.y=1.3;corps.castShadow=true;g.add(corps,tete);const bas=i>=40;if(bas)g.scale.setScalar(2.4);sc.add(g);return{g,y:bas?-24:0,rx:bas?R2(68,120):R2(22,24),rz:bas?R2(52,64):R2(20,22),a:R2(0,7),v:R2(.04,.11)*(i%2?1:-1)}});
const aile=new T.BufferGeometry();aile.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.5,2.4,0,-.2,0,0,-.4]),3));aile.computeVertexNormals();
const OIS=Array.from({length:24},(_,i)=>{const g=new T.Group(),mt=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide}),a=new T.Mesh(aile,mt),b=new T.Mesh(aile,mt);b.scale.x=-1;a.castShadow=b.castShadow=true;g.add(a,b);g.scale.setScalar(.65);sc.add(g);return{g,a,b,o:(i/8|0)*2.1,d:i%8}});
const NUA=Array.from({length:14},()=>{const n=spr(0xffffff,R2(30,60),R2(.18,.35));n.material.blending=T.NormalBlending;n.scale.y*=.45;n.position.set(R2(-190,190),R2(-14,-4),R2(-180,-70));sc.add(n);return n});
let premier=true;
const parallax=t=>{if(premier){premier=false;
const FEN=(()=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#d9d8d2';x.fillRect(0,0,512,128);for(let i=0;i<8;i++){const a=i*64+12;x.fillStyle='#3d5366';x.fillRect(a,30,16,70);x.fillRect(a+24,30,16,70);x.fillStyle='rgba(220,240,255,.45)';x.fillRect(a,30,6,70);x.fillRect(a+24,30,6,70)}x.fillStyle='#b9b8b2';x.fillRect(0,112,512,16);return new T.CanvasTexture(c)})();
const mur=new T.MeshStandardMaterial({map:FEN,color:0x8fa4d0,emissive:0x8a6a3a,emissiveMap:FEN,roughness:.8}),toit=new T.MeshStandardMaterial({color:0x5a6c96,emissive:0x0c1638,roughness:.35,metalness:.5,flatShading:true});
OB.forEach(o=>{o.g.children.forEach(c=>{if(c.isMesh&&!o.ring.includes(c))c.visible=false});o.inside=[];o.bl.children.forEach(c=>{if(c.material===o.dm||(c.geometry&&c.geometry.parameters&&c.geometry.parameters.radiusTop===4.4))o.inside.push(c);if(c!==o.p)c.visible=false});o.wg.visible=false;
const b=new T.Group(),add=(g,mt,y)=>{const q=new T.Mesh(g,mt);q.position.y=y;b.add(q);return q},col=CC[o.id]||0xf0c24b;
const om=new T.Mesh(new T.CircleGeometry(7,32),new T.MeshBasicMaterial({map:GLOW,color:0,transparent:true,opacity:.75,depthWrite:false}));om.rotation.x=-Math.PI/2;om.position.set(1.6,.05,1);b.add(om);
add(Cy(5,5.3,.6,8),toit,.3);add(Cy(4,4,3.6,8),mur,2.4);add(Cy(5.1,5.1,.5,8),new T.MeshBasicMaterial({color:col}),4.4);add(Co(4.7,2.6,8),toit,5.9);o.g.add(b);o.pav=b;o.p.scale.setScalar(1.15);o.pl.position.y=13});emb.visible=false;DECOR.forEach(o=>o.visible=false);LAB.forEach(g=>g.visible=false);sc.fog=null;R.shadowMap.enabled=false;OB.forEach(o=>o.g.traverse(q=>{if(q.isMesh&&!q.material.transparent)q.castShadow=true}));lib.traverse(q=>q.castShadow=!!q.isMesh)}
};
const DECOR=sc.children.filter(o=>!o.isLight);
/* emblème : deux cadres décalés (parallaxe) au-dessus du dôme */
const emb=new T.Group(),fA=m(To(5.4,.5,4,4),0xf0c24b,{emissive:0x7a5a10}),fB=m(To(4.6,.5,4,4),0xffe08a,{emissive:0x7a5a10}),dot=m(Sp(1,20),0xfff2c0,{emissive:0xffd060,emissiveIntensity:1});
[fA,fB].forEach(f=>{f.rotation.x=Math.PI/2});fA.position.y=-1;fB.position.y=1;emb.add(fA,fB,dot);emb.position.set(0,19.5,-.5);emb.scale.setScalar(.42);sc.add(emb);
function lab(txt,w,fs,col='#f0c24b'){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*w[1]/w[0]);const x=c.getContext('2d');x.font=`800 ${fs}px "Bricolage Grotesque",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=10;x.fillStyle=col;x.fillText(txt,256,c.height/2);return m(new T.PlaneGeometry(w[0],w[1]),0xffffff,{map:new T.CanvasTexture(c),transparent:true,emissive:0xffffff,emissiveMap:null,emissiveIntensity:0,roughness:1,metalness:0,color:0xffffff})}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function plabel(txt,col){const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='700 40px "Public Sans",sans-serif';const w=Math.min(496,x.measureText(txt).width+56);rr(x,(512-w)/2,8,w,80,40);x.fillStyle='rgba(4,20,40,.84)';x.fill();x.strokeStyle='#'+col.toString(16).padStart(6,'0');x.lineWidth=4;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,50);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.set(11,2.06,1);s.renderOrder=6;return s}
const LAB=[];for(let k=0;k<4;k++){const g=new T.Group(),l=lab('LA CITÉ',[15,2.4],60);l.rotation.x=-Math.PI/2;l.position.set(0,.2,[13.6,18.8,13.6,18.8][k]);g.add(l);g.rotation.y=k*Math.PI/2;sc.add(g);LAB.push(g)}
/* ---------- objets 3D (props) ---------- */
const EX=(pts,d,b=.06)=>{const h=new T.Shape();pts.forEach((p,i)=>i?h.lineTo(p[0],p[1]):h.moveTo(p[0],p[1]));const g=new T.ExtrudeGeometry(h,{depth:d,bevelThickness:b,bevelSize:b,bevelSegments:2});g.translate(0,0,-d/2);return g};
const LA=p=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),20);
const G_book=()=>EX([[-.55,.14],[-.3,.24],[0,.06],[.3,.24],[.55,.14],[.55,-.16],[.3,-.06],[0,-.24],[-.3,-.06],[-.55,-.16]],.75,.03);
const G_house=()=>EX([[-.5,-.5],[.5,-.5],[.5,.1],[.65,.1],[0,.7],[-.65,.1],[-.5,.1]],.8);
const G_fly=()=>EX([[0,.1],[.45,.55],[.7,.35],[.4,0],[.6,-.35],[.3,-.45],[0,-.1],[-.3,-.45],[-.6,-.35],[-.4,0],[-.7,.35],[-.45,.55]],.04,.02);
const G_flask=()=>LA([[0,-.5],[.5,-.5],[.45,-.35],[.14,.15],[.14,.5],[.2,.55]]);
const G_cry=()=>{const g=new T.OctahedronGeometry(.5,0);g.scale(.6,1.4,.6);return g};
const G_drop=()=>LA([[0,-.5],[.3,-.35],[.3,-.1],[0,.6]]);
const G_pylon=()=>LA([[.5,-1.5],[.18,0],[.1,1.2],[.4,1.25],[.1,1.3],[0,1.6]]);
const obj=(g,c,x,y,z,sc=1,o={})=>{const q=m(g,c,o);q.position.set(x,y,z);q.scale.setScalar(sc);return q};
const livre=(c,w=1)=>{const g=new T.Group();g.add(obj(G_book(),c,0,0,0,w),obj(G_book(),0xfff6dc,0,.1*w,0,w*.86));return g};
const maison=(c,toit)=>{const g=new T.Group(),r=obj(Co(1.15,.9,32),toit,0,1,0);g.add(obj(Cy(.75,.85,1.2),c,0,0,0),r,obj(Sp(.3),0x4a2a18,0,-.35,.75),obj(Sp(.18),0xfff0a0,.45,.15,.68,1,{emissive:0xffd060}),obj(Cy(.12,.12,.6),0x9fb4c8,.55,1.2,0));return g};
const PR=[
()=>{const g=new T.Group(),s=m(Sp(1.5),0x9fb4c8),o=new T.Group(),r=m(To(2.7,.07),0xf0c24b),mo=m(Sp(.35),0xffffff);o.rotation.x=1.2;o.add(r,mo);r.rotation.x=Math.PI/2;g.add(s,o);return[g,t=>{s.rotation.y=t;mo.position.set(Math.cos(t*2)*2.7,0,Math.sin(t*2)*2.7)}]},
()=>{const g=new T.Group(),F=[0xff5a1f,0xffa21f,0xffd23f].map((c,i)=>{const f=m(Co(.9-i*.15,2.6-i*.4),c,{emissive:c,emissiveIntensity:.7});f.position.set((i-1)*1.1,0,i%2?.5:-.3);g.add(f);return f});return[g,t=>F.forEach((f,i)=>{f.scale.y=1+.28*Math.sin(t*7+i*2);f.scale.x=1+.1*Math.sin(t*9+i)})]},
()=>{const g=new T.Group(),p=m(Sp(1.8),0xd0653a),b=m(G_cry(),0x9fe8ff,{transparent:true,opacity:.6,emissive:0x2a6a9a}),v=m(Sp(.35),0x6adf6a,{emissive:0x2a8a2a});b.position.set(2.1,-.9,0);v.position.copy(b.position);g.add(p,b,v);return[g,t=>{p.rotation.y=t*.6;v.scale.setScalar(1+.25*Math.sin(t*3))}]},
()=>{const g=new T.Group(),c=m(Cy(1.4,1,1.3),0x222a38),r=m(To(1.4,.14),0x555f70),B=[0,1,2].map(i=>{const b=m(Sp(.28),0x6aff8a,{emissive:0x2aff6a,emissiveIntensity:.8});g.add(b);return b});r.rotation.x=Math.PI/2;r.position.y=.65;g.add(c,r);return[g,t=>B.forEach((b,i)=>{const u=(t*.6+i/3)%1;b.position.set(Math.sin(i*2+t)*.5,.7+u*2.2,Math.cos(i*3)*.4);b.scale.setScalar(1-u*.7)})]},
()=>{const g=new T.Group(),c=m(Cy(.9,1.5,3.2),0x2b4fb0);g.add(c);const A=new T.Color(0x2b4fb0),B=new T.Color(0xe6c25a);return[g,t=>{c.material.color.copy(A).lerp(B,(Math.sin(t*.9)+1)/2);c.rotation.y=t*.5}]},
()=>{const g=new T.Group(),H=[[0xe0c060,0xb98a30,-2.3],[0x8a5a2b,0x6b3a2a,0],[0xb5473a,0x46506a,2.3]].map(([c,r,x])=>{const h=maison(c,r);h.position.x=x;g.add(h);return h});return[g,t=>{H[0].rotation.z=.12*Math.sin(t*14);H[1].rotation.z=.06*Math.sin(t*12+1)}]},
()=>{const g=new T.Group(),h=m(Co(1.2,2.8),0x5a3ca8),b=m(Cy(2,2,.12),0x5a3ca8),s=m(Sp(.3),0xfff0a0,{emissive:0xffd860,emissiveIntensity:1});h.position.y=1.4;g.add(h,b,s);return[g,t=>{g.rotation.y=t*.7;g.position.y=.3*Math.sin(t*2);s.position.set(Math.cos(t*3)*2.2,1.2+Math.sin(t*2),Math.sin(t*3)*2.2)}]},
()=>{const g=new T.Group(),head=obj(Sp(1.4),0xe4eefc,0,0,0,1,{metalness:.7,roughness:.2}),vis=obj(Sp(1.1),0x07182e,0,0,.45),E=[-.4,.4].map(x=>obj(Sp(.18),0x4af0ff,x,.1,1.5,1,{emissive:0x4af0ff})),tip=obj(Sp(.24),0xff6a3a,0,2.1,0,1,{emissive:0xff4010});head.add(vis,...E);g.add(head,obj(Cy(.05,.05,.8),0x9fb4c8,0,1.7,0),tip,obj(To(1.6,.14),0x62d9ff,0,0,0,1,{emissive:0x1a6a9a}));return[g,t=>{head.rotation.y=Math.sin(t)*.7;E.forEach(e=>e.scale.y=Math.sin(t*2.3)>.95?.15:1);tip.material.emissiveIntensity=1+Math.sin(t*6)}]},
()=>{const g=new T.Group(),e=m(Sp(1.7),0x2b6fd0),th=m(Cy(.25,.25,3),0xdddddd),mer=m(Cy(.18,.18,3),0xff3a2a,{emissive:0xff2010});th.position.x=mer.position.x=2.4;g.add(e,th,mer);const A=new T.Color(0x2b6fd0),B=new T.Color(0xe0481c);return[g,t=>{const u=(Math.sin(t*.8)+1)/2;e.material.color.copy(A).lerp(B,u);e.material.emissive.copy(B).multiplyScalar(u*.35);mer.scale.y=.2+u*.8;mer.position.y=-1.2+u*1.5;e.rotation.y=t*.4}]},
()=>{const g=new T.Group(),R=[0,1,2,3,4].map(i=>{const r=obj(To(.75-i*.05,.13),0xd08a4a,0,-1+i*.42,0,1,{metalness:.8});r.rotation.x=Math.PI/2;g.add(r);return r}),e=obj(Sp(.65),0xdfe8ff,0,1.5,0,1,{metalness:.9,emissive:0x3a5aff});g.add(obj(Cy(.35,.5,3),0x46506a,0,0,0),e);return[g,t=>{e.material.emissiveIntensity=.4+Math.abs(Math.sin(t*7));e.scale.setScalar(1+.08*Math.sin(t*9))}]},
()=>{const g=new T.Group(),C=[0xd94a3a,0x3a6fd9,0x3fae5a].map((c,i)=>{const h=new T.Group(),k=m(Co(.55,1.3),c),f=m(Sp(.4),0xf2c9a0);k.position.y=.7;h.add(f,k);g.add(h);return h});return[g,t=>C.forEach((h,i)=>{const a=t*1.2+i*2.094;h.position.set(Math.cos(a)*1.7,Math.abs(Math.sin(t*4+i))*.4,Math.sin(a)*1.7)})]},
()=>{const g=new T.Group(),B=[0xf0c24b,0xe08a3a,0x6aa0e0,0x59e2b4].map((c,i)=>{const b=obj(G_flask(),c,(i-1.5)*1.55,.3*i,0,1.1+i*.35,{transparent:true,opacity:.8,emissive:c,emissiveIntensity:.25});g.add(b);return b});return[g,t=>B.forEach((b,i)=>b.scale.setScalar((1.1+i*.35)*(1+.18*Math.max(0,Math.sin(t*2.4-i*1.1)))))]},
()=>{const g=new T.Group(),k=m(Cy(.3,.4,1.8),0x7a4a22),f=m(Sp(1.4),0x3fae5a),o=m(G_fly(),0xf0c24b,{emissive:0x8a6210});k.position.y=-.9;f.position.y=.9;g.add(k,f,o);return[g,t=>{f.scale.setScalar(1+.07*Math.sin(t*2));o.position.set(Math.cos(t*1.5)*2.2,.5+Math.sin(t*3)*.4,Math.sin(t*1.5)*2.2);o.rotation.set(-.6,-t*1.5,0);o.scale.x=1+.4*Math.sin(t*12)}]},
()=>{const g=new T.Group(),scr=obj(new T.CylinderGeometry(2.2,2.2,1.6,32,1,true,Math.PI*.7,Math.PI*.6),0x62d9ff,0,.9,.6,1,{transparent:true,opacity:.5,side:T.DoubleSide,emissive:0x1a6a9a}),desk=obj(To(1.4,.28,10,40),0xe4eefc,0,-.3,.2,1,{metalness:.6});desk.rotation.x=Math.PI/2;g.add(scr,desk,obj(Cy(.45,.3,.7),0xee7d3b,1.6,-.4,1));[0xe0483a,0x3a7bd9,0x3fae5a].forEach((c,i)=>{const b=livre(c);b.position.set(-1.4,-.4+i*.35,1);b.rotation.y=i*.5;g.add(b)});return[g,t=>{g.rotation.y=t*.4}]},
()=>{const g=new T.Group(),tube=obj(Cy(.35,.55,2.6),0xe4eefc,-.8,.7,0,1,{metalness:.7}),b=livre(0x3a7bd9,1.9),gl=obj(Sp(.8),0x2b6fd0,1.6,.6,0),an=obj(To(1.05,.06),0xf0c24b,1.6,.6,0);tube.rotation.z=-.9;b.position.set(.2,-.8,1);b.rotation.x=.4;an.rotation.x=1.2;g.add(tube,b,gl,an);[-.5,.5].forEach(d=>{const p=obj(Cy(.07,.07,1.8),0x8a96a8,-.8+d*.7,-.25,0);p.rotation.z=d*.6;g.add(p)});return[g,t=>{g.rotation.y=t*.4;gl.rotation.y=t}]},
()=>{const g=new T.Group(),pts=[[-3,-1],[-1.5,1],[0,-.5],[1.5,1.2],[3,-.8]],S=pts.map(([x,z],i)=>{const s=m(Sp(.45),0xf0c24b,{emissive:0xf0c24b,emissiveIntensity:.2});s.position.set(x,0,z);g.add(s);return s}),cu=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,0,z))),tu=m(new T.TubeGeometry(cu,40,.08,6),0x6aa0e0,{emissive:0x2a4a90});g.add(tu);return[g,t=>S.forEach((s,i)=>{s.material.emissiveIntensity=.2+1.2*Math.max(0,Math.sin(t*2.4-i*1.1));s.position.y=.25*Math.sin(t*2+i)})]}];
/* objets table */
const BS=.88,RS=5.4,RQ=new T.Quaternion(),AX=new T.Vector3(),YA=new T.Vector3(0,1,0),OB=[],SHORT=CARDS.map(c=>c.n).concat(['Une station','Un îlot','Parcours en famille']);
const CON=[{n:'Cosmos & climat',c:0x38c8ff,m:[0,2,8,1],e:[[0,2],[2,8],[8,1],[1,0]],an:[-30,-12]},{n:'Voir et croire',c:0xb78cff,m:[4,3,7,6],e:[[4,3],[3,7],[7,6],[3,6]],an:[30,-12]},{n:'Matière & énergie',c:0xffb84a,m:[9,10,11,12,5],e:[[9,10],[10,11],[11,12],[12,5],[5,9]],an:[2,18]},{n:'Le dispositif',c:0xf0c24b,m:[13,14,15],e:[[13,14],[14,15],[15,13]],an:[0,-22]}];
const CI={},CC={};CON.forEach((c,k)=>c.m.forEach(i=>{CI[i]=k;CC[i]=c.c}));let FOC=-1;
const tex=k=>{const c=document.createElement('canvas');c.width=c.height=256;const t=new T.CanvasTexture(c),x=c.getContext('2d');x.fillStyle='#1d3d6e';x.fillRect(0,0,256,256);const i=new Image();i.onload=()=>{const s=Math.min(i.width,i.height);x.drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,256,256);t.needsUpdate=true};i.src=IMG[k];return t};
/* ---------- mondes intérieurs : ciel, sol et décor propres à chaque thème ---------- */
const GE={},gt=(k,g,h)=>GE[k]||(GE[k]=g.translate(0,h,0)),GEO=k=>({sph:()=>gt('sph',Sp(.5,12),.5),book:()=>gt('book',G_book(),.25),house:()=>gt('house',G_house(),.5),fly:()=>gt('fly',G_fly(),.5),flask:()=>gt('flask',G_flask(),.5),cry:()=>gt('cry',G_cry(),.7),drop:()=>gt('drop',G_drop(),.5),pylon:()=>gt('pylon',G_pylon(),1.5),cone:()=>gt('cone',Co(.5,1.4,8),.7),dod:()=>gt('dod',new T.DodecahedronGeometry(.6,0),.55),ico:()=>gt('ico',new T.IcosahedronGeometry(.6,0),.55),cyl:()=>gt('cyl',Cy(.14,.14,.9,8),.45)}[k]());
const MC={},mat=(c,em)=>MC[c+'|'+em]||(MC[c+'|'+em]=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.1,emissive:em?c:0,emissiveIntensity:em?.8:0}));
const BK=[0xe0483a,0x3a7bd9,0xf0c24b,0x3fae5a,0xb78cff];
const WD=[
{sk:['#050a1a','#121a3a','#2a3a70'],gr:0x20283c,sp:[{g:'sph',c:[0xdfe8ff,0x9fb4c8,0xf0c24b],n:18,m:'float',s:[.4,1],em:0},{g:'dod',c:[0x7a8aa0,0x5a6a80],n:6,m:'ground',s:[.5,1]}]},
{sk:['#2a0a08','#6a1a0c','#c04a10'],gr:0x3a1a14,sp:[{g:'cone',c:[0xff5a1f,0xffa21f,0xffd23f],n:14,m:'ground',s:[.5,1.3],em:1,fl:1},{g:'sph',c:[0xffa21f],n:8,m:'rise',s:[.15,.3],em:1}]},
{sk:['#1a0c0a','#5a2414','#c8683a'],gr:0xa4502c,sp:[{g:'dod',c:[0x8a3a20,0xb4552e,0x6a2a18],n:12,m:'ground',s:[.4,1.1]},{g:'cry',c:[0x9fe8ff],n:3,m:'ground',s:[.6,1],em:0}]},
{sk:['#06120a','#0e3a1c','#1f8a46'],gr:0x14301c,sp:[{g:'sph',c:[0x6aff8a,0x9affb0],n:20,m:'rise',s:[.2,.6],em:1},{g:'cyl',c:[0x3a5a40],n:6,m:'ground',s:[.8,1.4]}]},
{sk:['#1a1a2e','#2b3a7a','#e6c25a'],gr:0x2a2a4a,sp:[{g:'book',c:[0x2b4fb0,0xe6c25a],n:16,m:'float',s:[.3,.8],em:0}]},
{sk:['#10203a','#3a6aa0','#a8d4f0'],gr:0x4a8a3a,sp:[{g:'house',c:[0xe0c060,0x8a5a2b,0xb5473a],n:9,m:'ground',s:[.7,1.2]},{g:'sph',c:[0xffffff],n:6,m:'float',s:[.5,1],em:0}]},
{sk:['#0a0518','#2a1860','#6a4ac8'],gr:0x1c1438,sp:[{g:'cyl',c:[0xf4efe0],n:12,m:'float',s:[.8,1.4]},{g:'sph',c:[0xffe880],n:14,m:'float',s:[.15,.3],em:1}]},
{sk:['#001a14','#003a30','#00a080'],gr:0x003028,sp:[{g:'drop',c:[0x00ffa0,0x30ffd0],n:20,m:'rain',s:[.3,.8],em:1}]},
{sk:['#0a2a4a','#2a6aa0','#e0a060'],gr:0xdfe9f2,sp:[{g:'ico',c:[0xffffff,0xc8e0f4],n:12,m:'ground',s:[.5,1.2]},{g:'sph',c:[0xff6a3a],n:5,m:'float',s:[.3,.6],em:1}]},
{sk:['#0a0a1a','#20204a','#f0e060'],gr:0x2a2a3a,sp:[{g:'pylon',c:[0x8a96a8],n:6,m:'ground',s:[.8,1.4]},{g:'sph',c:[0xfff060],n:12,m:'float',s:[.2,.4],em:1}]},
{sk:['#101a2a','#3a5a3a','#c0a060'],gr:0x5a4a30,sp:[{g:'cone',c:[0xd94a3a,0x3a6fd9,0x3fae5a],n:10,m:'ground',s:[.6,1]},{g:'book',c:[0x7a5a30],n:5,m:'ground',s:[.5,.9]}]},
{sk:['#10203a','#2a4a6a','#e0c890'],gr:0x6a5a40,sp:[{g:'flask',c:[0xf0c24b,0xe08a3a,0x6aa0e0,0x59e2b4],n:12,m:'ground',s:[.5,1.3]}]},
{sk:['#0a2a1a','#2a7a4a','#a0d890'],gr:0x2a6a3a,sp:[{g:'cone',c:[0x3fae5a,0x2a8a4a,0x5fc070],n:14,m:'ground',s:[.7,1.5]},{g:'fly',c:[0xf0c24b],n:6,m:'float',s:[.3,.5]}]},
{sk:['#10203a','#2a4a7a','#d0a860'],gr:0x6a4a2a,sp:[{g:'book',c:BK,n:12,m:'ground',s:[.4,1]},{g:'sph',c:[0xffe0a0],n:6,m:'float',s:[.2,.4],em:1}]},
{sk:['#10203a','#2a4a7a','#d0a860'],gr:0x5a4a2a,sp:[{g:'book',c:BK,n:8,m:'ground',s:[.4,1]},{g:'sph',c:[0xffe0a0],n:8,m:'float',s:[.2,.4],em:1}]},
{sk:['#050a1a','#101a3a','#2a3a70'],gr:0x1c2a4a,sp:[{g:'sph',c:[0xf0c24b,0xffe08a],n:16,m:'float',s:[.2,.5],em:1}]}];
function world(n){const w=WD[n],g=new T.Group(),it=[],c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,w.sk[0]);gr.addColorStop(.5,w.sk[1]);gr.addColorStop(1,w.sk[2]);x.fillStyle=gr;x.fillRect(0,0,256,256);x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<110;i++)x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*1.5,1+Math.random()*1.5);
const dome=new T.Mesh(new T.SphereGeometry(RS-.06,32,20),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.BackSide,transparent:true,opacity:.3,depthWrite:false}));dome.renderOrder=1;
const gd=m(Cy(4.4,4.4,.2,48),w.gr,{roughness:.95,metalness:0});gd.position.y=-2.85;
w.sp.forEach(sp=>{for(let k=0;k<sp.n;k++){const me=new T.Mesh(GEO(sp.g),mat(sp.c[k%sp.c.length],sp.em)),sc=sp.s[0]+Math.random()*(sp.s[1]-sp.s[0]),a=Math.random()*6.283,q={me,m:sp.m,a,sc,fl:sp.fl,ph:Math.random()*6.28,v:.8+Math.random()*1.2,r:0,y:0};me.scale.setScalar(sc);
if(sp.m==='ground'){const r=3.1+Math.random()*1.1;me.position.set(Math.cos(a)*r,-2.75,Math.sin(a)*r);me.rotation.y=a}
else if(sp.m==='float'){q.r=Math.random()*3.3;q.y=-1.4+Math.random()*4}
else{const r=Math.random()*3.3;q.y=-2.75+Math.random()*5.5;me.position.set(Math.cos(a)*r,q.y,Math.sin(a)*r)}
g.add(me);it.push(q)}});
const f=(t,dt)=>it.forEach(q=>{const me=q.me;if(q.m==='float'){const b=q.a+t*.2*q.v;me.position.set(Math.cos(b)*q.r,q.y+Math.sin(t*q.v+q.ph)*.35,Math.sin(b)*q.r);me.rotation.y=t*q.v}else if(q.m==='ground'){if(q.fl)me.scale.y=q.sc*(1+.3*Math.sin(t*7+q.ph))}else{q.y+=(q.m==='rain'?-1:1)*dt*q.v*1.3;if(q.y<-2.75)q.y=3;if(q.y>3)q.y=-2.75;me.position.y=q.y}});
return{dome,gd,g,f}}
function mk(n,k){const g=new T.Group(),o={zt:1,zm:1,id:n,n:SHORT[n],card:CARDS[n],info:INFO[n-13],g,r:7.4,x:0,z:0,vx:0,vz:0,a:Math.random()*6.28,drag:null,tr:[],sel:{},ring:[]};g.userData.o=o;
const inn=new T.Group(),pf=new T.Group(),key=n<13?'c'+n:INFO[n-13].img,plat=m(Cy(2.9,3.1,.5,40),0x16335f,{metalness:.3}),ph=m(new T.CircleGeometry(2.6,40),0xffffff,{map:tex(key),roughness:.7,metalness:0}),
gm=new T.ShaderMaterial({uniforms:{c:{value:new T.Color(0x9fd0ff)},k:{value:1}},transparent:true,depthWrite:false,vertexShader:'varying vec3 vN,vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}',fragmentShader:'uniform vec3 c;uniform float k;varying vec3 vN,vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2);gl_FragColor=vec4(c,(f*.85+.07)*k);}'}),
gl=new T.Mesh(new T.SphereGeometry(RS,40,28),gm),sh=new T.Mesh(new T.CircleGeometry(RS+1.2,40),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.4})),e=m(To(RS+.9,.09,8,64),CC[n],{emissive:CC[n],emissiveIntensity:.9});
ph.rotation.x=-Math.PI/2;ph.position.y=.26;pf.position.y=-2.7;pf.add(plat,ph);
for(let q=0;q<3;q++){const a=q*2.094+.5,u=new T.Group(),sf=m(To(.75,.09,8,32),0x62d9ff,{emissive:0x1a6a9a});sf.rotation.x=Math.PI/2;sf.position.y=.2;u.add(sf);for(let b=0;b<5;b++){const bk=livre(BK[b],.75);bk.position.set(0,.3+b*.2,0);bk.rotation.y=b*.45;u.add(bk)}u.position.set(Math.cos(a)*2.2,.65,Math.sin(a)*2.2);u.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));pf.add(u)}
gl.renderOrder=2;const W=world(n);inn.add(W.dome,W.gd,pf,W.g,gl);o.dm=W.dome.material;o.wg=W.g;o.wf=W.f;inn.position.y=RS;sh.rotation.x=e.rotation.x=-Math.PI/2;sh.position.y=.06;e.position.y=.12;o.bl=inn;o.gm=gm;o.pf=pf;g.add(sh,e,inn);const gd0=disc(CC[n],RS+5.5,.55);gd0.position.y=.09;g.add(gd0);const gt=spr(0xffffff,3.4,.75);gt.position.set(-RS*.42,RS*.55,RS*.55);inn.add(gt);
o.fl=new T.Group();for(let s=0;s<4;s++){const w=new T.Group(),l=lab(o.n,[8,1.3],46);l.rotation.x=-Math.PI/2;l.position.set(0,.65,7.9);w.add(l);w.rotation.y=s*Math.PI/2;o.fl.add(w)}g.add(o.fl);o.pl=plabel(o.n,CC[n]);o.pl.position.set(0,RS*2+3.6,0);g.add(o.pl);
const [p,f]=PR[n]();p.position.y=-.4;p.scale.setScalar(.8);inn.add(p);o.p=p;o.f=f;o.tg=new T.Group();o.tg.position.y=RS+1;g.add(o.tg);
for(let s=0;s<4;s++){const r=m(To(7,.16,8,64),SC[s],{emissive:SC[s],emissiveIntensity:1});r.rotation.x=Math.PI/2;r.position.y=.3;r.visible=false;g.add(r);o.ring.push(r)}
sc.add(g);return o}
const ORD=[].concat(CON[0].m,CON[1].m,CON[2].m),POS={};ORD.forEach((id,k)=>{const a=(173+k*27.69)*Math.PI/180;POS[id]=[Math.cos(a)*42,Math.sin(a)*26]});CON[3].m.forEach((id,k)=>{const a=(.9+k*2.094);POS[id]=[Math.cos(a)*25,Math.sin(a)*19]});
for(let n=0;n<16;n++){const o=mk(n);o.x=POS[n][0];o.z=POS[n][1];OB.push(o)}
const EMB={x:0,z:0,r:13.5},ED=[],ctr={x:0,z:0};
CON.forEach((c,k)=>{const n=c.m.length,E=[];for(let i=0;i<n;i++){if(n>2)E.push([c.m[i],c.m[(i+1)%n]]);if(n>=4&&(n>4||i<2))E.push([c.m[i],c.m[(i+2)%n]])}c.e=E;E.forEach(([a,b])=>ED.push({a:OB[a],b:OB[b],c:c.c,k,w:1}))});
const n0=sc.children.length;const NE=ED.length,mkR=add=>{const P=new Float32Array(NE*12),C=new Float32Array(NE*12),I=new Uint16Array(NE*6),g=new T.BufferGeometry();for(let i=0;i<NE;i++){const b=i*4;I.set([b,b+1,b+2,b+2,b+1,b+3],i*6)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(new T.BufferAttribute(I,1));const me=new T.Mesh(g,new T.MeshBasicMaterial(add?{vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}:{vertexColors:true,side:T.DoubleSide}));me.frustumCulled=false;if(!add)me.renderOrder=1;sc.add(me);return{P,C,g}},RC=mkR(0),RG=mkR(1);
const NPU=40,PU=[...Array(NPU)].map((_,i)=>({e:i%ED.length,u:Math.random(),v:.1+Math.random()*.16})),PPm=new Float32Array(NPU*3),PPc=new Float32Array(NPU*3),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(PPm,3));pg.setAttribute('color',new T.BufferAttribute(PPc,3));
const pts=new T.Points(pg,new T.PointsMaterial({size:2.6,map:GLOW,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));pts.frustumCulled=false;sc.add(pts);
const LIENS=sc.children.slice(n0);function updEdges(dt){LIENS.forEach(l=>l.visible=FOC>=0);ED.forEach((e,i)=>{const dim=FOC<0||FOC===e.k?1:.18,f=e.w*dim,c=new T.Color(e.c),dx=e.b.x-e.a.x,dz=e.b.z-e.a.z,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;[[RC,.16,1],[RG,.8,.2]].forEach(([Q,w,k])=>{const o=i*12;Q.P.set([e.a.x+nx*w,.4,e.a.z+nz*w,e.a.x-nx*w,.4,e.a.z-nz*w,e.b.x+nx*w,.4,e.b.z+nz*w,e.b.x-nx*w,.4,e.b.z-nz*w],o);for(let v=0;v<4;v++)Q.C.set([c.r*f*k,c.g*f*k,c.b*f*k],o+v*3)})});[RC,RG].forEach(Q=>{Q.g.attributes.position.needsUpdate=Q.g.attributes.color.needsUpdate=true});
PU.forEach((q,i)=>{q.u+=q.v*dt;if(q.u>1){q.u=0;q.e=(Math.random()*ED.length)|0}const e=ED[q.e],f=(FOC<0||FOC===e.k?1:.12)*Math.min(1,e.w+.6),c=new T.Color(e.c);PPm.set([e.a.x+(e.b.x-e.a.x)*q.u,.5,e.a.z+(e.b.z-e.a.z)*q.u],i*3);PPc.set([c.r*f,c.g*f,c.b*f],i*3)});pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true;}
updEdges(0);
function setFocus(k){FOC=k;if(k>=0){const c=CON[k],n=c.m.length,r=n>4?12.5:(n>3?10:8.5);}toast(k<0?'Constellations masquées':'Constellation : '+CON[k].n)}
function toast(t){const e=$('#status');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2800)}
/* ---------- panneaux (un par côté de table) ---------- */
const PN=[],HT=[],panels=$('#panels');
for(let s=0;s<4;s++){const h=document.createElement('div');h.className='hint';h.textContent='Touchez un îlot pour l’explorer';panels.appendChild(h);HT[s]=h}
function place(el,s,w,h){const k=Math.min(innerWidth/1600,innerHeight/1020),mg=14*k,W=w*k,H=h*k,vw=innerWidth,vh=innerHeight;let cx,cy,a;if(s==0){cx=vw/2;cy=vh-H/2-mg;a=0}else if(s==2){cx=vw/2;cy=H/2+mg;a=180}else if(s==1){cx=vw-H/2-mg;cy=vh/2;a=-90}else{cx=H/2+mg;cy=vh/2;a=90}el.style.transform=`translate(${cx}px,${cy}px) rotate(${a}deg) scale(${k}) translate(-50%,-50%)`}
function placeCtl(el,s){const k=Math.min(innerWidth/1600,innerHeight/1020),vw=innerWidth,vh=innerHeight;let ex,ey,a,L;if(s==0){ex=vw/2;ey=vh;a=0;L=vw}else if(s==2){ex=vw/2;ey=0;a=180;L=vw}else if(s==1){ex=vw;ey=vh/2;a=-90;L=vh}else{ex=0;ey=vh/2;a=90;L=vh}el.style.transform=`translate(${ex}px,${ey}px) rotate(${a}deg) scale(${k}) translate(${L/2/k-204}px,-250px)`}
function layout(){const kk=Math.min(innerWidth/1600,innerHeight/1020);$('#ui').style.setProperty('--k',kk+'px');for(let s=0;s<4;s++){place(HT[s],s,420,40);if(PN[s])place(PN[s].el,s,580,400);if(CT[s])placeCtl(CT[s],s);if(KBS[s])place(KBS[s].el,s,640,330)}}
const NAMES=['Bleu','Violet','Orange','Vert'],SEAT=NAMES.map(n=>({name:n,pts:0,seen:new Set(),rx:{}})),CT=[],KBS={};let flash=0;
function award(s,key,n,p){const S=SEAT[s];if(S.seen.has(key))return false;S.seen.add(key);S.pts+=n;if(p)p.gain=n;return true}
function hof(){try{return JSON.parse(localStorage.getItem('parallaxe.hof')||'[]')}catch(_){return[]}}
function bank(){const L=hof();SEAT.forEach(S=>{if(S.pts>0)L.push({n:S.name,p:S.pts})});L.sort((a,b)=>b.p-a.p);try{localStorage.setItem('parallaxe.hof',JSON.stringify(L.slice(0,10)))}catch(_){}}
function newGame(){bank();FOC=-1;SEAT.forEach((S,i)=>{S.pts=0;S.seen=new Set();S.rx={};S.name=NAMES[i]});for(let s=0;s<4;s++){closeP(s);closeKB(s)}OB.forEach(o=>{o.tr.forEach(x=>o.tg.remove(x));o.tr=[]});ctlPaint()}
function mix(){const H=OB.map(o=>[o.hx,o.hz,o.k]).sort(()=>Math.random()-.5);OB.forEach((o,i)=>{[o.hx,o.hz,o.k]=H[i];o.drag=null;o.pinch=null;o.zt=1});flash=1}function mixAncien(){OB.forEach(o=>{const a=Math.random()*6.283,v=28+Math.random()*18;o.vx=Math.cos(a)*v;o.vz=Math.sin(a)*v;o.boost=1.6;o.drag=null;o.pinch=null;o.zt=1});flash=1}
function openP(o,s,mode){let p=PN[s];if(p&&p.o)p.o.ring[s].visible=false;if(!p){const el=document.createElement('div');el.className='pn';el.dataset.s=s;el.style.setProperty('--c',SH(s));panels.appendChild(el);p=PN[s]={el,s};HT[s].style.display='none'}p.o=o||null;p.mode=mode||'';p.k=0;p.di=0;p.v=new Set([0]);p.q=null;p.gain=0;if(o){o.ring[s].visible=true;if(o.card)award(s,o.id+':0',1,p)}paint(s);layout()}
function closeP(s){const p=PN[s];if(!p)return;if(p.o)p.o.ring[s].visible=false;p.el.remove();PN[s]=null;HT[s].style.display=''}
function paint(s){const p=PN[s],o=p.o;let h;
if(p.mode==='score'){const L=SEAT.map((S,i)=>[S,i]).sort((a,b)=>b[0].pts-a[0].pts),top=L[0][0].pts,H=hof().slice(0,5);p.el.innerHTML=`<div class="hd"><i></i>Scores · défiez-vous !<button class="x" data-a="x" aria-label="Fermer">×</button></div><div class="sb">${L.map(([S,i],r)=>`<div class="sr" style="--c:${SH(i)}"><b>${r+1}</b><i></i><span>${S.name}</span><em>★ ${S.pts}</em><u style="width:${top?S.pts/top*100:0}%"></u></div>`).join('')}</div><div class="hf"><small>Meilleurs scores de la table</small>${H.length?H.map((x,k)=>`<span>${k+1}. ${x.n} · ${x.p}</span>`).join(''):'<span>Aucun score enregistré pour l’instant.</span>'}</div><button class="btn2" data-a="ng">Nouvelle partie</button>`;return}
const c=o.card;h=`<div class="hd"><i></i>${o.n}<span class="pt">★ ${SEAT[s].pts}${p.gain?`<em>+${p.gain}</em>`:''}</span><button class="zb" data-a="z">Zoom</button><button class="x" data-a="x" aria-label="Fermer">×</button></div>`;
if(c){h+=`<div class="tb">${STEPS.map((x,k)=>`<button class="${k===p.k?'on':''}${p.v.has(k)?' s':''}" data-a="t" data-k="${k}"><b>${k+1}</b>${x[0]}</button>`).join('')}</div><div class="bd"><small>${STEPS[p.k][1]}</small>`;
if(p.k<3)h+=`<p>${[c.r,c.e,c.m][p.k]}</p>`;else if(p.k===3)h+=`<div class="qs">${QS.map((x,k)=>`<button class="q${p.q===k?' on':''}" data-a="q" data-k="${k}">${x[0]}</button>`).join('')}</div>`+(p.q!=null?`<div class="kw">${QS[p.q][1]}</div>`:'');
else h+=`<div class="rx">${RX.map((x,k)=>`<button data-a="r" data-k="${k}">${x}</button>`).join('')}</div><div class="tr">${o.tr.length?'Traces laissées sur cet îlot : '+o.tr.length:'Laissez la première trace : une bulle apparaît au-dessus de l’îlot.'}</div>`;h+='</div>'}
else{const I=o.info;h+=`<div class="inf"><img src="${IMG[I.img]}" alt=""><div class="il">${I.it.map((x,k)=>`<button class="it${k===p.di?' on':''}" data-a="i" data-k="${k}">${x[0]}</button>`).join('')}</div></div><div class="det">${I.it[p.di][1]}</div>`}
p.el.innerHTML=h}
panels.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=+b.closest('.pn').dataset.s,p=PN[s],a=b.dataset.a,k=+b.dataset.k,o=p.o;p.gain=0;if(a==='x')return closeP(s);if(a==='ng'){newGame();return}
if(a==='z'){o.zt=o.zt>1.5?1:3}else if(a==='t'){p.k=k;p.v.add(k);if(award(s,o.id+':'+k,1,p)&&[0,1,2,3,4].every(j=>SEAT[s].seen.has(o.id+':'+j))&&award(s,o.id+':done',5,p))p.gain=6}
else if(a==='q'){p.q=k;award(s,o.id+':q',2,p)}else if(a==='i'){p.di=k;award(s,o.id+':i'+k,1,p)}
else if(a==='r'){const t=m(Sp(.7),SC[s],{emissive:SC[s],emissiveIntensity:.9,roughness:.2});t.userData.ph=Math.random()*6.28;o.tg.add(t);o.tr.push(t);if(o.tr.length>14)o.tg.remove(o.tr.shift());const n=SEAT[s].rx[o.id]||0;if(n<3){SEAT[s].rx[o.id]=n+1;SEAT[s].pts+=3;p.gain=3}}
paint(s)});
/* commandes par côté : Mixer · Scores · Nom */
for(let s=0;s<4;s++){const el=document.createElement('div');el.className='ctl';el.dataset.s=s;el.style.setProperty('--c',SH(s));el.innerHTML='<button data-a="mix">Mixer</button><button data-a="sc">Scores</button><button data-a="con">Constellations</button><button data-a="nm"></button>';$('#ui').appendChild(el);CT[s]=el}
function ctlPaint(){CT.forEach((el,s)=>el.querySelector('[data-a=nm]').textContent='✎ '+SEAT[s].name)}ctlPaint();
function openKB(s){closeKB(s);const el=document.createElement('div');el.className='kb';el.dataset.s=s;el.style.setProperty('--c',SH(s));const R=['AZERTYUIOP','QSDFGHJKLM','WXCVBN'];el.innerHTML='<div class="kt"></div>'+R.map((r,i)=>`<div class="kr">${[...r].map(c=>`<button data-c="${c}">${c}</button>`).join('')}${i==2?'<button data-c="⌫" class="w">⌫</button>':''}</div>`).join('')+'<div class="kr"><button data-c="␣" class="w2">Espace</button><button data-c="OK" class="w2 ok">OK</button></div>';$('#ui').appendChild(el);KBS[s]={el,t:''};kt(s);layout()}
function kt(s){KBS[s].el.querySelector('.kt').textContent=KBS[s].t||'Saisissez votre nom'}
function closeKB(s){if(KBS[s]){KBS[s].el.remove();delete KBS[s]}}
$('#ui').addEventListener('click',e=>{let b=e.target.closest('.ctl button');if(b){const s=+b.parentNode.dataset.s,a=b.dataset.a;if(a==='mix'){FOC=-1;mix();toast('Mélange en cours')}else if(a==='con')setFocus(FOC>=CON.length-1?-1:FOC+1);else if(a==='sc'){PN[s]&&PN[s].mode==='score'?closeP(s):openP(null,s,'score')}else openKB(s);return}
b=e.target.closest('.kb button');if(!b)return;const s=+b.closest('.kb').dataset.s,K=KBS[s],c=b.dataset.c;if(c==='OK'){SEAT[s].name=K.t.trim()||SEAT[s].name;closeKB(s);ctlPaint();if(PN[s]&&PN[s].mode==='score')paint(s)}else{if(c==='⌫')K.t=K.t.slice(0,-1);else if(K.t.length<12)K.t+=c==='␣'?' ':c;kt(s)}});
$('#tools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='set')$('#set').classList.toggle('on');else fsT()});
$('#set').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.t;if(a==='view'){VIEW=VIEW?0:1;b.textContent='Vue : '+(VIEW?'Dessus (table réelle)':'Table 3D');toast(VIEW?'Vue de dessus':'Vue table 3D')}else if(a==='fs')fsT();else if(a==='ng'){newGame();toast('Nouvelle partie')}$('#set').classList.remove('on')});
function fsT(){try{const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();r&&r.catch&&r.catch(()=>{})}catch(_){}}
addEventListener('pointerdown',()=>{try{const r=document.documentElement.requestFullscreen&&!document.fullscreenElement&&document.documentElement.requestFullscreen();r&&r.catch&&r.catch(()=>{})}catch(_){}},{once:true});
/* ---------- multi-touch : chacun déplace ou ouvre un îlot ---------- */
const ray=new T.Raycaster(),pln=new T.Plane(new T.Vector3(0,1,0),0),P={};let idle=0;
const wp=e=>{ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),cam);const p=new T.Vector3();ray.ray.intersectPlane(pln,p);return p};
const sideOf=p=>Math.abs(p.z)/41.25>=Math.abs(p.x)/55?(p.z>0?0:2):(p.x>0?1:3);
cv.addEventListener('pointerdown',e=>{idle=0;cv.setPointerCapture(e.pointerId);const p=wp(e);ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),cam);const h=ray.intersectObjects(OB.map(o=>o.g),true)[0];let o=null;if(h){let q=h.object;while(q&&!q.userData.o)q=q.parent;o=q&&q.userData.o}
if(o&&o.drag==null){o.drag=e.pointerId;o.vx=o.vz=0;P[e.pointerId]={o,dx:o.x-p.x,dz:o.z-p.z,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,t:performance.now(),mv:0,tx:o.x,tz:o.z}}else if(o&&!o.pinch&&P[o.drag]){const a=P[o.drag];a.mv=1;o.pinch={a:o.drag,b:e.pointerId,d0:Math.max(30,Math.hypot(a.cx-e.clientX,a.cy-e.clientY)),z0:o.zt};P[e.pointerId]={o,pin:1,cx:e.clientX,cy:e.clientY,t:0,mv:1}}});
cv.addEventListener('pointermove',e=>{const q=P[e.pointerId];if(!q)return;idle=0;q.cx=e.clientX;q.cy=e.clientY;const o=q.o;if(o.pinch){const A=P[o.pinch.a],B=P[o.pinch.b];if(A&&B)o.zt=Math.min(3.6,Math.max(1,o.pinch.z0*Math.hypot(A.cx-B.cx,A.cy-B.cy)/o.pinch.d0));return}if(q.pin)return;const p=wp(e);q.tx=p.x+q.dx;q.tz=p.z+q.dz;if(Math.hypot(e.clientX-q.sx,e.clientY-q.sy)>14)q.mv=1});
const up=(e,c)=>{const q=P[e.pointerId];if(!q)return;const o=q.o;delete P[e.pointerId];if(q.pin){o.pinch=null;return}if(q.mv){o.hx=o.x;o.hz=o.z}o.pinch=null;o.drag=null;if(!c&&!q.mv&&performance.now()-q.t<700){const n=performance.now();if(o.lt&&n-o.lt<380){o.zt=o.zt>1.5?1:3;o.lt=0}else{o.lt=n;openP(o,sideOf(wp(e)))}}};
cv.addEventListener('pointerup',e=>up(e));cv.addEventListener('pointercancel',e=>up(e,1));addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),cam);const h=ray.intersectObjects(OB.map(o=>o.g),true)[0];if(!h)return;let q=h.object;while(q&&!q.userData.o)q=q.parent;const o=q&&q.userData.o;if(o)o.zt=Math.min(3.6,Math.max(1,o.zt*Math.exp(-e.deltaY*.002)))},{passive:false});
/* ===== AVATAR : explorer la Cité à la troisième personne ===== */
const AV={m:0,t:0,x:0,z:0,hd:Math.PI,cy:0,cp:.3,dist:7.4,ph:0,sp:0,lk:9,vis:new Set(),cur:-1,dis:-1,key:{},jx:0,jy:0,MS:1,init:false,SG:[],fov0:38,ptr:{}};
const AVR=new T.Group(),AVW=new T.Group(),AVM=new T.Group(),AVC=new T.Group();sc.add(AVR);AVR.add(AVW,AVM,AVC);AVW.visible=false;AVC.visible=false;
const PIM=[[[292,305],[345,360],[420,445],[470,510],[540,598]],[[190,268],[300,285],[420,272]],[[5,335],[95,305],[190,285]],[[310,302],[450,322],[560,345],[660,362]],[[0,470],[90,520],[190,560],[300,598]],[[235,258],[300,262],[330,292],[300,310]],[[505,515],[520,450],[575,420],[640,415]]];
const PCOL=[0x62e6ff,0xffb347,0xe070e8,0x62e6ff,0xffb347,0xffb347,0x62e6ff];
const hx6=c=>'#'+c.toString(16).padStart(6,'0');
const i2w=(x,y)=>{const W=innerWidth,H=innerHeight,k=Math.max(W/800,H/600),r=new T.Raycaster(),p=new T.Vector3();cam.updateMatrixWorld();r.setFromCamera(new T.Vector2(((W-800*k)/2+x*k)/W*2-1,1-((H-600*k)/2+y*k)/H*2),cam);return r.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p)?p:null};
const AVBEAM=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),im=x.createImageData(64,256);for(let y=0;y<256;y++)for(let u=0;u<64;u++){const h=Math.exp(-Math.pow((u-31.5)/12,2)),v=Math.pow(y/255,1.8),i=(y*64+u)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=255*h*v}x.putImageData(im,0,0);return new T.CanvasTexture(c)})();
const AVSKY=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#03061f');g.addColorStop(.26,'#161050');g.addColorStop(.40,'#5a2a86');g.addColorStop(.475,'#d6527f');g.addColorStop(.5,'#ff8f7a');g.addColorStop(.506,'#2a1d4e');g.addColorStop(1,'#0a0f26');x.fillStyle=g;x.fillRect(0,0,1024,512);for(let i=0;i<520;i++){x.fillStyle='rgba(255,255,255,'+(.25+Math.random()*.75)+')';const s=Math.random()<.1?2:1;x.fillRect(Math.random()*1024,Math.random()*190,s,s)}return new T.CanvasTexture(c)})();
const AVSKYM=new T.Mesh(new T.SphereGeometry(1500,32,16),new T.MeshBasicMaterial({map:AVSKY,side:T.BackSide,depthWrite:false,fog:false}));AVSKYM.visible=false;AVSKYM.renderOrder=-5;AVR.add(AVSKYM);
const AVFAC=(()=>{const t=new T.TextureLoader().load('images/m19.webp');t.wrapS=T.MirroredRepeatWrapping;t.repeat.x=3;t.offset.x=-1;t.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;return t})();
const gmat=(c,r=.7,m=.2)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const fmerge2=gs=>{const P=[],N=[],I=[];let o=0;gs.forEach(g=>{const p=g.attributes.position.array,n=g.attributes.normal.array,ix=g.index.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<ix.length;i++)I.push(ix[i]+o);o+=p.length/3});const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setIndex(I);return G};
const ribbon=(a,b,w,h,y)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),g=new T.BoxGeometry(l,h,w);g.rotateY(-Math.atan2(b[1]-a[1],b[0]-a[0]));g.translate((a[0]+b[0])/2,y,(a[1]+b[1])/2);return g};
let FIGN=0;
const MVSOL=new WeakMap(),MVV=new T.Vector3(),MVS=new T.Vector3();
function mvSol(root,x,z){let c=MVSOL.get(root);if(!c||performance.now()-c.t>4000){c={t:performance.now(),l:[]};root.updateMatrixWorld();root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;const G_=o.geometry;if(!G_||!G_.attributes||!G_.attributes.position)return;if(!G_.boundingBox)G_.computeBoundingBox();if(!G_.boundingBox)return;const B_=G_.boundingBox.clone().applyMatrix4(o.matrixWorld);if(B_.max.y>-.05&&B_.max.y<.45&&B_.max.y-B_.min.y<.5&&B_.max.x-B_.min.x>2.5&&B_.max.z-B_.min.z>2.5)c.l.push(B_)});MVSOL.set(root,c)}
let h=0;for(const q of c.l)if(x>q.min.x&&x<q.max.x&&z>q.min.z&&z<q.max.z&&q.max.y>h)h=q.max.y;return h}
function mvTote(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#f1e8d4';x.fillRect(0,0,256,256);x.textAlign='center';const O=(X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};x.fillStyle='#cfd5dd';x.fillRect(92,108,72,62);x.fillRect(62,112,30,18);x.fillRect(164,112,30,18);x.fillRect(98,165,22,24);x.fillRect(136,165,22,24);O(128,70,48,'#cfd5dd');O(128,70,34,'#17335c');O(116,60,9,'#8fd8ff');x.fillStyle='#c8101c';x.fillRect(112,128,32,20);x.fillStyle='#17335c';x.font='700 38px system-ui';x.fillText('Bibliothèque',128,222);
const g=new T.Group(),add=(w,h,d,m,px,py,pz)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(px,py,pz);g.add(q)},F=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}),P=new T.MeshBasicMaterial({color:0xe2d6bc});
add(.34,.36,.12,[P,P,P,P,F,F],0,0,0);add(.22,.14,.07,new T.MeshBasicMaterial({color:0xc8101c}),0,.21,0);[-.11,.11].forEach(k=>add(.02,.3,.02,P,k,.31,0));g.position.set(.43,.86,-.06);return g}
function mvVie(f,b,av){const m=f.t.children[0],ph=Math.random()*9;let lx,lz,still=0,tote=null;
m.onBeforeRender=()=>{const n=performance.now()/1000;f.g.getWorldPosition(MVV);let r=f.g;while(r.parent)r=r.parent;f.g.getWorldScale(MVS);
b.position.y=Math.max(0,mvSol(r,MVV.x,MVV.z)-MVV.y)/(MVS.y||1);
if(av){if(window.MVtote&&!tote){tote=mvTote();b.add(tote)}if(tote)tote.visible=!!window.MVtote;return}
if(lx===undefined||Math.hypot(MVV.x-lx,MVV.z-lz)>.004){still=n}lx=MVV.x;lz=MVV.z;
if(n-still>.6){f.t.rotation.y=Math.sin(n*.7+ph)*.3;f.aR.rotation.x=-Math.max(0,Math.sin(n*1.3+ph))*.7;f.aL.rotation.x=Math.sin(n*.9+ph)*.15;b.position.x=Math.sin(n*.8+ph)*.05}else{f.t.rotation.y=0;b.position.x=0}}}

const MVG={},mvGeo=(k,f)=>MVG[k]||(MVG[k]=f());
function figure(o){const av=o.suit===0x16295a||!!o.me,kind=o.kind!=null?o.kind:(av?0:FIGN++%3),girl=kind===1||(kind===2&&o.kind==null&&FIGN%2),w=girl?.86:1,
g=new T.Group(),b=new T.Group(),t=new T.Group();g.add(b);b.add(t);t.position.y=1.18;
const M=(c,r=.82)=>new T.MeshStandardMaterial({color:c,roughness:r}),S=M(o.skin,.6),U=M(o.suit),P=M(o.pants),H=M(o.hair===0x1c1f33?0x3a2616:o.hair,.55),K=M(0x241a15,.5),W=M(0xf4f1ea,.4),Li=M(girl?0xb4555a:0x9c5c52,.5),IR=M([0x4a2f1c,0x2f4a63,0x3f5236][FIGN%3],.3),SO=M(0xdedad2),CH=M(0x17120f,.45);
const add=(geo,mt,x,y,z,p,sx=1,sy=1,sz=1)=>{const q=new T.Mesh(geo,mt);q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.castShadow=true;p.add(q);return q},
S8=r=>mvGeo('s'+r,()=>new T.SphereGeometry(r,r>.05?20:10,r>.05?16:8)),C=(a,c,h)=>mvGeo('c'+a+'_'+c+'_'+h,()=>new T.CylinderGeometry(a,c,h,14)),
Lt=(k,p,n=20)=>mvGeo(k,()=>new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),n));
/* buste : hanches, taille, poitrine, épaules arrondies */
add(girl?Lt('tf',[[.001,-.31],[.13,-.3],[.15,-.22],[.108,-.08],[.12,.03],[.158,.12],[.16,.2],[.14,.27],[.085,.31],[.045,.33],[.001,.335]]):Lt('th',[[.001,-.31],[.132,-.3],[.14,-.2],[.132,-.08],[.155,.06],[.188,.17],[.19,.23],[.15,.29],[.08,.32],[.048,.335],[.001,.34]]),U,0,0,0,t,1,1,.68);
add(S8(.15),girl?U:P,0,-.27,0,t,girl?1.02:.93,.62,.72);
if(girl)add(Lt('jupe',[[.001,-.56],[.2,-.56],[.165,-.42],[.135,-.27],[.001,-.26]]),P,0,0,0,t,1,1,.76);
else add(C(.148,.15,.04),K,0,-.215,0,t,1,1,.73);
add(C(.046,.056,.13),S,0,.37,-.005,t);
add(mvGeo('col',()=>new T.TorusGeometry(.058,.014,8,20)),W,0,.322,0,t).rotation.x=1.45;
if(!girl&&!av)[-.02,.07,.16].forEach(y=>add(S8(.009),W,0,y,.108+(y>0?.012:0),t));
/* tête : crâne, mâchoire et menton */
const hd=new T.Group();hd.position.y=.515;t.add(hd);hd.scale.setScalar(kind===2?1.2:.94);
add(mvGeo('tete',()=>{const q=new T.SphereGeometry(.122,28,22),a=q.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const d=Math.max(0,-y/.122);x*=.9*(1-.3*d*d);y*=1.16;if(z>0)z*=1-.08*d*d+(d>.75?.06:0);else z*=1-.28*d;a.setXYZ(i,x,y,z)}q.computeVertexNormals();return q}),S,0,0,0,hd);
[-1,1].forEach(a=>{add(S8(.017),W,a*.038,.014,.104,hd,1.25,.7,.55);add(S8(.0085),IR,a*.038,.014,.1135,hd,1,1,.6);add(S8(.004),CH,a*.038,.014,.119,hd);
add(S8(.019),S,a*.038,.027,.103,hd,1.3,.35,.75);add(mvGeo('sour',()=>new T.BoxGeometry(.04,.007,.012)),H,a*.04,.049,.109,hd).rotation.z=-a*.1;
add(S8(.026),S,a*.11,0,-.008,hd,.4,1.05,.72)});
add(C(.007,.015,.05),S,0,-.008,.113,hd).rotation.x=-.32;add(S8(.015),S,0,-.031,.117,hd,1.15,.8,.9);
add(S8(.02),Li,0,-.066,.098,hd,1.15,.27,.55);add(S8(.018),Li,0,-.076,.097,hd,1.05,.3,.55);
/* cheveux */
add(mvGeo('calotte',()=>new T.SphereGeometry(.128,28,16,0,6.284,0,1.36)),H,0,.022,-.01,hd,.96,1.14,1.05).rotation.x=-.42;
add(S8(.1),H,0,.008,-.036,hd,1.05,1.12,.86);
if(girl){add(S8(.11),H,0,-.085,-.062,hd,1.12,1.45,.6);[-1,1].forEach(a=>add(S8(.045),H,a*.093,-.045,-.012,hd,.6,2.1,.9));if(FIGN%2)add(S8(.058),H,0,.11,-.105,hd)}
else add(S8(.06),H,.015,.112,.052,hd,1.35,.5,.9).rotation.z=-.18;
const joint=(p,y)=>{const j=new T.Group();j.position.y=y;p.add(j);p.userData.k=j;return j},
leg=a=>{const p=new T.Group();p.position.set(a*.085*w,.9,0);b.add(p);const J=girl?S:P;
add(Lt('cuisse',[[.001,-.45],[.052,-.44],[.056,-.34],[.074,-.18],[.084,-.05],[.07,.03],[.001,.05]],14),J,0,0,0,p);
const k=joint(p,-.43);add(S8(.052),J,0,0,0,k);
add(Lt('mollet',[[.001,-.41],[.034,-.4],[.037,-.33],[.058,-.16],[.055,-.06],[.05,0],[.001,.03]],14),J,0,0,0,k);
add(S8(.06),CH,0,-.408,.045,k,.92,.7,1.95);add(C(.058,.058,.022),SO,0,-.446,.045,k,.95,1,1.95);return p},
arm=a=>{const p=new T.Group();p.position.set(a*.21*w,1.42,0);p.rotation.z=a*.085;b.add(p);
add(S8(.057),U,-a*.008,-.022,0,p,1,1.1,1);add(Lt('bras',[[.001,-.3],[.035,-.29],[.042,-.17],[.051,-.04],[.001,.02]],14),U,0,0,0,p);
const k=joint(p,-.29);add(S8(.035),U,0,0,0,k);add(Lt('avb',[[.001,-.25],[.022,-.245],[.033,-.1],[.037,0],[.001,.02]],14),U,0,0,0,k);
add(C(.025,.025,.022),W,0,-.243,0,k);add(S8(.031),S,0,-.284,0,k,.6,1.2,.95);
[-.021,-.007,.007,.021].forEach((z,i)=>add(C(.0062,.0052,i===0||i===3?.042:.052),S,0,-.333,z,k));
add(C(.0075,.006,.042),S,-a*.008,-.29,.033,k).rotation.x=-.55;return p};
if(!av)g.scale.set(.94+Math.random()*.1,.92+Math.random()*.15,.94+Math.random()*.1);
if(av){const sac=(w_,h_,d_,r,c,y,z)=>{const q=new T.Shape(),x=w_/2-r,v=h_/2-r;q.absarc(x,v,r,0,Math.PI/2);q.absarc(-x,v,r,Math.PI/2,Math.PI);q.absarc(-x,-v,r,Math.PI,Math.PI*1.5);q.absarc(x,-v,r,Math.PI*1.5,Math.PI*2);const geo=new T.ExtrudeGeometry(q,{depth:d_,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3});geo.translate(0,0,-d_/2);add(geo,M(c),0,y,z,t)};sac(.21,.29,.07,.06,0xf0c24b,.03,-.172);sac(.15,.11,.02,.035,0xd9ab35,-.04,-.23);[-1,1].forEach(a=>add(C(.014,.014,.34),K,a*.1,.11,.112,t).rotation.x=-.12);const glow=new T.MeshBasicMaterial({color:0x5fe8ff});add(new T.TorusGeometry(.15,.012,8,24,3.14),glow,0,.02,0,hd);[-1,1].forEach(a=>add(S8(.034),glow,a*.132,0,-.006,hd));add(new T.TorusGeometry(.42,.025,8,40),glow,0,.04,0,g).rotation.x=1.57}
const f={g,t,lL:leg(-1),lR:leg(1),aL:arm(-1),aR:arm(1)};mvVie(f,b,av);if(kind===2)b.scale.setScalar(.7);else if(girl)b.scale.setScalar(.95);return f}
function dog(col){const g=new T.Group(),M=new T.MeshStandardMaterial({color:col,roughness:.95}),K=new T.MeshBasicMaterial({color:0x111111}),add=(geo,mt,x,y,z,p=g)=>{const q=new T.Mesh(geo,mt);q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
add(new T.SphereGeometry(.22,14,10),M,0,.5,0).scale.set(.85,.9,1.9);add(new T.SphereGeometry(.16,14,10),M,0,.73,.45);add(new T.SphereGeometry(.09,10,8),M,0,.69,.59).scale.z=1.4;add(new T.SphereGeometry(.035,8,6),K,0,.71,.71);
[-1,1].forEach(a=>{add(new T.SphereGeometry(.07,8,6),M,a*.13,.76,.42).scale.set(.45,1.5,.8);add(new T.SphereGeometry(.022,8,6),K,a*.07,.78,.58)});add(new T.CylinderGeometry(.02,.05,.38,8),M,0,.68,-.48).rotation.x=-.8;
const L=(x,z)=>{const p=new T.Group();p.position.set(x,.45,z);g.add(p);add(new T.CylinderGeometry(.055,.04,.44,8),M,0,-.22,0,p);return p};
return{g,t:new T.Group(),lL:L(-.11,.27),lR:L(.11,.27),aL:L(-.11,-.27),aR:L(.11,-.27)}}
function bike(r,col){const g=new T.Group(),M=new T.MeshStandardMaterial({color:col,roughness:.3,metalness:.6}),K=new T.MeshStandardMaterial({color:0x15161a}),
W=[.62,-.55].map(z=>{const w=new T.Group();w.position.set(0,.36,z);const t=new T.Mesh(new T.TorusGeometry(.34,.035,8,32),K);t.rotation.y=Math.PI/2;w.add(t);for(let i=0;i<4;i++){const s=new T.Mesh(new T.BoxGeometry(.012,.66,.012),M);s.rotation.x=i*.785;w.add(s)}g.add(w);return w});
const bar=(a,b)=>{const A=new T.Vector3(0,a[0],a[1]),d=new T.Vector3(0,b[0],b[1]).sub(A),q=new T.Mesh(new T.CylinderGeometry(.025,.025,d.length(),8),M);q.position.copy(A).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());q.castShadow=true;g.add(q)};
[[[.36,-.55],[.36,0]],[[.36,0],[.86,-.22]],[[.36,-.55],[.86,-.22]],[[.36,0],[.84,.42]],[[.86,-.22],[.84,.42]],[[1.08,.36],[.36,.62]]].forEach(x=>bar(...x));
[[.34,.04,.04,1.09,.36],[.14,.06,.24,.9,-.22]].forEach(([x,y,z,h,d])=>{const q=new T.Mesh(new T.BoxGeometry(x,y,z),K);q.position.set(0,h,d);g.add(q)});
r.g.position.set(0,.08,-.2);r.t.rotation.x=.35;r.aL.rotation.x=r.aR.rotation.x=-1.05;g.add(r.g);
return{g,w:W,t:r.t,lL:r.lL,lR:r.lR}}
const fanim=(f,sp,ph)=>{if(f.w){f.w.forEach(w=>w.rotation.x=ph*1.6);f.lL.rotation.x=-.9+Math.sin(ph)*.4;f.lR.rotation.x=-.9-Math.sin(ph)*.4;return}const a=Math.min(1,sp/3)*.75,s=Math.sin(ph);f.lL.rotation.x=s*a;f.lR.rotation.x=-s*a;f.aL.rotation.x=-s*a*.8;f.aR.rotation.x=s*a*.8;f.t.position.y=1.18+Math.abs(Math.cos(ph))*.02*Math.min(1,sp/3);const c=Math.cos(ph);[[f.lL,Math.max(0,-c)*a*1.5],[f.lR,Math.max(0,c)*a*1.5],[f.aL,-.18-a*.35],[f.aR,-.18-a*.35]].forEach(([p,v])=>{if(p.userData.k)p.userData.k.rotation.x=v})};
const AVT=figure({skin:0xe8bd98,suit:0x16295a,pants:0x0f1838,hair:0x1c1f33,glow:0x62e6ff});AVT.g.name='avatar';AVR.add(AVT.g);
const AVB=new T.Group();{const bm=new T.MeshBasicMaterial({map:AVBEAM,color:0x62e6ff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});[0,Math.PI/2].forEach(a=>{const p=new T.Mesh(new T.PlaneGeometry(2.4,16),bm);p.rotation.y=a;p.position.y=8;AVB.add(p)});const r=new T.Mesh(new T.RingGeometry(.8,.95,40),new T.MeshBasicMaterial({color:0x62e6ff,side:T.DoubleSide,transparent:true,opacity:.9,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.06;r.name='ring';AVB.add(r);const gl=disc(0x62e6ff,3.4,.7);gl.position.y=.05;AVB.add(gl);const l=plabel('Avatar',0x62d9ff);l.scale.set(8,1.5,1);l.position.y=12;AVB.add(l);l.onBeforeRender=()=>{l.material.opacity=AV.m===0?0:1;l.material.transparent=true}}AVR.add(AVB);
const AVL=new T.PointLight(0x9fd8ff,.8,16);AVR.add(AVL);
const AVSH=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.ShadowMaterial({opacity:.42,color:0x050a22}));AVSH.rotation.x=-Math.PI/2;AVSH.position.y=.16;AVSH.receiveShadow=true;AVR.add(AVSH);
const AVNPC=[];
const near=(x,z)=>{let B=null;for(const s of AV.SG){const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],l2=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((x-s.a[0])*dx+(z-s.a[1])*dz)/l2)),px=s.a[0]+dx*u,pz=s.a[1]+dz*u,d=Math.hypot(x-px,z-pz);if(!B||d<B.d)B={x:px,z:pz,d,s}}return B};
const dseg=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy))),x=a[0]+dx*u,y=a[1]+dy*u;return{d:Math.hypot(px-x,py-y),x,y}};
function AVbuild(){const a=i2w(400,440),b=i2w(410,440);if(!a||!b)return;const MS=(8+(440-250)*.042)*a.distanceTo(b)/10/1.75;AV.MS=MS;AVR.scale.setScalar(MS);AVL.distance=18*MS;
[AVW,AVM,AVC].forEach(G=>{while(G.children.length)G.remove(G.children[0])});AVNPC.length=0;
const i2m=(x,y)=>{const p=i2w(x,y);return p?[p.x/MS,p.z/MS]:[0,0]};
const PL=PIM.map(p=>p.map(q=>i2m(q[0],q[1]))),CO=[];
PIM.forEach((p,i)=>[p[0],p[p.length-1]].forEach(e=>{let B=null;PIM.forEach((q,j)=>{if(j===i)return;for(let s=0;s<q.length-1;s++){const r=dseg(e[0],e[1],q[s],q[s+1]);if(!B||r.d<B.d)B=r}});if(B&&B.d<62&&B.d>1)CO.push([i2m(e[0],e[1]),i2m(B.x,B.y)])}));
CO.push([PL[4][3],PL[0][3]]);
const SG=[];PL.forEach((p,i)=>{for(let s=0;s<p.length-1;s++)SG.push({a:p[s],b:p[s+1],c:PCOL[i],i})});CO.forEach(c=>SG.push({a:c[0],b:c[1],c:-1,i:-1}));AV.SG=SG;
const fz=i2m(400,285)[1],fl=i2m(0,285)[0],fr=i2m(800,285)[0],Wf=Math.abs(fr-fl),Hf=Wf*(208/800)/Math.cos(.8),cx=(fl+fr)/2,pz2=i2m(400,328)[1],zMax=i2m(400,598)[1];
AV.fz=fz;AV.cx=cx;
{const q=near(cx,fz+4);SG.push({a:[q.x,q.z],b:[cx,fz+4],c:-1,i:-1});
const om=new T.MeshBasicMaterial({color:0xf0c24b,fog:false});[[-5,3.25,1,6.5],[5,3.25,1,6.5],[0,6.8,11,.8]].forEach(([x,y,w,h])=>{const b=new T.Mesh(new T.BoxGeometry(w,h,1),om);b.userData.old=1;b.position.set(cx+x,y,fz+1);AVW.add(b)});
const dk=new T.Mesh(new T.PlaneGeometry(9,6.2),new T.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:.45,fog:false}));dk.userData.old=1;dk.position.set(cx,3.1,fz+.8);AVW.add(dk);
const l=plabel('Entrée de la Cité',0xf0c24b);l.scale.set(9,1.7,1);l.position.set(cx,8,fz+1.5);AVW.add(l)}
/* sol, parvis */
const gc=document.createElement('canvas');gc.width=gc.height=256;{const x=gc.getContext('2d');x.fillStyle='#1d3a2c';x.fillRect(0,0,256,256);for(let i=0;i<2400;i++){x.fillStyle=`hsla(${R2(100,150)},${R2(30,50)}%,${R2(14,30)}%,.6)`;x.fillRect(R2(0,256),R2(0,256),R2(1,3),R2(1,4))}}
const gt=new T.CanvasTexture(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(260,260);gt.anisotropy=matchMedia('(pointer:coarse)').matches?2:4;
const gr=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.MeshStandardMaterial({map:gt,roughness:1,emissive:0x0a1a30,emissiveIntensity:.5}));gr.rotation.x=-Math.PI/2;gr.position.y=-.02;AVW.add(gr);
const pc=document.createElement('canvas');pc.width=pc.height=256;{const x=pc.getContext('2d');x.fillStyle='#3a4668';x.fillRect(0,0,256,256);x.strokeStyle='#27304d';x.lineWidth=3;x.strokeRect(0,0,256,256);x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.moveTo(0,128);x.lineTo(256,128);x.stroke()}
const pt=new T.CanvasTexture(pc);pt.wrapS=pt.wrapT=T.RepeatWrapping;pt.repeat.set(70,((pz2-fz)/8)|0||4);
const pl=new T.Mesh(new T.PlaneGeometry(560,pz2-fz),new T.MeshStandardMaterial({map:pt,roughness:.55,metalness:.15,emissive:0x0c1430,emissiveIntensity:.6}));pl.rotation.x=-Math.PI/2;pl.position.set(cx,.02,(fz+pz2)/2);AVW.add(pl);
/* façade de la Cité (photo recadrée) */
const fa=new T.Mesh(new T.PlaneGeometry(Wf*3,Hf),new T.MeshBasicMaterial({map:AVFAC,transparent:true,alphaTest:.45,fog:false}));fa.userData.old=1;fa.position.set(cx+Wf*.083,Hf/2-.3,fz-.4);AVW.add(fa);

/* sentiers : revêtement + tracé néon + halo */
const mainSG=SG.filter(s=>s.c>=0),pave=fmerge2(SG.map(s=>ribbon(s.a,s.b,s.c>=0?4.4:3.2,.12,.06)));
const pm=new T.Mesh(pave,new T.MeshStandardMaterial({color:0x3b4770,roughness:.5,metalness:.25,emissive:0x0d1530,emissiveIntensity:.6}));pm.receiveShadow=true;pm.userData.pave=1;AVW.add(pm);
[...new Set(SG.map(s=>s.c))].forEach(c=>{const L=SG.filter(s=>s.c===c),col=c<0?0x9fb4e8:c;const nm=new T.Mesh(fmerge2(L.map(s=>ribbon(s.a,s.b,c<0?.12:.32,.02,.14))),new T.MeshBasicMaterial({color:col}));nm.userData.old=1;AVW.add(nm);
const hm=new T.Mesh(fmerge2(L.map(s=>ribbon(s.a,s.b,c<0?1:2.4,.01,.13))),new T.MeshBasicMaterial({color:col,transparent:true,opacity:c<0?.1:.2,blending:T.AdditiveBlending,depthWrite:false}));nm.userData.old=hm.userData.old=1;hm.userData.old=1;AVW.add(hm)});
/* lieux : bornes holographiques le long des tracés */
const ORD=[].concat(CON[0].m,CON[1].m,CON[2].m,CON[3].m),use=[0,1,2,3,4,6],cum=[];let tot=0;use.forEach(i=>{const p=PL[i];for(let s=0;s<p.length-1;s++){const l=Math.hypot(p[s+1][0]-p[s][0],p[s+1][1]-p[s][1]);cum.push({i,s,a:p[s],b:p[s+1],l,t0:tot});tot+=l}});
AV.POI=ORD.map((id,j)=>{const u=(j+.5)/ORD.length*tot,e=cum.find(c=>u<=c.t0+c.l)||cum[cum.length-1],f=(u-e.t0)/e.l,px=e.a[0]+(e.b[0]-e.a[0])*f,pz=e.a[1]+(e.b[1]-e.a[1])*f,tx=(e.b[0]-e.a[0])/e.l,tz=(e.b[1]-e.a[1])/e.l,sd=j%2?1:-1,col=CC[id]||0xf0c24b;return{id,col,name:SHORT[id],x:px-tz*sd*4.6,z:pz+tx*sd*4.6,px,pz}});
AV.POI.forEach(p=>{const g=new T.Group();g.position.set(p.x,0,p.z);const key=p.id<13?'c'+p.id:INFO[p.id-13].img;
const bs=new T.Mesh(new T.CylinderGeometry(.9,1.15,.4,6),gmat(0x2a3556,.5,.4));bs.position.y=.2;bs.castShadow=true;g.add(bs);
const rg=new T.Mesh(new T.RingGeometry(1.3,1.5,48),new T.MeshBasicMaterial({color:p.col,side:T.DoubleSide,transparent:true,depthWrite:false}));rg.rotation.x=-Math.PI/2;rg.position.y=.45;g.add(rg);
const gw=disc(p.col,5,.6);gw.position.y=.06;g.add(gw);
const bm=new T.MeshBasicMaterial({map:AVBEAM,color:p.col,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}),bg=new T.Group();[0,Math.PI/2].forEach(a=>{const q=new T.Mesh(new T.PlaneGeometry(3,18),bm);q.rotation.y=a;bg.add(q)});bg.position.y=9;g.add(bg);
const im=new T.Group(),dsk=new T.Mesh(new T.CircleGeometry(1.15,40),new T.MeshBasicMaterial({map:tex(key),side:T.DoubleSide}));const hr=new T.Mesh(new T.TorusGeometry(1.28,.06,6,40),new T.MeshBasicMaterial({color:p.col}));im.add(dsk,hr);im.position.y=3.2;g.add(im);
const lb=plabel(p.name,p.col);lb.scale.set(6.8,1.28,1);lb.position.y=5.5;g.add(lb);
p.g=g;p.rg=rg;p.im=im;p.bm=bm;p.lb=lb;AVM.add(g)});
/* panneaux publicitaires */
AVM.visible=false;
const AG=[['Expo temporaire','L’autochrome','Machine arrière #3','Jusqu’en octobre 2027 · dès 15 ans'],['Expo temporaire','Magie','Croire et savoir','Jusqu’au 18 juillet 2027 · dès 9 ans'],['Expo temporaire','Esprit critique','Venez vous tester','Jusqu’au 29 août 2027 · dès 10 ans'],['Expo temporaire','Frontière','','Jusqu’au 7 novembre 2027 · dès 12 ans'],['Expo temporaire','Chiens et chats','','Jusqu’au 7 mars 2027 · dès 6 ans'],['Aussi à la Cité','Planétarium','La Géode · Conférences','Cité des enfants · Cité des bébés']];
const ART=[x=>{x.fillStyle='#2b2b30';x.fillRect(176,100,160,90);x.fillRect(200,84,50,18);['#e0483a','#3fae5a','#3a7bd9','#f0c24b'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(256,145,40-i*10,0,7);x.fill()})},
x=>{x.fillStyle='#111';x.fillRect(215,85,82,90);x.fillStyle='#b78cff';x.fillRect(215,150,82,14);x.fillStyle='#111';x.fillRect(180,172,152,18);x.fillStyle='#ffe08a';x.font='42px sans-serif';[[150,120],[370,100],[340,170],[170,185]].forEach(([a,b])=>x.fillText('✦',a,b))},
x=>{x.strokeStyle='#62e6ff';x.lineWidth=14;x.beginPath();x.arc(236,132,50,0,7);x.moveTo(272,168);x.lineTo(330,200);x.stroke();x.fillStyle='#f0c24b';x.font='800 70px sans-serif';x.fillText('?',236,157)},
x=>{x.fillStyle='#3a8a5a';x.fillRect(90,80,166,120);x.fillStyle='#c8803a';x.fillRect(256,80,166,120);x.strokeStyle='#fff';x.lineWidth=6;x.setLineDash([14,9]);x.beginPath();x.moveTo(256,80);x.bezierCurveTo(200,120,310,160,256,200);x.stroke();x.setLineDash([])},
x=>[[180,'#d99a50',0],[330,'#8a96a8',1]].forEach(([a,c,cat])=>{x.fillStyle=c;x.beginPath();x.arc(a,145,48,0,7);x.fill();[-1,1].forEach(s=>{x.beginPath();if(cat){x.moveTo(a+s*45,125);x.lineTo(a+s*38,75);x.lineTo(a+s*8,100)}else x.ellipse(a+s*48,140,17,40,-s*.3,0,7);x.fill()});x.fillStyle='#111';[-17,17].forEach(s=>{x.beginPath();x.arc(a+s,135,6,0,7);x.fill()});x.beginPath();x.arc(a,160,8,0,7);x.fill()}),
x=>{x.fillStyle='#1a2a5a';x.beginPath();x.arc(256,190,110,Math.PI,0);x.fill();x.fillStyle='#fff';for(let i=0;i<40;i++)x.fillRect(165+(i*47)%180,110+(i*29)%70,3,3);x.fillStyle='#f0c24b';x.beginPath();x.arc(280,135,18,0,7);x.fill()}];
{const all=AV.POI;[].forEach(([a,t,u,d],i)=>{const p=all[Math.floor(i*all.length/6)],c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d'),col=hx6(p.col),tx=new T.CanvasTexture(c);
x.fillStyle='#0b1c3a';x.fillRect(0,0,512,320);x.strokeStyle=col;x.lineWidth=12;x.strokeRect(6,6,500,308);x.textAlign='center';x.fillStyle=col;x.font='600 30px "Public Sans",sans-serif';x.fillText(a,256,48);ART[i](x);x.textAlign='center';x.fillStyle='#fff';x.fillStyle='#fff';x.font='800 36px "Bricolage Grotesque",sans-serif';x.fillText(t,256,232,470);x.font='600 22px "Public Sans",sans-serif';x.fillText(u,256,260,470);x.fillStyle=col;x.font='600 26px "Public Sans",sans-serif';x.fillText(d,256,288,470);x.fillStyle='#a9b6cc';x.font='400 20px "Public Sans",sans-serif';x.fillText('cite-sciences.fr',256,310);
const g=new T.Group(),b=new T.Mesh(new T.PlaneGeometry(6.4,4),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));b.position.y=4.4;const po=new T.Mesh(new T.CylinderGeometry(.15,.15,2.5,8),gmat(0x8a96b8,.4,.7));po.position.y=1.25;g.add(b,po);g.position.set(AV.cx+[-30,-23,-4,4,-37,-44][i],0,AV.fz+14);g.scale.setScalar(.7);g.userData={expo:i,m:b.material};g.visible=false;AVW.add(g);let v=null;try{v=localStorage.getItem('mcx_expo'+i)}catch(e){}if(v){b.material.map=new T.TextureLoader().load(v)}})}
/* rotonde (bâtiment de droite), folie rouge */
const ro=i2m(735,500),rr=Math.abs(i2m(787,500)[0]-ro[0]),wc=document.createElement('canvas');wc.width=512;wc.height=128;{const x=wc.getContext('2d');x.fillStyle='#7f8fb8';x.fillRect(0,0,512,128);for(let i=0;i<8;i++){const lit=Math.random()<.4;x.fillStyle=lit?'#ffcf80':'#27385e';x.fillRect(i*64+16,26,30,66);x.fillStyle='#aab8da';x.fillRect(i*64+30,26,2,66)}}
const wt=new T.CanvasTexture(wc),rb=new T.Mesh(new T.CylinderGeometry(rr,rr,12,8,1,false,Math.PI/8),new T.MeshStandardMaterial({map:wt,emissiveMap:wt,emissive:0x553a18,roughness:.8}));rb.position.set(ro[0],6,ro[1]);rb.castShadow=true;AVW.add(rb);
const rf=new T.Mesh(new T.ConeGeometry(rr*1.12,8,8,1,false,Math.PI/8),gmat(0x6a7aa6,.5,.3));rf.position.set(ro[0],16,ro[1]);rf.castShadow=true;AVW.add(rf);AV.rot=[ro[0],ro[1],rr];
const fo=i2m(151,435),rd=gmat(0xc9261c,.5,.3);[[-2,-1.2],[2,-1.2],[-2,1.2],[2,1.2]].forEach(q=>{const c=new T.Mesh(new T.BoxGeometry(.5,7,.5),rd);c.position.set(fo[0]+q[0],3.5,fo[1]+q[1]);c.castShadow=true;AVW.add(c)});[[0,6.6,-1.2],[0,6.6,1.2],[0,4,-1.2],[0,4,1.2]].forEach(q=>{const c=new T.Mesh(new T.BoxGeometry(5.6,.4,.4),rd);c.position.set(fo[0]+q[0],q[1],fo[1]+q[2]);c.castShadow=true;AVW.add(c)});AV.fo=fo;
/* arbres */
const NT=520,F=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:1,flatShading:true}),NT*3),K=new T.InstancedMesh(new T.CylinderGeometry(.18,.3,1,6),gmat(0x4a3a2c,1,0),NT),D=new T.Object3D(),C=new T.Color();let n=0;const xl=i2m(0,598)[0],xr=i2m(800,598)[0],zf0=pz2+5;
for(let tr=0;tr<NT*3&&n<NT;tr++){const inn=Math.random()<.72,x=inn?R2(xl,xr):R2(xl-70,xr+70),z=inn?R2(zf0,zMax):R2(zf0,zMax+90);
if(near(x,z).d<5||Math.hypot(x-ro[0],z-ro[1])<rr+7||Math.hypot(x-fo[0],z-fo[1])<9||AV.POI.some(p=>Math.hypot(x-p.x,z-p.z)<5.5))continue;
const h=R2(6,11);D.position.set(x,h*.3,z);D.rotation.set(0,0,0);D.scale.set(1,h*.6,1);D.updateMatrix();K.setMatrixAt(n,D.matrix);
for(let j=0;j<3;j++){const s=R2(2.2,3.6)*(1-j*.12);D.position.set(x+R2(-1,1),h*(.62+j*.17),z+R2(-1,1));D.scale.setScalar(s);D.rotation.set(R2(0,3),R2(0,3),0);D.updateMatrix();F.setMatrixAt(n*3+j,D.matrix);C.setHSL(R2(.25,.38),R2(.35,.55),R2(.14,.26));F.setColorAt(n*3+j,C)}n++}
F.count=n*3;K.count=n;F.castShadow=K.castShadow=true;AVW.add(F,K);
/* lampadaires */
const LP=[];mainSG.forEach(s=>{const l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),nx=-(s.b[1]-s.a[1])/l,nz=(s.b[0]-s.a[0])/l;for(let d=4;d<l;d+=17)LP.push([s.a[0]+(s.b[0]-s.a[0])*d/l+nx*3.1,s.a[1]+(s.b[1]-s.a[1])*d/l+nz*3.1])});
const lm=new T.InstancedMesh(new T.CylinderGeometry(.07,.1,4,6),gmat(0x8a96b8,.4,.7),LP.length);LP.forEach((q,i)=>{D.position.set(q[0],2,q[1]);D.scale.set(1,1,1);D.rotation.set(0,0,0);D.updateMatrix();lm.setMatrixAt(i,D.matrix);const s=spr(0xffd49a,4.2,.85);s.position.set(q[0],4.1,q[1]);AVW.add(s)});lm.castShadow=true;AVW.add(lm);
/* emblème dans le ciel : quatre anneaux */
const em=new T.Group();[[-12,0,13,6],[12,0,13,6],[-8,5.5,13,5.2],[8,5.5,13,5.2],[0,0,3.2,2.2]].forEach(q=>{const t=new T.Mesh(new T.TorusGeometry(1,.035,6,72),new T.MeshBasicMaterial({color:0x7fe6ff,fog:false}));t.scale.set(q[2],q[3],1);t.rotation.x=Math.PI/2;t.position.set(q[0],0,q[1]);em.add(t)});em.position.set(cx,78,fz-30);em.scale.setScalar(1.7);AVW.add(em);
/* passants */
for(let i=0;i<22;i++){const f=figure({skin:[0xe8bd98,0xb98260,0x7a5038][i%3],suit:[0x2f6fb5,0x2b8c91,0xd96b5f,0xe7edf3,0xd5a64a,0x496b63,0x344c70][i%7],pants:[0x1e2840,0x2c2c34,0x3a3040][i%3],hair:[0x222,0x4a3020,0xc8a050][i%3],glow:[0x62e6ff,0xffb347,0xe070e8][i%3]});f.g.scale.setScalar(R2(.92,1.08));AVC.add(f.g);const s=SG.filter(q=>q.c>=0)[i%mainSG.length];AVNPC.push({f,s,u:Math.random(),v:R2(1.1,1.7)*(i%2?1:-1),o:R2(-1.2,1.2),ph:Math.random()*6})}
/* chiens tenus près des promeneurs, puis cyclistes */
AVNPC.slice(0,22).filter((n,i)=>i%11===0).forEach((n,i)=>{const f=dog([0xb98a50,0x3a2a1e,0xe8e0d0,0x1c1c1c][i%4]);AVC.add(f.g);AVNPC.push({f,s:n.s,u:n.u,v:n.v,o:n.o+.75,ph:i})});
for(let i=0;i<9;i++){const r=figure({skin:[0xe8bd98,0xb98260,0x7a5038][i%3],suit:[0xd94a3a,0x3a7bd9,0xf0c24b,0x3fae5a][i%4],pants:0x2c2c34,hair:0x4a3020}),f=bike(r,[0xc9261c,0x1f56b0,0x2a9a6a][i%3]);AVC.add(f.g);AVNPC.push({f,s:mainSG[(i*2+1)%mainSG.length],u:Math.random(),v:R2(2.8,4)*(i%2?1:-1),o:i%2?1.5:-1.5,ph:i})}
/* avatar : position de départ */
const s0=PL[0],st=near(s0[1][0]+(s0[2][0]-s0[1][0])*.3,s0[1][1]+(s0[2][1]-s0[1][1])*.3);if(!AV.ok||AV.m===0){AV.x=st.x;AV.z=st.z}AV.ok=true;AV.bb=(()=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;SG.forEach(s=>[s.a,s.b].forEach(q=>{a=Math.min(a,q[0]);b=Math.max(b,q[0]);c=Math.min(c,q[1]);d=Math.max(d,q[1])}));AV.POI.forEach(q=>{a=Math.min(a,q.x);b=Math.max(b,q.x);c=Math.min(c,q.z);d=Math.max(d,q.z)});return[a-8,b+8,c-8,d+8]})()}
/* ---- interface ---- */
const AVH=(()=>{const u=$('#ui'),e=(t,id,h)=>{const d=document.createElement(t);d.id=id;if(h)d.innerHTML=h;return d};
const btn=e('button','avbtn','<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="2"/><path d="M12 8.5 9.5 14l-3 2M12 8.5l3.2 3 3 .5M10 14l2.5 2.5 1 5M9.5 14l-1 7"/></svg><span>Avatar</span>');
const pad=e('div','avpad'),joy=e('div','avjoy','<i></i>'),map=e('canvas','avmap'),prog=e('div','avprog'),info=e('div','avinfo'),fade=e('div','avfade');map.width=480;map.height=360;document.body.appendChild(fade);u.append(pad,joy,map,prog,info,btn);prog.style.visibility='hidden';return{btn,pad,joy,map,prog,info,fade,knob:joy.firstChild}})();
function avProg(){AVH.prog.textContent=AV.vis.size+' / '+AV.POI.length+' îlots découverts'}
function avInfo(p){const c=p.id<13?CARDS[p.id]:null,I=p.id>=13?INFO[p.id-13]:null,tabs=I?I.it.map(x=>[x[0],x[1]]):[[STEPS[0][0],c.r],[STEPS[1][0],c.e],[STEPS[2][0],c.m]],el=AVH.info;el.style.setProperty('--c',hx6(p.col));el._t=tabs;
el.innerHTML=`<div class="avh"><b>${p.name}</b><button data-a="x" aria-label="Fermer">×</button></div>${c?`<em>${c.t}</em>`:''}<div class="avt">${tabs.map((t,i)=>`<button data-i="${i}" class="${i?'':'on'}">${t[0]}</button>`).join('')}</div><p>${tabs[0][1]}</p>`;el.classList.add('on')}
AVH.info.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a==='x'){AVH.info.classList.remove('on');AV.dis=AV.cur;return}const i=+b.dataset.i;AVH.info.querySelectorAll('.avt button').forEach((q,k)=>q.classList.toggle('on',k===i));AVH.info.querySelector('p').textContent=AVH.info._t[i][1]});
function avSwap(on){IN.off();AVW.visible=on;AVC.visible=on;AVSKYM.visible=on;AVB.visible=!on;const bg2=document.querySelector('canvas:not(#c):not(#avmap)');if(bg2)bg2.style.display=on?'none':'';document.body.style.background=on?'#0a0f26':'';AVH.pad.style.display=AVH.joy.style.display=AVH.map.style.display=AVH.prog.style.display=on?'block':'none';AVH.btn.querySelector('span').textContent=on?'Quitter':'Avatar';AVH.info.classList.remove('on');
sc.fog=on?new T.Fog(0x2c2358,70*AV.MS,640*AV.MS):null;cam.near=on?.25*AV.MS:1;cam.far=on?2600*AV.MS:700;
cam.fov=on?58:AV.fov0;AV.pLb=on}
function avFade(v){AVH.fade.style.opacity=v}
AVH.btn.addEventListener('click',()=>{if(!AV.ok)return;if(AV.m===0){AV.m=1;AV.t=0;AV.cy=0;AV.cp=.3;AV.hd=Math.PI;AV.lk=9;AV.vis.size||avProg()}else if(AV.m===2){AV.m=3;avFade(1);setTimeout(()=>{avSwap(false);cam.setViewOffset(innerWidth,innerHeight,0,-innerHeight*.09,innerWidth,innerHeight);cam.updateProjectionMatrix();AV.m=0;avFade(0)},480)}});
addEventListener('keydown',e=>{if(AV.m!==2)return;AV.key[e.code]=1;if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()});addEventListener('keyup',e=>{AV.key[e.code]=0});
{const P=AV.ptr,joyC=()=>{const r=AVH.joy.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2]};
AVH.pad.addEventListener('pointerdown',e=>{AVH.pad.setPointerCapture(e.pointerId);const j=joyC(),inJ=Math.hypot(e.clientX-j[0],e.clientY-j[1])<j[2]*1.25&&!P.j;P[e.pointerId]={j:inJ,x:e.clientX,y:e.clientY};if(inJ)P.j=e.pointerId});
AVH.pad.addEventListener('pointermove',e=>{const q=P[e.pointerId];if(!q)return;if(q.j){const j=joyC();let dx=(e.clientX-j[0])/j[2],dy=(e.clientY-j[1])/j[2];const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}AV.jx=dx;AV.jy=-dy;AVH.knob.style.transform=`translate(${dx*55}%,${dy*55}%)`}else{AV.cy-=(e.clientX-q.x)*.006;AV.cp=Math.max(.06,Math.min(.8,AV.cp+(e.clientY-q.y)*.004));q.x=e.clientX;q.y=e.clientY;AV.lk=0}});
const up=e=>{const q=P[e.pointerId];if(!q)return;if(q.j){AV.jx=AV.jy=0;AVH.knob.style.transform='';P.j=0}delete P[e.pointerId]};AVH.pad.addEventListener('pointerup',up);AVH.pad.addEventListener('pointercancel',up);
AVH.pad.addEventListener('wheel',e=>{e.preventDefault();AV.dist=Math.max(3.5,Math.min(14,AV.dist+e.deltaY*.01))},{passive:false})}
cv.style.pointerEvents='none';
function avMap(){const K=window.MVPARC;if(K){const c=AVH.map,x=c.getContext('2d'),w=c.width,h=c.height,s=Math.min(w/940,h/1030),u=Math.max(1,w/220);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.save();x.translate((w-940*s)/2-40*s,(h-1030*s)/2-80*s);x.scale(s,s);x.lineCap=x.lineJoin='round';
const trait=(p,col,l)=>{x.strokeStyle=col;x.lineWidth=Math.max(l,1.5*u/s);x.beginPath();K.pts(p).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};K.EAUX.forEach(([l,p])=>trait(p,'#3f8fc4',l));K.VOIES.forEach(([col,l,p])=>trait(p,col,l));
K.LIEUX.forEach(([n,a,b,l,d,col])=>{x.fillStyle=col;x.fillRect(a-l/2,b-d/2,l,d)});x.fillStyle='#e0202c';K.FOLIES.forEach(([a,b])=>x.fillRect(a-9,b-9,18,18));
x.translate(AV.in?465:425-(AV.x-AV.cx)/K.S,AV.in?300:K.py(AV.z-AV.fz+45));x.scale(u/s,u/s);x.rotate(-AV.hd);x.fillStyle='#fff';x.strokeStyle='#07111f';x.lineWidth=2;x.beginPath();x.moveTo(0,-10);x.lineTo(7,8);x.lineTo(0,4);x.lineTo(-7,8);x.closePath();x.stroke();x.fill();x.restore();return}
const c=AVH.map,x=c.getContext('2d'),b=[Math.min(AV.bb[0],AV.cx-103),Math.max(AV.bb[1],AV.cx+455),AV.bb[2],Math.max(AV.bb[3],AV.fz+108)],w=c.width,h=c.height,s=Math.min((w-24)/(b[1]-b[0]),(h-24)/(b[3]-b[2])),ox=(w-(b[1]-b[0])*s)/2,oz=(h-(b[3]-b[2])*s)/2,X=q=>ox+(q-b[0])*s,Z=q=>oz+(q-b[2])*s;x.clearRect(0,0,w,h);x.lineCap='round';
AV.SG.forEach(q=>{x.strokeStyle=q.c>=0?hx6(q.c):'#8da0d0';x.lineWidth=q.c>=0?7:3;x.globalAlpha=q.c>=0?.9:.5;x.beginPath();x.moveTo(X(q.a[0]),Z(q.a[1]));x.lineTo(X(q.b[0]),Z(q.b[1]));x.stroke()});x.globalAlpha=1;
[].forEach((p,i)=>{x.beginPath();x.arc(X(p.x),Z(p.z),AV.vis.has(p.id)?9:7,0,7);x.fillStyle=hx6(p.col);x.globalAlpha=AV.vis.has(p.id)?1:.55;x.fill();x.globalAlpha=1;x.lineWidth=3;x.strokeStyle=AV.vis.has(p.id)?'#fff':'#07111f';x.stroke()});
x.save();x.translate(X(AV.x),Z(AV.z));x.rotate(-AV.hd+Math.PI);x.fillStyle='#fff';x.strokeStyle='#07111f';x.lineWidth=3;x.beginPath();x.moveTo(0,-13);x.lineTo(9,10);x.lineTo(0,5);x.lineTo(-9,10);x.closePath();x.stroke();x.fill();x.restore()}
function avGoal(){const M=AV.MS,lx=AV.x,ly=1.45,lz=AV.z,cp=AV.cp,d=AV.dist;return{p:(()=>{let x=lx+Math.sin(AV.cy)*Math.cos(cp)*d,z=lz+Math.cos(AV.cy)*Math.cos(cp)*d;const X=AV.cx+400,Z=AV.fz+20,C=(v,a,b)=>Math.max(a,Math.min(b,v));if(AV.in&&lz<Z-15.5&&lx>X-27&&lx<X+18){const yy=window.MVst?window.MVst.y:0,f=Math.cos(AV.cy)>0?1:-1;return{p:new T.Vector3(lx*M,(4+yy*.5)*M,(f>0?Math.min(lz+5,Z-14.7):lz-5)*M),l:new T.Vector3(lx*M,((yy<-.1?1:f>0?3.5:1)+yy)*M,(lz-(yy<-.1?1:8)*f)*M)}}if(lx>X-25&&lx<X+49&&lz>Z-16&&lz<Z+40){x=C(x,X-23.5,X+47.4);z=C(z,Z-15.5,Z+39.5)}return new T.Vector3(x*M,(ly+Math.sin(cp)*d)*M,z*M)})(),l:new T.Vector3(lx*M,ly*M,lz*M)}}
function AVupdate(dt,t){
if(!AV.init&&AV.ok){AV.init=true;AV.fov0=cam.fov;OB.forEach(o=>o.g.visible=false);sc.children.filter(o=>o.isLight&&o!==sun).forEach(o=>sc.remove(o));sc.add(new T.HemisphereLight(0x8aa6f0,0x1c2a4a,.95));sun.color.set(0xb4c8ff);sun.intensity=1.05;const wr=new T.DirectionalLight(0xff9a60,.35);wr.position.set(0,30,-80);sc.add(wr);const fl=new T.DirectionalLight(0x62d9ff,.3);fl.position.set(-30,35,60);sc.add(fl);sc.add(sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(matchMedia('(pointer:coarse)').matches?1024:2048,matchMedia('(pointer:coarse)').matches?1024:2048);sun.shadow.radius=3;sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;avSwap(false)}
if(!AV.init)return;const M=AV.MS,m=AV.m;
/* déplacement le long des tracés */
if(m===2){const k=AV.key,ix=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0)+AV.jx,iy=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)+AV.jy,L=Math.min(1,Math.hypot(ix,iy));
let mv=0;if(L>.12){const fx=-Math.sin(AV.cy),fz=-Math.cos(AV.cy),rx=-fz,rz=fx;let dx=fx*iy+rx*ix,dz=fz*iy+rz*ix;const dl=Math.hypot(dx,dz);dx/=dl;dz/=dl;const sp=(k.ShiftLeft||k.ShiftRight?14:9)*L,step=sp*dt;let best=null,bd=.35;
for(const s of AV.SG){const dxs=s.b[0]-s.a[0],dzs=s.b[1]-s.a[1],l=Math.hypot(dxs,dzs),ux=dxs/l,uz=dzs/l,u=Math.max(0,Math.min(1,((AV.x-s.a[0])*ux+(AV.z-s.a[1])*uz)/l)),px=s.a[0]+ux*u*l,pz=s.a[1]+uz*u*l;if(Math.hypot(AV.x-px,AV.z-pz)>.7)continue;[[ux,uz],[-ux,-uz]].forEach(q=>{const dd=q[0]*dx+q[1]*dz;if(dd>bd){bd=dd;best=q}})}
if(best){AV.x+=best[0]*step;AV.z+=best[1]*step;const q=near(AV.x,AV.z);AV.x=q.x;AV.z=q.z;mv=sp;let da=Math.atan2(best[0],best[1])-AV.hd;da=Math.atan2(Math.sin(da),Math.cos(da));AV.hd+=da*Math.min(1,dt*10);
if(AV.lk>1.4&&iy>.3&&Math.abs(ix)<.4){let dc=AV.hd+Math.PI-AV.cy;dc=Math.atan2(Math.sin(dc),Math.cos(dc));AV.cy+=dc*Math.min(1,dt*1.4)}}}
AV.sp+=(mv-AV.sp)*Math.min(1,dt*9);AV.lk+=dt;AV.ph+=AV.sp*dt*2.7;
/* lieux */
let cur=-1,cd=1e9;AV.POI.forEach((p,i)=>{const d=Math.hypot(AV.x-p.x,AV.z-p.z);if(false){cd=d;cur=i}});
if(cur!==AV.cur){AV.cur=cur;if(cur>=0){const p=AV.POI[cur];if(AV.dis!==cur){avInfo(p);if(!AV.vis.has(p.id)){AV.vis.add(p.id);avProg();toast(AV.vis.size===AV.POI.length?'Bravo ! Tous les lieux sont découverts':'Lieu découvert : '+p.name)}}}else{AVH.info.classList.remove('on');AV.dis=-1}}}
/* avatar + passants */
AVT.g.position.set(AV.x,0,AV.z);AVT.g.rotation.y=AV.hd;fanim(AVT,m===2?AV.sp:0,AV.ph);AVB.position.set(AV.x,0,AV.z);AVB.getObjectByName('ring').scale.setScalar(1+.25*Math.sin(t*3));AVL.position.set(AV.x,3.2,AV.z);
AVC.visible&&AVNPC.forEach(n=>{const s=n.s,l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);n.u+=n.v*dt/l;if(n.u>1||n.u<0){n.u=Math.max(0,Math.min(1,n.u));n.v*=-1}const ux=(s.b[0]-s.a[0])/l,uz=(s.b[1]-s.a[1])/l,sg=n.v>0?1:-1;n.f.g.position.set(s.a[0]+ux*l*n.u-uz*n.o,0,s.a[1]+uz*l*n.u+ux*n.o);n.f.g.rotation.y=Math.atan2(ux*sg,uz*sg);n.ph+=Math.abs(n.v)*dt*3.6;fanim(n.f,Math.abs(n.v)*2,n.ph)});
/* bornes */
AV.POI.forEach(p=>{const d=Math.hypot(AV.x-p.x,AV.z-p.z),v=AV.vis.has(p.id);p.im.rotation.y=t*.9;p.im.position.y=3.2+Math.sin(t*1.6+p.id)*.15;p.rg.material.opacity=.55+.35*Math.sin(t*2.4+p.id);p.bm.opacity=(v?.28:.5)+.08*Math.sin(t*1.3+p.id);p.lb.material.opacity=m===2?Math.max(0,Math.min(1,1.35-d/20)):.92;p.lb.visible=p.lb.material.opacity>.02});
/* soleil / ombres autour de l'avatar */
sun.target.position.set(AV.x*M,0,AV.z*M);sun.position.set((AV.x+46)*M,70*M,(AV.z-30)*M);Object.assign(sun.shadow.camera,{left:-46*M,right:46*M,top:46*M,bottom:-46*M,near:1*M,far:260*M});sun.shadow.camera.updateProjectionMatrix();
/* caméra */
if(m===1||m===2||m===1.5){let e=1;if(m===1){AV.t=Math.min(1,AV.t+dt/1.8);e=AV.t*AV.t*(3-2*AV.t)}const g=avGoal(),W=innerWidth,H=innerHeight;cam.position.lerp(g.p,e);const lk=TG.clone().lerp(g.l,e);cam.lookAt(lk);cam.fov=AV.fov0+(58-AV.fov0)*e;cam.setViewOffset(W,H,0,-H*.09*(1-e),W,H);cam.updateProjectionMatrix();
if(m===1&&AV.t>=1){AV.m=1.5;avFade(1);setTimeout(()=>{avSwap(true);cam.clearViewOffset();cam.updateProjectionMatrix();AV.m=2;avFade(0);toast('Marchez sur les tracés lumineux · joystick ou ZQSD · glisser pour regarder',4200)},500)}}
if(m===2){AVSKYM.position.copy(cam.position).divideScalar(M)}
if(m===2)avMap()}

/* ===== INTÉRIEUR : trois salles-photo 3D ===== */
const IN=(()=>{
// f, u0, v0 : perspective de la photo ; h : hauteur de l'œil ; x, z : zone de marche
const ALL=[...CON[0].m,...CON[1].m,...CON[2].m,...CON[3].m];
const RM=[{n:'L’entrée',src:'images/m20.webp',iw:480,ih:640,f:500,u0:236,v0:262,h:1.5,b:[-1.9, 2.6, 16, 3.2],x:[-1, 0.7],z:[-10, -2.9],k:0.8,ids:[]},
{n:'Le grand hall',src:'images/m21.webp',iw:480,ih:640,f:500,u0:250,v0:320,h:1.5,b:[-5.5, 4, 14, 3.6],x:[-2, 1.5],z:[-9, -3.1],k:0.9,ids:[]},
{n:'Zone 42',src:'images/m22.webp',iw:480,ih:640,f:500,u0:262,v0:300,h:1.5,b:[-3.2, 2.4, 16, 3.2],x:[-1.5,1.5],z:[-10.5,-2.9],ik:.6,k:0.8,ids:ALL},
{n:'La galerie',src:'images/m23.webp',iw:480,ih:640,f:500,u0:175,v0:265,h:1.5,b:[-3.5, 1.5, 16, 3.4],x:[-1, 0.8],z:[-10, -3],k:0.8,ids:[]},
{n:'La mezzanine',src:'images/m24.webp',iw:480,ih:640,f:500,u0:265,v0:270,h:1.5,b:[-2.6, 1.7, 14, 3.6],x:[-1.1, 0.6],z:[-9, -2.9],k:0.8,ids:[]},
{n:'L’escalier',src:'images/m25.webp',iw:481,ih:640,f:500,u0:240,v0:200,h:9,b:[-9, 9, 45, 22],x:[-3, 2.5],z:[-30, -21],k:2.4,ids:[]},
{n:'Les rayonnages',src:'images/m26.webp',iw:480,ih:640,f:500,u0:240,v0:265,h:1.5,b:[-5, 5, 12, 3.2],x:[-1.8, 1.8],z:[-4.4, -2.5],k:0.8,ids:[]}];
const cm=new T.PerspectiveCamera(),ry=new T.Raycaster();let cur=null,i0=0,near0=-1,door=true;
const api={on:false,RM};api.room=i=>{const r=RM[i];return r.c||(r.c=build(r))};
const hud=document.createElement('div');hud.style.cssText='position:absolute;left:50%;top:calc(70*var(--k));transform:translateX(-50%);display:none;flex-wrap:wrap;justify-content:center;width:94%;gap:6px;z-index:6;pointer-events:auto';
hud.innerHTML=RM.map((r,i)=>`<button data-r="${i}">${r.n}</button>`).join('')+'<button data-r="x">Sortir</button>';$('#ui').appendChild(hud);hud.classList.add('mvm');
hud.querySelectorAll('button').forEach(b=>b.style.cssText='min-height:44px;padding:0 14px;border-radius:22px;border:1.5px solid #62d9ff;background:#04182bdd;color:#eaf6ff;font:600 max(13px,calc(17*var(--k))) "Public Sans",sans-serif');
function build(r){const s=new T.Scene(),[xl,xr,D,H]=r.b,tx=new T.TextureLoader().load(r.src);tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;
const bx=new T.Mesh(new T.BoxGeometry(xr-xl,H,D),new T.ShaderMaterial({side:T.BackSide,uniforms:{t:{value:tx},a:{value:new T.Vector4(r.f/r.iw,r.u0/r.iw,r.f/r.ih,r.v0/r.ih)},h:{value:r.h}},
vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:'uniform sampler2D t;uniform vec4 a;uniform float h;varying vec3 w;void main(){float d=max(-w.z,.1);vec2 q=vec2(a.y+a.x*w.x/d,1.-(a.w-a.z*(w.y-h)/d));float o=max(max(-q.x,q.x-1.),max(-q.y,q.y-1.));gl_FragColor=texture2D(t,clamp(q,.001,.999));vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(c*vec3(.48,.56,.98),c*vec3(1.08,.82,.72),smoothstep(.55,.95,l));if(w.y<.02){vec2 g=abs(fract(w.xz/1.1)-.5);float e=step(.482,max(g.x,g.y));c=mix(c,vec3(.2,.24,.40),.55);c=mix(c,vec3(.13,.17,.32),e);}if(w.y>h+.9)c=mix(c,vec3(.09,.06,.31),.4);gl_FragColor.rgb=c*(1.-.7*smoothstep(0.,.08,o));}'}));
bx.position.set((xl+xr)/2,H/2,-D/2);s.add(bx,new T.HemisphereLight(0x8aa6f0,0x1c2a4a,1.05));{const d=new T.DirectionalLight(0xff9a60,.45);d.position.set(3,5,-4);s.add(d)}
const k=r.k,F=figure({skin:0xe8bd98,suit:0x16295a,pants:0x0f1838,hair:0x1c1f33,glow:0x62e6ff});F.g.scale.setScalar(.85*k);s.add(F.g);
const halo=disc(0x62e6ff,.8*k,.8);halo.position.y=.02;s.add(halo);
const [x0,x1]=r.x,[z0,z1]=r.z,n=r.ids.length;
const P=r.ids.map((id,j)=>{const col=CC[id]||0xf0c24b,g=new T.Group(),key=id<13?'c'+id:INFO[id-13].img;
g.position.set([-1.35,-.55,.55,1.35][j%4],0,[-3.9,-5.3,-7,-9.2][j>>2]-(j%2)*.45);
const base=m(Cy(.34,.42,.18,24),0x16335f);base.position.y=.09;
const im=new T.Mesh(new T.CircleGeometry(.27,32),new T.MeshBasicMaterial({map:tex(key),side:T.DoubleSide}));
const gl=new T.Mesh(Sp(.37),new T.MeshStandardMaterial({color:col,transparent:true,opacity:.25,roughness:.1,depthWrite:false}));im.position.y=gl.position.y=1;
const fl=disc(col,.9,.7);fl.position.y=.03;
const sats=[0,1,2].map(i=>{const q=m(Sp(.11,14),col,{emissive:col,emissiveIntensity:.6});q.userData={p:j,tab:i};g.add(q);return q});
const lb=plabel(SHORT[id],col);lb.scale.set(1.5,.28,1);lb.position.y=j%2?2:1.65;
g.add(base,im,gl,fl,lb);g.scale.setScalar(r.ik||k);s.add(g);return{id,col,name:SHORT[id],g,im,sats}});
const dr=new T.Group(),ring=new T.Mesh(To(.45,.04,8,40),new T.MeshBasicMaterial({color:0xf0c24b}));ring.rotation.x=Math.PI/2;ring.position.y=.05;
const dl=plabel('Salle suivante',0xf0c24b);dl.scale.set(1.5,.28,1);dl.position.y=.7;dr.add(ring,dl);dr.scale.setScalar(k);dr.position.set((x0+x1)/2,0,z0);s.add(dr);
/* sentiers néon, lampadaires, faisceaux et visiteurs, comme dehors */
const mx=(x0+x1)/2,nc=PCOL[RM.indexOf(r)%PCOL.length],zf=Math.max(1-D,z0*1.5),zn=z1-.3;
const way=(a,b,w,col)=>{const q=new T.Mesh(ribbon(a,b,w*k,.004,.012),new T.MeshBasicMaterial({color:col,depthWrite:false}));const g=new T.Mesh(ribbon(a,b,w*k*7,.002,.008),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false}));s.add(q,g)};
way([mx,zn],[mx,zf],.05,nc);P.forEach(q=>way([mx,q.g.position.z],[q.g.position.x,q.g.position.z],.025,q.col));
const bm=new T.MeshBasicMaterial({map:AVBEAM,transparent:true,opacity:.4,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
P.forEach(q=>{const b=bm.clone();b.color.set(q.col);const f=new T.Mesh(new T.PlaneGeometry(.8,3.2),b);f.position.y=1.6;q.g.add(f)});
for(let z=z1-1;z>zf;z-=2.6*k)[x0-.35*k,x1+.35*k].forEach(x=>{const a=new T.Mesh(Cy(.015*k,.025*k,1.9*k,6),new T.MeshStandardMaterial({color:0x8a96b8,metalness:.7}));a.position.set(x,.95*k,z);const g=spr(0xffd49a,.55*k,.85);g.position.set(x,1.95*k,z);s.add(a,g)});
const G=Array.from({length:8},(_,i)=>{const f=figure({skin:[0xe8bd98,0xb98260,0x7a5038][i%3],suit:[0x2f6fb5,0x2b8c91,0xd5a64a,0x496b63,0x344c70,0xe7edf3,0x53677f][i%7],pants:[0x1e2840,0x2c2c34,0x3a3040][i%3],hair:[0x222222,0x4a3020,0xc8a050][i%3],glow:[0x62e6ff,0xffb347,0xe070e8][i%3]});f.g.scale.setScalar(k*R2(.75,.9));s.add(f.g);
return{f,x:mx+(i%2?1:-1)*R2(.2,.45)*(x1-x0),u:R2(0,1),v:R2(.5,.9)*k*(i%3?1:-1),ph:R2(0,6)}});
return{s,F,halo,P,dr,G,zf,zn,x:(x0+x1)/2,z:z1,hd:Math.PI,ph:0}}
function go(i){i0=i;const r=RM[i];cur=r.c||(r.c=build(r));cur.x=(r.x[0]+r.x[1])/2;cur.z=r.z[1];near0=-1;door=false;AVH.info.classList.remove('on');toast(r.n+(r.ids.length?' · touchez les satellites des îlots':' · contenus à venir'),3200)}
api.enter=()=>{AVH.fade.style.opacity=1;setTimeout(()=>{api.on=true;hud.style.display='flex';AVH.map.style.display='none';enter.style.display='none';go(0);AVH.fade.style.opacity=0},450)};
api.off=()=>{api.on=false;hud.style.display='none';AVH.info.classList.remove('on')};
hud.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r!=='x')return go(+b.dataset.r);api.off();AVH.map.style.display='block';AV.armed=false});
const enter=document.createElement('button');enter.textContent='Entrer dans la bibliothèque';enter.style.cssText='position:absolute;left:50%;bottom:calc(110*var(--k));transform:translateX(-50%);display:none;z-index:6;pointer-events:auto;min-height:52px;padding:0 26px;border-radius:26px;border:2px solid #f0c24b;background:#04182bee;color:#f0c24b;font:700 max(15px,calc(20*var(--k))) "Public Sans",sans-serif';
$('#ui').appendChild(enter);enter.onclick=api.enter;
api.outside=()=>{const d=AV.m===2?Math.hypot(AV.x-AV.cx,AV.z-AV.fz-4):1e9;enter.style.display='none';if(d>9)AV.armed=true;};
let dn=null;AVH.pad.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
AVH.pad.addEventListener('pointerup',e=>{if(!api.on||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>10)return;ry.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cm);const h=ry.intersectObjects(cur.P.flatMap(p=>p.sats))[0];if(!h)return;const u=h.object.userData,p=cur.P[u.p];avInfo(p);seen(p);const b=AVH.info.querySelectorAll('.avt button')[u.tab];b&&b.click()});
function seen(p){if(!AV.vis.has(p.id)){AV.vis.add(p.id);avProg();toast('Îlot découvert : '+p.name)}}
api.frame=(dt,t)=>{const r=RM[i0],c=cur,K=AV.key,k=r.k;
let ix=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+AV.jx,iy=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)+AV.jy,L=Math.hypot(ix,iy),sp=0;
if(L>.12){sp=2.2*k;c.x=Math.max(r.x[0],Math.min(r.x[1],c.x+ix/Math.max(1,L)*sp*dt));c.z=Math.max(r.z[0],Math.min(r.z[1],c.z-iy/Math.max(1,L)*sp*dt));c.hd=Math.atan2(ix,-iy)}
c.ph+=sp/k*dt*3;c.F.g.position.set(c.x,0,c.z);c.F.g.rotation.y=c.hd;fanim(c.F,sp/k*1.6,c.ph);c.halo.position.set(c.x,.02,c.z);
let n=-1,nd=1.1*k;c.P.forEach((p,j)=>{const d=Math.hypot(c.x-p.g.position.x,c.z-p.g.position.z);if(d<nd){nd=d;n=j}p.im.rotation.y=Math.sin(t+j)*.4;p.sats.forEach((q,i)=>{const a=t*.8+i*2.094+j;q.position.set(Math.cos(a)*.65,1+Math.sin(a*2)*.12,Math.sin(a)*.65)})});
if(n!==near0){near0=n;if(n>=0){avInfo(c.P[n]);seen(c.P[n])}else AVH.info.classList.remove('on')}
c.G.forEach(g=>{const l=c.zn-c.zf;g.u+=g.v*dt/l;if(g.u>1||g.u<0){g.u=Math.max(0,Math.min(1,g.u));g.v*=-1}g.f.g.position.set(g.x,0,c.zf+l*g.u);g.f.g.rotation.y=g.v>0?0:Math.PI;g.ph+=Math.abs(g.v)/k*dt*3;fanim(g.f,Math.abs(g.v)/k*2,g.ph)});
const dd=Math.hypot(c.x-c.dr.position.x,c.z-c.dr.position.z);if(dd>1.2*k)door=true;else if(door&&dd<.5*k)return go((i0+1)%RM.length);
const W=innerWidth,H=innerHeight,s=Math.max(H/r.ih,Math.min(W/r.iw,H/r.ih*1.35))*1.03,cx=(c.x-(r.x[0]+r.x[1])/2)*.25,cz=(c.z-r.z[1])*.2;
cm.position.set(cx,r.h,cz);
const au=r.u0+r.f*(c.x-cx)/(cz-c.z),ox=r.iw*s<W?(W-r.iw*s)/2:Math.min(0,Math.max(W-r.iw*s,W/2-au*s)),oy=(H-r.ih*s)*.7,px=ox+r.u0*s,py=oy+r.v0*s,q=.1/(r.f*s);
cm.projectionMatrix.makePerspective(-px*q,(W-px)*q,py*q,-(H-py)*q,.1,200);cm.projectionMatrixInverse.copy(cm.projectionMatrix).invert();cm.updateMatrixWorld();
R.render(c.s,cm)};
return api})();
/* ===== 4 AVATARS sur table 120 × 90 ===== */
const MP=(()=>{
const api={on:false},COL=['#38c8ff','#b78cff','#ff9a4a','#59e2b4'],PH=['Bonjour !','Suis-moi !','Viens en Zone 42','Regarde ce îlot !','Qu’en penses-tu ?','Je ne suis pas d’accord','Bravo !','À tout à l’heure'];
const OPT={kind:['Homme','Femme','Enfant'],skin:[0xf0c8a0,0xc68a62,0x8d5a3c,0x5a3825],hair:[0x2a1c12,0x8a5a2b,0xd8b060,0xb0452a,0xaaaaaa],suit:[0x1f56b0,0xc9261c,0x2a9a6a,0xf0c24b,0x7a4a9a,0x222831],pants:[0x1e2840,0x55555c,0x8a7050,0xe8e4da]},LB={kind:'Silhouette',skin:'Peau',hair:'Cheveux',suit:'Haut',pants:'Bas'};
const hx=c=>'#'+c.toString(16).padStart(6,'0'),root=document.createElement('div');
root.style.cssText='position:fixed;inset:0;z-index:20;display:none;touch-action:none;font:600 15px "Public Sans",sans-serif;color:#eef6ff';document.body.appendChild(root);
const st=document.createElement('style');st.textContent='.q{position:absolute;width:50%;height:50%;border:2px solid var(--c);overflow:hidden}.q button{min-height:40px;min-width:40px;margin:2px;padding:0 10px;border-radius:12px;border:1.5px solid var(--c);background:#07162fe0;color:#eef6ff;font:600 14px "Public Sans",sans-serif;touch-action:none}.q .pan{position:absolute;right:6px;top:6px;width:54%;max-height:calc(100% - 12px);overflow:auto;background:#07162fee;border:2px solid var(--c);border-radius:14px;padding:8px;touch-action:pan-y}.q .joy{position:absolute;left:14px;bottom:14px;width:112px;height:112px;border-radius:50%;border:2px solid var(--c);background:#07162f88}.q .joy i{position:absolute;left:36px;top:36px;width:40px;height:40px;border-radius:50%;background:var(--c)}.q .bar{position:absolute;right:6px;bottom:6px;left:140px;text-align:right}.q .log{position:absolute;left:8px;top:8px;width:42%;text-shadow:0 1px 3px #000;pointer-events:none}.q .sw{width:34px;min-width:34px;padding:0}.q .on{outline:3px solid #fff}';document.head.appendChild(st);
const ry=new T.Raycaster(),P=[0,1,2,3].map(i=>({i,mode:'off',name:'Joueur '+(i+1),o:{kind:i%3,skin:OPT.skin[i%3],hair:OPT.hair[i],suit:OPT.suit[i],pants:OPT.pants[i]},room:-1,x:0,z:0,cy:0,hd:0,ph:0,jx:0,jy:0,figs:{},cam:new T.PerspectiveCamera(58,1,.1,100),say:'',sayT:0,near:-1,door:false,armed:false}));
function tag(txt,col,bg){const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='700 40px "Public Sans",sans-serif';const w=Math.min(504,x.measureText(txt).width+44);x.fillStyle=bg;rr(x,(512-w)/2,6,w,84,30);x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();x.fillStyle=bg==='#fff'?'#10294a':'#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,50,470);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,fog:false}));s.scale.set(2.4,.45,1);return s}
function fig(p,key){let f=p.figs[key];if(f)return f;f=p.figs[key]=figure(p.o);f.n=tag(p.name,COL[p.i],'#07162f');f.n.position.y=2.15;if(key>=0)f.n.scale.set(1.25,.23,1);f.g.add(f.n);const r=key<0?null:IN.RM[key];f.g.scale.setScalar(r?.85*r.k:1.25);(r?IN.room(key).s:AVR).add(f.g);return f}
function drop(p){Object.values(p.figs).forEach(f=>f.g.parent&&f.g.parent.remove(f.g));p.figs={}}
function goRoom(p,i){p.room=i;p.near=-1;p.door=false;p.info=null;if(i>=0){const r=IN.RM[i];p.x=(r.x[0]+r.x[1])/2+(p.i-1.5)*.3*r.k;p.z=r.z[1]-1.3*r.k;p.hd=Math.PI}else{p.x=AV.cx+(p.i-1.5)*2;p.z=AV.fz+12;p.cy=0;p.hd=Math.PI;p.armed=false}ui(p)}
function talk(p,t){p.say=t;p.sayT=6;Object.values(p.figs).forEach(f=>{f.b&&f.g.remove(f.b);f.b=tag(t,COL[p.i],'#fff');f.b.position.y=2.65;f.g.add(f.b)});
P.forEach(q=>{if(q.mode!=='play')return;const l=q.el.querySelector('.log');if(!l)return;const d=document.createElement('div');d.textContent=p.name+' : '+t;d.style.color=COL[p.i];l.appendChild(d);while(l.children.length>4)l.firstChild.remove();setTimeout(()=>d.remove(),12000)});
try{const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.pitch=[.8,1.2,1,1.5][p.i];speechSynthesis.speak(u)}catch(_){}}
const btn=(a,t,k='')=>`<button data-a="${a}" data-k="${k}">${t}</button>`;
function keys(p){return`<div style="font-size:19px;min-height:26px">${p.txt.replace(/</g,'&lt;')||'…'}</div>`+['AZERTYUIOP','QSDFGHJKLM','WXCVBNÉÈ’?!'].map(r=>[...r].map(c=>btn('c',c,c)).join('')).join('<br>')+'<br>'+btn('c','Espace',' ')+btn('c','⌫','<')+btn('ok','OK')}
function ui(p){const e=p.el;let pan=e.querySelector('.pan'),h='';
if(p.mode==='off'){e.innerHTML='<div style="position:absolute;inset:0;display:grid;place-items:center;background:#07111f">'+btn('join','Joueur '+(p.i+1)+' : créer mon avatar')+'</div>';return}
if(p.mode!==p.built){p.built=p.mode;e.innerHTML='<div class="log"></div>'+(p.mode==='play'?'<div class="joy"><i></i></div><div class="bar"></div>':'')+'<div class="pan"></div>';pan=e.querySelector('.pan');if(p.mode==='play')joy(p,e.querySelector('.joy'))}
if(p.panel==='kb')h=keys(p);
else if(p.mode==='edit'){h='<b>Mon avatar</b><br>'+btn('nm','✎ '+p.name.replace(/</g,'&lt;'));for(const k in OPT){h+=`<div>${LB[k]} : `+OPT[k].map((v,j)=>{const val=k==='kind'?j:v;return`<button class="${k==='kind'?'':'sw'}${p.o[k]===val?' on':''}" data-a="o" data-k="${k}:${j}" ${k==='kind'?'':`style="background:${hx(v)}"`}>${k==='kind'?v:''}</button>`}).join('')+'</div>'}h+=btn('go','Rentrez dans le métavers')}
else if(p.panel==='say')h=PH.map((t,j)=>btn('s',t,j)).join('')+btn('wr','✎ Écrire')+btn('x','Fermer');
else if(p.info){const I=p.info,c=I.id<13?CARDS[I.id]:null,tabs=c?[c.r,c.e,c.m].map((t,j)=>[STEPS[j][0],t]):INFO[I.id-13].it;h=`<b style="font-size:19px">${I.name}</b> ${btn('x','×')}<br>`+tabs.map((t,j)=>`<button class="${j===p.tab?'on':''}" data-a="t" data-k="${j}">${t[0]}</button>`).join('')+`<p>${(tabs[p.tab]||tabs[0])[1]}</p>`}
pan.innerHTML=h;pan.style.display=h?'':'none';const bar=e.querySelector('.bar');if(bar)bar.innerHTML=btn('say','💬 Parler')+(p.room<0?btn('in','Entrer'):btn('next','Salle suivante')+btn('z','Zone 42')+btn('out','Sortir'))+btn('ed','Avatar')+btn('quit','Quitter')}
function joy(p,j){const k=j.firstChild,mv=e=>{const r=j.getBoundingClientRect(),f=p.i>1?-1:1;let x=f*(e.clientX-r.left-r.width/2)/56,y=f*(e.clientY-r.top-r.height/2)/56;const l=Math.max(1,Math.hypot(x,y));p.jx=x/l;p.jy=-y/l;k.style.transform=`translate(${x/l*36}px,${y/l*36}px)`},up=()=>{p.jx=p.jy=0;k.style.transform=''};j.onpointerdown=e=>{e.stopPropagation();j.setPointerCapture(e.pointerId);mv(e)};j.onpointermove=e=>{j.hasPointerCapture(e.pointerId)&&mv(e)};j.onpointerup=j.onpointercancel=up}
function act(p,a,k){
if(a==='join'){p.mode='edit';p.built='';p.panel='';goRoom(p,-1);return}
if(a==='o'){const[n,j]=k.split(':');p.o[n]=n==='kind'?+j:OPT[n][+j];drop(p)}
else if(a==='nm'){p.panel='kb';p.kb='name';p.txt=''}else if(a==='wr'){p.panel='kb';p.kb='say';p.txt=''}
else if(a==='c'){p.txt=k==='<'?p.txt.slice(0,-1):(p.txt+k).slice(0,30)}
else if(a==='ok'){p.panel='';if(p.txt.trim()){if(p.kb==='name'){p.name=p.txt.trim().slice(0,14);drop(p)}else talk(p,p.txt.trim())}}
else if(a==='go'){p.mode='play';p.panel='';window.MVwait&&window.MVwait()}else if(a==='ed'){p.mode='edit';p.panel='';p.info=null}
else if(a==='say')p.panel=p.panel==='say'?'':'say';else if(a==='s'){p.panel='';talk(p,PH[+k])}
else if(a==='t')p.tab=+k;else if(a==='x'){p.panel='';p.info=null}
else if(a==='in')return goRoom(p,0);else if(a==='next')return goRoom(p,(p.room+1)%IN.RM.length);else if(a==='z')return goRoom(p,2);else if(a==='out')return goRoom(p,-1);
else if(a==='quit'){drop(p);p.mode='off'}
ui(p)}
P.forEach(p=>{const e=p.el=document.createElement('div');e.className='q';e.style.setProperty('--c',COL[p.i]);e.style.left=(p.i%2)*50+'%';e.style.top=p.i<2?'50%':'0';if(p.i>1)e.style.transform='rotate(180deg)';root.appendChild(e);
e.addEventListener('click',v=>{const b=v.target.closest('button');if(b)return act(p,b.dataset.a,b.dataset.k);
if(p.mode!=='play'||p.room<0||v.target.closest('.pan'))return;const r=e.getBoundingClientRect();ry.setFromCamera(new T.Vector2((v.clientX-r.left)/r.width*2-1,1-(v.clientY-r.top)/r.height*2),p.cam);const c=IN.room(p.room),h=ry.intersectObjects(c.P.flatMap(q=>q.sats))[0];if(h){p.info=c.P[h.object.userData.p];p.tab=h.object.userData.tab;p.panel='';ui(p)}});ui(p)});
const start=document.createElement('button');start.textContent='Jouer : 1 à 4 avatars';start.style.cssText='position:absolute;left:50%;bottom:4%;transform:translateX(-50%);z-index:12;pointer-events:auto;min-height:64px;padding:0 34px;border-radius:32px;border:2px solid #62d9ff;background:#07162fee;color:#fff;font:700 20px "Public Sans",sans-serif';$('#ui').appendChild(start);
start.onclick=()=>{if(!AV.ok)return;avSwap(true);[AVH.pad,AVH.joy,AVH.map,AVH.prog,AVH.btn].forEach(e=>e.style.display='none');AVT.g.visible=false;start.style.display='none';root.style.display='block';api.on=true};
const clamp=(v,a)=>Math.max(a[0],Math.min(a[1],v));
api.frame=(dt,t)=>{AV.btn;AVH.btn.style.display='none';const W=innerWidth,H=innerHeight,w=W/2,h=H/2,M=AV.MS;
AVNPC.forEach(n=>{const s=n.s,l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);n.u+=n.v*dt/l;if(n.u>1||n.u<0){n.u=clamp(n.u,[0,1]);n.v*=-1}const ux=(s.b[0]-s.a[0])/l,uz=(s.b[1]-s.a[1])/l,g=n.v>0?1:-1;n.f.g.position.set(s.a[0]+ux*l*n.u-uz*n.o,0,s.a[1]+uz*l*n.u+ux*n.o);n.f.g.rotation.y=Math.atan2(ux*g,uz*g);n.ph+=Math.abs(n.v)*dt*3.6;fanim(n.f,Math.abs(n.v)*2,n.ph)});
IN.RM.forEach(r=>{const c=r.c;if(!c)return;c.F.g.visible=c.halo.visible=false;c.G.forEach(g=>{const l=c.zn-c.zf;g.u+=g.v*dt/l;if(g.u>1||g.u<0){g.u=clamp(g.u,[0,1]);g.v*=-1}g.f.g.position.set(g.x,0,c.zf+l*g.u);g.f.g.rotation.y=g.v>0?0:Math.PI;g.ph+=Math.abs(g.v)/r.k*dt*3;fanim(g.f,Math.abs(g.v)/r.k*2,g.ph)});c.P.forEach((p,j)=>p.sats.forEach((q,i)=>{const a=t*.8+i*2.094+j;q.position.set(Math.cos(a)*.65,1+Math.sin(a*2)*.12,Math.sin(a)*.65)}))});
/* déplacements */
P.forEach(p=>{if(p.mode==='off')return;const f=fig(p,p.room),play=p.mode==='play',jx=play?p.jx:0,jy=play?p.jy:0,L=Math.hypot(jx,jy);let sp=0;
if(p.room<0){if(L>.12){p.cy-=jx*dt*1.8;sp=Math.abs(jy)*6;const nx=p.x-Math.sin(p.cy)*jy*6*dt,nz=p.z-Math.cos(p.cy)*jy*6*dt,q=near(nx,nz),m=Math.min(1,2.4/(q.d||1));p.x=q.x+(nx-q.x)*m;p.z=q.z+(nz-q.z)*m;p.hd=p.cy+Math.PI}
const d=Math.hypot(p.x-AV.cx,p.z-AV.fz-4);if(d>7)p.armed=true;else if(play&&d<3&&p.armed)return goRoom(p,0)}
else{const r=IN.RM[p.room],c=IN.room(p.room);if(L>.12){sp=2.2*r.k;p.x=clamp(p.x+jx*sp*dt,r.x);p.z=clamp(p.z-jy*sp*dt,r.z);p.hd=Math.atan2(jx,-jy)}
let n=-1,nd=1.1*r.k;c.P.forEach((q,j)=>{const d=Math.hypot(p.x-q.g.position.x,p.z-q.g.position.z);if(d<nd){nd=d;n=j}});if(n!==p.near&&play){p.near=n;p.info=n<0?null:c.P[n];p.tab=0;if(p.panel!=='kb')ui(p)}
const dd=Math.hypot(p.x-c.dr.position.x,p.z-c.dr.position.z);if(dd>1.2*r.k)p.door=true;else if(p.door&&play&&dd<.5*r.k)return goRoom(p,(p.room+1)%IN.RM.length)}
const k=p.room<0?1:IN.RM[p.room].k;p.ph+=sp/k*dt*(p.room<0?1.8:3);f.g.position.set(p.x,0,p.z);f.g.rotation.y=p.hd;fanim(f,sp/k*1.6,p.ph);if(p.sayT>0&&(p.sayT-=dt)<=0)Object.values(p.figs).forEach(f=>f.b&&f.g.remove(f.b))});
/* quatre vues ; les deux du haut sont retournées vers leurs joueurs */
R.setScissorTest(true);P.forEach(p=>{const x=(p.i%2)*w,y=p.i<2?0:h;R.setViewport(x,y,w,h);R.setScissor(x,y,w,h);if(p.mode==='off'){R.clear();return}const c=p.cam,ed=p.mode==='edit';let scene=sc;
if(p.room<0){const d=ed?6:9,a=p.cy+(ed?Math.PI:0);c.fov=58;c.aspect=w/h;c.near=.25*M;c.far=2600*M;c.clearViewOffset();if(ed)c.setViewOffset(w,h,w*.25,0,w,h);c.position.set((p.x+Math.sin(a)*d)*M,(ed?2.2:4.2)*M,(p.z+Math.cos(a)*d)*M);c.lookAt(p.x*M,1.5*M,p.z*M);c.updateProjectionMatrix();AVSKYM.position.copy(c.position).divideScalar(M)}
else{const r=IN.RM[p.room];scene=IN.room(p.room).s;const s=Math.max(h/r.ih,Math.min(w/r.iw,h/r.ih*1.3)),mx=(r.x[0]+r.x[1])/2,cx=(p.x-mx)*.25,cz=(p.z-r.z[1])*.2;c.position.set(cx,r.h,cz);c.rotation.set(0,0,0);
const au=r.u0+r.f*(p.x-cx)/(cz-p.z),ox=r.iw*s<w?(w-r.iw*s)/2:clamp(w*(ed?.25:.5)-au*s,[w-r.iw*s,0]),oy=(h-r.ih*s)*.85,px=ox+r.u0*s,py=oy+r.v0*s,q=.1/(r.f*s);c.projectionMatrix.makePerspective(-px*q,(w-px)*q,py*q,-(h-py)*q,.1,200)}
if(p.i>1)c.projectionMatrix.premultiply(new T.Matrix4().makeRotationZ(Math.PI));c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.updateMatrixWorld();R.render(scene,c)});
R.setScissorTest(false);R.setViewport(0,0,W,H)};
return api})();
/* ---------- boucle ---------- */
const clk=new T.Clock();
const u0=o=>o.zm>1.03;function frame(){requestAnimationFrame(frame);const dt=Math.min(clk.getDelta(),.1),t=clk.elapsedTime;idle+=dt;vk+=(VIEW-vk)*Math.min(1,dt*3);pose(t);const topv=vk>.5;
if(idle>150&&(PN.some(Boolean)||OB.some(o=>o.tr.length)||SEAT.some(S=>S.pts))){newGame();idle=0}
fin.material.emissiveIntensity=1.2+.5*Math.sin(t*2.4);gl0.material.opacity=.7+.2*Math.sin(t*2.4);emb.rotation.y=t*.35;parallax(t);GEODE.rotation.y=Math.sin(t*.18)*.35;fA.rotation.z=t*.5;fB.rotation.z=-t*.4;dot.scale.setScalar(1+.15*Math.sin(t*2));if(flash>0){flash-=dt;pl.intensity=.8+flash*5;emb.scale.setScalar(.42*(1+flash*.5));emb.rotation.y+=flash*dt*14}else{pl.intensity=.8;emb.scale.setScalar(.42)}
OB.forEach((o,i)=>{const q=o.drag!=null&&P[o.drag];if(q){const nx=o.x+(q.tx-o.x)*Math.min(1,dt*16),nz=o.z+(q.tz-o.z)*Math.min(1,dt*16);o.vx=(nx-o.x)/Math.max(dt,.001);o.vz=(nz-o.z)/Math.max(dt,.001);o.x=nx;o.z=nz}
else if(o.hx!=null){o.x+=(o.hx-o.x)*Math.min(1,dt*4);o.z+=(o.hz-o.z)*Math.min(1,dt*4)}
o.g.position.set(o.x,0,o.z);o.pl.visible=!topv;o.fl.visible=topv;o.bl.position.y=RS+(o.drag!=null?1.4:0);o.f(t+i);o.p.position.y=u0(o)?-.4:3.3;o.pf.rotation.y=t*.15;o.zm+=(o.zt-o.zm)*Math.min(1,dt*7);const K=o.zm*(o.k||1);o.g.scale.setScalar(K*BS);o.r=7.4*BS*K;const u=Math.min(1,Math.max(0,(o.zm-1)/1.4));o.gm.uniforms.k.value=1-.8*u;o.dm.opacity=.92*u;if(o.pav){o.pav.visible=u<=.02;o.inside.forEach(c=>c.visible=u>.02)}o.wg.visible=u>.02;if(o.wg.visible){o.wg.scale.setScalar(u);o.wf(t+i,dt)}
o.tg.rotation.y=t*.8;o.tr.forEach((s,k)=>{const a=k/o.tr.length*6.283;s.position.set(Math.cos(a)*7.6,Math.sin(t*2+s.userData.ph)*.6,Math.sin(a)*7.6)});o.ring.forEach(r=>{r.rotation.z=t})});
updEdges(dt);if(MP.on){MP.frame(dt,t);return}if(AV.init)AVH.btn.style.display='none';if(IN.on){IN.frame(dt,t);return}AVupdate(dt,t);if(AV.init)IN.outside();
R.render(sc,cam)}
addEventListener('resize',size);
Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>{size();frame()});

(()=>{const cv=document.createElement('canvas'),x=cv.getContext('2d'),img=new Image();img.src='images/m27.webp';document.body.insertBefore(cv,document.getElementById('c'));
const R=(a,b)=>a+Math.random()*(b-a),PATHS=[[[292,305],[345,360],[420,445],[470,510],[540,598]],[[190,268],[300,285],[420,272]],[[5,335],[95,305],[190,285]],[[310,302],[450,322],[560,345],[660,362]],[[0,470],[90,520],[190,560],[300,598]],[[235,258],[300,262],[330,292],[300,310]],[[505,515],[520,450],[575,420],[640,415]]];
const COL=['#b8433a','#2f4f78','#2b2b30','#e8e4da','#c99a3a','#56705a','#7a4a68'],PEAU=['#e8bd98','#b98260','#7a5038'];
const GENS=Array.from({length:75},(_,i)=>({p:PATHS[i%PATHS.length],u:Math.random(),v:R(5,10)*(i%2?1:-1),o:R(-4,4),c:COL[(i*3+(i/7|0))%7],s:PEAU[i%3],k:R(.85,1.12),f:R(0,7)}));
GENS.forEach(g=>{g.L=g.p.slice(1).map((q,i)=>Math.hypot(q[0]-g.p[i][0],q[1]-g.p[i][1]));g.T=g.L.reduce((a,b)=>a+b)});
const OIS=Array.from({length:34},(_,i)=>{const n=i/12|0;return{n,dx:(i%12)*R(7,11),dy:Math.abs(i%12-5)*R(3,6),f:R(0,7),y:[40,75,215][n],v:[26,-19,34][n],k:[1,.75,1.7][n]}});
const NUA=Array.from({length:7},(_,i)=>({x:R(0,1100),y:R(5,70),r:R(60,130),v:R(3,8)}));
function person(g,t){let d=((g.u*g.T+t*g.v)%g.T+g.T)%g.T,i=0;while(d>g.L[i])d-=g.L[i++];const a=g.p[i],b=g.p[i+1],r=d/g.L[i],px=a[0]+(b[0]-a[0])*r+g.o,py=a[1]+(b[1]-a[1])*r,h=(8+(py-250)*.042)*g.k,w=Math.sin(t*7+g.f);
x.fillStyle='rgba(20,30,20,.3)';x.beginPath();x.ellipse(px+h*.3,py,h*.4,h*.09,0,0,7);x.fill();x.lineCap='round';
x.strokeStyle='#30343c';x.lineWidth=h*.11;x.beginPath();x.moveTo(px-h*.04,py-h*.42);x.lineTo(px+w*h*.18,py);x.moveTo(px+h*.04,py-h*.42);x.lineTo(px-w*h*.18,py);x.stroke();
x.strokeStyle=g.c;x.lineWidth=h*.27;x.beginPath();x.moveTo(px,py-h*.45);x.lineTo(px,py-h*.73);x.stroke();
x.lineWidth=h*.07;x.beginPath();x.moveTo(px,py-h*.72);x.lineTo(px-w*h*.17,py-h*.45);x.stroke();
x.fillStyle=g.s;x.beginPath();x.arc(px,py-h*.93,h*.095,0,7);x.fill();
x.fillStyle=['#2a1c12','#8a5a2b','#d8b060','#111'][(g.f*3|0)%4];x.beginPath();x.arc(px,py-h*.96,h*.1,Math.PI*.9,Math.PI*2.1);x.fill();x.fillStyle='#1a1a1e';x.fillRect(px+w*h*.18-h*.07,py-h*.05,h*.15,h*.07);x.fillRect(px-w*h*.18-h*.07,py-h*.05,h*.15,h*.07);if(g.f>4){x.fillStyle='#6b4a30';x.fillRect(px+h*.12,py-h*.55,h*.14,h*.18)}}
let t0=performance.now();function loop(now){requestAnimationFrame(loop);const t=(now-t0)/1000,W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
if(!img.complete)return;const k=Math.max(W/800,H/600);x.setTransform(d*k,0,0,d*k,d*(W-800*k)/2,d*(H-600*k)/2);x.imageSmoothingQuality='high';x.drawImage(img,0,0,800,600);
NUA.forEach(n=>{const px=(n.x+t*n.v)%1100-150;x.save();x.translate(px,n.y);x.scale(1,.3);const g=x.createRadialGradient(0,0,0,0,0,n.r);g.addColorStop(0,'rgba(160,150,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-n.r,-n.r,n.r*2,n.r*2);x.restore()});
x.lineWidth=.8;for(let i=0;i<46;i++){const moat=i<34,px=moat?482+(i*47)%215:112+(i*7)%30,py=moat?300+(i*13)%24:278+(i*3)%10;x.strokeStyle=`rgba(235,250,255,${Math.max(0,Math.sin(t*2.2+i*1.7))*.7})`;x.beginPath();x.moveTo(px,py);x.lineTo(px+5,py);x.stroke()}
GENS.forEach(g=>g.py=0);GENS.forEach(g=>person(g,t));
for(let i=0;i<5;i++){const dir=i%2?-1:1,px=((t*dir*(38+i*9)+i*260)%1000+1000)%1000-100,py=28+i*19+Math.sin(t+i)*3,gr=x.createLinearGradient(px-dir*46,py,px,py);gr.addColorStop(0,'rgba(90,220,255,0)');gr.addColorStop(1,'rgba(150,240,255,.9)');x.strokeStyle=gr;x.lineWidth=1.6;x.beginPath();x.moveTo(px-dir*46,py);x.lineTo(px,py);x.stroke();x.fillStyle='#eafcff';x.beginPath();x.ellipse(px,py,5,1.8,0,0,7);x.fill()}
OIS.forEach(o=>{let px=((t*o.v+o.n*330)%1000+1000)%1000-100+o.dx*(o.v>0?-1:1);const py=o.y+o.dy+Math.sin(t*.8+o.f)*5,f=Math.sin(t*9+o.f)*4*o.k,w=6*o.k;x.strokeStyle='#bfe8ff';x.lineWidth=1.1*o.k;x.beginPath();x.moveTo(px-w,py-f);x.quadraticCurveTo(px-w*.4,py-2,px,py);x.quadraticCurveTo(px+w*.4,py-2,px+w,py-f);x.stroke()})}
requestAnimationFrame(loop)})();
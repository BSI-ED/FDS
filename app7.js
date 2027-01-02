(()=>{const q=matchMedia('(pointer:coarse),(max-width:900px),(max-height:520px)'),B=document.getElementById('mvb'),D=document.getElementById('mvd'),A=document.getElementById('mva'),home=new Map();
const open=v=>{D.classList.toggle('on',v);B.textContent=v?'✕ Fermer':'☰ Menu';B.setAttribute('aria-expanded',v)};
B.onclick=()=>open(!D.classList.contains('on'));D.addEventListener('click',e=>{if(e.target.closest('button'))setTimeout(()=>open(false),50)});
const sync=()=>{const c=q.matches;document.body.classList.toggle('mvc',c);
if(c)[['.mvm',D],['.mvact',A]].forEach(([sel,to])=>document.querySelectorAll(sel).forEach(e=>{if(e.parentNode===to)return;const m=document.createComment('mv');e.before(m);home.set(e,m);to.appendChild(e)}));
else{open(false);home.forEach((m,e)=>m.replaceWith(e));home.clear()}};
q.addEventListener('change',sync);sync();setInterval(sync,700)})();
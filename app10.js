(()=>{const R=[[/guide/i,'🧑‍🏫'],[/compagnon|robot/i,'🤖'],[/amis|jouer|multi|rejoindre/i,'👥'],[/seul|avatar/i,'🧍'],[/promen|walk/i,'🚶'],[/salu|wave/i,'👋'],[/téléport|teleport/i,'📍'],[/vue|view/i,'👁️'],[/jour|nuit/i,'🌓'],[/photo/i,'📷'],[/danse/i,'💃'],[/activit/i,'🎯'],[/tablette|biblio|livre/i,'📚'],[/métavers|metaverse/i,'🌐'],[/parc|jardin/i,'🌳'],[/plan|carte/i,'🗺️'],[/fermer|annuler|close/i,'✖️'],[/^oui/i,'✅'],[/^non/i,'🚫'],[/question|demander/i,'❓'],[/menu/i,'☰'],[/sortir|retour|revenir/i,'↩️'],[/billet/i,'🎟️'],[/explora|expo/i,'🚀'],[/niveau|hall|ascenseur/i,'🛗'],[/passeport/i,'🛂'],[/atelier|science/i,'🔬'],[/accessib/i,'♿'],[/vélo|bike/i,'🚲'],[/glace/i,'🍦'],[/gaufre/i,'🧇']];
const E=/^\s*((?:\p{Extended_Pictographic}|[☰↩✎▶✕])(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s*(?=\S)/u;
function look(b){const t=b.textContent.trim();if(/^[✕×]$/.test(t)){b.classList.add('mvrond');return}
if(t.length<3||b.querySelector('svg,img,canvas'))return;
const n=b.firstChild,m=n&&n.nodeType===3&&n.data.match(E);
if(m){b.dataset.ico=m[1];n.data=n.data.slice(m[0].length);b.dataset.de=b.textContent.trim();return}
if(!b.dataset.ico||b.dataset.de!==t){const r=R.find(([x])=>x.test(t));b.dataset.ico=r?r[1]:'🔹';b.dataset.de=t}}
let w=0;const all=()=>{w=0;document.querySelectorAll('button').forEach(look)},plan=()=>{if(!w)w=requestAnimationFrame(all)};
new MutationObserver(plan).observe(document.body,{childList:true,subtree:true,characterData:true});plan()})();
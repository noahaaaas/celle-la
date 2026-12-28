{const $=i=>document.getElementById(i),CLE='celle-la-v1',el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let S={v:{},d:{},h:[],f:{m:'',p:'',e:'',ph:'',o:'mix'},tuto:0};try{const x=JSON.parse(localStorage.getItem(CLE));if(x?.v)S={...S,...x,f:{...S.f,...x.f}}}catch{}
let dispo=true;const garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch{dispo=false;dit('Attention : ce navigateur bloque la sauvegarde. Ouvre le lien dans Chrome.')}};
try{navigator.storage?.persist?.()}catch{}
const hach=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);return(h^h>>>13)>>>0};
const NOM={4:'Super like',1:"J'aime",3:"Je l'ai",2:'Non'},TAMP={1:"J'AIME",2:'NON',3:"JE L'AI",4:'SUPER LIKE'};
const DEG=[['#ff6aa5','#8b2fd6'],['#13c9b5','#0a5f8f'],['#ff8a4c','#c81e63'],['#6a7bff','#23245e'],['#f2559b','#5a1240']];
const PERSO=['Draculaura','Clawdeen','Frankie Stein','Cleo de Nile','Lagoona','Ghoulia','Abbey','Spectra','Howleen','Meowlody','Purrsephone','Nefera','Operetta','Toralei','Rochelle','Robecca','Venus McFlytrap','Wydowna','Catrine DeMew','Jinafire','Skelita','Catty Noir','Gigi Grant','Twyla','Kiyomi Haunterly','River Styxx','Vandala Doubloons','Elissabat','Honey Swamp','Jane Boolittle','Scarah Screams','Iris Clops','Cupid','Ari Hauntington','Hatsune Miku|Miku','Hello Kitty','Kuromi','Sailor Moon|Sailor','Rozen Maiden','Alice','Evangelion'];
const OPT={m:[['','Toutes'],['Monster High'],['Pullip'],['Blythe'],['BJD'],['Dollfie Dream'],['Miku'],['Mirror Mi']],e:[['','Toutes'],['E','Exclus et collectors'],['R','Rééditions']],ph:[['','Toutes'],['oui','Avec photo']],o:[['mix','Mélangées'],['an','Par année'],['serie','Par série']]};
let D=[],file=[],par={},occupe=false,onglet=4,charge=1;
const collector=d=>/E/.test(d.f)||/Skullector|Haunt Couture|Off-White|Designer Series|Fang Vote|Howliday|Collector|Universal Monsters/i.test(d.s+' '+d.n);
const ok=d=>{const f=S.f;return(!f.m||(f.m==='Miku'?/Miku/.test(d.n):d.m===f.m))&&(!f.p||new RegExp(f.p,'i').test(d.n))&&(!f.e||(f.e==='E'?collector(d):d.f.includes('R')))&&(!f.ph||d.p?.length>0)};
const serie=d=>d.s.replace(/^(Mini |Chimikko )?DD\b/,'$1Dollfie Dream');
const lien=d=>'https://www.google.com/search?tbm=isch&q='+encodeURIComponent([d.m==='Monster High'?'Monster High '+(d.s==='Hors série'?'':d.s):serie(d),(d.m==='BJD'?'bjd ':'')+d.n.replace(/lot de (\d)/i,'$1-pack').replace(/ en /,' as ').replace('noir et blanc','black and white'),'doll'].join(' ').replace(/[()&"–]/g,' ').replace(/\s+/g,' '));
const deg=d=>DEG[hach(d.k)%DEG.length];
// cartes
function carte(d,dessous){const c=el('article','carte'+(dessous?' dessous':'')),g=deg(d);c.style.setProperty('--c1',g[0]);c.style.setProperty('--c2',g[1]);c.k=d.k;
 const f=el('div','fond'),im=el('img'),tr=el('div','traits');im.alt='';let i=0;
 const vide=()=>{im.remove();f.remove();tr.remove();c.classList.remove('att');if(c.querySelector('.rien'))return;const r=el('div','rien');r.append(el('b','',d.n[0]));const a=el('a','','Voir ses photos');a.href=lien(d);a.target='_blank';a.rel='noopener';r.append(a);c.prepend(r)};
 const montre=n=>{if(!d.p?.length)return vide();i=(n+d.p.length)%d.p.length;c.classList.add('att');im.src=d.p[i];f.style.backgroundImage=`url("${d.p[i].replace(/"/g,'%22')}")`;tr.replaceChildren(...(d.p.length>1?d.p.map((_,j)=>el('i',j===i?'on':'')):[]))};
 im.onload=()=>{c.classList.remove('att');const r=im.naturalWidth/im.naturalHeight;c.classList.toggle('plein',r>.52&&r<.86)};
 im.onerror=()=>{d.p.splice(i,1);d.p.length?montre(0):vide()};
 c.autre=n=>{if(d.p?.length>1)montre(i+n)};c.append(f,im,tr);
 const b=el('div','bas'),h=el('h2');h.append(d.n.replace(/ \((.+)\)$/,(_,x)=>' '+x),d.a?el('span','',' '+d.a):'');b.append(h,el('p','',serie(d)===d.m?d.m:d.m+', '+serie(d)));
 const e=d.f.includes('A')?'Annulée':d.f.includes('R')?'Réédition':collector(d)?'Collector':'';if(e)b.append(el('span','eti',e));c.append(b);
 for(const v in TAMP)c.append(el('span','tamp t'+v,TAMP[v]));
 if(d.p?.length)montre(0);else if(d.p||d.m!=='Monster High')charge&&!d.p?c.classList.add('att'):vide();else{c.classList.add('att');trouve(d).then(()=>d.p?.length?montre(0):vide())}
 return c}
const trouve=d=>d.q??=secoursMH(d).then(p=>{d.p=p},()=>{d.p=[]});
const nb=v=>Object.values(S.v).filter(x=>x===v).length;
function badge(){const n=nb(1)+nb(4);$('nb').hidden=!n;$('nb').textContent=n;$('retour').disabled=!S.h.length}
function dessine(){const p=$('pile');p.replaceChildren();badge();for(const v of[1,2,3,4])$('b'+v).disabled=!file.length;
 if(!file.length){const r=el('div','rien');r.style.cssText='background:none;color:inherit;padding-bottom:24px';if(charge)r.append(el('h2','','Je sors les poupées de leur boîte'));else{r.append(el('h2','','Tu les as toutes vues !'));const a=el('button','gros','Envoyer mes résultats'),b=el('button','gros b','En choisir d\'autres');a.onclick=()=>page('liste');b.onclick=()=>page('filtres');r.append(a,b)}p.append(r);return}
 if(file[1])p.append(carte(file[1],1));const c=carte(file[0]);p.append(c);glisse(c);for(const d of file.slice(2,6)){if(d.p?.[0])new Image().src=d.p[0];else if(!d.p&&!charge&&d.m==='Monster High')trouve(d)}}
const DIR={1:[1.4,0,22],2:[-1.4,0,-22],3:[0,1.3,0],4:[0,-1.3,0]};
function vote(d,v){S.v[d.k]=v;S.d[d.k]={n:d.n,s:d.s,m:d.m,a:d.a,f:d.f,p:d.p?.slice(0,1)};garde()}
function choisit(v){if(occupe||!file.length)return;const d=file[0],c=$('pile').lastElementChild,[x,y,r]=DIR[v];occupe=true;vote(d,v);S.h.push(d.k);if(S.h.length>300)S.h.shift();garde();
 for(const t of c.querySelectorAll('.tamp'))t.style.opacity=+t.classList.contains('t'+v);c.style.transition='transform .3s ease-in';c.style.transform=`translate(${x*innerWidth}px,${y*innerHeight}px) rotate(${r}deg)`;
 setTimeout(()=>{occupe=false;file=file.filter(z=>z.k!==d.k);dessine()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:230)}
function glisse(c){let x0,y0,dx,dy,on,b;const T=v=>c.querySelector('.t'+v).style;
 c.onpointerdown=e=>{if(occupe||e.button||e.target.closest('a'))return;x0=e.clientX;y0=e.clientY;dx=dy=0;on=true;b=false;c.style.transition=''};
 c.onpointermove=e=>{if(!on)return;dx=e.clientX-x0;dy=e.clientY-y0;if(!b&&Math.hypot(dx,dy)>8){b=true;try{c.setPointerCapture(e.pointerId)}catch{}}if(!b)return;c.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/20}deg)`;const h=Math.abs(dy)>Math.abs(dx),o=n=>Math.max(0,Math.min(1,n/80));T(1).opacity=h?0:o(dx);T(2).opacity=h?0:o(-dx);T(4).opacity=h?o(-dy):0;T(3).opacity=h?o(dy):0};
 const fin=e=>{if(!on)return;on=false;if(!b){if(e.type==='pointerup'){const r=c.getBoundingClientRect();c.autre(e.clientX<r.left+r.width/2?-1:1)}return}const h=Math.abs(dy)>Math.abs(dx);if(e.type==='pointerup'){if(h&&Math.abs(dy)>90)return choisit(dy<0?4:3);if(!h&&Math.abs(dx)>80)return choisit(dx>0?1:2)}c.style.transition='transform .2s';c.style.transform='';for(const v in TAMP)T(v).opacity=0};c.onpointerup=c.onpointercancel=fin}
function refile(){const haut=file[0];file=D.filter(d=>!S.v[d.k]&&ok(d));const s=d=>d.p?.length?0:d.p||d.m!=='Monster High'?2:1,o=S.f.o;
 file.sort((a,b)=>o==='mix'?s(a)-s(b)||a.r-b.r:o==='an'?(a.a||9999)-(b.a||9999)||a.r-b.r:(a.m+a.s).localeCompare(b.m+b.s)||a.r-b.r);
 return haut}
$('retour').onclick=()=>{if(occupe)return;const k=S.h.pop();if(!k)return;const d=par[k]||{k,...S.d[k]};delete S.v[k];delete S.d[k];garde();file=[d,...file.filter(z=>z.k!==k)];dessine();const c=$('pile').lastElementChild;if(c.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)c.animate([{transform:'translateY(-60%) rotate(-8deg)',opacity:.3},{transform:'none',opacity:1}],220)};
for(const v of[1,2,3,4])$('b'+v).onclick=()=>choisit(v);
addEventListener('keydown',e=>{if($('jeu').hidden||document.querySelector('dialog[open]'))return;const v={ArrowRight:1,ArrowLeft:2,ArrowDown:3,ArrowUp:4}[e.key];if(v){e.preventDefault();choisit(v)}else if(e.key==='Backspace')$('retour').click()});
// pages
function page(p){for(const x of['jeu','filtres','liste'])$(x).hidden=x!==p;for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-current',b.dataset.p===p);if(p==='jeu'){refile();dessine()}if(p==='filtres')filtres();if(p==='liste'){dit('');liste()}}
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>page(b.dataset.p);
const compte=()=>{const n=D.filter(d=>!S.v[d.k]&&ok(d)).length;$('ok').textContent=n?`Voir ${n.toLocaleString('fr')} poupée${n>1?'s':''}`:'Aucune poupée, change un choix'};
function filtres(){for(const z of document.querySelectorAll('[data-c]')){const c=z.dataset.c;z.replaceChildren(...OPT[c].map(o=>{const b=el('button','',o[1]||o[0]);b.setAttribute('aria-pressed',S.f[c]===o[0]);b.onclick=()=>{S.f[c]=o[0];garde();filtres()};return b}))}$('perso').value=S.f.p;compte()}
$('perso').append(new Option('Tous',''),...PERSO.map(p=>new Option(p.split('|')[0],p)));$('perso').onchange=e=>{S.f.p=e.target.value;garde();compte()};$('ok').onclick=()=>page('jeu');
const tous=v=>Object.keys(S.v).filter(k=>S.v[k]===v).reverse().map(k=>({k,...S.d[k],p:par[k]?.p?.length?par[k].p:S.d[k].p}));
const dit=t=>{$('info').hidden=!t;$('info').textContent=t};
let vus=60;
function liste(){$('onglets').replaceChildren(...[4,1,3,2].map(v=>{const b=el('button','',`${NOM[v]} ${nb(v)}`);b.setAttribute('aria-pressed',v===onglet);b.onclick=()=>{onglet=v;vus=60;liste()};return b}));const l=tous(onglet),g=$('grille');
 $('envoi').disabled=$('xl').disabled=!Object.keys(S.v).length;$('mot').textContent=l.length?'Touche une poupée pour changer ton vote.':'Rien ici pour le moment.';
 g.replaceChildren(...l.slice(0,vus).map(d=>{const b=el('button','vig'),c=deg(d);b.style.setProperty('--c1',c[0]);b.style.setProperty('--c2',c[1]);if(d.p?.[0]){const i=el('img');i.loading='lazy';i.alt='';i.src=d.p[0];i.onerror=()=>i.remove();b.append(i)}const s=el('span','',d.n);s.append(el('small','',serie(d)+(d.a?' '+d.a:'')));b.append(s);b.onclick=()=>fiche(d);return b}));
 if(l.length>vus){const b=el('button','gros b','En voir plus');b.style.gridColumn='1/-1';b.onclick=()=>{vus+=60;liste()};g.append(b)}}
function fiche(d){$('fn').textContent=d.n;$('fs').textContent=`${d.m}, ${serie(d)}${d.a?', '+d.a:''}`;$('fl').href=lien(d);$('fv').replaceChildren(...[4,1,3,2].map(v=>{const b=el('button','',NOM[v]);b.setAttribute('aria-pressed',S.v[d.k]===v);b.onclick=()=>{vote(par[d.k]||d,v);$('fiche').close()};return b}),(()=>{const b=el('button','','Retirer mon vote');b.onclick=()=>{delete S.v[d.k];delete S.d[d.k];S.h=S.h.filter(k=>k!==d.k);garde();$('fiche').close()};return b})());$('fiche').showModal()}
$('ff').onclick=()=>$('fiche').close();$('fiche').onclose=()=>{badge();liste()};
// Excel et mail
const script=()=>window.ExcelJS?Promise.resolve():new Promise((o,n)=>{const s=el('script');s.src='https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';s.onload=o;s.onerror=n;document.head.append(s)});
async function classeur(){await script();const w=new ExcelJS.Workbook(),fond={4:'FFB9DEFF',1:'FFBDF2DE',3:'FFE4D2FF',2:'FFFFD5DA'};
 for(const[nom,vs]of[['Sélection',[4,1,3]],['Non',[2]]]){const l=vs.flatMap(v=>tous(v).sort((a,b)=>a.m.localeCompare(b.m)||a.n.localeCompare(b.n)).map(d=>[v,d]));if(!l.length)continue;const f=w.addWorksheet(nom,{views:[{state:'frozen',ySplit:1}]});
 f.columns=[['Avis',14],['Marque',16],['Poupée',44],['Série',40],['Année',9],['Édition',13],['Photo',10],['Recherche',12],['Prix',11],['Achetée',11]].map(([header,width])=>({header,width}));
 for(const[v,d]of l){const r=f.addRow([NOM[v],d.m,d.n,serie(d),d.a||null,d.f.includes('A')?'Annulée':d.f.includes('R')?'Réédition':collector(d)?'Collector':'',d.p?.[0]?{text:'Voir',hyperlink:d.p[0]}:'',{text:'Google',hyperlink:lien(d)},null,'']);r.getCell(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:fond[v]}};for(const c of[7,8])r.getCell(c).font={color:{argb:'FF0563C1'},underline:true};r.getCell(9).numFmt='#,##0.00 €'}
 const e=f.getRow(1);e.height=22;e.eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFC80C58'}};c.alignment={vertical:'middle'}});f.autoFilter={from:'A1',to:{row:f.rowCount,column:10}}}
 return new File([await w.xlsx.writeBuffer()],'Poupees.xlsx',{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const resume=()=>[4,1,3].map(v=>`${NOM[v]} : ${nb(v)}`).join(', ');
$('xl').onclick=async()=>{dit('Je prépare l\'Excel…');try{const u=URL.createObjectURL(await classeur()),a=el('a');a.href=u;a.download='Poupees.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);dit('L\'Excel est dans tes téléchargements.')}catch{dit('L\'Excel n\'a pas pu se faire. Vérifie ta connexion et réessaie.')}};
$('envoi').hidden=!window.MAIL;
$('envoi').onclick=async()=>{dit('J\'envoie tes résultats…');try{const f=$('poste'),t=new DataTransfer();t.items.add(await classeur());f.attachment.files=t.files;f.action='https://formsubmit.co/'+window.MAIL;f._subject.value='Ses poupées : '+resume();f._next.value=location.href.split('#')[0]+'#envoye';f.message.value=resume()+'. L\'Excel est en pièce jointe.';f.submit()}catch{dit('L\'envoi n\'a pas marché. Télécharge l\'Excel et envoie-le à la main.')}};
// tuto
const PAS=[['d1','J\'aime','Glisse à droite','Elle est jolie, ça te ferait plaisir de l\'avoir.'],['d4','Super like','Glisse vers le haut','Celle-là, tu te l\'achèterais toi-même.'],['d2','Non','Glisse à gauche','Pas pour toi, on passe à la suivante.'],['d3','Je l\'ai','Glisse vers le bas','Elle est déjà chez toi.'],['d5','Photos','Touche les bords de la photo','Quand il y en a plusieurs, tu les fais défiler. La flèche jaune annule ton dernier vote.'],['d5','Sauvegardé','Arrête quand tu veux','Chaque vote est enregistré sur ce téléphone. Reviens avec le même lien, puis envoie tes résultats depuis « Mes votes ».']];
let pas=0;function tuto(){const p=PAS[pas];$('demo').className='demo '+p[0];$('demo').children[0].textContent=pas===4?'1 / 3':pas===5?'OK':'';$('demo').children[1].textContent=p[1];$('tt').textContent=p[2];$('tx').textContent=p[3];$('pts').replaceChildren(...PAS.map((_,j)=>el('i',j===pas?'on':'')));$('suite').textContent=pas===PAS.length-1?'C\'est parti':'Suivant'}
const ouvre=()=>{pas=0;tuto();$('tuto').showModal()};$('aide').onclick=ouvre;$('suite').onclick=()=>{if(++pas<PAS.length)tuto();else $('tuto').close()};$('tuto').onclose=()=>{S.tuto=1;garde()};
// chargement
const ajoute=l=>{for(const d of l){if(par[d.k])continue;d.r=hach('o'+d.k);par[d.k]=d;D.push(d)}};
function rafraichit(){if($('jeu').hidden||occupe){if(!$('filtres').hidden)compte();return}const h=refile();if(h&&h.p?.length&&!S.v[h.k]&&ok(h)&&$('pile').lastElementChild?.k===h.k)file=[h,...file.filter(z=>z!==h)];else dessine()}
async function demarre(){page('jeu');if(!S.tuto)ouvre();if(location.hash==='#envoye'){history.replaceState(null,'',location.pathname);page('liste');dit('C\'est envoyé !')}
 let plus={};try{ajoute(await(await fetch('poupees.json')).json());plus=await(await fetch('photos.json')).json()}catch{}
 for(const k in plus)if(par[k])par[k].p=[plus[k]].flat();

 // Les wikis Fandom (Monster High, BJD) refusent que leurs photos s'affichent ailleurs : pour elles, photos.json ou le lien.
 for(const d of D)if(d.m==='Monster High')d.p??=[];
 const di=Object.entries(CAT).map(async([s,ids])=>{const l=(await Promise.all(ids.map(articles))).flat();if(/Blythe/.test(s))ajoute(blythes(l,s));else for(const d of D)if(!d.p&&(s==='DD'?d.m==='Dollfie Dream':d.s===s)){const p=photoDI(d,l);if(p.length)d.p=p}rafraichit()});
 const bj=bjd(ajoute).then(rafraichit);const r=await Promise.allSettled([...di,bj]);charge=0;for(const x of r)if(x.status==='rejected')console.warn(x.reason);
 for(const d of D)if(!d.p&&d.m!=='Monster High')d.p=[];rafraichit();window.bilan=()=>{const b={};for(const d of D){const x=b[d.m]??=[0,0];x[0]++;if(d.p?.length)x[1]++}return b}}
demarre()}

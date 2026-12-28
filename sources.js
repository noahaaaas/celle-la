// Photos et listes chargées depuis des sites ouverts aux petites applis.
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’!?.,:"]/g,'').replace(/[^a-z0-9%~]+/g,' ').trim();
const mots=s=>norm(s).split(' ').filter(Boolean);
async function lire(u){ // garde une copie 7 jours sur le téléphone
  let c;try{c=await caches.open('celle-la');const r=await c.match(u);if(r&&Date.now()-r.headers.get('x-t')<6048e5)return r.json()}catch{}
  const r=await fetch(u);if(!r.ok)throw Error(r.status);const t=await r.text();
  try{await c?.put(u,new Response(t,{headers:{'x-t':Date.now(),'content-type':'application/json'}}))}catch{}
  return JSON.parse(t)}
const api=(w,o)=>`https://${w}.fandom.com/api.php?`+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',...o});

// --- The Dolly Insider : Pullip et famille, Dollfie Dream, Miku, Blythe
const CAT={Pullip:[23481],Dal:[23451],Byul:[23444],Yeolume:[23442],DD:[23514],'Nendoroid Doll':[23434],'Harmonia humming':[23435],'Neo Blythe':[23488,23505],'Middie Blythe':[23464]};
async function articles(id){const l=[];for(let p=1;p<6;p++){let j;try{j=await lire(`https://www.dollyinsider.com/wp-json/wp/v2/posts?categories=${id}&per_page=100&page=${p}&_fields=id,slug,title,yoast_head_json.og_image`)}catch(e){if(p===1)throw e;break}
  for(const x of j){const u=x.yoast_head_json?.og_image?.[0]?.url,t=new DOMParser().parseFromString(x.title?.rendered||x.slug.replace(/-/g,' '),'text/html').body.textContent;if(u&&/^https:/.test(u))l.push({id:x.id,u,t,m:mots(x.slug.replace(/-/g,' ')+' '+t),a:+(t+' '+x.slug).match(/\b(20[0-3]\d)\b/)?.[1]||0})}
  if(j.length<100)break}return l}
const BRUIT=new Set('pullip dal byul yeolume dollfie dream sister doll dolls release details info by groove volks the a an and x ver version vocaloid collaboration from joins line gets as meet is by january february march april may june july august september october november december'.split(' '));
function photoDI(d,l){const p=mots(d.n.replace(/\(.*?\)/g,'')),q=p.filter(w=>!['hatsune'].includes(w));if(!q.length)return[];let b=null,e=9;for(const x of l){const s=new Set(x.m);if(!q.every(w=>s.has(w)))continue;if(x.a&&d.a&&Math.abs(x.a-d.a)>1)continue;const k=[...s].filter(w=>!BRUIT.has(w)&&!p.includes(w)&&!/^\d+(st|nd|rd|th)?$/.test(w)).length;if(k<e){e=k;b=x.u}}return b&&e<=(p.length>1?8:4)?[b]:[]}
function blythes(l,serie){const vu=new Set(),r=[];for(const x of l){if(/review|outfit|shoe|clothes|history|guide|exhibition|contest|event|how to|book/i.test(x.t))continue;
  let n=x.t.replace(/\b(CWC|Top ?Shop|Shop|Hasbro)\s+(Exclusive|Ex|Limited)\b/gi,'').replace(/\b(Neo|Middie|Midde|Petite)\s+Blythe\b/gi,'').replace(/\bBlythe Doll\b/gi,'').replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+20\d\d\b/gi,'').replace(/\b(Release|Final)?\s*(Details?|Info(rmation)?|Specs?|Release Date|Lottery|Video)\b.*$/i,'').replace(/^[\s:–—|!,.-]+|[\s:–—|,-]+$/g,'').replace(/\s+/g,' ').trim();
  if(n.length<3)n=x.t;const k=norm(n);if(vu.has(k))continue;vu.add(k);r.push({k:'blythe|'+x.id,m:'Blythe',s:serie,n,a:x.a,f:/exclusive|limited|anniversary/i.test(x.t)?'E':'',p:[x.u]})}return r}

// --- Ball-Jointed Doll Wiki
async function bjd(ajoute){let s={};for(let n=0;n<20;n++){const j=await lire(api('bjd',{generator:'categorymembers',gcmtitle:'Category:Sculpts by Release Date',gcmlimit:50,prop:'pageimages',piprop:'thumbnail|name',pithumbsize:700,...s}));const r=[];
  for(const p of j.query?.pages||[]){if(!p.thumbnail||/^Example\./i.test(p.pageimage||'')||/^Pets |Body|\/|Hand Puppet/.test(p.title))continue;const x=p.title.match(/^(.+?)\s*\(([^()]+)\)$/);if(!x)continue;
    if(/\b(Little Prince|Aaron|Ethan|Hugh|Ian|Sean|Dunn|Jonasson|Charles|Howel|Kirill|Ivan|Dustin|Luke|Tony|Eric|Crush|Kalix|Abner|Theo|Toby)\b/.test(x[1]))continue;
    r.push({k:'bjd|'+p.pageid,m:'BJD',s:x[2],n:x[1].replace(/^1:(\d)/,'1/$1'),a:0,f:'',p:[]})}
  ajoute(r);if(!j.continue)break;s=j.continue}}

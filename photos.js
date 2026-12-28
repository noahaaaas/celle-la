// Photos trouvées par recherche d'images : plusieurs formulations par poupée, la meilleure est notée dans photos.json.
const net=s=>s.replace(/lot de (\d)/i,'$1-pack').replace(/ en /,' as ').replace(/ & son .*/,'').replace('noir et blanc','black and white').replace(/[()&"–:!?,]/g,' ').replace(/\s+/g,' ').trim();
const titre=d=>d.m==='Monster High'?'Monster High '+(d.s==='Hors série'?'':d.s.replace(/Signature.*/,'original first wave').replace(/^Basic$|^Generation 3$/,'G3 '+(d.a||'')))+' '+d.n:d.m==='BJD'?d.s+' '+d.n+' bjd':d.m==='Mirror Mi'?'Mirror Mi '+d.n:d.m==='Blythe'?d.s+' '+d.n:d.s.replace(/^(Mini |Chimikko )?DD\b/,'$1Dollfie Dream')+' '+d.n;
const FIN={'Monster High':['doll full body','doll loose full body white background','doll','doll stock photo','doll standing outfit shoes'],BJD:['doll full set outfit standing','full set','doll','dressed doll photo','full length dress shoes'],autre:['doll full body','doll full length standing','doll','doll official photo','doll outfit shoes standing']};
const adresse=q=>'https://tse1.mm.bing.net/th?q='+encodeURIComponent(q);
const pistes=d=>(FIN[d.m]||FIN.autre).map((f,i)=>adresse(net(titre(d)+' '+(i<1&&d.a?d.a:'')+' '+f)));

// node tests/premier.e2e.js (lance son propre serveur). Écrans, retour à la liste, vidéo en panne, bouton précédent, hors ligne.
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),ok=(c,t)=>{console.log(c?'ok ':'ÉCHEC',t);if(!c)process.exitCode=1};
const R=path.join(__dirname,'..'),TY={html:'text/html',js:'text/javascript',json:'application/json',webp:'image/webp',png:'image/png'};
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];if(f==='/')f='/index.html';const p=path.join(R,f);if(!p.startsWith(R)||!fs.existsSync(p)){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':TY[p.split('.').pop()]||'text/plain'});r.end(fs.readFileSync(p))});
(async()=>{await new Promise(r=>srv.listen(8171,r));const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844}});const err=[];
let code=0;// faux lecteur YouTube : envoie onError si code>0
await c.route(/youtube-nocookie/,r=>r.fulfill({contentType:'text/html',body:`<script>onmessage=e=>${code}&&parent.postMessage(JSON.stringify({event:'onError',info:${code}}),'*')</script>`}));
await c.route(/^https:\/\/(fonts|www\.youtube\.com)/,r=>r.abort());
const p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(6000);await p.goto('http://localhost:8171/');await p.waitForTimeout(500);
const on=s=>p.evaluate(s=>document.querySelector(s).open,s),W=t=>p.waitForTimeout(t),tab=()=>p.evaluate(()=>document.querySelector('nav [aria-current]').dataset.tab);
await p.click('nav [data-tab=parcours]');await W(400);await p.click('[data-at="T|Shomen Uchi"]');await W(300);
const h=()=>p.textContent('#dc h2');await p.click('#dc [data-o]');await W(1300);ok(await p.isVisible('[data-bk]'),'bouton retour dans la fiche');
await p.click('[data-bk]');ok(await h()==='Shomen Uchi','retour à la liste');await p.click('#dc [data-o]');await W(300);
await p.click('#dc .btn[data-v]');await W(500);ok(await on('#ply')&&await p.isHidden('#pe'),'vidéo lue dans l’appli');await p.click('[data-px]');
for(const[n,t]of[[100,'a disparu'],[150,'a disparu']]){code=n;await p.click('#dc .btn[data-v]');await W(500);ok((await p.textContent('#pe')).includes(t)&&(await p.getAttribute('#pq','href')).includes('results?search_query=aikido'),'panne '+n);if(n===150)break;await p.click('[data-px]')}
await W(1300);const back=async()=>{await p.evaluate(()=>history.back());await W(1500)};
await back();ok(!await on('#ply')&&await on('#dlg'),'précédent : ferme la vidéo');await back();ok(await h()==='Shomen Uchi','précédent : revient à la liste');
await back();ok(!await on('#dlg')&&await tab()==='parcours','précédent : ferme la liste');await back();ok(await tab()==='accueil','précédent : revient à l’accueil');
await p.click('nav [data-tab=parcours]');await p.click('#parcours [data-tab=bible]');await p.fill('#q','chudan tsuki koshi');await p.click('#res .tx');await W(300);ok((await p.textContent('.lv')).includes('vol. 3')&&(await p.textContent('.rep')).includes('Iwama'),'pages des livres et repère Iwama');await p.click('[data-x]');ok((await p.textContent('#liv')).includes('Takemusu Aikido, vol. 5'),'bibliothèque');await p.click('nav [data-tab=accueil]');await W(300);
await p.click('[data-deck=day]');await W(300);ok(await p.isHidden('[data-bk]'),'pas de retour liste dans une séance');await p.click('[data-x]');
ok(await p.evaluate(()=>[...document.querySelectorAll('a[target=_blank]')].every(a=>a.id==='po'||a.id==='pq'||/^https:/.test(a.href))),'liens bien formés');
await W(7500);await p.reload();await W(1000);srv.closeAllConnections?.();await new Promise(r=>srv.close(r));await p.reload();await W(600);
ok((await p.textContent('#hT')).includes('kyu'),'hors ligne : l’appli s’ouvre');await p.click('nav [data-tab=parcours]');await W(500);
ok(await p.evaluate(async()=>{const L=[...document.querySelectorAll('#map img')];return L.length>10&&(await Promise.all(L.map(i=>fetch(i.src).then(r=>r.ok,()=>false)))).every(Boolean)}),'hors ligne : illustrations présentes');
ok(!err.length,'aucune erreur de page '+err);await b.close()})();

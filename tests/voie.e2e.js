// node tests/voie.e2e.js : armes, voie, sortie de cours, palier, photos, accueil. Avec un dossier en argument : captures des 3 thèmes.
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),ok=(c,t)=>{console.log(c?'ok ':'ÉCHEC',t);if(!c)process.exitCode=1};
const R=path.join(__dirname,'..'),OUT=process.argv[2],TY={html:'text/html',js:'text/javascript',json:'application/json',webp:'image/webp',png:'image/png'};
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];if(f==='/')f='/index.html';const p=path.join(R,f);if(!p.startsWith(R)||!fs.existsSync(p)){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':TY[p.split('.').pop()]||'text/plain'});r.end(fs.readFileSync(p))});
(async()=>{await new Promise(r=>srv.listen(8172,r));const b=await chromium.launch();try{
const ctx=async()=>{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'block'});await c.route(/youtube/,r=>r.abort());if(!OUT)await c.route(/fonts\./,r=>r.abort());return c};
const c=await ctx(),err=[],p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>err.push(e.message));await p.goto('http://localhost:8172/');
const me=id=>p.evaluate(i=>JSON.parse(localStorage['akj-v1']).me[i]||{},id),tx=s=>p.textContent(s),W=t=>p.waitForTimeout(t),tab=t=>p.click(`nav [data-tab=${t}]`),h2=()=>tx('#dc .tth');
// Séance du jour : 2 vidéos, puis les rappels s'enchaînent
await p.click('[data-deck=day]');await p.click('[data-next]');await p.click('[data-next]');ok(await p.isVisible('[data-rec="1"]'),'séance du jour : les rappels suivent les vidéos');await p.click('[data-x]');
// Armes
await tab('armes');ok(await p.locator('#ag .tile').count()===9,'armes : 9 séries');await p.click('[data-wm="2"]');ok((await tx('#aq h3'))==='Puissance','2e mokuroku = puissance');
await p.click('[data-wf=ks]');ok(await p.locator('#dc .li').count()===7,'7 suburi au ken');await p.click('[data-wa=ks]');ok((await me('x-a-ks3')).l===1,'série connue en un geste');
await p.click('[data-wi=ks5]');await p.click('[data-wk="2"]');ok((await me('x-a-ks5')).l===2,'qualité puissance notée');await p.fill('#note','hanches');ok((await me('x-a-ks5')).n==='hanches','note gardée');
await p.click('[data-ww]');ok((await me('x-a-ks5')).p===1,'travaillée aujourd’hui');await p.click('[data-wj=ks6]');ok((await tx('.wh h2'))==='6e suburi','forme suivante');
await p.click('[data-bk]');ok((await h2()).includes('7 suburi'),'retour à la série');await p.click('[data-x]');
await p.click('[data-wf=js]');ok(await p.locator('#dc .li').count()===20,'20 suburi au jo');await p.click('[data-x]');
await p.click('[data-wf=jk]');await p.click('[data-wi=k13]');ok(await p.locator('.kst li').count()===13,'kata 13 : 13 mouvements');await p.click('[data-wn="4"]');ok((await me('x-a-k13')).st===4&&(await tx('#kst h3')).includes('4 mouvements'),'kata 13 : 4 mouvements tenus');
await p.click('[data-x]');await p.click('[data-wdan]');ok(await p.locator('#dc .li').count()===16,'programme 2e dan : 5 variations, 10 kumijo, jo nage');await p.click('[data-x]');
await p.click('#arf');for(let i=0;i<6;i++){await p.click('[data-ro]');await p.click(`[data-rk="${i?1:0}"]`)}ok((await tx('.wh p')).startsWith('5 solides sur 6')&&await p.locator('#dc .li').count()===1,'refresh : 6 formes, 1 à reprendre');await p.click('#dc .btn[data-x]');await W(150);ok(await p.isDisabled('#arf'),'refresh fait pour aujourd’hui');
await p.click('main:not([hidden]) [data-ws]');ok(await p.locator('[data-wd]').count()===3,'séance d’armes : 3 formes');for(let i=0;i<3;i++)await p.click('[data-wd]:not([disabled])');ok((await tx('.wh h2'))==='Séance faite','séance faite');await p.click('#dc .btn[data-x]');
// Voie
await tab('voie');ok(await p.locator('#vP .li,#vR .li').count()===20,'20 idées');await p.click('#vI .idea');ok((await me('x-r-roppo')).l>0,'première idée lue');await p.click('[data-ra]');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64');await p.setInputFiles('#phf',{name:'p.png',mimeType:'image/png',buffer:png});await p.waitForSelector('[data-ph]');
await p.click('[data-ph]');await p.fill('#phc','Livre 1, p. 42');await W(500);await p.click('[data-bk]');await p.waitForSelector('[data-ph] small:text("p. 42")');ok(true,'photo de livre gardée et légendée');
await p.click('[data-ph]');await p.click('[data-phx]');await p.click('[data-phx]');await p.waitForSelector('#phs:empty',{state:'attached'});ok(true,'photo supprimée en deux touches');
await p.click('[data-x]');await W(150);ok((await tx('[data-qs] .nb'))==='1','une question pour le sensei');await p.click('#vI [data-qs]');await p.fill('[data-qr]','un équilibre');await p.fill('#qn','Pourquoi waki ?');await p.click('[data-qa]');ok(await p.locator('.qq').count()===2,'question libre ajoutée');
ok((await me('x-r-roppo')).r==='un équilibre','réponse du sensei gardée');await p.click('[data-qo=r-roppo]');ok((await me('x-r-roppo')).a===2,'question discutée');await p.click('[data-x]');
// Sortie de cours
await tab('accueil');await p.click('[data-cours]');await p.click('[data-ca="Shomen Uchi"]');await p.click('[data-ck] >> nth=0');await p.click('[data-ck] >> nth=1');await p.click('[data-bk]');ok((await tx('.cat em'))==='2','cours : 2 cochées');
await p.click('[data-cp=A]');await p.click('[data-ca=kt]');await p.click('[data-ck=x-a-kt1]');await p.click('[data-cs]');ok((await tx('.wh p')).startsWith('3 techniques')&&(await me('x-a-kt1')).p===1,'cours enregistré');await p.click('#dc .btn[data-x]');
// Palier, accueil armes, retour du téléphone
await tab('pret');ok((await tx('#pal .pbd')).includes('Encore'),'prochain palier');await p.click('[data-pal]');await p.click('#dc [data-did]');await p.click('[data-x]');
await tab('accueil');ok(await p.locator('#deux .hc').count()===2&&(await tx('#deux')).replace(/\u00ad/g,'').includes('2e mokuroku'),'accueil : mains nues et armes côte à côte');
const c1=await tx('#jj .q');await p.click('[data-jn]');ok(c1!==await tx('#jj .q'),'une autre citation');await p.click('#jj .q');await p.click('[data-jg]');await p.click('[data-x]');await tab('voie');await p.click('[data-jl]');await p.click('[data-jt=g]');ok(await p.locator('#dc .jr').count()===1,'citation gardée');await p.click('[data-x]');
await tab('armes');await p.click('[data-wf=ks]');await p.click('[data-wi=ks1]');await W(300);await p.evaluate(()=>history.back());await W(400);ok((await h2()).includes('suburi au ken'),'précédent : revient à la série');await p.evaluate(()=>history.back());await W(400);ok(!await p.evaluate(()=>document.querySelector('dialog[open]')),'précédent : ferme');
await tab('parcours');await p.click('[data-tab=bible]:visible');ok(await p.isVisible('#q')&&await p.getAttribute('nav [data-tab=parcours]','aria-current')==='page','recherche dans Techniques');
// Export puis import sur un téléphone neuf
const x=await p.evaluate(()=>{const s=JSON.parse(localStorage['akj-v1']);return JSON.stringify({akj:1,me:s.me,ed:s.ed})});const c2=await ctx(),p2=await c2.newPage();p2.setDefaultTimeout(5000);await p2.goto('http://localhost:8172/');await p2.click('#set');await p2.fill('#imt',x);await p2.click('#imp');ok(await p2.evaluate(()=>JSON.parse(localStorage['akj-v1']).me['x-a-ks5'].l===2),'progression armes transférée');
// Mise en page
const over=()=>p.evaluate(()=>{const r=document.querySelector('dialog[open]')||document.body;return Math.max(r.scrollWidth-r.clientWidth,document.documentElement.scrollWidth-innerWidth)});
const VUES=[['accueil'],['voie','[data-jl]'],['armes'],['armes','[data-wf=js]'],['armes','[data-wf=ks]','[data-wi=ks5]'],['armes','[data-wf=jk]','[data-wi=k13]'],['armes','[data-wf=jk]','[data-wi=k31]'],['voie'],['accueil','#jj .q'],['voie','#vI .idea'],['voie','#vI [data-qs]'],['accueil','[data-cours]'],['accueil','[data-cours]','[data-cp=A]'],['parcours'],['pret'],['bible']];let bad=[];
for(const th of OUT?['nuit','washi','ai']:['nuit'])for(const w of[390,320]){await p.setViewportSize({width:w,height:844});for(const[i,v]of VUES.entries()){await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));if(v[0]==='bible'){await tab('parcours');await p.click('#parcours [data-tab=bible]')}else await tab(v[0]);await p.evaluate(t=>{document.documentElement.dataset.t=t},th);for(const s of v.slice(1))await p.click(s);await W(OUT?250:30);if(await over()>0)bad.push(w+' '+v.join(' '));if(OUT&&w===390)await p.screenshot({path:`${OUT}/${th}-${String(i).padStart(2,'0')}.png`})}}
ok(!bad.length,'rien ne déborde (390 et 320) '+bad);ok(!err.length,'aucune erreur de page '+err);}catch(e){ok(0,e.message.split('\n').slice(0,4).join(' '))}await b.close();srv.close()})();

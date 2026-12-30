// Lecteur des livres de João : les PDF sont choisis dans le téléphone et rangés dans IndexedDB, sur l'appareil seulement.
// Rien n'est envoyé, rien n'entre dans ce dépôt public. Un livre est reconnu à son nombre de pages, sinon au bas de page imprimé (autre édition des Takemusu) : n = pages du fichier, o = page du fichier - page imprimée.
window.LEC=(()=>{
const F={t1:{n:268,o:1},t2:{n:207,o:1},t3:{n:175,o:1},t4:{n:205,o:2},t5:{n:174,o:1},t6:{n:173,o:-3},a1:{n:137,o:2},a4:{n:170,o:4},a5:{n:152,o:4}};
let have=new Set(),lib=null,doc=null,cur=null,tok=0,task=null;
const db=()=>new Promise((ok,ko)=>{const r=indexedDB.open('akj-livres',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const tx=async(m,fn)=>{const d=await db();return new Promise((ok,ko)=>{const t=d.transaction('f',m),r=fn(t.objectStore('f'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();ko(t.error)}})};
const pdf=async()=>{if(!lib){const m=await import('./lib/pdf.js');m.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.js',document.baseURI).href;lib=m}return lib};
// Lecture par morceaux : un livre de 150 Mo n'est jamais chargé en entier en mémoire.
const load=async f=>{const L=await pdf();class T extends L.PDFDataRangeTransport{requestDataRange(b,e){f.slice(b,e).arrayBuffer().then(x=>this.onDataRange(b,new Uint8Array(x)))}}
 return L.getDocument({range:new T(f.size,null),disableAutoFetch:true,disableStream:true,cMapUrl:new URL('lib/cmaps/',document.baseURI).href,cMapPacked:true,isEvalSupported:false}).promise};
// Autre édition : « Takemusu Aikido, Vol. 2 21 » en bas de page donne le volume et le décalage.
const guess=async d=>{const C={};for(let i=20;i<=Math.min(40,d.numPages);i++){const g=await d.getPage(i),t=(await g.getTextContent()).items.map(x=>x.str).join(' ');g.cleanup();const m=t.match(/Takemusu Aikido,? Vol\.? ?([1-5])\s+(\d{1,3})\s*$/)||t.match(/Takemusu Aikido,? Vol\.? ?([1-5])\s+(\d{1,3})\b/);if(m){const k='t'+m[1]+'|'+(i-m[2]);C[k]=(C[k]||0)+1}}
 const b=Object.entries(C).sort((a,b)=>b[1]-a[1])[0];if(!b||b[1]<3)return null;const[id,o]=b[0].split('|');return{id,o:+o}};
const init=async()=>{try{have=new Set(await tx('readonly',s=>s.getAllKeys()))}catch{}return have};
const add=async files=>{const R={ok:[],non:[],err:''};for(const f of files){let d;try{d=await load(f);const k0=Object.keys(F).find(k=>F[k].n===d.numPages),q=k0?{id:k0,o:F[k0].o}:await guess(d);if(!q){R.non.push(f.name);continue}const id=q.id;await tx('readwrite',s=>s.put({f,o:q.o},id));have.add(id);R.ok.push(id)}catch(e){if(e?.name==='QuotaExceededError')R.err='Plus assez de place dans le téléphone.';R.non.push(f.name)}finally{d?.destroy()}}
 if(R.ok.length)navigator.storage?.persist?.().catch(()=>{});return R};
const del=async id=>{await tx('readwrite',s=>s.delete(id));have.delete(id);if(cur?.id===id)close()};
const close=()=>{tok++;task?.cancel();task=null;doc?.destroy();doc=null;cur=null};
const open=async(id,p)=>{close();const t=tok,q=await tx('readonly',s=>s.get(id));if(!q)throw Error('absent');const d=await load(q.f);if(t!==tok){d.destroy();return null}doc=d;cur={id,p,o:q.o,max:d.numPages};return cur};
const draw=async(cv,p)=>{if(!cur)return;const t=++tok,o=cur.o;p=Math.max(1-o,Math.min(cur.max-o,p));cur.p=p;task?.cancel();const g=await doc.getPage(p+o);if(t!==tok)return;
 const v0=g.getViewport({scale:1}),w=Math.min(2200,Math.round(Math.min(innerWidth,900)*Math.max(2,devicePixelRatio||1))),v=g.getViewport({scale:w/v0.width}),b=document.createElement('canvas');b.width=v.width;b.height=v.height;
 task=g.render({canvasContext:b.getContext('2d'),viewport:v});try{await task.promise}catch(e){if(e?.name==='RenderingCancelledException')return;throw e}if(t!==tok)return;cv.width=b.width;cv.height=b.height;cv.getContext('2d').drawImage(b,0,0);b.width=0;return p};
return{F,init,add,del,open,close,draw,has:id=>have.has(id),get cur(){return cur}}})();

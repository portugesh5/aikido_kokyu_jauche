// Écrans ajoutés à app.js : armes (armes.js), voie (voie.js), « Je sors du cours », prochain palier, photos de livres.
// PLUS(a) reçoit les outils d'app.js et rend ses propres écrans. Suivi : x-a-<id> {l: qualité acquise 0 à 4, p: nombre de fois, pt: date, st: mouvements du kata, n: note}
// x-r-<id> {l: lue le, a: 1 à demander, 2 discutée, r: réponse du sensei, n: note} · x-q : questions libres · x-wd : séance d'armes du jour.
window.PLUS=a=>{
const{$,esc,m,setMe,st,log,show,X,D,g,did,fig,name,src,key,yt,play,POS,avgOf,tgt,liste}=a,DAY=864e5;
const F=D.W,W=F.flatMap(f=>f.L.map(([id,t,k,gr,s,v,h,n,z])=>({id,t,k,gr,s,v,h,n:n?(typeof h==='number'?h:h.length):0,z,f}))),wby=Object.fromEntries(W.map(w=>[w.id,w])),MAIN=W.filter(w=>w.f.a!=='saotome');
const KJ={ks:'剣素振',ka:'剣合',kt:'組太刀',js:'杖素振',jk:'杖型',ja:'杖合',kj:'組杖',mx:'武器取',so:'別流'},NB=/([«])\s|\s([»?!:;])/g,ORD=['1er','2e','3e','4e'];
const set=()=>st.me['x-set']||{},mk=()=>set().mk||1,cap=()=>set().cap||'k',wx=id=>m('x-a-'+id),rx=id=>m('x-r-'+id),lv=id=>wx(id).l||0;
const kt=k=>`<span class="kt n${k.length}" lang="ja" aria-hidden="true">${k}</span>`;
const work=(id,on=true)=>{const x=wx(id);setMe('x-a-'+id,on?{p:(x.p||0)+1,pt:Date.now()}:{p:Math.max(0,(x.p||1)-1),pt:x.p>1?x.pt:0});on&&log()};
const today=t=>t&&key(new Date(t))===key(),wst=()=>{const k=mk(),n=MAIN.filter(w=>lv(w.id)>=k).length;return{k,n,all:MAIN.length,pct:Math.round(100*n/MAIN.length)}};
// Espaces insécables : la ponctuation ne passe jamais seule à la ligne.
const nb=o=>{for(const k in o)if(typeof o[k]==='string')o[k]=o[k].replace(NB,(_,x,y)=>x?x+'\u00a0':'\u00a0'+y)};D.R.forEach(nb);W.forEach(nb);
// Pile d'écrans : chaque sous-écran sait où revenir (bouton ‹ et bouton précédent du téléphone).
let nav=[],cur=null;const view=(fn,push)=>{if(push&&cur)nav.push({fn:cur,y:$('dlg').scrollTop});cur=fn;fn()};
const back=()=>{if(!nav.length)return false;const p=nav.pop();cur=p.fn;p.fn();$('dlg').scrollTop=p.y;return true};
const top=t=>X(`${nav.length?'<button class="x" data-bk aria-label="Retour">‹</button>':''}<h2 class="tth">${t}</h2>`);
const lvw=l=>l?D.Q[l-1][0]:'À apprendre';
const wrow=(w,btn='')=>`<div class="li"><span class="im">${btn?kt(KJ[w.f.k]):`<span class="num">${w.f.L.findIndex(x=>x[0]===w.id)+1}</span>`}</span><button class="tx" data-wi="${w.id}"><b>${esc(w.t)}</b><small>${btn?esc(w.f.h):w.f.a==='saotome'?'Hors progression':lvw(lv(w.id))}</small></button>${btn||(w.f.a==='saotome'?'':`<span class="lv" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${lv(w.id)>=i?'y':''}"></i>`).join('')}</span>`)}</div>`;

// ---- Armes
const armes=()=>{const s=wst(),q=D.Q[s.k-1];$('amk').innerHTML=D.Q.map((x,i)=>`<button data-wm="${i+1}" aria-pressed="${i+1===s.k}">${ORD[i]}</button>`).join('');
 $('aq').innerHTML=`<h3>${q[0]}</h3><p>${q[1]}</p><div class="bar"><i style="width:${s.pct}%"></i></div><p class="mut">${s.n} sur ${s.all} formes à ce niveau</p>`;
 $('ag').innerHTML=F.map(f=>{const n=f.L.filter(x=>lv(x[0])>=s.k).length,so=f.a==='saotome';return`<button class="tile ${so?'z':''}" data-wf="${f.k}"><span class="a">${kt(KJ[f.k])}</span><b>${esc(f.h)}</b><small>${so?`${f.L.length} vidéos`:`${n} sur ${f.L.length}`}</small>${so?'':`<span class="bar"><i style="width:${n/f.L.length*100}%"></i></span>`}</button>`}).join('')};
const fam=k=>()=>{const f=F.find(x=>x.k===k),L=W.filter(w=>w.f===f),z=L.filter(w=>lv(w.id)<1).length;a.open({l:1});show(top(esc(f.h))+`<p class="mut">${esc(f.x)}</p><div>${L.map(w=>wrow(w)).join('')}</div>${f.a!=='saotome'&&z?`<button class="btn g" data-wa="${k}">Je connais déjà toute la série</button>`:''}`)};
const nidan=()=>{a.open({l:1});const L=W.filter(w=>w.gr.includes('2e dan'));show(top('Programme du 2e dan')+`<p>D’après le syllabus de Takemusu Iwama Aikido Europe, version de février 2026. Ton club peut demander autre chose : vérifie avec ton sensei.</p><p class="mut">Il demande aussi de refaire tout le programme d’avant en mouvement continu, sans arrêt. Pour les kumitachi, deux variations par forme.</p><div>${L.map(w=>wrow(w)).join('')}</div><a class="btn g" href="https://takemusu-iwama-aikido.org/wp-content/uploads/2026/02/syllabus2026.pdf" target="_blank" rel="noopener">Ouvrir le syllabus (PDF)</a>`)};
const steps=w=>{const n=wx(w.id).st||0;return`<h3>${n>=w.n?'Tu tiens le kata entier':n?`Tu tiens ${n} mouvement${n>1?'s':''} sur ${w.n}`:'Apprends-le par morceaux'}</h3><p class="mut">Touche le dernier mouvement que tu sais faire sans vidéo.</p>`+(Array.isArray(w.h)?`<ol class="kst">${w.h.map((t,i)=>`<li><button data-wn="${i+1}" class="${i<n?'y':i<n+3?'nx':''}" aria-pressed="${i<n}"><b>${i+1}</b><span>${esc(t)}</span></button></li>`).join('')}</ol>`:`<div class="kgr">${Array.from({length:w.n},(_,i)=>`<button data-wn="${i+1}" class="${i<n?'y':''}" aria-pressed="${i<n}">${i+1}</button>`).join('')}</div>`)};
const wfiche=id=>()=>{const w=wby[id],x=wx(id),l=x.l||0,L=W.filter(y=>y.f===w.f),i=L.indexOf(w),so=w.f.a==='saotome';a.open({w:id,nid:'x-a-'+id});
 show(top('')+`<div class="wh"><span class="wk2" lang="ja" aria-hidden="true">${w.k}</span><h2>${esc(w.t)}</h2><p>${esc(w.f.h)}${w.gr?`. Syllabus : ${esc(w.gr)}`:''}</p></div><p class="big">${esc(w.s)}</p>
 ${w.v.map(([v,c,ext],j)=>`<a class="btn ${j?'g':''}" href="${ext?`https://youtu.be/${v}`:yt(v)}" target="_blank" rel="noopener">${play}${j?esc(c||'Autre vidéo'):'Voir la vidéo'}</a>${j||!c?'':`<p class="mut ce">${esc(c)}</p>`}`).join('')}
 ${w.n?`<div id="kst">${steps(w)}</div>`:Array.isArray(w.h)?`<h3>${w.f.k==='kt'||w.id==='kag'?'Les variations':'Dans l’ordre'}</h3><ol class="ol">${w.h.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}
 ${so?'':`<h3>Où en es-tu ?</h3><div class="stp">${D.Q.map(([q,r],j)=>`<button data-wk="${j+1}" aria-pressed="${l>j}"><i></i><span>${q}<small>${r}</small></span></button>`).join('')}</div><button class="btn i" data-ww="${id}">${today(x.pt)?'Travaillée aujourd’hui ✓':'Je l’ai travaillée'}</button>`}
 ${nota(x.n)}${photos()}
 <div class="two">${i?`<button class="btn g" data-wj="${L[i-1].id}">Précédente</button>`:'<span></span>'}${L[i+1]?`<button class="btn g" data-wj="${L[i+1].id}">Suivante</button>`:''}</div><p class="mut">Résumé de l’appli, à valider avec ton sensei.</p>`);phDraw()};
const nota=n=>`<label class="f">Ma note<textarea id="note" rows="3" placeholder="Ce que le sensei a corrigé…">${esc(n||'')}</textarea></label>`;
// Séance d'armes : un ken seul, un jo seul, une forme à deux. La moins récemment travaillée d'abord.
const plan=()=>{const d=st.me['x-wd'],k=mk();if(d?.d===key()&&d.k===k)return d.L.map(i=>wby[i]).filter(Boolean);
 const pick=t=>{const A=MAIN.filter(t),N=A.filter(w=>lv(w.id)<k),P=N.length?N:A,run=w=>w.n&&wx(w.id).st>0&&wx(w.id).st<w.n?0:1;return[...P].sort((x,y)=>(wx(x.id).pt||0)-(wx(y.id).pt||0)||run(x)-run(y)||Math.abs(k-1-lv(x.id))-Math.abs(k-1-lv(y.id)))[0]};
 const L=[pick(w=>w.f.k==='ks'),pick(w=>w.f.k==='js'||w.f.k==='jk'),pick(w=>!w.f.s)].filter(Boolean);setMe('x-wd',{d:key(),k,L:L.map(w=>w.id)});return L};
const seance=()=>{a.open({l:1});const L=plan(),q=D.Q[mk()-1],ok=L.every(w=>today(wx(w.id).pt));show(top('Ta séance d’armes')+`<div class="wh"><h2>${ok?'Séance faite':q[0]}</h2><p>${ok?'Demain, trois autres formes.':q[1]}</p></div><div>${L.map(w=>wrow(w,`<button class="chk" data-wd="${w.id}" ${today(wx(w.id).pt)?'disabled':''}>${today(wx(w.id).pt)?'Faite ✓':'Faite'}</button>`)).join('')}</div>${ok?'<button class="btn" data-x>Terminer</button>':''}`)};

// ---- Voie
const mon=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7).getTime()};
const idea=()=>{const w=D.R.filter(r=>rx(r.id).l>=mon()).sort((x,y)=>rx(x.id).l-rx(y.id).l)[0];return w||D.R.find(r=>!rx(r.id).l)||D.R[Math.floor(mon()/DAY/7)%D.R.length]};
const rst=r=>{const x=rx(r.id);return x.a===2?'Discutée':x.a?'À discuter':x.l?'Lue':'Nouvelle'};
const free=()=>st.me['x-q']?.q||[],asks=()=>D.R.filter(r=>rx(r.id).a===1).length+free().filter(q=>!q.ok).length;
const icard=(r,c='')=>`<button class="idea ${c}" data-ri="${r.id}"><span class="wk2" lang="ja" aria-hidden="true">${r.k}</span><small>${rx(r.id).l?'Cette semaine':'L’idée de la semaine'}</small><b class="d">${esc(r.t)}</b><span>${esc(r.s)}</span></button>`;
const voie=()=>{const n=asks(),row=r=>`<div class="li"><span class="im">${kt(r.k.length>4?r.k.slice(0,2):r.k)}</span><button class="tx" data-ri="${r.id}"><b>${esc(r.t)}</b><small>${esc(r.r)}</small></button><span class="tag ${rst(r)==='À discuter'?'y':''}">${rst(r)}</span></div>`;
 $('vI').innerHTML=icard(idea())+`<button class="out" data-qs><span class="nb">${n}</span><span>Pour mon sensei<small>${n?`Question${n>1?'s':''} à lui poser`:'Garde ici tes questions et ses réponses'}</small></span></button>`;
 for(const[k,e]of[['p','vP'],['r','vR']])$(e).innerHTML=D.R.filter(r=>r.g===k).map(row).join('')};
const ifiche=id=>()=>{const r=D.R.find(x=>x.id===id);if(!rx(id).l){setMe('x-r-'+id,{l:Date.now()});log()}const x=rx(id),i=D.R.indexOf(r),nx=D.R[(i+1)%D.R.length];a.open({i:id,nid:'x-r-'+id});
 show(top('')+`<div class="wh"><span class="wk2" lang="ja" aria-hidden="true">${r.k}</span><h2>${esc(r.t)}</h2><p>${esc(r.r)}</p></div><p class="big">${esc(r.s)}</p><h3>Ce que dit la source</h3><p>${esc(r.d)}</p><h3>Ce qui se discute</h3><p>${esc(r.i)}</p><h3>À essayer sur le tatami</h3><p>${esc(r.e)}</p>
 <div class="ask2"><h3>À demander à ton sensei</h3><p>${esc(r.q)}</p><button class="btn i" data-ra="${id}">${x.a?'Gardée ✓':'Garder cette question'}</button></div>${nota(x.n)}${photos()}<h3>Sources</h3><ul class="src">${r.src.map(([n,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul><button class="btn g" data-rj="${nx.id}">Idée suivante</button>`);phDraw()};
const quest=()=>{a.open({l:1});const L=[...D.R.filter(r=>rx(r.id).a).map(r=>({k:'r-'+r.id,t:r.q,s:r.t,r:rx(r.id).r,ok:rx(r.id).a===2})),...free().map((q,i)=>({k:'q-'+i,t:q.t,s:'Ma question',r:q.r,ok:q.ok}))].sort((x,y)=>!!x.ok-!!y.ok);
 show(top('Pour mon sensei')+`<label class="f">Ma question<textarea id="qn" rows="2" placeholder="Pourquoi, au 3e kumitachi…"></textarea></label><button class="btn" data-qa>Ajouter</button>${L.length?L.map(q=>`<div class="qq ${q.ok?'ok':''}"><small>${esc(q.s)}</small><b>${esc(q.t)}</b><label class="f">Sa réponse<textarea rows="2" data-qr="${q.k}">${esc(q.r||'')}</textarea></label><button class="btn g" data-qo="${q.k}">${q.ok?'Discutée ✓':'On en a parlé'}</button></div>`).join(''):'<p class="mut">Garde une question depuis une idée, ou écris la tienne.</p>'}`)};
const qset=(k,o)=>{const[t,i]=[k[0],k.slice(2)];if(t==='r'){const v={};if('r'in o)v.r=o.r;if('ok'in o)v.a=o.ok?2:1;setMe('x-r-'+i,v)}else{const q=free().map((x,j)=>j===+i?{...x,...o}:x);setMe('x-q',{q})}};

// ---- Photos de mes livres : gardées dans ce téléphone (IndexedDB), jamais envoyées.
let phs=[],urls=[];const idb=()=>new Promise((ok,ko)=>{const r=indexedDB.open('akj-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('ph',{keyPath:'id',autoIncrement:true}).createIndex('k','k');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const tx=async(mode,f)=>{const d=await idb();return new Promise((ok,ko)=>{const t=d.transaction('ph',mode),r=f(t.objectStore('ph'));t.oncomplete=()=>{d.close();ok(r?.result)};t.onerror=t.onabort=()=>{d.close();ko(t.error)}})};
const photos=()=>`<h3>Photos de mes livres</h3><div class="phs" id="phs"></div><label class="btn g phb">Ajouter une photo<input type="file" id="phf" accept="image/*" multiple></label><p class="mut" id="phm" role="status">Elles restent sur ce téléphone.</p>`;
const phDraw=async()=>{const k=a.open().nid;try{const L=await tx('readonly',s=>s.index('k').getAll(k));if(a.open()?.nid!==k||!$('phs'))return;phs=L;urls.forEach(u=>URL.revokeObjectURL(u));urls=L.map(p=>URL.createObjectURL(p.b));$('phs').innerHTML=L.map((p,i)=>`<button data-ph="${p.id}" aria-label="${esc(p.c||'Photo '+(i+1))}"><img src="${urls[i]}" alt=""><small>${esc(p.c||'')}</small></button>`).join('')}catch{if($('phm'))$('phm').textContent='Ce navigateur ne peut pas garder de photos.'}};
const phAdd=async files=>{const k=a.open().nid;$('phm').textContent='J’enregistre…';try{for(const f of files){const b=await createImageBitmap(f),z=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*z);c.height=Math.round(b.height*z);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.84));await tx('readwrite',s=>s.add({k,b:o,c:'',u:Date.now()}))}navigator.storage?.persist?.();if($('phm'))$('phm').textContent='Enregistré. Touche la photo pour noter le livre et la page.'}catch{if($('phm'))$('phm').textContent='Cette photo n’a pas pu être enregistrée. Essaie une autre image.'}phDraw()};
const phView=id=>()=>{const i=phs.findIndex(p=>p.id===id),p=phs[i];if(!p)return;a.open({ph:id});show(top('Photo')+`<img class="phg" src="${urls[i]}" alt="${esc(p.c||'Page de livre')}"><label class="f">Livre et page<input id="phc" value="${esc(p.c||'')}" placeholder="Traditional Aikido 1, page 42"></label><button class="btn g" data-phx="${id}">Supprimer la photo</button>`)};

// ---- Je sors du cours
const PO={T:'Debout',S:'Genoux',H:'Mixte',U:'Derrière',A:'Armes'};let cr={p:'T',a:null,on:new Set()};
const csave=()=>cr.on.size?`<div class="sv"><button class="btn" data-cs>Enregistrer ${cr.on.size} technique${cr.on.size>1?'s':''}</button></div>`:'';
const pool=()=>D.T.filter(t=>t.g>=g());
const cgrid=()=>{a.open({l:1});const A=cr.p==='A',K=A?F.filter(f=>f.a!=='saotome').map(f=>[f.k,f.h,kt(KJ[f.k]),W.filter(w=>w.f===f)]):[...new Set(pool().filter(t=>t.p===cr.p).map(t=>t.a))].map(x=>{const L=pool().filter(t=>t.p===cr.p&&t.a===x);return[x,x,fig(L[0]),L]});
 show(top('Qu’as-tu travaillé ?')+`<div class="seg" style="margin:0">${Object.entries(PO).map(([k,n])=>`<button data-cp="${k}" aria-pressed="${k===cr.p}">${n}</button>`).join('')}</div><div class="cat">${K.map(([k,h,i,L])=>{const n=L.filter(t=>cr.on.has((A?'x-a-':'')+t.id)).length;return`<button data-ca="${esc(k)}"><span class="a">${i}</span>${n?`<em>${n}</em>`:''}<span>${esc(h)}</span></button>`}).join('')}</div>${csave()}`)};
const clist=()=>{a.open({l:1});const A=cr.p==='A',L=A?W.filter(w=>w.f.k===cr.a):pool().filter(t=>t.p===cr.p&&t.a===cr.a);show(top(esc(A?F.find(f=>f.k===cr.a).h:cr.a))+`<p class="mut">Touche ce que tu as travaillé.</p><div class="stp">${L.map(t=>{const k=(A?'x-a-':'')+t.id;return`<button data-ck="${k}" aria-pressed="${cr.on.has(k)}"><i></i><span>${esc(A?t.t:name(t)+(t.n?' '+t.n:''))}</span></button>`}).join('')}</div><div id="csv">${csave()}</div>`)};
const cend=()=>{const n=cr.on.size;for(const k of cr.on)k.startsWith('x-a-')?work(k.slice(4)):did(k);cr={p:cr.p,a:null,on:new Set()};nav=[];const i=idea();cur=()=>{a.open({l:1});show(top('')+`<div class="wh"><h2>C’est noté</h2><p>${n} technique${n>1?'s':''} travaillée${n>1?'s':''}.</p></div><h3>Pendant que c’est frais</h3><p>Note ce que le sensei a dit, ou une question pour la prochaine fois.</p><button class="btn i" data-qs>Écrire une question</button><button class="btn g" data-x>Terminer</button>`)};cur()};

// ---- Prochain palier : l'attaque du grade la plus proche d'être entièrement pratiquée.
const palier=()=>{const Z={};tgt().forEach(t=>(Z[t.p+'|'+t.a]??=[]).push(t));const L=Object.entries(Z).map(([k,L])=>({k,L,n:L.filter(t=>m(t.id).p).length})).filter(z=>z.n<z.L.length).sort((x,y)=>y.n/y.L.length-x.n/x.L.length||x.L.length-y.L.length),z=L[0];if(!z)return'';
 const r=z.L.filter(t=>!m(t.id).p),t=z.L[0];return`<h2>Ton prochain palier</h2><div class="pal"><div class="pim">${fig(t)}</div><div class="pbd"><h3>${esc(t.a)}</h3><p class="mut">${POS[t.p][0]}</p><div class="pst">${z.L.map((_,i)=>`<i class="${i<z.n?'y':''}"></i>`).join('')}</div><p><b>Encore ${r.length} à pratiquer :</b> ${esc(r.slice(0,4).map(name).join(', '))}${r.length>4?'…':''}</p><button class="btn" data-pal="${esc(z.k)}">Cocher ce que j’ai pratiqué</button></div></div>${L[1]?`<p class="mut">Ensuite : ${esc(L.slice(1,4).map(y=>y.L[0].a).join(', '))}</p>`:''}`};

const click=(d,b)=>{
 if(d.wm){setMe('x-set',{mk:+d.wm});armes()}
 else if(d.wf)view(fam(d.wf));else if('wdan'in d)view(nidan);else if('ws'in d)view(seance);
 else if(d.wi)view(wfiche(d.wi),1);else if(d.wj){cur=wfiche(d.wj);cur()}
 else if(d.wa){for(const w of W.filter(w=>w.f.k===d.wa))if(lv(w.id)<1)setMe('x-a-'+w.id,{l:1,...(w.n?{st:w.n}:{})});cur()}
 else if(d.wk){const id=a.open().w,n=+d.wk,l=lv(id)===n?n-1:n;setMe('x-a-'+id,{l});document.querySelectorAll('[data-wk]').forEach(e=>e.setAttribute('aria-pressed',l>=+e.dataset.wk))}
 else if(d.ww){const on=!today(wx(d.ww).pt);work(d.ww,on);b.textContent=on?'Travaillée aujourd’hui ✓':'Je l’ai travaillée'}
 else if(d.wd){work(d.wd);seance()}
 else if(d.wn){const id=a.open().w,n=+d.wn;setMe('x-a-'+id,{st:wx(id).st===n?n-1:n});$('kst').innerHTML=steps(wby[id])}
 else if(d.ri)view(ifiche(d.ri),1);else if(d.rj){cur=ifiche(d.rj);cur()}
 else if(d.ra){const x=rx(d.ra);setMe('x-r-'+d.ra,{a:x.a?0:1});b.textContent=x.a?'Garder cette question':'Gardée ✓'}
 else if('qs'in d)view(quest,1);
 else if('qa'in d){const t=$('qn').value.trim();if(!t){$('qn').focus();return true}setMe('x-q',{q:[{t,d:key()},...free()]});quest()}
 else if(d.qo){const k=d.qo,ok=k[0]==='r'?rx(k.slice(2)).a===2:free()[+k.slice(2)]?.ok;qset(k,{ok:!ok});quest()}
 else if(d.ph)view(phView(+d.ph),1);
 else if(d.phx){if(b.dataset.sur){tx('readwrite',s=>s.delete(+d.phx)).then(back)}else{b.dataset.sur=1;b.textContent='Toucher encore pour supprimer'}}
 else if('cours'in d){cr.a=null;view(cgrid)}else if(d.cp){cr.p=d.cp;cgrid()}else if(d.ca){cr.a=d.ca;view(clist,1)}
 else if(d.ck){cr.on.has(d.ck)?cr.on.delete(d.ck):cr.on.add(d.ck);b.setAttribute('aria-pressed',cr.on.has(d.ck));$('csv').innerHTML=csave()}
 else if('cs'in d)cend();
 else if(d.pal){const[p,x]=d.pal.split('|');liste(x,tgt().filter(t=>t.p===p&&t.a===x&&!m(t.id).p))}
 else if(d.cap){setMe('x-set',{cap:d.cap});a.render()}
 else return false;return true};
let qt;document.addEventListener('input',e=>{const t=e.target;if(t.dataset.qr){clearTimeout(qt);const k=t.dataset.qr,v=t.value;qset(k,{r:v})}else if(t.id==='phc'){const p=phs.find(p=>p.id===a.open()?.ph);if(p){p.c=t.value;clearTimeout(qt);qt=setTimeout(()=>tx('readwrite',s=>s.put(p)),300)}}});
document.addEventListener('change',e=>{if(e.target.id==='phf'&&e.target.files.length)phAdd([...e.target.files])});
return{armes,voie,palier,click,back,layers:()=>nav.length,reset:()=>{nav=[];cur=null},cap,mk,wst,plan,icard,idea,Q:D.Q,ORD}};

// node tools/liens.js : vérifie chaque vidéo de data.js, armes.js et hara.js. 200 = lisible, 401 = lecture interdite dans l'appli, 400/404 = supprimée, 403 = privée.
global.window={};require('../data.js');global.D=window.D;require('../armes.js');require('../hara.js');const V=new Map(),add=(v,n)=>v&&V.set(v,[...(V.get(v)||[]),n]);
D.T.forEach(t=>add(t.v,t.id));Object.entries(D.S).concat(Object.entries(D.SX),Object.entries(D.ST)).forEach(([n,v])=>add(v,'Saito '+n));D.A.forEach(([h,L])=>L.forEach(([n,v])=>add(v,h+' '+n)));
D.W.forEach(f=>f.L.forEach(w=>w[5].forEach(([v,,x])=>!x&&add(v.slice(0,11),'Armes '+w[1]))));
D.H.forEach(h=>(h.v||[]).forEach(([v])=>add(v,'Hara '+h.t)));
const{execFile}=require('child_process'),get=u=>new Promise(r=>execFile('curl',['-s','-w','\n%{http_code}',u],(e,o='')=>{const i=o.lastIndexOf('\n');r([+o.slice(i+1),o.slice(0,i)])}));
(async()=>{const L=[...V],out=[];await Promise.all(Array.from({length:6},async()=>{while(L.length){const[v,n]=L.shift(),[c,b]=await get(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${v}`);let j={};try{j=JSON.parse(b)}catch{}out.push([c,v,n.join(', '),j.title||'',j.author_name||''])}}));
out.sort((a,b)=>b[0]-a[0]||(a[2]<b[2]?-1:1));for(const o of out)if(process.argv[2]==='tout'||o[0]!==200)console.log(o.join(' | '));const k={};out.forEach(o=>k[o[0]]=(k[o[0]]||0)+1);console.log(out.length,'vidéos',k);if(out.some(o=>o[0]!==200))process.exitCode=1})();

// node tests/agenda.test.js : règles de l'agenda (répétitions, exceptions, heure belge, tri des titres privés).
const{faire}=require('../tools/agenda.js'),ok=(c,t)=>{console.log(c?'ok ':'ÉCHEC',t);if(!c)process.exitCode=1};
const V=(...L)=>'BEGIN:VEVENT\r\n'+L.join('\r\n')+'\r\nEND:VEVENT\r\n',C=x=>'BEGIN:VCALENDAR\r\n'+x+'END:VCALENDAR\r\n',Z=';TZID=Europe/Brussels:';
const club=C(V('UID:a',`DTSTART${Z}20260907T191500`,`DTEND${Z}20260907T204500`,'RRULE:FREQ=WEEKLY;UNTIL=20270630T215959Z;BYDAY=MO',`EXDATE${Z}20270111T191500`,'SUMMARY:Entrainement adultes - Cours Prénom')
+V('UID:a',`RECURRENCE-ID${Z}20270118T191500`,`DTSTART${Z}20270119T200000`,`DTEND${Z}20270119T210000`,'SUMMARY:Entrainement adultes')
+V('UID:b',`DTSTART${Z}20260910T190000`,`DTEND${Z}20260910T210000`,'RRULE:FREQ=MONTHLY;UNTIL=20270301T000000Z;BYDAY=2TH','SUMMARY:Stage du jeudi')
+V('UID:c',`DTSTART${Z}20270105T100000`,`DTEND${Z}20270105T110000`,'SUMMARY:Rendez-vous privé')
+V('UID:d',`DTSTART${Z}20270106T100000`,`DTEND${Z}20270106T110000`,'STATUS:CANCELLED','SUMMARY:Stage annulé'));
const afa=C(V('UID:1','DTSTART:20270205T190000Z','DTEND:20270205T210000Z','SUMMARY:Stage long\\, V','  ille','LOCATION:Hall\\, 1430\\, Rebecq','URL:https://afamanager.aikido.be/fr/evenement/inscription/1')+V('UID:2','DTSTART:20270207T090000Z','DTEND:20270207T110000Z','SUMMARY:Stage long\\, V','  ille','URL:https://afamanager.aikido.be/fr/evenement/inscription/1')+V('UID:3','DTSTART:20270703T080000Z','DTEND:20270703T100000Z','SUMMARY:Été','URL:javascript:alert(1)'));
const L=faire(club,afa,new Date('2027-01-01T10:00:00Z')),c=L.filter(x=>x.k==='c').map(x=>x.d);
ok(c.slice(0,3).join()==='2027-01-04T19:15,2027-01-19T20:00,2027-01-25T19:15','semaine : exception sautée, cours déplacé');
ok(L.filter(x=>x.t==='Stage du jeudi').map(x=>x.d.slice(0,10)).join()==='2027-01-14,2027-02-11','2e jeudi du mois, puis fin');
ok(!JSON.stringify(L).match(/privé|Prénom|annulé/),'rien de privé, pas de prénom, pas d’événement annulé');
const s=L.filter(x=>x.t.startsWith('Stage long'));ok(s.length===1&&s[0].d==='2027-02-05T20:00'&&s[0].f==='2027-02-07'&&s[0].v==='Rebecq'&&!!s[0].u,'stage de trois jours réuni en une ligne, heure d’hiver');
const e=L.find(x=>x.t==='Été');ok(e.d.endsWith('T10:00')&&!e.u,'heure d’été, lien étranger refusé');
let k=0;try{faire('<html>',afa,new Date())}catch{k=1}ok(k,'agenda illisible : erreur, rien n’est écrit');

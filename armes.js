// Programme d'armes (Iwama, Morihiro Saito). Les id servent de clés à la progression (« x-a-<id> ») : ne jamais les renommer.
// Programme par grade : syllabus Takemusu Iwama Aikido Europe, v4.0, février 2026
//   https://takemusu-iwama-aikido.org/wp-content/uploads/2026/02/syllabus2026.pdf
// Descriptions, avec nos mots, d'après : aikidoaus.com.au/library/aiki-ken-curriculum (ken), aradian.livejournal.com/25892.html (jo),
//   budo-inochi.com/13-jo-kata-detailed-instructions (kata 13). Les vidéos ont été choisies sur leur titre et leur chaîne.
// Saotome, Chiba et Kanai : sources dans « src » de chaque série.
// Fiche : [id, nom, kanji, grade du syllabus, repère, vidéos [id, qui, 1 si elle ne se lit que sur YouTube], liste de variations ou d'étapes (facultatif)]
D.W=[
{k:'ks',a:'ken',s:1,h:'Les 7 suburi au ken',x:'Seul, au bokken',L:[
['ks1','1er suburi','一の素振り','6e kyu','En garde droite, monte le ken et coupe droit. Tout le reste part de cette coupe.',[['T2yyDBR6pEY','Saito Sensei'],['wSYb2Q4yBGg','AKBAN']]],
['ks2','2e suburi','二の素振り','6e kyu','Recule en montant au-dessus de la tête (jodan), puis avance et coupe.',[['8u-U7qGIRCU','Iwama Uchideshi'],['T2yyDBR6pEY','Saito Sensei, les 7']]],
['ks3','3e suburi','三の素振り','6e kyu','Recule en garde basse arrière (waki no kamae), puis avance et coupe avec un grand kiai.',[['3KDIHmggdxY','Iwama Uchideshi'],['T2yyDBR6pEY','Saito Sensei, les 7']]],
['ks4','4e suburi','四の素振り','5e kyu','Avance en coupant shomen, pied droit puis pied gauche, sans perdre l’axe.',[['6keXUcYUE3M','Takemusu Aikido NL, 4 à 7'],['T2yyDBR6pEY','Saito Sensei, les 7']]],
['ks5','5e suburi','五の素振り','5e kyu','Avance en te couvrant d’abord, puis coupe yokomen. Change de côté à chaque pas.',[['--BHMT058a0','Iwama Uchideshi'],['T2yyDBR6pEY','Saito Sensei, les 7']]],
['ks6','6e suburi','六の素振り','4e kyu','Coupe, puis pique dans la même garde, sans changer de pied.',[['0BSROJi8LJc','Iwama Uchideshi'],['T2yyDBR6pEY','Saito Sensei, les 7']]],
['ks7','7e suburi','七の素振り','4e kyu','Coupe en garde droite, avance, puis pique en garde gauche.',[['vaYlFUVK14U','Iwama Uchideshi'],['T2yyDBR6pEY','Saito Sensei, les 7']]]]},
{k:'ka',a:'ken',s:0,h:'Awase au ken',x:'À deux, trouver le même temps',L:[
['ksa','Suburi awase 1 à 7','素振り合わせ','4e kyu','Les 7 suburi face à face. De 1 à 3, les deux coupent ensemble. De 4 à 7, l’un avance, l’autre recule et répond.',[['9h3z8bnEuws','Saito Sensei, les 7 suburi']]],
['kag','Happo giri','八方切り','3e kyu','Couper dans huit directions. Les hanches tournent, le ken suit.',[['vs157f6dlXs',''],['Dzc470Ob2cU','']],['Forme de base : demi-pas, on tourne sur place','Coupe engagée, un pas du pied droit à chaque direction','Coupe puis tsuki, comme le 6e suburi','Coupe puis tsuki, comme le 7e suburi']],
['kam','Migi awase','右合わせ','4e kyu','Uke coupe : sors de la ligne à droite et coupe en même temps que lui.',[['6m_ImeVvWOs','Saito Sensei study, Iwama 1979'],['BJtX5lJlQrI','iBudokan']]],
['kah','Hidari awase','左合わせ','4e kyu','La même rencontre, en sortant à gauche.',[['mzXq5wIh4PY','Saito Sensei study, Iwama 1979']]],
['kao','Go no awase','五の合わせ','3e kyu','Première rencontre comme migi awase. Quand il remonte, entre et coupe au poignet.',[['hLTQTqt08cg','Saito Sensei, Berlin 2000'],['COqD2dkyhcc','Expliqué, Traditional Aikido Europe']]],
['kas','Shichi no awase','七の合わせ','3e kyu','Quand il remonte, menace le visage, puis grande coupe yokomen à gauche.',[['v5Gsa5gRSV0','Saito Sensei study, Iwama 1979'],['COqD2dkyhcc','Expliqué, Traditional Aikido Europe'],['oGfVkmGAPXE','Variation, Aikido Takemusu']]],
['kim','Ki musubi no tachi','気結びの太刀','1er dan','Lier le ki. Trois pas qui préparent aux kumitachi.',[['PsrZgGvWVQ4','Saito Sensei study, expliqué'],['98B6U7rKqaI','Saito Sensei'],['qLHE94WTdnw','Variations, Marco Rubatto']]]]},
{k:'kt',a:'ken',s:0,h:'Les 5 kumitachi',x:'À deux, puis leurs variations',L:[
['kt1','1er kumitachi','一の太刀','2e kyu','Trois pas. Uketachi prend l’initiative : shomen contre yokomen.',[['ZrDJNxSKN_k','Saito Sensei, Berlin 2000'],['PPfvzhCnNZ4','Takemusu Aikido NL']]],
['kt1h','1er kumitachi, variations','一の太刀の変化','2e dan','Une ouverture dans la forme devient une finale.',[['v5Y1G8MpYYo','Saito Sensei, Berlin 2000'],['FP8xQq11G5A','Alexander Gent']],['2e pas, pied gauche : coupe au poignet droit','2e pas, pied gauche : saisis la poignée et projette','3e pas, pied droit : coupe au poignet gauche','3e pas, pied droit : finale au corps à corps']],
['kt2','2e kumitachi','二の太刀','2e kyu','Cinq pas : pare le tsuki, puis yokomen. Uchitachi prend l’initiative.',[['hvsDwiOV0gg','Saito Sensei, Berlin 2000'],['H-HgssdjLpk','Takemusu Aikido NL']]],
['kt2h','2e kumitachi, variations','二の太刀の変化','2e dan','Cherche où la distance se ferme assez pour prendre le poignet.',[['RNJ5KhoYWmg','Alexander Gent'],['rLUyFlyzvjc','Takemusu Aikido NL']],['2e pas, pied gauche : coupe au poignet droit','2e pas, pied gauche : saisie et kote gaeshi','3e pas, pied droit : coupe à la nuque','3e pas, pied droit : saisis la poignée, koshi nage']],
['kt3','3e kumitachi','三の太刀','1er kyu','Trois pas. Uketachi écarte le ken, puis pare yokomen.',[['6bd_DcLzMQY','Saito Sensei'],['Vglkf0V4tEM','Takemusu Aikido NL']]],
['kt3h','3e kumitachi, variations','三の太刀の変化','2e dan','Contrôler le ken de l’autre avant de finir.',[['mkiglru5TIU','Alexander Gent'],['E2KbDrP0PfQ','Takemusu Aikido NL']],['2e pas, à gauche : main gauche qui tient le ken en bas','2e pas, à gauche : saisis la poignée, kokyu vers l’avant','3e pas : le même contrôle, à droite','3e pas, pied droit : saisis la poignée, koshi nage']],
['kt4','4e kumitachi','四の太刀','1er kyu','Trois pas : pare le tsuki, puis yokomen. Uchitachi prend l’initiative.',[['fBBuZHrYe5U','Saito Sensei'],['D-HmElSTMyk','Takemusu Aikido NL']]],
['kt4h','4e kumitachi, variations','四の太刀の変化','2e dan','La première ressemble au 2e kumitachi : compare-les.',[['TqV_Zs47ykM','Alexander Gent'],['iVHsFpG3Pac','Takemusu Aikido NL']],['2e pas, pied gauche : coupe au poignet droit','2e pas, pied gauche : saisie et hiji katame','3e pas, pied droit : passe sous le bras gauche','3e pas, pied droit : saisis la poignée, kokyu nage']],
['kt5','5e kumitachi','五の太刀','1er kyu','Cinq pas : pare yokomen, puis déjoue la saisie de ta poignée.',[['ndZ0RFXyn2w','Saito Sensei'],['zbwRwNBppco','Takemusu Aikido NL']]],
['kt5h','5e kumitachi, variations','五の太刀の変化','2e dan','Tout se joue au 4e pas.',[['6a-626dFkJk','Alexander Gent']],['4e pas : passe sous le ken et coupe à l’abdomen','4e pas, pied gauche vers la droite : entre dans le ventre et fais tomber','4e pas : contrôle le coude droit, main gauche au dos de la lame','4e pas, pied gauche : saisis la poignée, koshi nage']]]},
{k:'js',a:'jo',s:1,h:'Les 20 suburi au jo',x:'Seul. Cinq familles : tsuki, uchi, katate, hasso, nagare',L:[
['js1','Choku tsuki','直突き','6e kyu','Tsuki. La main droite prend le jo, il glisse à l’horizontale et part tout droit.',[['eUDf6POuECk','Traditional Aikido'],['1O6BCEe_Th0','Ralenti, Takemusu Aikido NL']]],
['js2','Kaeshi tsuki','返し突き','6e kyu','Tsuki. La main droite prend le haut du jo : tu pares et tu piques dans le même geste.',[['0SuKWJnWO2E','Traditional Aikido']]],
['js3','Ushiro tsuki','後ろ突き','6e kyu','Tsuki. La main droite prend le haut, le bas du jo part vers l’arrière.',[['4LUAuZEr8H0','Traditional Aikido'],['WqeynyOFvd8','Ralenti, Takemusu Aikido NL']]],
['js4','Tsuki gedan gaeshi','突き下段返し','5e kyu','Tsuki. Pique, ramène en bas, puis frappe au genou.',[['7tCGY5KPnxE','Traditional Aikido'],['uZ1fdql0BGs','Ralenti, Takemusu Aikido NL']]],
['js5','Tsuki jodan gaeshi uchi','突き上段返し打ち','5e kyu','Tsuki. Pique, protège la tête en tournant le jo, puis avance et frappe shomen.',[['HyShdAPvsQo','Traditional Aikido']]],
['js6','Shomen uchikomi','正面打ち込み','4e kyu','Uchi. En garde de ken : monte en jodan, avance, frappe shomen.',[['TAEQjmJIHUs','Traditional Aikido'],['6W9VJMnvLpo','Takemusu Aikido NL']]],
['js7','Renzoku uchikomi','連続打ち込み','4e kyu','Uchi. Comme le 6, puis yokomen du pied gauche. Les deux s’enchaînent.',[['CkT5j8yFVSI','Traditional Aikido']]],
['js8','Menuchi gedan gaeshi','面打ち下段返し','4e kyu','Uchi. Coupe, recule en gedan gaeshi, puis avance et frappe au genou.',[['Nx11NFOkOF0','Traditional Aikido'],['OZUyH7cXO0o','Détaillé, Nick Regnier']]],
['js9','Menuchi ushiro tsuki','面打ち後ろ突き','4e kyu','Uchi. Coupe, la main droite prend le bout, les hanches tournent, pique derrière.',[['UUf8HXXa5HE','Traditional Aikido'],['xI1mwyXpIDg','Iwama Uchideshi']]],
['js10','Gyaku yokomen ushiro tsuki','逆横面後ろ突き','4e kyu','Uchi. Avance du pied gauche en yokomen, puis pique derrière.',[['MDuwubNzBrc','Traditional Aikido'],['gOSi2rWSAHE','Iwama Uchideshi']]],
['js11','Katate gedan gaeshi','片手下段返し','3e kyu','Katate, une seule main. Glisse en arrière, puis balaie de bas en haut vers l’avant.',[['1l9SJlpNEXk','Traditional Aikido'],['OxryRexiY2c','Iwama Uchideshi']]],
['js12','Katate toma uchi','片手遠間打ち','3e kyu','Katate. Glisse en arrière, jo au-dessus de la tête, puis avance et frappe loin.',[['EkHoPfSo62g','Traditional Aikido']]],
['js13','Katate hachi no ji gaeshi','片手八の字返し','3e kyu','Katate. Dessine un huit à une main, en changeant de garde.',[['grOralGQt4s','Traditional Aikido'],['w81C2ef8Ss0','Des deux côtés, Alexander Gent'],['P0JpYzNhg6M','Détaillé, Nick Regnier']]],
['js14','Hasso gaeshi uchi','八相返し打ち','3e kyu','Hasso. Recule en garde hasso, puis avance et frappe shomen.',[['mx8yN2qpaQI','Traditional Aikido']]],
['js15','Hasso gaeshi tsuki','八相返し突き','3e kyu','Hasso. De la garde hasso, la main droite prend le bout : glisse et pique.',[['OZHXOJRsWws','Traditional Aikido']]],
['js16','Hasso gaeshi ushiro tsuki','八相返し後ろ突き','3e kyu','Hasso. La main gauche prend le bout : glisse en arrière et pique derrière.',[['N8sesgE8DXE','Traditional Aikido']]],
['js17','Hasso gaeshi ushiro uchi','八相返し後ろ打ち','3e kyu','Hasso. Retourne-toi et frappe shomen.',[['buD-e0kt9P4','Traditional Aikido']]],
['js18','Hasso gaeshi ushiro barai','八相返し後ろ払い','3e kyu','Hasso. Retourne-toi, recule et balaie en bas à droite.',[['7YAugniVrBU','Traditional Aikido'],['HRII50xH6GE','Détaillé']]],
['js19','Hidari nagare gaeshi uchi','左流れ返し打ち','3e kyu','Nagare. Coupe, tourne à gauche en jodan gaeshi, puis frappe shomen.',[['Ydco71B0u_8','Traditional Aikido']]],
['js20','Migi nagare gaeshi tsuki','右流れ返し突き','3e kyu','Nagare. Avance du gauche en coupant, tourne à droite, protège et pique.',[['O2ijH5fb7SU','Traditional Aikido']]]]},
{k:'jk',a:'jo',s:1,h:'Kata et directions au jo',x:'Seul',L:[
['jht','Happo tsuki','八方突き','2e kyu','Piquer dans huit directions. Compare avec happo giri au ken.',[['H0ThPeHwQtg','']]],
['k6','Kata des 6','六の杖','5e kyu','Le plus court des trois. Il pose tsuki, jodan gaeshi uchi et gedan gaeshi.',[['kME3EwCs-SM',''],['kCUHb-vO2bs','À deux']]],
['k13','Kata des 13','十三の杖','1er kyu','Treize mouvements, un demi-tour au 5e et un autre au 7e. Apprends-le par morceaux.',[['j1TxOYUellc','Saito Sensei'],['NXNh7Kyu_M8','Au ralenti'],['HcuzE-6NMh8','Détaillé, 17 min']],[
 'Choku tsuki, garde gauche, sans avancer','Jodan gaeshi : protège la tête, puis avance du pied droit et frappe','Jodan gaeshi : recule un peu, jo au-dessus de la tête, pointe vers le bas devant','Choku tsuki en avançant du pied droit','Hasso gaeshi : demi-tour vers l’arrière, garde hasso','Shomen uchikomi : avance du pied droit, vers l’arrière de la salle','Chudan gaeshi : demi-tour, tu refais face à l’avant et tu te couvres','Choku tsuki, petit pas du pied droit','Gedan gaeshi : ramène le jo, pointe en bas derrière la hanche gauche','Chudan gaeshi : avance du pied gauche et couvre la poitrine','Jodan tsuki, à hauteur haute','Recule un peu et écarte un tsuki d’un petit cercle du jo','Choku tsuki en garde gauche. Reviens à la garde de départ'],1],
['k31','Kata des 31','三十一の杖','4e kyu (1 à 12), 3e kyu (entier)','Le syllabus le coupe après le 12e mouvement.',[['4jm7x9dOzn4','Saito Sensei'],['QMfN6EtKJHg','Compté'],['ywePqfgOlFc','Hitohira Saito']],31,1]]},
{k:'ja',a:'jo',s:0,h:'Awase au jo',x:'À deux',L:[
['jaw','Jo awase 1 à 8','杖合わせ','2e kyu','Huit réponses courtes, presque toutes contre tsuki.',[['KiAH10lXgcE','']],['Kaeshi tsuki, puis jodan gaeshi uchi','Kaeshi tsuki, parade haute, tsuki','Gedan gaeshi','Shomen, puis gedan gaeshi','Parade moyenne, puis tsuki','Contre shomen uchikomi : jodan gaeshi, puis yokomen','Départ en garde basse : parade moyenne, puis tsuki','Choku barai, puis tsuki']],
['j13a','Kata des 13 à deux','十三の杖合わせ','3e dan','Chaque mouvement du kata trouve son attaque.',[['1cq6D6E_GJo','Saito Sensei'],['N7lS99e0bhk','Saito Sensei, Pacific Aikido']]],
['j31k','Kumijo des 31','三十一の組杖','2e kyu (1 à 6), 1er kyu, puis entier au 1er dan','Le kata des 31 avec un partenaire, par sections.',[['DlK-JQJ2kks','Saito Sensei'],['SHZnOcn5MO0','Takemusu Aikido NL, 26 min'],['RGJnw27dAeQ','Rapide et puissant, Aikido Zentrum Basel']],['Mouvements 1 à 6','Mouvements 7 à 11','Mouvements 13 à 17','La suite, jusqu’au 31e']]]},
{k:'kj',a:'jo',s:0,h:'Les 10 kumijo',x:'À deux. Une ancienne et une nouvelle série existent',L:[
['kj1','1er kumijo','一の杖','2e dan','Kaeshi tsuki contre tsuki, puis jodan gaeshi uchi.',[['WtKAb8VCW3o','Saito Sensei study'],['2C2VhlSi-QQ','Takemusu Aikido NL']]],
['kj2','2e kumijo','二の杖','2e dan','Parade haute contre un tsuki haut, puis parade basse contre la frappe au genou.',[['ei1tt7ij7js','Saito Sensei, 1 à 5'],['E4cvjIgQnrA','Takemusu Aikido NL']]],
['kj3','3e kumijo','三の杖','2e dan','Parade basse contre un tsuki bas, parade moyenne, puis tsuki.',[['ei1tt7ij7js','Saito Sensei, 1 à 5']]],
['kj4','4e kumijo','四の杖','2e dan','Toma uchi contre un tsuki haut, puis tsuki contre tsuki.',[['ei1tt7ij7js','Saito Sensei, 1 à 5']]],
['kj5','5e kumijo','五の杖','2e dan','Parade haute, puis parade basse en retour contre la frappe à une main.',[['ei1tt7ij7js','Saito Sensei, 1 à 5']]],
['kj6','6e kumijo','六の杖','2e dan','Contrôle le tsuki, contrôle le shomen, puis projette.',[['RNbYeJMByOY','6 à 10'],['EZXV4Xg-nJg','Takemusu Aikido NL']]],
['kj7','7e kumijo','七の杖','2e dan','Contrôle en bas, parade moyenne, contrôle en haut, puis projette.',[['RNbYeJMByOY','6 à 10'],['Zpya2oxaPLI','Takemusu Aikido NL']]],
['kj8','8e kumijo','八の杖','2e dan','Tsuki haut contre jodan gaeshi uchi : tu pars pendant qu’il arme. Puis contrôle et projette.',[['RNbYeJMByOY','6 à 10'],['LM6cLnPMlZ4','Takemusu Aikido NL']]],
['kj9','9e kumijo','九の杖','2e dan','Parade moyenne, tsuki haut, puis projette.',[['RNbYeJMByOY','6 à 10']]],
['kj10','10e kumijo','十の杖','2e dan','Hasso gaeshi contre tsuki, puis kaiten barai des deux côtés, et projette.',[['RNbYeJMByOY','6 à 10'],['io8d0WazNqs','Les 10, expliqués']]]]},
{k:'mx',a:'mix',s:0,h:'Ken contre jo, prises et projections',x:'Le lien entre armes et mains nues',L:[
['ktj','Ken tai jo','剣対杖','4e dan','Le jo face au ken : sept formes récentes. Une série plus ancienne en compte dix.',[['kYohk1_Rz2c','Saito Sensei et Pat Hendricks'],['i0fSrwwhGVk','Les 7'],['kdN-8uuGz-M','Les 10 anciennes, Alexander Gent']]],
['tad','Tachi dori','太刀取り','1er kyu','Désarmer un ken. Le syllabus en demande trois au 1er kyu.',[['-dl_hrcNVn4','']],['Kokyu nage','Kote gaeshi','Irimi nage','Hiji katame','Shomen uchi kokyu nage','Sankyo','Yonkyo']],
['jod','Jo dori','杖取り','1er dan','Prendre le jo à celui qui pique. Trois formes au 1er dan.',[['euvC_cUP13c',''],['nQ4A4eoAQq8','Avec jo nage']]],
['jon','Jo nage','杖投げ','2e dan','Il saisit ton jo, tu projettes. Trois formes au 2e dan.',[['nQ4A4eoAQq8','Avec jo dori']],['Shiho nage','Jodan barai : la pointe passe au-dessus de la tête','Kokyu nage','Hiza barai : derrière le genou','Nikyo','Kokyu nage, vers l’arrière','Kokyu nage, vers l’avant']],
['tan','Tanto dori','短刀取り','2e kyu','Prises au couteau.',[['ch_krYFukQU','Hitohiro Saito, tanto, ken et jo']]]]},
// Autres lignées (o = professeur) : suivies fiche par fiche, mais hors du mokuroku, du Refresh et de la séance. Vidéo « id&t=51 » = départ à 51 s.
{k:'sa',o:'Saotome',a:'ken',s:1,h:'Les 7 suburi de Saotome',x:'Seul, au bokken. Une seule longue vidéo montre toute la série, elle ne démarre pas à chaque suburi.',src:['Redlands Aikikai, d’après la vidéo The Sword of Aikido','https://aikidoredlands.org/download/notes-on-weapons-striking-techniques.pdf'],L:[
['sa1','1er suburi','一の素振り','','Shomen depuis seigan, le ken à demi levé, arrêt en garde basse.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa2','2e suburi','二の素振り','','Coupe depuis hasso haut, puis depuis gyaku hasso, l’autre côté.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa3','3e suburi','三の素振り','','Coupes hasso sans arrêt, à gauche et à droite.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa4','4e suburi','四の素振り','','Pars sur un shomen, puis enchaîne protection et yokomen, un côté après l’autre.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa5','5e suburi','五の素振り','','Depuis hasso bas : tsuki, puis shomen en reculant d’un pas.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa6','6e suburi','六の素振り','','De hasso bas, monte par jodan et descends en coupant vers la gauche.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sa7','7e suburi','七の素振り','','Coupe hasso, retourne la lame et remonte par le même chemin.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]]]},
{k:'sb',o:'Saotome',a:'ken',s:0,h:'Les 7 awase de Saotome',x:'À deux. En décalé d’abord, puis dans le même temps.',src:['Redlands Aikikai, d’après la vidéo The Sword of Aikido','https://aikidoredlands.org/download/notes-on-weapons-striking-techniques.pdf'],L:[
['sb1','1er awase','一の合わせ','','Shomen avec ton partenaire : d’abord en décalé, puis ensemble.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb2','2e awase','二の合わせ','','Tu coupes hasso puis gyaku hasso, en continu. Il fait shomen.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb3','3e awase','三の合わせ','','Coupes en boucle, quatre au total, deux de chaque côté. Il fait shomen.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb4','4e awase','四の合わせ','','Tsuki puis recul, tous les deux.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb5','5e awase','五の合わせ','','Seigan contre seigan. Dévie, coupe kote et recule.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb6','6e awase','六の合わせ','','Yokomen, d’abord en décalé, puis ensemble.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]],
['sb7','7e awase','七の合わせ','','Grandes coupes circulaires au-dessus de la tête, trois ou quatre de chaque côté. Il fait shomen.',[['sp4L6dCn-mQ','The Sword of Aikido, toutes les séries (48 min)']]]]},
{k:'so',o:'Saotome',a:'mix',s:0,h:'Kumitachi, kumijo et deux sabres',x:'À deux, une fois les suburi et les awase en place.',L:[
['so1','Kumitachi 1 à 5','組太刀','','Cinq formes à deux. Commence par la première, détaillée dans la deuxième vidéo.',[['B3emLgbJ800','',1],['TEfXs21FiGw','Le 1er kumitachi en détail, George Ledyard']]],
['so2','Kumitachi 6 à 12','組太刀','','Les sept suivantes, plus avancées.',[['9Sj_r08hG80','George Ledyard']]],
['so3','6 kumijo','組杖','','Six formes à deux au jo.',[['zszKzZVrZzg','']]],
['so4','Deux sabres','二刀','','Un ken dans chaque main.',[['IkW9hBZmuLY','George Ledyard']]]]},
{k:'cs',o:'Chiba',a:'ken',s:1,h:'Les 8 suburi de Chiba',x:'Même trame à chaque fois : coupe croisée, pas et tsuki, pivot et shomen, puis l’autre côté. Seul le déplacement change. Les 1, 2, 3, 4 et 7 vont devant et derrière, les 5, 6 et 8 sur les côtés.',src:['Open Sky et Protective Arts, école de Chiba Sensei','https://protective-arts.com/2021/04/07/class-notes-march-29-2021'],L:[
['cs1','1er suburi','一の素振り','','En reculant. Il est trop près : tu crées la distance.',[['XqmjAp7mM7o','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs2','2e suburi','二の素振り','','Le même, en avançant. Il est loin : tu fermes la distance.',[['H-QMXORRbos','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs3','3e suburi','三の素振り','','Tenkan vers l’arrière. Tu y retrouves shiho nage.',[['vfaIKNS95B4','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs4','4e suburi','四の素振り','','Avance, puis tenkan. Le pendant du troisième, encore shiho nage.',[['D1JHIYlfDQA','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs5','5e suburi','五の素振り','','Avance sur la droite : l’adversaire est sur ton flanc.',[['1dbBu8LseHg','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs6','6e suburi','六の素振り','','Vers la droite et l’arrière : même idée, autre distance.',[['8ou7SV3hEac','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs7','7e suburi','七の素振り','','Pivot : l’adversaire est juste derrière toi.',[['O2EfZ6qQzSU','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]],
['cs8','8e suburi','八の素振り','','Irimi puis tenkan, sur la ligne intérieure.',[['FNZprcKiP10','Chiba Sensei'],['VKAQ_VWEtWc&t=17','Les 8 debout, puis à genoux']]]]},
{k:'cj',o:'Chiba',a:'jo',s:1,h:'Les 36 bases au jo de Chiba',x:'Trois familles de douze, rangées selon l’attaque reçue.',src:['Aikido Strasbourg, école de Chiba Sensei','https://aikido-strasbourg.com/jobokken.htm'],L:[
['cj1','12 bases sur kesa','袈裟','','Douze réponses à une coupe en diagonale.',[['8l3rjYw5S7M','Union City Aikido'],['PVHcAZ0nRrE','Expliquées par Julian Frost']],['Kesa uchi 1','Kesa uchi 2','Maki otoshi 1 et 2','Kaete uchi otoshi','Junte uchi otoshi','Kaeshi uchi otoshi 2','Kaiten uchi otoshi 1','Kaiten uchi otoshi 2','Otoshi tsuki 1','Otoshi tsuki 2','Otoshi tsuki 3','Otoshi tsuki 4']],
['cj2','12 bases sur tsuki','突き','','Douze réponses à une pique.',[['JvQK2ZYUX-w','Union City Aikido']],['Choku tsuki','Kaeshi tsuki','Harai tsuki','Maki otoshi 1 et 2','Kaeshi uchi otoshi 1','Kaeshi uchi otoshi 2','Maki uchi otoshi 1 et 2','Kesa uchi 1, 2 et 3','Otoshi tsuki 1','Otoshi tsuki 2','Kaiten uchi otoshi 1 et 2','Katate uchi']],
['cj3','12 bases sur shomen','正面','','Douze réponses à une frappe de face.',[['zFxkgzEnN1U','Union City Aikido']],['Nagashi uchi','Harai uchi otoshi','Kaeshi tsuki 1, 2 et 3','Maki otoshi 1','Maki otoshi 2','Jumonji suri otoshi 1','Jumonji suri otoshi 2','Otoshi tsuki 1','Otoshi tsuki 2','Otoshi tsuki 3','Kaiten uchi otoshi 1 et 2','Kesa uchi 1, 2 et 3']]]},
{k:'ck',o:'Chiba',a:'mix',s:0,h:'Le travail à deux de Chiba',x:'Les sansho sont trois longs enchaînements : deux au jo, le troisième jo contre ken.',src:['Aikido Strasbourg, école de Chiba Sensei','https://aikido-strasbourg.com/jobokken.htm'],L:[
['ck1','Kiri otoshi','切り落とし','','Prendre le centre en coupant dans sa coupe, à trois hauteurs : jodan, chudan, gedan.',[['qBl0hRG7Uwc','Chiba Sensei, exercice'],['rDY2aOpu4tQ','Pas à pas']]],
['ck2','Kumitachi','組太刀','','Tu connais la version Saito. Compare la distance et le rythme.',[['PwxBlFu-pbo','Chiba Sensei'],['EBDR8WB69Z4','Chiba Sensei, ni no tachi']]],
['ck3','Sansho 1','三勝','','Le premier long enchaînement, jo contre jo.',[['II99lo-9Gcs','Chiba Sensei et Ismail Hasan, 1993'],['S7REKZSzrLw','Pas à pas']]],
['ck4','Sansho 2','三勝','','Le deuxième, jo contre jo.',[['8P9oPhdDRA0','Pas à pas'],['1pLOg7kFbIo','Les trois sansho']]],
['ck5','Sansho 3','三勝','','Le troisième : le jo affronte le ken.',[['5W5EHWieAoY','Pas à pas'],['1pLOg7kFbIo','Les trois sansho']]]]},
{k:'ns',o:'Kanai',a:'ken',s:1,h:'Les 8 suburi de Kanai',x:'Seul, au bokken. La vidéo de référence les découpe en neuf parties, avec un départ direct pour chacune.',src:['Aikido Unlimited, conseils sur les suburi de Kanai Sensei','https://www.youtube.com/watch?v=rAigcB2OAdQ'],L:[
['ns1','Shintai','素振り','','Le premier de la série. Serre les deux mains l’une vers l’autre et coupe en avant, pas toujours sur le même point.',[['Ub9o7P7laWg&t=13','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns2','Shiho','四方','','Quatre directions. Entre deux coupes, garde le ken près du corps et ramène-le derrière toi.',[['Ub9o7P7laWg&t=51','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns3','Zengo','前後','','Devant et derrière. Même consigne au demi-tour : ken près du corps, puis derrière, puis coupe.',[['Ub9o7P7laWg&t=94','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns4','Irimi','入身','','Entre en te protégeant, sans que le ken te cache la vue. Pieds en triangle.',[['Ub9o7P7laWg&t=123','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns5','Shiho omote','四方表','','Bloque un yokomen sur ta droite, tranchant vers le plafond. Dévie jusqu’en bas et réponds en tsuki.',[['Ub9o7P7laWg&t=152','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns6','Shiho ura','四方裏','','Le jeu de jambes prépare une coupe puissante qui remonte, gyaku kesa.',[['Ub9o7P7laWg&t=188','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns7','Kaiten yo omote','回転陽表','','La première coupe vise le cou, tranchant vers le sol, un peu incliné. Le ken passe ensuite juste au-dessus de ta tête.',[['Ub9o7P7laWg&t=220','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns8','Kaiten yo ura','回転陽裏','','La même idée côté ura. Cherche le passage au-dessus de la tête, d’une épaule à l’autre.',[['Ub9o7P7laWg&t=274','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]],
['ns9','Kaiten in','回転陰','','Le dernier de la série. Quand tu écartes son ken, ta pointe reste dirigée vers lui.',[['Ub9o7P7laWg&t=321','Aikido Unlimited'],['rAigcB2OAdQ','Conseils de détail']]]]},
{k:'nk',o:'Kanai',a:'ken',s:0,h:'Le travail à deux de Kanai',x:'Sept kumitachi, et des réponses courtes à travailler comme des awase.',L:[
['nk1','Suriage men','擦り上げ面','','Ton ken glisse en montant le long du sien, puis tu coupes à la tête.',[['TAyGCEv0vh0','Kanai Sensei'],['CALBSRv-juc','Kanai Sensei explique']]],
['nk2','Suriage do','擦り上げ胴','','Même glissé vers le haut, mais tu coupes au flanc.',[['-TCoaiJEmN0','Kanai Sensei']]],
['nk3','Kumitachi 1 à 7','組太刀','','Sept formes à deux, montrées à la suite.',[['KWHEFrOpPEc','Kanai Sensei'],['EJOpoNbl5w8','Kanai Sensei, le détail']]]]}];
// Les quatre qualités : lecture donnée par le dojo. Les repères « r » sont ceux de l'appli, à caler avec le sensei.
D.Q=[['Technique','La forme est juste, du début à la fin, sans vidéo.'],['Puissance','La force vient du sol et des hanches. L’arrêt est net.'],['Vitesse','Plus vite, sans perdre la garde ni la distance.'],['Combinaison','Puissant et rapide, enchaîné sans coupure.']];

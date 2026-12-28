// Visuel d'une attaque : planche Gemini si elle existe (PL), sinon le nom en kanji sur les illustrations.
// Pour ajouter une planche découpée : img/at/<clé>.webp, puis la clé dans PL. Clé = position + '-' + attaque, ex. "T-shomen_uchi".
{
const PL=new Set(["T-kata_dori", "T-muna_dori", "T-shomen_uchi", "T-yokomen_uchi", "T-jodan_tsuki", "U-ushiro_ryote_kubi_dori", "U-ushiro_ryohiji_dori", "U-ushiro_ryokata_dori", "T-mae_geri", "S-ai_hanmi_katate_dori", "S-ryote_dori", "S-ryokata_dori", "S-shomen_uchi", "S-yokomen_uchi", "S-jodan_tsuki", "S-kata_dori_men_uchi", "H-ryote_dori", "H-shomen_uchi", "H-yokomen_uchi", "T-ai_hanmi_katate_dori", "T-ryote_dori", "T-morote_dori", "T-kata_dori_men_uchi", "T-muna_dori_men_uchi", "U-ushiro_eri_dori", "U-ushiro_katate_dori_kubishime", "S-gyaku_hanmi_katate_dori", "S-kata_dori", "H-gyaku_hanmi_katate_dori", "H-ushiro_ryokata_dori", "T-chudan_tsuki", "T-gyaku_hanmi_katate_dori"]);
const K={'Shomen Uchi':'正面打','Yokomen Uchi':'横面打','Chudan Tsuki':'中段突','Jodan Tsuki':'上段突','Gyaku Hanmi Katate Dori':'片手取','Ai Hanmi Katate Dori':'相半身','Ryote Dori':'両手取','Morote Dori':'諸手取','Kata Dori':'肩取','Ryokata Dori':'両肩取','Muna Dori':'胸取','Kata Dori Men Uchi':'肩取面打','Muna Dori Men Uchi':'胸取面打','Mae Geri':'前蹴','Ushiro Ryote (kubi) Dori':'後両手取','Ushiro Ryokata Dori':'後両肩取','Ushiro Ryohiji Dori':'後両肘取','Ushiro Eri Dori':'後襟取','Ushiro Katate Dori Kubishime':'後首絞'};
const key=(p,a)=>p+'-'+a.toLowerCase().replace(/[^a-z]+/g,'_').replace(/_$/,'');
window.KANJI=K;
window.FIG=(p,a,big)=>{const k=key(p,a),j=K[a]||'';if(PL.has(k))return`<img class="at" src="img/at/${k}.webp" alt="Uke attaque en ${a}">${big?`<span class="kj" lang="ja" aria-hidden="true">${j}</span>`:''}`;
 return big?`<span class="kj" lang="ja" aria-hidden="true">${j}</span>`:`<span class="kt n${j.length}" lang="ja" aria-hidden="true">${j}</span>`};
}

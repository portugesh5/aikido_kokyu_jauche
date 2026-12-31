# Repères pour l'entretien

Site statique, sans étape de build, servi par GitHub Pages depuis `main`. Interface en français, tutoiement.

- `data.js` : programme du club (`T`), hors mains nues (`E`), vidéos de Saito (`SX`, `ST`, `S`, `A`), points clés (`P`). Les `id` des techniques servent de clés à la progression enregistrée : ne jamais les renommer.
- `livres.js` : références aux livres (volume et page imprimée) et repères « Style Iwama » reformulés. Ne jamais y mettre de texte copié, de scan ou de photo d'un livre.
- `lecteur.js` + `lib/` (pdf.js 4.10.38, licence Apache 2.0) : lit les PDF que l'utilisateur choisit dans son téléphone (IndexedDB `akj-livres`, sur l'appareil seulement). Un livre est reconnu à son nombre de pages (`F`). Ne JAMAIS mettre un livre, une page ou un scan dans ce dépôt public ni dans l'artifact.
- `fig.js` : illustrations des attaques et kanji. Une image = `img/at/<position>-<attaque>.webp`, à ajouter dans `PL`.
- `app.js` : écrans, suivi, lecteur vidéo. Suivi dans localStorage `akj-v1` ; dans Claude, aussi dans la base de l'artifact.
- `armes.js` (`D.W`) : programme d'armes, 16 séries, 112 fiches, sources en tête. `o` = autre lignée (Saotome, Chiba, Kanai) : suivie fiche par fiche, hors du mokuroku, du Refresh et de la séance ; vidéo `id&t=51` = départ à 51 s. `voie.js` (`D.R`) : principes (`g:'p'`) et réflexion (`g:'r'`), une idée par semaine dans l'ordre du tableau. `plus.js` : leurs écrans, « Je sors du cours », prochain palier, photos. Suivi dans des clés `x-a-<id>`, `x-r-<id>`, `x-q`, `x-wd` : ne jamais renommer un id.
- `hara.js` (`D.H`) : volet Hara dans l'onglet Voie (sentir, contrôler, utiliser), écrans `hara`, `hfiche` et guide du souffle dans `plus.js`. Cinq minutes du jour = souffle, torifune et coupes au bokken (faisables seul). Suivi `x-h-<id>` : ne jamais renommer un id. Rien de médical, étude citée avec ses limites.
- `jour.js` (`D.J`) : citations, faits et mots, un de chaque par jour sur l'accueil. Source lue obligatoire ; citation = vraie phrase de la source, traduite, attribuée à qui la rapporte. Gardées dans `x-j`.
- Refresh armes : six formes par jour, `b` (palier) et `du` (échéance) dans `x-a-<id>`, compteur du jour dans `x-rf`. Accueil : mains nues et armes toujours à égalité.
- Qualités d'une forme (`D.Q`) : technique, puissance, vitesse, combinaison, une par mokuroku. C'est la lecture du dojo, pas une source publiée : le dire.
- Ajouter une idée : lire la source, la résumer avec nos mots, séparer « ce que dit la source » et « ce qui se discute », citer le lien. Rien d'affirmé sans source.
- Livres : jamais de PDF, de page scannée ni de passage recopié dans le dépôt. L'utilisateur ajoute ses photos dans la fiche ; elles restent dans IndexedDB (`akj-photos`) sur son téléphone, hors de la copie de progression.
- `sw.js` : hors ligne. Code en réseau d'abord ; images dans un cache à part (`akj-img-1`), affichées tout de suite puis rafraîchies. Changer `C` si des fichiers sont supprimés. Un nouveau script s'ajoute à la liste `APP`.
- Agenda : `agenda.json` est GÉNÉRÉ chaque matin par `.github/workflows/agenda.yml` (`tools/agenda.js`) depuis les agendas Google publics du club et de la fédération : ne pas le modifier à la main. Accueil = prochain cours adultes et deux stages (`agcard`, plus.js), « Tout l'agenda » = `agall`. L'appli le lit sur raw.githubusercontent.com (un commit du robot ne relance pas forcément le site) et garde la dernière version dans `akj-ag`. L'agenda « Autres » du site du club contient des rendez-vous privés : ne jamais le lire ni l'afficher. Tests : `node tests/agenda.test.js`.
- `retour.js` : bouton « précédent » du téléphone, MÊME fichier que dans les autres applis de João (Joao, nocturne, mes-monstres). Adaptateur en fin d'`app.js`. Ne jamais appeler history.pushState ailleurs.
- Lecteur : une vidéo supprimée ou interdite de lecture affiche un message et propose une recherche (`panne`).
- Avant de pousser : `node --check` sur chaque JS modifié et `node tests/premier.e2e.js` et `node tests/voie.e2e.js` (en parallèle ; un dossier en argument du second fait des captures des 3 thèmes). Après un changement de vidéo, et de temps en temps : `node tools/liens.js` (accès à www.youtube.com nécessaire).
- Choisir une vidéo : le titre doit dire l'attaque ET la technique exactes. Sans vidéo sûre, ne rien mettre (la fiche propose une recherche).
- Couleurs : trois thèmes (nuit, washi, ai) en haut de `index.html`, avec une version de chaque décor par thème dans `img/`.

Ne jamais mettre de données personnelles ni de progression dans ce dépôt, il est public.

À venir : 5e kyu, programme d'armes propre au club (celui en place vient du syllabus européen), examen blanc, programme enfants, accord du sensei avant diffusion au club.

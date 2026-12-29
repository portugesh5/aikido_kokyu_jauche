# Repères pour l'entretien

Site statique, sans étape de build, servi par GitHub Pages depuis `main`. Interface en français, tutoiement.

- `data.js` : programme du club (`T`), hors mains nues (`E`), vidéos de Saito (`SX`, `ST`, `S`, `A`), points clés (`P`). Les `id` des techniques servent de clés à la progression enregistrée : ne jamais les renommer.
- `livres.js` : références aux livres (volume et page imprimée) et repères « Style Iwama » reformulés. Ne jamais y mettre de texte copié, de scan ou de photo d'un livre.
- `lecteur.js` + `lib/` (pdf.js 4.10.38, licence Apache 2.0) : lit les PDF que l'utilisateur choisit dans son téléphone (IndexedDB `akj-livres`, sur l'appareil seulement). Un livre est reconnu à son nombre de pages (`F`). Ne JAMAIS mettre un livre, une page ou un scan dans ce dépôt public ni dans l'artifact.
- `fig.js` : illustrations des attaques et kanji. Une image = `img/at/<position>-<attaque>.webp`, à ajouter dans `PL`.
- `app.js` : écrans, suivi, lecteur vidéo. Suivi dans localStorage `akj-v1` ; dans Claude, aussi dans la base de l'artifact.
- `sw.js` : hors ligne. Code en réseau d'abord ; images dans un cache à part (`akj-img-1`), affichées tout de suite puis rafraîchies. Changer `C` si des fichiers sont supprimés. Un nouveau script s'ajoute à la liste `APP`.
- `retour.js` : bouton « précédent » du téléphone, MÊME fichier que dans les autres applis de João (Joao, nocturne, mes-monstres). Adaptateur en fin d'`app.js`. Ne jamais appeler history.pushState ailleurs.
- Lecteur : une vidéo supprimée ou interdite de lecture affiche un message et propose une recherche (`panne`).
- Avant de pousser : `node --check` sur chaque JS modifié et `node tests/premier.e2e.js`. Après un changement de vidéo, et de temps en temps : `node tools/liens.js` (accès à www.youtube.com nécessaire).
- Choisir une vidéo : le titre doit dire l'attaque ET la technique exactes. Sans vidéo sûre, ne rien mettre (la fiche propose une recherche).
- Couleurs : trois thèmes (nuit, washi, ai) en haut de `index.html`, avec une version de chaque décor par thème dans `img/`.

Ne jamais mettre de données personnelles ni de progression dans ce dépôt, il est public.

À venir : 5e kyu, programme armes, programme enfants, accord du sensei avant diffusion au club.

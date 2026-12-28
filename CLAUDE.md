# Repères pour l'entretien

Site statique, sans étape de build, servi par GitHub Pages depuis `main`. Interface en français, tutoiement.

- `data.js` : programme du club (`T`), hors mains nues (`E`), vidéos de Saito (`S`, `ST`, `A`), points clés (`P`). Les `id` des techniques servent de clés à la progression enregistrée : ne jamais les renommer.
- `fig.js` : illustrations des attaques et kanji. Une image = `img/at/<position>-<attaque>.webp`, à ajouter dans `PL`.
- `app.js` : écrans, suivi, lecteur vidéo. Suivi dans localStorage `akj-v1` ; dans Claude, aussi dans la base de l'artifact.
- `sw.js` : hors ligne. Changer `C` si des fichiers sont supprimés.
- Couleurs : trois thèmes (nuit, washi, ai) en haut de `index.html`, avec une version de chaque décor par thème dans `img/`.

Ne jamais mettre de données personnelles ni de progression dans ce dépôt, il est public.

À venir : 5e kyu, programme armes, programme enfants, accord du sensei avant diffusion au club.

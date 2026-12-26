# Orbitoile, voyage dans le globe

Une page d'expérience pour Orbitoile, création de sites sur mesure à Lyon, par Alexandre Mizzi.
Le défilement pilote une caméra 3D : la poussière se tisse en toile, la toile s'enroule en globe,
trois orbites, plongée dans le globe, réalisation Sentinelle, puis retour vers le nom ORBITOILE.
Site complet : https://orbitoile.fr/

## Contenu

- `index.html` : la page et tous ses textes.
- `assets/css/style.css` : la mise en forme.
- `assets/js/gate.js` : choisit entre le voyage animé et la version fixe (mouvement réduit).
- `assets/js/voyage.js` : la scène 3D prête à l'emploi, avec Three.js 0.188.0 inclus (licence MIT, voir `LICENSE-three.txt`).
- `src/` : le code lisible de la scène, pour les futures modifications.
- `assets/fonts/` : police Inter hébergée avec le site (licence SIL Open Font License).

Pour recompiler après une modification dans `src/` :
`npm install three@0.188.0 esbuild` puis
`npx esbuild src/main.js --bundle --minify --format=iife --target=es2019 --define:DEBUG=false --loader:.webp=dataurl --outfile=assets/js/voyage.js`

Aucun appel à un autre site, aucun cookie, aucune mesure d'audience.

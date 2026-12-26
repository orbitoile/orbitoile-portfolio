# Orbitoile, voyage dans le globe

Une page d'expérience pour Orbitoile, création de sites sur mesure à Lyon, par Alexandre Mizzi.
Le défilement pilote une caméra 3D : la poussière se tisse en toile, la toile s'enroule en globe,
trois orbites, plongée dans le globe, tour complet devant la réalisation Sentinelle et trois démonstrations,
puis retour vers le nom ORBITOILE. Un satellite orange guide le visiteur jusqu'au bouton de contact.
Le visiteur peut donner le nom de son entreprise : il est écrit en 3D, retrouvé dans le globe et à la fin. Rien n'est envoyé ni gardé.
Site complet : https://orbitoile.fr/

## Contenu

- `index.html` : la page française. `en/index.html` : la page anglaise. Les deux partagent le dossier `assets/`.
- `assets/css/style.css` : la mise en forme.
- `assets/js/gate.js` : choisit entre le voyage animé et la version fixe (mouvement réduit).
- `assets/js/voyage.js` : la scène 3D prête à l'emploi, avec Three.js 0.188.0 inclus (licence MIT, voir `LICENSE-three.txt`).
- `src/` : le code lisible de la scène, pour les futures modifications.
- `assets/fonts/` : polices Inter et Instrument Serif hébergées avec le site (licence SIL Open Font License).

Pour recompiler après une modification dans `src/` :
`npm install three@0.188.0 esbuild` puis
`npx esbuild src/main.js --bundle --minify --format=iife --target=es2019 --define:DEBUG=false --outfile=assets/js/voyage.js`

Aucun appel à un autre site, aucun cookie, aucune mesure d'audience.

# Où en est le projet

Mis à jour le 23 décembre 2026.

**Fait** : recherche (physique, données, fixations, prix, design), moteur physique du ski sur la carre, fiches des deux skis pilotes contrôlées, première page de comparaison avec vue 3D, courbes alignées et réponses en phrases.

**Prochaine étape** : recueillir l'avis d'un très bon skieur sur la page, puis mesurer une vraie paire. Sans rigidité, rocker ni cambre mesurés, la stabilité et la flottaison restent sans réponse.

## Voir la page

`npm run dev`, puis ouvrir l'adresse affichée.

## À savoir

- Le texte brut des pages Völkl, Marker et Nordica ne contient pas les caractéristiques : il faut déplier les onglets, et chez Nordica cliquer chaque taille, dans un navigateur.
- `blackcrows-skis.com` n'est plus le site de Black Crows. Le bon est `black-crows.com`, et ses cotes sont derrière « guide des tailles ».
- Salomon répond 403, et les fiches Faction, ZAG, Atomic, Armada et ATK répondent 429 à la lecture automatique. Blister et sport-conrad refusent les robots d'IA. Ne pas insister.
- Les articles scientifiques en PDF se lisent bien avec `pdftotext -layout`.
- Astro 7 demande Node 22.23 au moins. La page utilise Vite seul en attendant plusieurs pages.
- Biome reformate aussi le Markdown : il en est exclu dans `biome.json`.
- L'article L111-7 du Code de la consommation, qui encadre les comparateurs, reste à lire sur Légifrance avant le suivi des prix.

# Où en est le projet

Mis à jour le 23 décembre 2026.

**Fait** : recherche (physique, données, fixations, prix, design) et quatre fiches de skis contrôlées. Un simulateur et une première page ont été construits, puis mis de côté sur la branche `moteur-physique`.

**Changement de cap**, décidé par la personne qui guide le projet :

1. Seulement des comparaisons fiables (`docs/decisions.md`, 7).
2. Design à réinventer : la première page n'a pas plu du tout (décision 8).
3. Montrer les vrais skis, image ou décor, si les droits le permettent (décision 8).

**Prochaine étape** : `data-coverage` et `ski-images`, puis proposer plusieurs directions de design avant de construire la page.

## À savoir

- Entre l'Unleashed 98 et le M7 Mantra, le poids et le rayon ne sont pas comparables aujourd'hui. Nordica pèse la paire sans parler de fixation, Völkl pèse sans fixation sans dire si c'est un ski ou deux. Nordica donne un rayon, Völkl quatre.
- Le texte brut des pages Völkl, Marker et Nordica ne contient pas les caractéristiques : il faut déplier les onglets, et chez Nordica cliquer chaque taille, dans un navigateur.
- `blackcrows-skis.com` n'est plus le site de Black Crows. Le bon est `black-crows.com`, et ses cotes sont derrière « guide des tailles ».
- Salomon répond 403, et les fiches Faction, ZAG, Atomic, Armada et ATK répondent 429 à la lecture automatique. Blister, SoothSki et sport-conrad refusent les robots. Ne pas insister.
- Les articles scientifiques en PDF se lisent bien avec `pdftotext -layout`.
- Biome est réglé pour ne pas toucher au Markdown.
- L'article L111-7 du Code de la consommation, qui encadre les comparateurs, reste à lire sur Légifrance avant le suivi des prix.

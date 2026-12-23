# Où en est le projet

Mis à jour le 23 décembre 2026.

**Fait** : recherche (physique, données, fixations, prix, design) et quatre fiches de skis contrôlées. Un simulateur et une première page ont été construits, puis mis de côté sur la branche `moteur-physique`.

**Changement de cap**, décidé par la personne qui guide le projet :

1. Seulement des comparaisons fiables (`docs/decisions.md`, 7).
2. Design à réinventer : la première page n'a pas plu du tout (décision 8).
3. Montrer les vrais skis, image ou décor, si les droits le permettent (décision 8).

**Depuis** : 24 skis de 11 marques lus et contrôlés (`docs/data-coverage.md`), droits d'image lus marque par marque (`docs/ski-images.md`), trois maquettes dans `maquettes/`.

**Prochaine étape** : la personne choisit une maquette (`design-directions`), puis on construit `reliable-compare`. Elle décide aussi comment débloquer le poids, et envoie si elle le souhaite le message aux marques.

## À savoir

- Le poids n'est comparable qu'entre les deux Fischer : 1 paire de skis sur 276.
- Fischer est la seule marque trouvée dont les conditions autorisent ses photos sur un site. Elles ne sont pas dans le dépôt, qui est public (`maquettes/README.md`).
- Lire les sites un par un et lentement : neuf boutiques interrogées en même temps ont toutes répondu 429.
- K2, Line, Völkl : 20 s entre deux pages (`robots.txt`), Stöckli 10 s. Rossignol et Dynastar interdisent les adresses avec `dwvar_` et `size=`.
- Entre l'Unleashed 98 et le M7 Mantra, le poids et le rayon ne sont pas comparables aujourd'hui. Nordica pèse la paire sans parler de fixation, Völkl pèse sans fixation sans dire si c'est un ski ou deux. Nordica donne un rayon, Völkl quatre.
- Le texte brut des pages Völkl, Marker et Nordica ne contient pas les caractéristiques : il faut déplier les onglets, et chez Nordica cliquer chaque taille, dans un navigateur.
- `blackcrows-skis.com` n'est plus le site de Black Crows. Le bon est `black-crows.com`, et ses cotes sont derrière « guide des tailles ».
- Salomon répond 403, et les fiches Faction, ZAG, Atomic, Armada et ATK répondent 429 à la lecture automatique. Blister, SoothSki et sport-conrad refusent les robots. Ne pas insister.
- Les articles scientifiques en PDF se lisent bien avec `pdftotext -layout`.
- Biome est réglé pour ne pas toucher au Markdown.
- L'article L111-7 du Code de la consommation, qui encadre les comparateurs, reste à lire sur Légifrance avant le suivi des prix.

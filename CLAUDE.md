# Compare Ton Ski

Comparateur libre et gratuit de skis et de fixations, financé uniquement par des dons. Il doit aider quelqu'un à choisir son matériel en comprenant pourquoi, grâce à des données vérifiables et à des explications sourcées.

## Commandes

- `npm run check` : format, lint, types et tests. C'est le seul critère « ça passe ».
- `npm run fix` : corrige le format et le lint.
- `npx vitest run tests/schema.test.ts` : un seul fichier de tests.

## Règles du projet

- Aucun chiffre sans origine. Une valeur est `manufacturer`, `measured` ou `estimated` (voir `src/schema.ts`). Une valeur introuvable reste absente.
- Comparer seulement ce que les données permettent (`docs/decisions.md`, 7). S'il manque une information, réduire la comparaison et le dire, ne pas supposer.
- Une estimation affiche toujours son incertitude, dans les données comme à l'écran.
- Les marques ne publient pas les mêmes grandeurs : l'une pèse le ski nu, l'autre le ski avec sa fixation. Ne jamais comparer deux valeurs dont la base diffère ou n'est pas précisée.
- Aucun lien affilié, placement payé, matériel offert ou classement sponsorisé.
- Le site ne calcule pas de réglage de déclenchement (DIN/ISO) : c'est un réglage de sécurité, fait par un professionnel.
- Respecter `robots.txt`, les limites de débit et les refus (403, 429) des sites. Ne pas copier les textes ni les photos des marques, seulement les caractéristiques.

## Façon de travailler

- État du projet : `docs/progress.md`. Travail à faire : `docs/features.json`. Raisons des choix : `docs/decisions.md`. Le skill `next-step` enchaîne tout ça.
- Une fonctionnalité à la fois, sur une branche, avec une pull request vers `main`. Fusion seulement si la CI est verte.
- Tout changement dans `src/physics/` passe par l'agent `physics-reviewer`, et toute nouvelle fiche dans `data/` par l'agent `data-verifier`. Celui qui a écrit ne valide pas son propre travail.
- Une page ou une interaction est vérifiée dans un vrai navigateur, pas seulement par des tests.
- Code et identifiants en anglais, documentation et interface en français.

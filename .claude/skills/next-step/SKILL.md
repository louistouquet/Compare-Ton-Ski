---

name: next-step
description: Reprend le projet là où il en est et réalise la prochaine fonctionnalité de bout en bout. À utiliser pour « continue », « la suite », ou au début d'une session de travail sans tâche précise.
---

1. Lire `docs/progress.md`, `docs/features.json` et `git log --oneline -10`. Lancer `npm run check` : si la base est cassée, la réparer d'abord.
2. Prendre la première fonctionnalité de `docs/features.json` dont `done` est faux et dont les prérequis (`needs`) sont faits. Si une réponse de `docs/questions.md` la bloque, prendre l'hypothèse par défaut écrite à côté, sauf si le choix est coûteux à défaire : dans ce cas, poser la question.
3. Avant de coder, écrire ce que « fini » veut dire et comment ce sera vérifié. Pour une recherche, chaque affirmation cite une source réellement lue.
4. Réaliser sur une branche, puis faire relire par l'agent prévu dans `CLAUDE.md`.
5. Vérifier comme un utilisateur. Passer `done` à vrai seulement avec cette preuve ; ne pas réécrire les autres entrées.
6. Mettre à jour `docs/progress.md` : ce qui a changé, ce qui n'a pas marché et pourquoi, la prochaine étape. Remplacer le périmé au lieu d'empiler.
7. Ouvrir la pull request.

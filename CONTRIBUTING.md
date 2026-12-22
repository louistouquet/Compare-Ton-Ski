# Contribuer

**Signaler une erreur dans une fiche** : ouvrir une issue avec l'adresse de la page officielle et ce qu'elle affiche.

**Ajouter un ski ou une fixation** : créer un fichier dans `data/skis` ou `data/bindings` sur le modèle d'une fiche existante, puis lancer `npm run check`. Chaque valeur vient du site officiel de la marque, avec l'adresse exacte et la date de lecture. Si la page ne précise pas quelque chose, l'écrire (`unspecified`) au lieu de le déduire.

**Modifier le code** : une branche, une pull request vers `main`, et `npm run check` qui passe.

**Lien avec une marque ou un magasin** : les contributions sont bienvenues, mais dites-le dans la pull request.

Avec Claude Code, les consignes sont dans `CLAUDE.md`. Les skills `add-gear` et `next-step` guident les deux tâches les plus courantes.

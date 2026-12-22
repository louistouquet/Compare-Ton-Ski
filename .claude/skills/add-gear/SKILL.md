---

name: add-gear
description: Ajoute ou met à jour un ski ou une fixation dans data/ à partir de sa page officielle. À utiliser quand on demande d'ajouter un modèle, une marque ou une saison.
argument-hint: "[marque et modèle, ou adresse officielle]"
---

Matériel demandé : $ARGUMENTS

1. Trouver la page du modèle sur le site officiel de la marque. Vérifier `robots.txt`. En cas de refus (403, 429), s'arrêter pour cette marque et le signaler.
2. Ouvrir la page dans un navigateur et déplier les onglets techniques. Relever les caractéristiques avec leur libellé exact.
3. Écrire `data/skis/<id>.json` ou `data/bindings/<id>.json` sur le modèle d'une fiche existante. Le format est `src/schema.ts`.
4. Si la marque publie une grandeur utile que le format ne sait pas représenter, étendre `src/schema.ts` et ses tests plutôt que de la glisser dans une note.
5. Lancer `npm run check`, puis l'agent `data-verifier` sur les fiches touchées. Corriger ses écarts.
6. Résumer : modèles ajoutés, champs que la marque ne publie pas, valeurs à base non précisée.

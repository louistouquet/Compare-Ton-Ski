---

paths:

- "data/**"
- "src/schema.ts"

---

- Lire la valeur sur la page officielle elle-même, pas dans un résultat de recherche ni chez un revendeur. Les onglets « Tech » ou « Caractéristiques » sont souvent absents du texte brut : ouvrir la page dans un navigateur.
- `source` est l'adresse exacte de la page lue, `retrievedOn` la date de lecture.
- Une caractéristique donnée sans taille va dans `specs` du modèle, pas dans `sizes`.
- Si la page ne précise pas la base (par ski, par paire, avec fixation), écrire `unspecified` et citer l'affichage dans `note`. Ne pas déduire.
- Le nom du fichier est l'`id`. L'année modèle « 2027 » d'une marque correspond à la saison `2026-27`.

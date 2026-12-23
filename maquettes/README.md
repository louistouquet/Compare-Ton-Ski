# Maquettes

Trois directions pour la page qui compare deux skis. Ce ne sont pas des pages finales : la personne qui guide le projet en choisit une, puis on la construit pour de vrai.

- `mur.html` : les deux skis debout, tout se voit d'un coup d'œil.
- `descente.html` : on descend le long des skis, chaque valeur est expliquée à sa place.
- `etabli.html` : les 24 skis en rang, les largeurs grandeur nature, chaque taille en graphique.

Pour les voir : `python -m http.server 4173 --directory maquettes`, puis <http://localhost:4173>. `node maquettes/build-data.mjs` refait `data.js` à partir des fiches de `data/skis/`.

## Photos

Les photos ne sont pas dans le dépôt, qui est public. Elles vont dans `maquettes/images/`, sur la machine seulement.

| Fichier attendu                    | Original dans la médiathèque Fischer |
| ---------------------------------- | ------------------------------------ |
| `fischer-ranger-96-dessus.webp`    | `a16224v_ranger_96_01.png`           |
| `fischer-ranger-96-semelle.webp`   | `a16224v_ranger_96_02.png`           |
| `fischer-ranger-102-dessus.webp`   | `a17724v_ranger_102_01.png`          |
| `fischer-ranger-102-semelle.webp`  | `a17724v_ranger_102_02.png`          |

Source : <https://mediadb.fischersports.com>, conditions lues le 23 décembre 2026 et détaillées dans `docs/ski-images.md`. Crédit obligatoire : © Fischer Sports GmbH. Les fichiers utilisés ici sont des copies réduites en WebP. Pour le site public, partir des originaux et vérifier auprès de Fischer que réduire et convertir l'image est permis.

La longueur est imprimée sur chaque ski photographié : 173 cm pour le Ranger 96, 183 cm pour le Ranger 102. Le ski mesure 1588 et 1688 pixels sur les photos, donc 9,18 et 9,22 pixels par centimètre : c'est ce qui permet de les montrer à la même échelle.

## Skis sans photo

Le schéma montre la longueur et les trois largeurs publiées, à l'échelle. La vraie forme du ski et la position exacte des largeurs ne sont pas publiées : le schéma ne les invente pas et le dit.

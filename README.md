# Compare Ton Ski

Choisir ses skis et ses fixations en comprenant pourquoi, sans publicité ni influence des marques.

Le projet réunit les caractéristiques officielles des skis et des fixations, avec la source de chaque chiffre. Il construira dessus un modèle physique pour montrer comment un ski réagit selon la neige, la pratique, la fixation et sa position de montage.

**État : fondations.** Le format de données est en place avec trois premières fiches. Le modèle physique et le site n'existent pas encore. La suite est dans [docs/features.json](docs/features.json).

## Engagements

- Gratuit et libre, financé uniquement par des dons.
- Aucun lien affilié, placement payé, matériel offert ou classement sponsorisé.
- Chaque chiffre indique son origine : publié par la marque, mesuré ou estimé. Une estimation affiche son incertitude.
- Quand une marque ne publie pas une information, on le dit au lieu de l'inventer.

## Pourquoi la source compte

| Fiche officielle, lue le 22 décembre 2026                                          | Poids affiché | Ce que la page précise            |
| ---------------------------------------------------------------------------------- | ------------- | --------------------------------- |
| [Black Crows Camox](https://www.black-crows.com/fr/products/102365)                | 2050 g        | ni la taille, ni si c'est par ski |
| [Völkl Peregrine 76, 176 cm](https://volkl.com/fr-fr/p/peregrine-76-skis-v2611022) | 3240 g        | par ski, **fixation comprise**    |

Mis côte à côte sans précaution, ces deux nombres trompent l'acheteur.

## Développement

Il faut Node.js 22.12 ou plus récent.

```sh
npm install
npm run check
```

Pour contribuer, voir [CONTRIBUTING.md](CONTRIBUTING.md). Code sous licence [Apache 2.0](LICENSE).

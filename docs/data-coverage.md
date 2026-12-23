# Ce qui est vraiment comparable

Bilan du 23 décembre 2026 : 24 skis de 11 marques, lus sur les sites officiels. Les fiches ont été relues page par page par un contrôle indépendant (agent `data-verifier`), sauf trois des quatre fiches pilotes, contrôlées plus tôt.

**Réponse courte** : la longueur se compare toujours, les largeurs et le rayon souvent, le poids presque jamais.

| Grandeur               | Skis avec une valeur utilisable | Paires de skis comparables (sur 276) | Ce qui bloque                                                                                                                                         |
| ---------------------- | ------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Longueur               | 24 sur 24                       | 276                                  | Rien                                                                                                                                                  |
| Spatule, patin, talon  | 18 sur 24                       | 153                                  | K2, Line et Stöckli donnent une seule cote pour le modèle, sans dire pour quelle taille                                                               |
| Rayon                  | 16 sur 24                       | 120                                  | Völkl donne un rayon par zone, Line un rayon moyen, Stöckli un rayon précédé de « > ». K2 ne le donne que pour une taille                              |
| Poids                  | 3 sur 24                        | **1**                                | La marque ne dit pas si elle pèse un ski ou la paire, ou si la fixation compte                                                                        |

Une paire compte dès qu'au moins une taille de chaque ski est comparable. Les 24 skis publient bien un patin et un poids : ce qui manque est souvent la précision, pas le nombre.

## Le poids, marque par marque

| Marque             | Ce que la page affiche                                       | Un ski ou la paire ? | Fixation ? |
| ------------------ | ------------------------------------------------------------ | -------------------- | ---------- |
| Fischer            | « Weight per piece », option « Without Binding » choisie     | un ski               | sans       |
| Völkl Peregrine 76 | Poids par ski avec fixation                                  | un ski               | avec       |
| Völkl, autres      | « Weight Without Binding (g) »                               | non précisé          | sans       |
| K2                 | « Poids du ski nu », pour une seule taille                   | non précisé          | sans       |
| Nordica, Blizzard  | « Weight per pair »                                          | la paire             | non précisé |
| Elan               | « Ski Weight », ± 50 g                                       | non précisé          | non précisé |
| Rossignol, Dynastar | « Poids du ski (kg/paire) », avec des valeurs de 1,5 à 2 kg | contradictoire       | non précisé |
| Black Crows, Line, Stöckli | Un poids sans autre précision                        | non précisé          | non précisé |

La seule paire comparable est Fischer Ranger 96 et Ranger 102.

## Débloquer le poids

Trois pistes, à décider par la personne qui guide le projet. Aucune n'est appliquée.

1. **Demander aux marques** (recommandé). Deux questions suffisent : un ski ou la paire, avec ou sans fixation ? Elles sont dans le même message que la demande d'image (`docs/ski-images.md`). Seule piste qui n'ajoute aucune supposition.
2. **Accepter une déduction quand une seule lecture est physiquement possible.** Un ski de 180 cm annoncé à 1570 g ne peut pas être une paire. Cela réglerait « un ski ou la paire » pour la plupart des marques, mais pas la question de la fixation. C'est un raisonnement de notre part : l'écran devrait le dire.
3. **Comparer dans une même marque quand le libellé est identique**, par exemple deux Nordica pesés « par paire ». Utile, mais ne sert pas à comparer deux marques, et la base reste en partie inconnue.

## Skis lus

Black Crows Camox et Captis ; Blizzard Rustler 9 et Rustler 10 ; Dynastar M-Free 100 et M-Pro 94 Ti ; Elan Playmaker 101 et Ripstick 96 ; Fischer Ranger 96 et Ranger 102 ; K2 Mindbender 90 et Mindbender 101 ; Line Optic 96 et Chronic 101 ; Nordica Enforcer 94 et Unleashed 98 ; Rossignol Super Arcade 84 et Forza 60 Ti ; Stöckli Stormrider 95 et Stormrider 102 ; Völkl Blaze 94, M7 Mantra, Mantra 102 et Peregrine 76.

## Marques non lues

- **Refus à la lecture automatique (429)** : Down, 4FRNT, Moment, ON3P, DPS, Movement, J Skis, Kästle, Candide. J'ai interrogé ces neuf boutiques en même temps, ce qui a sans doute provoqué le refus. Elles pourront être relues une par une, plus tard et lentement.
- **Déjà connues comme fermées** : Salomon (403) ; Faction, ZAG, Atomic et Armada (429). Head refuse aussi (429).
- **Scott** : la page répond par un contrôle anti-robot. Non contourné.

## Erreurs trouvées en route

- Camox : la fiche donnait 2050 g pour tout le modèle. C'est le poids de la seule taille 188,3 cm ; chaque taille a maintenant le sien.
- Stormrider 95 : talon saisi à 123 mm, la page affiche 120 mm. Trouvé par le contrôle indépendant.
- Stöckli : le « > » devant les rayons avait été oublié. Le champ `sidecutRadiusKind` le garde, et ces rayons ne sont pas comparés.

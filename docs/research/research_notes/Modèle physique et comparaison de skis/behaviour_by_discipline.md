# Quelles propriétés physiques du ski gouvernent son comportement, par discipline et par situation

Notes de recherche, 22 décembre 2026.

**Mode de lecture des sources.** Audet et al. (PDF, annexe et figures 7, 8 et 11) et le résumé de Bortolan et al. ont été lus dans le texte. Les autres pages ont été ouvertes par un outil qui les résume : chiffres à recontrôler dans l'original avant de les coder dans `src/physics/`. Blister, SnowRock, Salomon, REI, Snowleader (403) et PubMed Central (contrôle anti-robot) n'ont pas été lus ; les définitions de Blister viennent de l'annexe publique d'Audet et al., qui les reproduit.

**Niveaux de preuve**

| Code | Sens                                                                                       |
| ---- | ------------------------------------------------------------------------------------------ |
| MES  | mesuré, sur neige ou en laboratoire                                                        |
| MOD  | calculé par un modèle physique, sans validation sur neige sauf mention                     |
| STAT | corrélation entre propriétés mesurées et classements de testeurs ; pas une preuve de cause |
| TEST | consensus de testeurs, vendeurs ou fabricants, sans mesure                                 |
| INF  | déduction faite dans ces notes, à valider                                                  |

## 1. Taxonomie pratique des disciplines et des situations

### Takeaway

Séparer deux axes : la discipline (intention, matériel type) et la situation (neige + relief + action). Le simulateur calcule des situations ; la discipline n'est qu'une pondération de situations.

### Cited Findings

- Blister classe les skis en 12 catégories mêlant usage et ressenti : 50/50, randonnée, femme étroit / large, frontside, all-mountain (plus stable, plus tolérant, chargeur, freestyle), park, poudre directionnel, poudre joueur — [Audet et al. 2025, annexe 1](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx)
- Les auteurs jugent ces catégories mal définies (ressenti ou attribut vague), donc difficiles à reproduire — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- La norme de test sur neige ISO 8783:2015 a peu changé depuis 1985, se limite à la neige dure et à six critères vagues — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Vocabulaire de neige utile : « chop » = poudreuse tracée encore molle ; « crud » = neige tracée tassée ou regelée en paquets durs ; « mank » = version lourde et humide ; « punchy » = proche de la croûte cassante mais moins consolidée ; « variable » = mélange de dur et de mou — [Annexe 1, d'après Blister](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx)
- Neige fraîche : environ 30 à 300 kg/m³ ; optimum de glisse en poudreuse vers 8 % de teneur en eau (environ 80 kg/m³), car à 5 % le ski traverse la neige au lieu de flotter — [UBC, cours ATSC 113](https://www.eoas.ubc.ca/courses/atsc113/snow/met_concepts/07-met_concepts/07b-newly-fallen-snow-density/) (cours universitaire, qualitatif)
- Critères du magazine SKI : tenue sur neige dure, carving, polyvalence, crud, stabilité à vitesse, vivacité, joueur, flottaison, tolérance, réactivité — [SKI Magazine](https://www.skimag.com/gear/ski-reviews/ski-test-scoring-criteria-explained?scope=anon)

### Inferences

Proposition de découpage (INF). Pondération : ●●● dominant, ●● fréquent, ● occasionnel.

| Situation             | Piste | Race | All-mtn | Freeride | Poudre | Park | Freestyle BC | Rando | Bosses | Débutant |
| --------------------- | ----- | ---- | ------- | -------- | ------ | ---- | ------------ | ----- | ------ | -------- |
| Neige dure / glace    | ●●    | ●●●  | ●●      | ●        |        | ●●   |              | ●●    | ●      | ●        |
| Piste souple          | ●●●   | ●    | ●●●     | ●●       | ●      | ●●   | ●            | ●     | ●      | ●●●      |
| Chop / crud           |       |      | ●●      | ●●●      | ●●     |      | ●●           | ●●    |        |          |
| Poudreuse profonde    |       |      | ●       | ●●●      | ●●●    |      | ●●●          | ●●    |        |          |
| Croûte à vent         |       |      | ●       | ●●       | ●      |      | ●            | ●●●   |        |          |
| Neige de printemps    | ●     |      | ●●      | ●●       |        | ●●   | ●            | ●●●   | ●      | ●        |
| Bosses                |       |      | ●●      | ●        |        |      |              |       | ●●●    |          |
| Sauts et réceptions   |       |      | ●       | ●●       | ●●     | ●●●  | ●●●          |       | ●      |          |
| Switch                |       |      |         | ●        | ●      | ●●●  | ●●●          |       |        |          |
| Traversées            | ●     |      | ●●      | ●●       | ●      |      | ●            | ●●●   |        | ●        |
| Couloir raide étroit  |       |      | ●       | ●●●      |        |      | ●            | ●●●   |        |          |
| Conversions en montée |       |      |         | ●        |        |      | ●            | ●●●   |        |          |

### Gaps

- Aucun référentiel commun aux marques, aux testeurs et aux fédérations n'a été trouvé. Aucun manuel de fédération ou de moniteurs n'a été ouvert.

## 2. Carte situation → grandeurs qui gouvernent → sens de l'effet → preuve

### Takeaway

Le calcul est solide pour la conduite sur neige dure ou souple, la répartition de pression et la montée. Il est indicatif pour la flottaison et le crud. Il ne peut presque rien affirmer sur la croûte, les réceptions, les conversions et le plaisir.

### Cited Findings

**Neige dure, glace, piste souple**

- MOD : rayon coupé R = R_sc·cos(angle du ski) ; l'équation du carving idéal ne contient pas la masse du skieur — [Komissarov, arXiv 1812.02539](https://ar5iv.labs.arxiv.org/html/1812.02539)
- MOD : vitesse limite de carving pur V = √(g·R_sc·cos α) ; carving pur impossible au-delà d'environ 17° de pente (SL), 19° (GS, 30 m), 21° (DH, 50 m) pour un frottement de 0,04 — [même source](https://ar5iv.labs.arxiv.org/html/1812.02539)
- MOD : l'inclinaison maximale avant rupture de la neige croît avec la longueur de ski et la résistance au cisaillement de la neige, et baisse avec la masse et la dureté — [même source](https://ar5iv.labs.arxiv.org/html/1812.02539)
- MOD : sur 179 skis mesurés, un indice de stabilité directionnelle (étalement de la pression le long du ski) va de 0,1 (certains skis rockés) à 98 N·m². Il augmente avec la charge et l'angle de prise de carre, diminue quand la neige durcit ou quand le skieur est en avant ou en arrière — [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- MOD : prédicteur sans simulation, F0·L_SC² = (48·EI moyen / L_SC)·(cambre + flèche de ligne de cotes) ; R² = 0,891, mais contre la simulation elle-même, pas contre la neige ni des skieurs — [même source](https://www.mdpi.com/2504-3900/2/6/315)
- MOD : bloquer la torsion ne change cet indice que de 2,1 % en moyenne (5 skis) — [même source](https://www.mdpi.com/2504-3900/2/6/315). **En tension** avec les skieurs experts, particulièrement sensibles à la torsion sur des skis de slalom — [Fischer et al. 2007, notice](https://sponet.de/sponet/Record/4013373?lng=en). Les deux ne mesurent pas la même chose (étalement de pression contre accroche ressentie).
- STAT : « Best on Ice » est l'un des critères dont le modèle retient des rigidités EI ou GJ — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- MES : une masse antivibratoire de 53 g en spatule divise environ par deux la durée d'amortissement du premier mode de flexion (vers 11 à 12 Hz), mais six skieurs ne perçoivent pas de différence significative — [étude sur ski de slalom, MDPI 2018](https://mdpi.com/2504-3900/2/6/305)

**Poudreuse, crud, croûte**

- MOD : portance = air piégé + neige compactée. À 20 m/s sur neige fine tassée par le vent, l'air compterait pour environ 40 % en ski ; en poudreuse fraîche, très perméable, sa part chute nettement — [Wu et al. 2006, notice](https://sponet.de/sponet/Record/4011374?lng=en)
- STAT : en crud (all-mountain tolérants, 20 skis), quatre attributs suffisent : masse, cambre, rayon, patin, tous dans le sens « plus = plus stable » ; R² ajusté 0,83 — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- STAT : modèles à 3 attributs pour la croûte (R² 0,88), la neige lourde (0,81) et le raide dur (0,86) en randonnée ; le corps de l'article ne dit pas lesquels — [Audet et al. 2025, tableau 1](https://d-nb.info/1378200616/34)
- TEST : rocker de spatule = portance et entrée en virage facilitées, mais vibration et moins bon suivi sur piste ; rocker de talon = pivot et sortie de virage faciles, mais moins d'appui, de tenue en grande courbe et d'accroche — [Wagner Skis](https://www.wagnerskis.com/journal/ski-camber-vs-rocker-skiers-guide/) (fabricant)

**Relief et montée**

- TEST : dans les bosses, le cambre aide à garder le contact sur la face aval ; en traversée, le cambre aide et le cambre inversé pénalise — [Wagner Skis](https://www.wagnerskis.com/journal/ski-camber-vs-rocker-skiers-guide/)
- MES : 0,2 kg de plus par chaussure augmente la dépense énergétique d'environ 2 % (13 skieurs, tapis à 25 %, 80 % de la vitesse maximale aérobie) — [Bortolan et al. 2024](https://link.springer.com/content/pdf/10.1007/s11332-024-01191-y.pdf)
- MES : équipement complet de 6,1 / 7,9 / 10,4 kg → 13,8 / 14,7 / 16,3 J/kg/m (8 sujets) ; la fixation différait sur le plus lourd, donc l'effet de masse n'est pas isolé — [IJREP](https://ijrep.org/?p=2418)
- MES : l'impact de réception augmente avec la hauteur de chute équivalente, corrélation seulement modérée, probablement brouillée par la technique ; un seul skieur — [TU Delft](https://repository.tudelft.nl/record/uuid:98476791-40be-4ee5-ab3a-3f1a9d5e63cb)

### Inferences

**Carte pour le simulateur.** Sens : ↑ aide, ↓ gêne. Le code est la preuve la plus forte disponible pour la ligne ; tout élément sans source ci-dessus est INF.

| Situation            | Grandeurs dominantes et sens                                                                                   | Preuve                                   | Calculer                                                | Ne pas affirmer                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Neige dure           | Longueur de carre en contact ↑, cambre ↑, EI adapté au poids ↑, patin étroit ↑ (levier sur la carre), rocker ↓ | MOD + TEST                               | pression le long de la carre, rayon, angle requis       | « tient sur la glace » : l'affûtage domine peut-être et n'est pas dans les données |
| Glace                | idem, plus GJ en spatule et talon ↑                                                                            | MOD contradictoire, perception experte   | torsion sous charge                                     | un gain chiffré d'accroche dû à GJ                                                 |
| Piste souple         | R_sc (rayon), EI, patin (vitesse de carre à carre)                                                             | MOD                                      | rayon selon angle et vitesse, vitesse limite            | le plaisir                                                                         |
| Chop / crud          | Masse ↑↑, puis cambre, R_sc, patin ↑ ; taper et rocker : effet mixte                                           | STAT                                     | indice de crud avec incertitude                         | une vitesse « sûre »                                                               |
| Poudreuse            | Surface / poids ↑, rocker de spatule ↑, recul du montage ↑ spatule, EI avant modéré                            | MOD partiel + TEST                       | enfoncement relatif entre deux skis, assiette           | une profondeur en cm présentée comme réelle                                        |
| Croûte à vent        | Masse ↑, surface ↑ (rester dessus), taper ↑ (moins d'accrochage), grand R_sc ↑                                 | STAT sans détail + INF                   | seuil de rupture en scénario pédagogique                | « passe la croûte »                                                                |
| Printemps            | Surface ↑, masse ↑ ; frottement humide dominé par semelle et fart                                              | STAT sans détail                         | surface, masse                                          | la glisse                                                                          |
| Bosses               | EI modéré, longueur ↓, inertie de pivot ↓, cambre modéré                                                       | STAT peu fiable + TEST                   | inertie, flèche en creux de bosse                       | un classement fin                                                                  |
| Sauts, réceptions    | EI du talon ↑, longueur arrière ↑, rocker de talon ↓, masse                                                    | INF + TEST                               | moment de rappel vers l'avant quand le skieur est assis | force d'impact liée au ski, sécurité                                               |
| Air, rotations       | Inertie de pivot ↓, montage centré ↑                                                                           | STAT (1 attribut, R² 0,82)               | inertie autour du pied                                  |                                                                                    |
| Switch               | Rocker et hauteur de talon ↑, montage centré ↑, symétrie ↑                                                     | TEST                                     | indice de symétrie                                      |                                                                                    |
| Traversée            | Longueur de carre ↑, cambre ↑, patin étroit ↑ sur dur                                                          | TEST + MOD                               | moment sur la cheville = charge × demi-patin            |                                                                                    |
| Couloir raide étroit | Longueur ↓, inertie ↓, accroche sous le pied ↑, talon qui se libère ↑                                          | STAT (R² 0,86, attributs inconnus) + INF | inertie, accroche statique                              | toute promesse de sécurité                                                         |
| Montée               | Masse ↓                                                                                                        | MES                                      | surcoût énergétique                                     | gain exact pour une personne                                                       |
| Conversions          | Longueur ↓, masse et inertie ↓, équilibre au pivot de fixation                                                 | INF                                      | moment autour de l'insert avant                         |                                                                                    |

- Vitesse limite de carving pur, formule de Komissarov, pente 15° : environ 40 km/h pour R_sc = 13 m, 46 pour 17 m, 51 pour 21 m (INF, calcul de ces notes). Bon support pédagogique ; un skieur réel dépasse ces vitesses en dérapant partiellement.
- Contradiction à garder visible : le modèle dit que la neige molle stabilise en virage régulier ; cela ne dit rien du crud, qui est un problème dynamique de chocs.

### Gaps

- Attributs retenus par critère, hors crud : non publiés dans l'article ni dans l'annexe. À demander aux auteurs (données « sur demande raisonnable »).
- Aucune étude mesurée trouvée sur rocker contre cambre, taper, conversions, switch ou rigidité de talon en réception.
- Simulations d'Innsbruck (Heinrich, Mössner, Nachbauer) sur rigidité et rayon de virage : repérées, non ouvertes.

## 3. Études reliant propriétés mesurées et ressenti : ampleur et limites

### Takeaway

Audet et al. 2025 est la meilleure base disponible : elle autorise une échelle de 3 à 5 niveaux, pas une note sur 100. La masse y est de loin le facteur le plus fréquent.

### Cited Findings

- 192 skis, 10 catégories, 29 modèles convergés sur 30, 42 attributs candidats, 2,7 attributs retenus en moyenne ; R² ajusté moyen 0,74 (0,28 à 0,95) — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Erreur moyenne de rang : 9,8 % à l'entraînement, 14,9 % sur les skis nouveaux de la saison suivante ; variation des testeurs eux-mêmes d'une année à l'autre : 4,8 % — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Les auteurs concluent à une prédiction crédible sur une échelle de 3 à 5 niveaux — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Fréquence de sélection : masse 13 modèles sur 29 ; rayon 5 ; longueur de rocker avant 5 ; patin 4 ; rayon de cambre, longueur avant, L_SC, surface arrière, recul, position du rayon 3 chacun — [figure 11](https://media.springernature.com/lw1200/springer-static/image/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_Fig11_HTML.png)
- EI ou GJ interviennent dans 9 critères, dont maniabilité, surf/loose, glace, poudre (all-mountain stables), joueur (park et 50/50), bosses et arbres (femme) — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- La masse explique à elle seule plus de 68 % de la variance du classement « suspension / amortissement », sans mesure d'amortissement — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Masse et rigidité de spatule sont liées (R² = 0,71) ; remplacer l'une par l'autre fait tomber le modèle crud de 0,83 à 0,61 — [Audet et al. 2025](https://d-nb.info/1378200616/34)

Résultats par critère utiles au freeride ([tableau 1](https://d-nb.info/1378200616/34)) :

| Catégorie                        | Critère              | Attributs        | R² ajusté | Erreur entraînement | Erreur test    |
| -------------------------------- | -------------------- | ---------------- | --------- | ------------------- | -------------- |
| All-mtn tolérant                 | Neige profonde       | 5                | 0,88      | 6,1 %               | 13,9 %         |
| All-mtn tolérant                 | Stable en crud       | 4                | 0,83      | 8,2 %               | 17,5 %         |
| All-mtn tolérant                 | Maniable             | 3                | 0,47      | 13,3 %              | 13,3 %         |
| All-mtn stable                   | Suspension           | 4                | 0,75      | 9,2 %               | 14,5 %         |
| All-mtn stable                   | Poudre               | 4                | 0,86      | 9,1 %               | 3,3 %          |
| All-mtn stable                   | Glace                | 3                | 0,61      | 14,3 %              | 19,6 %         |
| All-mtn freestyle                | Stable en crud       | 1                | 0,74      | 8,6 %               | 9,2 %          |
| All-mtn freestyle                | Surf / loose         | 3                | 0,75      | 9,1 %               | 23,7 %         |
| Poudre joueur                    | Léger en l'air       | 1                | 0,82      | 10,0 %              | 5,7 % (2 skis) |
| Poudre joueur                    | Stable en chop       | 2                | 0,71      | 12,1 %              | 1,0 % (2 skis) |
| Poudre joueur                    | Surf / loose         | n'a pas convergé |           |                     |                |
| Poudre directionnel (3 critères) | trop peu de skis     |                  |           |                     |                |
| Chargeurs (3 critères)           | trop peu de skis     |                  |           |                     |                |
| Park                             | Stable sur les sauts | 1                | 0,28      | 20,2 %              | 10,9 %         |

- Skis de slalom : 4 paires, notation sur 9 points et 10 aspects ; les experts jugent plus près des mesures que les skieurs avancés, surtout pour la torsion — [Fischer et al. 2007, notice](https://sponet.de/sponet/Record/4013373?lng=en)

### Inferences

- **Repère manquant dans l'article** : répondre « milieu de classement » pour chaque ski donne 25 % d'erreur, un tirage au sort 33 %. L'erreur de 14,9 % est donc un vrai gain, mais modeste. Trois critères (femme : piste 26,0 %, bosses 28,3 %, variable 29,3 %) ne font pas mieux que ce repère, sur 4 à 6 skis seulement.
- Pentes lues sur la [figure 8](https://media.springernature.com/lw1200/springer-static/image/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_Fig8_HTML.png), stabilité en crud, all-mountain tolérants, lecture graphique approximative : +100 g ≈ 11 points de rang ; +1 mm de cambre ≈ 3 ; +1 m de rayon ≈ 3 ; +1 mm de patin ≈ 1,4. Valable seulement dans cette catégorie (environ 1 720 à 2 330 g, 93 à 109 mm).
- Limites à afficher : un testeur principal par catégorie, tailles choisies par lui, poids du skieur absent du modèle, relations linéaires, corrélations entre attributs, un auteur cofondateur de Sooth Ski (déclaré).
- Les trois cas les plus « freeride pur » (poudre directionnel, chargeurs, surf/loose en poudre) sont justement ceux sans modèle. À dire franchement à l'utilisateur freeride.
- Incohérence de l'article : la discussion attribue une fois le modèle crud à la catégorie « More Playful » ; figures et résultats disent « More Forgiving ».

### Gaps

- Texte intégral de Fischer 2007 non lu (accès refusé à l'archive EPFL) : pas de coefficients. Fauve et al. 2006 (5 testeurs) repéré, non ouvert.
- Aucune réplication indépendante d'Audet et al. trouvée.

## 4. Freeride en détail

### Takeaway

Cinq qualités à calculer séparément, car elles s'opposent : portance, stabilité en neige tracée, pivot, appui en réception, vivacité en l'air. « Charger » contre « joueur » est un compromis entre elles, pas une grandeur.

### Cited Findings

**Portance**

- TEST : ce qui compte n'est pas de rester en surface mais de garder un ski manœuvrable ; un montage reculé aide la spatule à monter et le talon à descendre, un montage centré demande une position plus centrée — [Annexe 1, d'après Blister](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx)
- Densité : trop légère, la neige porte moins (voir UBC, section 1) ; la portance y vient surtout de la neige compactée, peu de l'air (voir Wu, section 2)

**Stabilité en crud**

- STAT : la masse pèse 2 à 3 fois plus que cambre, rayon ou patin ; 150 g de plus équivalent à 7 mm de cambre dans ce modèle. Explications proposées par les auteurs : le ski lourd traverse les paquets, un grand rayon accroche moins, le cambre charge les extrémités, le patin porte — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- L'amortissement propre du ski est généralement faible et dépend de la neige et des appuis — [Audet et al. 2025](https://d-nb.info/1378200616/34)

**Pivot / loose**

- TEST : plus de taper, rocker plus profond, moins de cambre ou cambre inversé, flex et torsion plus souples → plus loose, au prix de la précision et de l'accroche sur dur ; l'affûtage compte aussi — [Annexe 1, d'après Blister](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx)
- TEST : le taper réduit la longueur de carre effective et aide à pivoter et étaler le virage — [Powder7](https://www.powder7.com/ski-terms-glossary/guide) (vendeur)
- STAT : c'est la qualité la moins bien prédite (R² 0,47 ; 23,7 % d'erreur ; ou absence de convergence) — [Audet et al. 2025](https://d-nb.info/1378200616/34)

**Chargeur ou joueur**

- TEST : les all-mountain « plus stables » sont plus rigides, plus amortis, moins tolérants au poids sur l'arrière ; les skis de poudre « joueurs » se skient droit et centré pour surfer, glisser et tourner ; les « directionnels » ont un montage traditionnel (vers 9 cm derrière le centre) — [Annexe 1, d'après Blister](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx)
- Exemple mesuré : Backland 95 et 100, 180 cm, 5 mm d'écart de patin seulement. Le 95 est plus rigide en flexion et torsion, le 100 plus léger malgré plus de surface — [WildSnow, données SoothSki](https://wildsnow.com/32387/crunching-backcountry-ski-data-with-soothski/)

### Inferences

- **Portance** : comparer deux skis par pression statique p = poids / surface, puis ajouter la répartition avant/arrière autour du pied et la courbure sous charge. Donner un écart relatif, jamais une profondeur garantie. La vitesse et la densité changent l'enfoncement : les présenter en curseurs.
- **Crud** : deux mécanismes distincts. (a) Inertie : un choc latéral J au bout de spatule fait pivoter le ski d'autant moins que son inertie de pivot est grande. (b) Ligne de cotes et largeur de spatule : plus la spatule offre de carre et de surface, plus elle reçoit de force parasite. Un ski lourd et peu échancré gagne sur les deux.
- **Le taper joue dans les deux sens** : il réduit l'accrochage de la spatule mais aussi la longueur de carre et l'inertie. Le modèle doit laisser les deux effets s'opposer, sans règle fixe.
- **Réception** : skieur en arrière, le talon travaille en porte-à-faux. Moment de rappel ∝ longueur arrière en appui ; flèche ∝ L³/EI arrière. Rocker de talon et montage reculé raccourcissent cet appui. Aucun test ne le confirme.
- **Axes d'affichage** : garder cinq résultats séparés. Un axe unique « chargeur ↔ joueur » cacherait par exemple un ski lourd, souple et rocké (stable et loose à la fois).

### Gaps

- Pas de modèle validé d'enfoncement d'un ski alpin selon surface, rocker et densité.
- Pas de mesure publiée trouvée sur taper, rigidité de talon ou position de montage en freeride.
- Inertie de pivot rarement publiée par les marques : à estimer, avec incertitude, depuis masse, longueur et largeurs.

## 5. Longueur, poids et taille du skieur ; skieurs légers en 160-168 cm

### Takeaway

Les conseils de taille reposent surtout sur la taille du corps, sans démonstration ; la physique dépend du poids. Un ski court n'est pas un ski long raccourci : il est aussi nettement plus souple, ce qui convient en partie à un skieur léger.

### Cited Findings

- Règle courante : entre le menton et le sommet du crâne ; débutant ou léger vers le menton, avancé ou lourd vers le haut. Grille : 163 cm / 54 kg → 150 (débutant), 160 (intermédiaire), 168 (expert) — [evo](https://www.evo.com/guides/how-to-choose-skis) (vendeur)
- Freeride : +5 à +20 cm au-dessus de sa taille, jusqu'à +20 pour un expert, justifié par stabilité et portance ; le poids n'est pas chiffré et le rocker ne change pas la taille conseillée — [Decathlon](https://www.decathlon.fr/c/htc/comment-bien-choisir-la-taille-de-ses-skis-freeride_744d20ed-0f61-490b-a165-27c4d7c24d99) (vendeur)
- Zero G 95, de 157 à 185 cm : EI moyen 159 → 275 N·m², GJ moyen 62 → 104 N·m² — [WildSnow, données SoothSki](https://wildsnow.com/32387/crunching-backcountry-ski-data-with-soothski/)
- 179 skis de 146 à 189 cm : EI moyen de 113 à 369 N·m², GJ de 48 à 350 N·m² — [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- La stabilité directionnelle simulée baisse quand la charge baisse (charges testées 196 à 589 N) — [même source](https://www.mdpi.com/2504-3900/2/6/315)
- Un gros biais de l'étude Audet : les skis sont classés dans la taille préférée du testeur, et le poids du skieur n'est pas une variable ; les auteurs souhaitent l'ajouter — [Audet et al. 2025](https://d-nb.info/1378200616/34)

### Inferences

Calculs de ces notes, poutre simple, exemple Zero G 95, 60 kg sur 157 cm contre 80 kg sur 185 cm :

- pression statique (à patin égal, surface ∝ longueur) : environ 12 % plus faible pour le skieur léger, donc plutôt plus de portance malgré le ski court ;
- courbure du ski sous charge (∝ m·L/EI) : environ 10 % plus grande, donc comparable ;
- flèche (∝ m·L³/EI) : environ 21 % plus faible.
- Conséquence : dans ce modèle de ski, la gamme de tailles est à peu près cohérente avec le poids. Ce qu'un skieur léger perd vraiment est absolu : longueur de carre, inertie face au crud, longueur d'appui avant et arrière.
- Sur le **même** ski et la même longueur, 60 kg au lieu de 80 kg = 25 % de pression et de flexion en moins : le ski flotte mieux mais paraît plus rigide.
- Un test publié en 180-185 cm par un testeur plus lourd ne se transpose pas tel quel en 160-168 cm. Le site doit utiliser les données de la taille exacte et le poids du skieur, et signaler un avis obtenu dans une autre taille.
- Un skieur de très bon niveau et léger va plus vite et charge plus en virage : proposer poids et vitesse, pas un simple « niveau ».

### Gaps

- **Aucune étude trouvée** sur des skieurs légers ou des longueurs de 160-168 cm en freeride. Tout ce qui précède pour eux est du calcul.
- Les marques n'appliquent pas toutes le même changement de rigidité selon la taille ; un seul modèle a été vérifié ici.
- Aucune étude trouvée validant les règles menton-front ou +X cm.

## 6. Genou, blessure et fatigue

### Takeaway

La largeur change la mécanique du genou sur neige dure. Aucun lien causal entre ski large et blessure n'est établi. Le site peut expliquer le levier mécanique ; il ne doit pas annoncer un risque pour un ski ou une personne.

### Cited Findings

- MES, simulateur, 14 skieurs, patins de 0 à 120 mm : la rotation externe du genou augmente avec la largeur ; le couple externe frontal ne change pas ; le biceps fémoral passe de 12 à 35 % de la contraction maximale (genou à 40°) et de 16 à 24 % (à 60°). Les auteurs demandent d'autres études pour le risque — [Frontiers in Sports and Active Living 2020](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2020.00007/full)
- MES, neige dure, 6 très bons skieurs, patins 65 / 88 / 110 mm (même longueur, même rayon) : moins de flexion, d'abduction et de rotation interne avec le ski large ; pas de différence de force au sol. Hypothèse d'usure articulaire explicitement non démontrée ; neige molle non testée — [JSSM 2015](https://jssm.org/volume14/iss3/XML/jssm-14-606.xml)
- MES, laboratoire, 15 hommes : équilibre moins bon et abduction plus grande en 120 mm qu'en 60 mm ; la fatigue augmente l'abduction, davantage en large ; mais la perte d'équilibre due à la fatigue est plus nette en étroit, contre l'hypothèse des auteurs — [Applied Sciences 2020](https://mdpi.com/2076-3417/10/21/7766)
- Ces deux derniers résultats se contredisent sur l'abduction (plus faible sur neige, plus forte en laboratoire avec le ski large).
- Cas-témoins, une station autrichienne, six saisons : longueur, largeur de spatule et hauteurs de fixation associées à la rupture du ligament croisé antérieur ; inexpérience (environ ×7) et prise de risque (environ ×4) pèsent autant ou plus que le matériel (hauteur arrière environ ×4) — [Blog BJSM sur Ruedl et al. 2022](https://blogs.bmj.com/bjsm/?p=10180)
- Chez 392 skieurs blessés, la géométrie du ski ne différencie pas le mécanisme de chute — [doi 10.1007/s00167-021-06852-w](https://link.springer.com/article/10.1007/s00167-021-06852-w)

### Inferences

- Levier calculable : sur neige dure, la charge passe par la carre, à un demi-patin du centre du ski (49 mm pour 98, 32,5 pour 65). En neige molle, l'appui se répartit et ce levier diminue.
- Formulation prudente possible : « sur neige dure, un ski plus large demande plus de travail pour rester sur la carre. Aucune étude ne montre qu'il blesse davantage. »
- Longueur et largeur de spatule du cas-témoins ne permettent pas de conseiller un freerideur : population de piste, association seulement.

### Gaps

- Aucune étude trouvée reliant rigidité du ski et blessure, ni largeur et fatigue sur une vraie journée.
- Article original de Ruedl 2022 et analyse par sexe de 2025 non lus (accès refusé) ; intervalles de confiance inconnus.

## 7. Vocabulaire des testeurs traduit en physique

### Takeaway

La plupart des mots désignent des mélanges de grandeurs. Seuls « léger en l'air », « stable en crud » et, en partie, « amorti » ont un appui statistique.

### Cited Findings

Sources du tableau : A = [annexe 1 d'Audet et al., d'après Blister](https://static-content.springer.com/esm/art%3A10.1007%2Fs12283-025-00511-w/MediaObjects/12283_2025_511_MOESM1_ESM.docx) ; P = [Powder7](https://www.powder7.com/ski-terms-glossary/guide) ; D = [Audet et al. 2025](https://d-nb.info/1378200616/34).

| Mot                    | Sens donné par les testeurs                                                         | Grandeurs                                      | Preuve                                                        |
| ---------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------- |
| Damp (amorti)          | étouffe les vibrations, reste collé ; les skis lourds le sont plus (A)              | masse d'abord, puis matériaux                  | STAT, masse > 68 % (D)                                        |
| Suspension             | gestion des chocs, plus large que l'amortissement (A)                               | masse, EI                                      | STAT (D)                                                      |
| Playful (joueur)       | se libère facilement, rend l'énergie, facile en l'air, équilibré, bon en switch (A) | inertie ↓, montage centré, rocker de talon, EI | STAT inégale : R² 0,86 (50/50), 0,43 (park) (D)               |
| Poppy                  | rebond vif ; lié au cambre et à un flex souple (P)                                  | énergie élastique : cambre, EI                 | TEST                                                          |
| Surfy / loose          | dérape, pivote, étale sans effort (A)                                               | taper, rocker, cambre ↓, EI et GJ ↓, affûtage  | TEST, STAT faible                                             |
| Demanding (exigeant)   | demande force ou technique (A)                                                      | EI, masse, peu de rocker                       | TEST                                                          |
| Punishing              | sanctionne vite la faute ; distinct d'exigeant (A)                                  | EI du talon, rocker ↓                          | TEST                                                          |
| Forgiving / accessible | marche sans vitesse ni technique parfaite (A)                                       | EI et GJ modérés                               | TEST                                                          |
| Stable                 | calme à vitesse et en neige irrégulière                                             | masse, longueur, R_sc, cambre                  | STAT + MOD                                                    |
| Swing weight           | lourdeur ressentie en spatule ; baisse si la spatule est effilée (A)                | moment d'inertie de pivot                      | STAT, R² 0,82 pour « léger en l'air » (D), attribut non nommé |
| Hooky (accrocheur)     | non défini dans les sources ouvertes                                                | spatule large, R_sc court, peu de taper        | INF                                                           |

### Inferences

- « Stable » recouvre au moins deux choses : stabilité directionnelle (pression le long du ski, calculable) et stabilité aux chocs (inertie). Les afficher séparément.
- L'interface devrait toujours traduire le mot en grandeur visible, avec son niveau de preuve.
- « Lourd, donc amorti » est un raccourci statistique : la masse accompagne souvent plus de matériaux. Le site ne doit pas écrire que la masse amortit.

### Gaps

- « Hooky », « chatter » et « charger » : pas de définition lue dans une source ouverte.

## 8. Ce que le simulateur peut calculer et ce qu'il ne doit pas prétendre

### Takeaway

Trois niveaux d'affichage : calculé, indicatif, non évalué. Comparer deux skis est plus sûr que donner des valeurs absolues.

### Cited Findings

- Une échelle de 3 à 5 niveaux est la finesse défendable d'après les données actuelles — [Audet et al. 2025](https://d-nb.info/1378200616/34)
- Une position dans la distribution mesurée (EI 113-369 N·m², GJ 48-350 N·m² sur 179 skis) est possible — [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)

### Inferences

| Calculé (base physique publiée)                    | Indicatif (afficher l'incertitude) | Non évalué (le dire)                 |
| -------------------------------------------------- | ---------------------------------- | ------------------------------------ |
| rayon selon l'angle, vitesse limite de carving pur | stabilité en crud                  | accroche réelle sur glace (affûtage) |
| pression le long du ski, indice de stabilité       | portance relative de deux skis     | profondeur d'enfoncement réelle      |
| flexion et torsion sous le poids du skieur         | pivot / loose                      | comportement en croûte               |
| inertie de pivot (si répartition de masse estimée) | appui en réception                 | force d'impact, risque de blessure   |
| surcoût de montée selon la masse                   | tolérance, exigence                | plaisir, « meilleur ski »            |

- Entrées indispensables côté skieur : poids, vitesse, neige ; la taille du corps ne sert qu'à recouper les conseils des vendeurs.
- EI et GJ sont décisifs et presque jamais publiés par les marques. Sans mesure, toute sortie qui en dépend doit être `estimated`.

### Gaps

- Pas de jeu de données ouvert associant mesures de skis, poids du skieur et ressenti. Un protocole de retours d'utilisateurs (ski, taille, poids, neige, comparaison A/B) comblerait ce manque.

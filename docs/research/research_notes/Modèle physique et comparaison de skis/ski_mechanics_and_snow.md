# Mécanique du ski sur la neige : équations, paramètres et cas de validation

Notes de recherche, 22 décembre 2026. But : écrire puis tester un modèle quasi statique (poutre de rigidité variable, contact avec la neige) en TypeScript.

**Niveaux de lecture**

| Code | Sens                                                            |
| ---- | --------------------------------------------------------------- |
| LU   | texte intégral ouvert                                           |
| FIG  | valeur lue à l'oeil sur une figure, à environ ±5 % de l'échelle |
| RÉS  | résumé ou notice seulement, article non lu                      |
| EXT  | extrait d'un résultat de recherche seulement, page non ouverte  |
| NOUS | dérivation ou calcul fait pour ces notes, à relire avant usage  |

Sans code, une ligne de « Cited Findings » vaut LU.

**Notations**

| Symbole      | Sens                                                                                                       | Unité |
| ------------ | ---------------------------------------------------------------------------------------------------------- | ----- |
| s            | abscisse le long du ski                                                                                    | m     |
| EI(s), GJ(s) | rigidité de flexion, de torsion                                                                            | N·m²  |
| θ            | angle de carre, entre la semelle et la surface de la neige                                                 | rad   |
| g(s)         | retrait de la carre par rapport à la corde qui joint les points de contact (0 aux extrémités, SC au patin) | m     |
| c(s)         | cambre du ski libre, positif vers le haut                                                                  | m     |
| w(s)         | flèche normale à la semelle, positive vers la neige                                                        | m     |
| e(s)         | enfoncement de la carre, normal à la surface de la neige                                                   | m     |
| H_V          | dureté volumique de la neige (1 N/mm³ = 1e9 N/m³)                                                          | N/m³  |
| S_f          | contrainte de cisaillement à la rupture (1 N/mm² = 1e6 Pa)                                                 | Pa    |
| R_sc, C      | rayon de ligne de cotes, longueur de contact                                                               | m     |

## 1. Quelles équations gouvernent un ski modélisé comme une poutre sur la carre ?

### Takeaway

Une poutre d'Euler-Bernoulli à EI(s) variable, posée sur une neige qui résiste en proportion du volume déplacé, suffit pour calculer pression, enfoncement et rayon. C'est la base commune des modèles publiés. La neige ne rebondit presque pas : l'arrière du ski roule dans la trace de l'avant, et ignorer cette mémoire fausse le rayon. La torsion compte peu pour la répartition de pression, mais nettement pour l'accroche sur glace.

### Cited Findings

**Formulations publiées**

- Sherbrooke 2018 : 31 trapèzes rigides reliés par des ressorts de flexion et de torsion tirés de EI(x) et GJ(x), flexion latérale bloquée. Force de neige proportionnelle au volume déplacé, frottement négligé, cisaillement supposé infini. Inconnues : la hauteur du ski et les angles aux noeuds ; équations : force verticale totale et moments aux noeuds. Entrées imposées : charge, orientation du segment central, rayon de trajectoire. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- Ce modèle retrouve la flexion trois points d'Euler-Bernoulli à moins de 3 % pour EI uniforme. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- Plages simulées : angle 1 à 45°, appui avant/arrière ±10°, charge 196 à 589 N, dureté 1e6 à 1e9 N/m³, angle d'attaque 0 à 5°, rayon 10 à 50 m. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- Loi hypoplastique (déchargement presque sans retour), avec r = y / y_max : force élastique k·y si r > 0,98 ; rampe entre 0,90 et 0,98 ; zéro sous 0,90. y_max se transmet des segments avant vers l'arrière. [Truong et Lussier Desbiens 2018, éq. 3](https://www.mdpi.com/2504-3900/2/6/315)
- Bloquer la torsion change l'indice de stabilité de 2,1 % en moyenne (5 skis). Passer de la loi linéaire à la loi hypoplastique le change de 16 % au plus. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- Innsbruck : réaction de la neige séparée en enfoncement (normal à la neige), cisaillement (transverse) et frottement. Le glissement latéral commence quand la contrainte transverse atteint S_f. [Mössner et al. 2013](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/00DD7880EF30BFB651D61146B3EFC3FA/S0022143000203870a.pdf/measurement-of-mechanical-properties-of-snow-for-simulation-of-skiing.pdf)
- RÉS. Heinrich 2010 : poutre d'Euler-Bernoulli à section, cambre, EI et GJ variables, loi hypoplastique, cisaillement par théorie de la coupe, équilibre quasi statique ; bon accord annoncé avec des mesures publiées. C'est la formulation la plus proche de notre besoin. [Heinrich et al. 2010](https://www.sponet.de/sponet/Record/4018566)
- Zurich : équilibre quasi statique d'un ski en éléments finis. Pression en charge p = A·d + B ; en décharge p = C(d − d_max) + p_max, bornée à 0. Piste couverte de Neuss : A = 6,5 kPa/mm sous 40° de carre et 0,5 kPa/mm au-dessus, B = 65 kPa, C = 15 MPa/mm. [Federolf et al. 2004](https://ojs.ub.uni-konstanz.de/cpa/article/view/1305)
- RÉS. Il a fallu représenter la trace creusée pour retrouver les rayons mesurés, au prix d'une forte instabilité numérique. [Federolf et al. 2010](https://lida.sport-iat.de/svd/Record/4018827)
- Modèle récent de skieur complet : ski en 18 segments à ressorts amortis, torsion négligée, enfoncement hypoplastique, cisaillement proportionnel à la profondeur, frottement 0,08. [Heinrich et al. 2023](https://www.nature.com/articles/s41598-023-35775-4)
- Autre modèle récent : 50 éléments de Timoshenko, GJ négligé, écart de trajectoire de 0,6 à 0,7 %. [Gao et al. 2024](https://arxiv.org/pdf/2411.08056)

**Solution exacte sur sol rigide**

- Ligne de cotes h(s) (demi-largeur) pressée entièrement sur un plan rigide à l'angle ϑ, sans torsion : flèche r_z = (h − y_M)·tanϑ ; moment M = −EI·h''·tanϑ / √(1 − h'²·tan²ϑ), soit M ≈ −EI·h''·tanϑ en linéaire ; effort tranchant Q = dM/ds ; charge p = −d²M/ds². [Caillaud et Gerstmayr 2021](https://link.springer.com/article/10.1007/s00707-021-03080-8)
- Avec une ligne de cotes circulaire, le contact complet exige des forces et des moments concentrés aux deux bouts. Certaines lignes polynomiales les annulent. [Caillaud et Gerstmayr 2021](https://link.springer.com/article/10.1007/s00707-021-03080-8)
- Mesure sur banc (snowboard, plaque d'aluminium) : la pression de carre culmine aux extrémités du contact et sous les fixations. [Caillaud et Gerstmayr 2018](https://arc.lib.montana.edu/snow-science/objects/ISSW2018_P09.4.pdf)

**Rôle de la torsion**

- Yoneyama 2008, cité par Komissarov : torsion de spatule d'au plus 2° en virage. Même 10° ne réduiraient la profondeur utile de ligne de cotes que d'environ 0,9 mm. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)
- Sur glace, à l'inverse, GJ change l'accroche d'environ 20 % (section 4). [Truong et al. 2022](https://docs.lib.purdue.edu/resec-isea/2022/session03/5)
- RÉS. Sur une suite de virages simulés, augmenter EI ou GJ agrandit le rayon. L'effet est petit en virage coupé, grand en virage dérapé, et EI pèse en général plus que GJ. [Mössner et al. 2009](https://sponet.de/sponet/Record/3042501)

### Inferences

**Modèle proposé (NOUS)**, en petites déformations :

1. Poutre : (EI·w'')'' = P(s) − p(s), où P est la charge du pied et p la réaction de la neige normale à la semelle.
2. Contact : e(s) = max(0, z0 + β·s + [w(s) − c(s)]·cosθ − g(s)·sinθ). z0 (hauteur) et β (assiette) sont inconnus.
3. Neige, par unité de longueur et normalement à la surface :
   - ski sur la carre, e ≤ W·sinθ : q = H_V·e² / (2·tanθ) ;
   - semelle entièrement engagée, e > W·sinθ : q = H_V·W·cosθ·(e − W·sinθ/2). Les deux formes se raccordent, et la seconde donne q = H_V·W·e à plat.
4. Retour sur la poutre : p = q / cosθ (semelle sans frottement). C'est la forme de l'éq. 4 de Truong.
5. Équilibre global : ∫p ds = P et moment nul autour du pied.
6. Tenue : effort latéral demandé q·tanθ, effort disponible S_f·e. La condition devient **e ≤ 2·S_f / H_V**, indépendante de θ. On retrouve le critère de Komissarov (section 2).

Une version continue de la rampe hypoplastique serait q = q_charge·(r − 0,90)/(0,98 − 0,90). La formule exacte de l'article est mal extraite du PDF : à vérifier sur l'original.

**Choix numériques (NOUS)** : éléments d'Hermite à 2 noeuds, 60 à 100 éléments, Newton avec recherche linéaire, montée progressive de la charge. Commencer sans mémoire de trace, puis l'ajouter par balayage avant vers arrière. GJ reste hors du calcul de pression de la première version, mais sert à l'accroche sur neige dure.

### Gaps

- Textes intégraux non accessibles : Heinrich 2010, Federolf 2010, Lind et Sanders, Hirano et Tada. Sahashi et Ichino n'est connu que par citation.
- Aucune formulation ouverte ne donne à la fois les équations couplées flexion-torsion sur la carre et un jeu de données complet.
- Le modèle est quasi statique : ni chocs, ni vibrations, ni changement de carre.

## 2. Que vaut le rayon en virage coupé, et jusqu'où la formule tient-elle ?

### Takeaway

R = R_sc·cosθ est la limite idéale : neige dure, ski entièrement en contact, aucun dérapage. L'enfoncement réduit ce rayon géométrique (correction de Howe), alors que la trace et le dérapage agrandissent le rayon réel. Sur neige, la formule n'est utilisable qu'au-dessus d'environ 45° de carre et avec peu de dérapage. En dessous, l'écart mesuré atteint des dizaines de mètres.

### Cited Findings

- Formule idéale : R = R_sc·cosθ, avec une profondeur de ligne de cotes h ≈ l²/(2·R_sc), l étant la demi-longueur de carre. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf), [Jentschura et Fahrbach 2004](https://arxiv.org/pdf/physics/0310086)
- Correction de Howe : **R = C² / (8·(SC/cosθ + D_P·sinθ))**, D_P étant l'enfoncement. [Reid et al. 2020, éq. 2](https://www.frontiersin.org/articles/10.3389/fspor.2020.00025/full)
- Équation du virage coupé équilibré : √(R_sc²/R² − 1) = (v²/(g·R))·(1/cosα) − tanα·cosβ (α pente, β angle de traversée, signe selon le côté du virage). Vitesse limite V = √(g·R_sc·cosα). [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)
- Rupture de la neige : e < 2·S_c/H, avec e² = 2·m·g·cosα·tanψ/(H·l_ski), d'où tanψ < 2·S_c²·l_ski/(m·g·H·cosα). Piste de course (S_c 0,52 N/mm², H 0,21 N/mm³), 70 kg, ski de 165 cm, pente 15° : e < 5 mm et ψ < 81°. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)
- Neige molle (H 0,01 N/mm³, S 0,03 N/mm²), 72 kg, 165 cm : angle limite 24°, cohérent avec une simulation de Mössner 2008 qui part en dérapage. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)
- Autres limites citées : flexion maximale du ski (ψ < 75° pour un ski de slalom) et environ 3 g pour le skieur (ψ < 70° sur 15° de pente). [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)

**Mesure sur neige dure** : 24 virages de slalom, 6 skieurs de l'équipe de Norvège, pente 19°, skis de 14 m de rayon, angle d'attaque sous 5°. Écart quadratique moyen entre rayon mesuré et R_sc·cosθ : [Reid et al. 2020](https://www.frontiersin.org/articles/10.3389/fspor.2020.00025/full)

| Angle de carre | Portes à 10 m | Portes à 13 m |
| -------------- | ------------- | ------------- |
| tous           | 27,2 m        | 44,5 m        |
| < 45°          | 42,0 m        | 71,5 m        |
| > 45°          | 2,5 m         | 6,4 m         |

- Rayons minimaux mesurés 3,96 ± 0,23 m et 4,94 ± 0,59 m. Angle maximal 65,7 ± 1,7° (10 m) ; pour 13 m, le résumé donne 71,0° et le texte 70,2°. [Reid et al. 2020](https://www.frontiersin.org/articles/10.3389/fspor.2020.00025/full)
- **Conflit** : selon Federolf, la formule de Howe convient sous 40° et sous-estime le rayon au-dessus. Reid observe l'inverse. [Reid et al. 2020](https://www.frontiersin.org/articles/10.3389/fspor.2020.00025/full)
- L'arrière du ski repose sur la plateforme creusée par l'avant, donc le rayon réel dépasse celui de la formule de Howe. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)
- RÉS. Simulations à 15, 35 et 55° et à 1 et 5 m/s : plus d'angle réduit le rayon, plus de vitesse l'agrandit. À 1 m/s, le ski le plus souple ne tourne le plus court qu'à 55° ; à 15 et 35°, c'est la rigidité intermédiaire. [Mössner et al. 2005](https://sponet.de/sponet/Record/4012460)

### Inferences

- NOUS. Si e est mesuré normalement à la neige, la flèche dans le plan de la neige vaut SC/cosθ + e·tanθ. Elle coïncide avec Howe si D_P est mesuré perpendiculairement à la semelle (D_P = e/cosθ). **Convention à fixer dans le code** : confondre les deux change le rayon.
- NOUS. Exemple C = 1,40 m, R_sc = 18 m (SC = 13,6 mm), formule de Howe avec D_P perpendiculaire à la semelle :

| θ   | R_sc·cosθ | D_P 2 mm | D_P 5 mm | D_P 10 mm |
| --- | --------- | -------- | -------- | --------- |
| 30° | 15,59 m   | 14,66    | 13,45    | 11,83     |
| 45° | 12,73 m   | 11,86    | 10,75    | 9,31      |
| 60° | 9,00 m    | 8,46     | 7,76     | 6,83      |

- Règle d'affichage proposée : montrer un « rayon géométrique en virage coupé », jamais un rayon garanti. Sous 45°, préciser que le virage réel est surtout dérapé.
- À angle égal, comparer deux skis par R_sc·cosθ revient à comparer leurs R_sc. La valeur ajoutée du modèle vient de EI(s), du cambre et de la neige : contact complet ou non, pression aux extrémités, enfoncement.

### Gaps

- Aucune loi validée du rayon en virage dérapé en fonction de EI, GJ et de la neige.
- Reid ne fournit pas les enfoncements avec les skis complets : la formule de Howe n'y est pas testable directement.

## 3. Quelles valeurs de EI(x) et GJ(x) ont été publiées ?

### Takeaway

Un ski moderne a une rigidité **moyenne** de flexion de 113 à 369 N·m² et de torsion de 48 à 350 N·m² (179 skis mesurés). La flexion culmine près du pied et tombe à 20 ou 25 % de ce maximum vers les extrémités. À modèle égal, EI croît à peu près comme le cube de la longueur. Aucun tableau public par catégorie n'a été trouvé.

### Cited Findings

- 179 skis de 146 à 189 cm, patins de 64 à 122 mm : **EI moyen 113 à 369 N·m², GJ moyen 48 à 350 N·m²**, précision de mesure d'environ 5 %. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)
- FIG. **Profil complet d'un ski all-mountain** de 171 cm, 94 mm au patin, rayon 18 m. Abscisse mesurée depuis le milieu de la semelle de chaussure, positive vers la spatule : [Brousseau et Lussier Desbiens 2018, fig. 1a](https://www.mdpi.com/2504-3900/2/6/316)

| x (m)     | −0,45 | −0,4 | −0,3 | −0,2 | −0,1 | 0   | 0,1 | 0,2 | 0,3 | 0,4 | 0,5 | 0,6 | 0,65 |
| --------- | ----- | ---- | ---- | ---- | ---- | --- | --- | --- | --- | --- | --- | --- | ---- |
| EI (N·m²) | 82    | 107  | 190  | 280  | 300  | 337 | 325 | 313 | 245 | 165 | 125 | 75  | 62   |
| GJ (N·m²) | 77    | 80   | 125  | 178  | 200  | 197 | 220 | 200 | 168 | 125 | 97  | 65  | n.c. |

- Douze variantes de ce ski : masse moyenne 1,57 kg (écart type 0,12), cambre 8,41 mm (écart type 1,33). Les maxima de EI varient de 175 N·m² et ceux de GJ de 256 N·m² d'une variante à l'autre. [Brousseau et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/316)
- FIG. Maxima mesurés de ces variantes : EI d'environ 235 à 410 N·m², GJ d'environ 105 à 360 N·m². [Brousseau et Lussier Desbiens 2018, fig. 1b](https://www.mdpi.com/2504-3900/2/6/316)

**Skis de randonnée, valeurs moyennes** [WildSnow, données SoothSki](https://wildsnow.com/32387/crunching-backcountry-ski-data-with-soothski/)

| Ski                          | Longueur (cm) | EI moyen | GJ moyen |
| ---------------------------- | ------------- | -------- | -------- |
| Blizzard Zero G 95 (2021/22) | 157           | 159      | 62       |
|                              | 164           | 186      | 62       |
|                              | 171           | 207      | 75       |
|                              | 178           | 242      | 84       |
|                              | 185           | 275      | 104      |
| Atomic Backland 95           | 168           | 187      | 85       |
| Dynafit Blacklight 95        | non précisée  | 235      | 95       |

- 1016 skis des années 1920 à 2019 : EI moyen a baissé à mesure que les skis raccourcissaient, GJ est resté à peu près constant. Rayons modernes surtout de 10 à 20 m, patins de 60 à 140 mm, rocker de spatule jusqu'à 700 mm. [Truong et al. 2020](https://www.mdpi.com/2504-3900/49/1/135)
- FIG. Masse d'un ski vers 2019 : surtout 1,3 à 2,5 kg ; randonnée environ 1,1 à 1,7 kg ; ski-alpinisme léger environ 0,8 kg ; course avec plaque environ 3 à 3,5 kg. [Truong et al. 2020, fig. 8](https://www.mdpi.com/2504-3900/49/1/135)
- Skis Atomic « dur » et « souple » : maximum de EI supérieur de 18,3 % pour le dur, situé près du centre de la chaussure. [Cuppone 2020](https://webthesis.biblio.polito.it/18689/1/tesi.pdf)

### Inferences

- NOUS. **Moyenne et maximum ne se comparent pas.** Sur le profil numérisé, EI moyen vaut 223 N·m² pour un maximum de 337, soit un rapport de 0,66. Truong 2018 et WildSnow donnent des moyennes ; Brousseau et Truong 2022 donnent des maxima. Le schéma de données doit porter cette base.
- NOUS. Zero G 95 : EI ∝ L^3,3 et GJ ∝ L^3,2 (ajustement sur 5 tailles). Un seul modèle, donc une hypothèse de départ pour passer d'une taille à l'autre, avec une incertitude large.
- NOUS. Quand une marque ne publie rien, on peut partir du profil ci-dessus normalisé par son maximum, puis le caler sur un EI moyen estimé. Le résultat est `estimated`. La plage 113 à 369 sert de garde-fou, pas de valeur.
- NOUS. Rigidités équivalentes grossières (poutre uniforme) : ski de slalom Völkl de 165 cm environ 294 N·m² (section 5) ; skis de Cuppone environ 347 (souple) et 388 N·m² (dur).

### Gaps

- Aucun tableau EI/GJ par catégorie (course, all-mountain, freeride, randonnée). **Aucune valeur propre au freeride**, ni pour le Nordica Unleashed 98.
- WildSnow n'explique pas comment ses cinq zones sont combinées en une moyenne.
- La base SoothSki (plus de 5000 skis, EXT) n'est pas ouverte. Une demande d'accès ou nos propres mesures en flexion trois points seraient les deux voies.

## 4. Comment la neige résiste-t-elle ?

### Takeaway

Sur piste, la force est proportionnelle au volume de neige déplacé, et l'accroche à la profondeur de la trace. Les deux constantes varient énormément : H_V couvre un facteur 2000 et ne se déduit pas de la densité. Il faut donc proposer quelques neiges types, pas un curseur de densité. En poudreuse, aucune donnée ouverte ne permet de calculer un enfoncement fiable.

### Cited Findings

**Neige de piste** (236 essais d'enfoncement et 108 de cisaillement) : [Mössner et al. 2013](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/00DD7880EF30BFB651D61146B3EFC3FA/S0022143000203870a.pdf/measurement-of-mechanical-properties-of-snow-for-simulation-of-skiing.pdf)

- Force normale Fn = H_V·V ; V = L·e²/(2·tanθ) sur la carre, V = L·W·e à plat. Erreur quadratique d'environ 55 N pour des charges de 12 à 492 N. Une dureté rapportée à la profondeur ou à la surface décrit moins bien les essais.
- H_V va de 0,04 N/mm³ (neige fraîche sur piste) à 90 N/mm³ (glacier en fin d'été). Aucun lien significatif avec la densité (p = 0,99).
- Rupture au cisaillement S_f = Ft/(L·e) : 0,04 N/mm² (fraîche), 0,30 (glacier en fin d'été), jusqu'à 0,40 (pistes de Coupe du monde).
- S_f = −0,047 + 0,00031·ρ (N/mm², ρ en kg/m³, essais de 420 à 740 kg/m³), erreur quadratique 0,059 N/mm². Aucun lien trouvé entre S_f et H_V.

**Trois neiges types**, d'après les mesures de Federolf 2006 converties par Mössner : [Mössner et al. 2013](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/00DD7880EF30BFB651D61146B3EFC3FA/S0022143000203870a.pdf/measurement-of-mechanical-properties-of-snow-for-simulation-of-skiing.pdf)

| Neige                         | H_V (N/mm³) | S_f (N/mm²) | A (N/mm³) | B (N/mm²) |
| ----------------------------- | ----------- | ----------- | --------- | --------- |
| Piste de course bien préparée | 0,21        | 0,52        | 0,034     | 0,35      |
| Piste de loisir compacte      | 0,16        | 0,086       | 0,026     | 0,058     |
| Neige de printemps            | 0,022       | 0,094       | 0,0036    | 0,063     |

Conversion : A = H_V·cos²θ/2 et B = S_f·sin²θ, pour une pression p = A·e + B normale à la semelle.

**Accroche sur glace** : ski all-mountain de 176 cm traîné de côté à 8 km/h sous 667 N. EI et GJ sont des maxima. [Truong et al. 2022](https://docs.lib.purdue.edu/resec-isea/2022/session03/5)

| Variante | EI  | GJ  | Masse (g) | Force moyenne (N) |
| -------- | --- | --- | --------- | ----------------- |
| EI bas   | 240 | 250 | 1629      | 237,3             |
| EI moyen | 315 | 255 | 1669      | 283,4             |
| EI haut  | 378 | 244 | 1764      | 259,3             |
| GJ bas   | 329 | 145 | 1469      | 218,5             |
| GJ moyen | 329 | 212 | 1554      | 269,0             |
| GJ haut  | 315 | 255 | 1669      | 332,1             |

**Dérapage** : effort de coupe F_c = N·tanψ, part freinante F_c·sinβ, part tournante F_c·cosβ (β angle d'attaque). Frottement équivalent de 0,18 à 0,36 à 45° de carre pour β de 10 à 20°. Des essais cités suggèrent des efforts plus élevés. [Komissarov 2021](https://link.springer.com/article/10.1007/s12283-021-00340-7)

**Frottement de glisse**

- Tribomètre, 2 à 10 m/s : μ = 0,0153 + 0,0047·v pour une série, μ ≈ 0,0187·v^0,44 pour une autre. [Hasler et al. 2016](https://link.springer.com/article/10.1007/s11249-016-0719-2)
- Skis réels près de 0 °C, traînée de l'air retirée : environ 0,03 à 5 m/s et 0,1 à 22 m/s. [Kuroiwa 1977](https://cambridge.org/core/services/aop-cambridge-core/content/view/S0022143000029233)
- Valeurs prises dans les modèles : 0,04 et 0,08. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf), [Heinrich et al. 2023](https://www.nature.com/articles/s41598-023-35775-4)

**Poudreuse et neige naturelle**

- Neige naturelle de 148 à 251 kg/m³, petits poinçons cylindriques : résistance de plateau de 3,1 à 7,5 kPa, écrasement de 3 à 13 kPa. La résistance au premier pic baisse quand le poinçon grandit (exposant d'environ 0,84). [Huang et Lee 2013](https://www.cambridge.org/core/product/35A1CBFABBFA0D68AE88FDD751376BF7/core-reader)
- Neige de 325 kg/m³, paramètres obtenus par calage : cohésion 3,6 kPa ; pression moyenne de 4,0, 7,8 et 15,7 kPa pour des déformations volumiques plastiques de 0,593, 0,669 et 0,806. [Machines 2025, 13(1), 8](https://www.mdpi.com/2075-1702/13/1/8)
- Forme usuelle pression-enfoncement (Bekker) : p = (k_c/b + k_φ)·zⁿ. Une forme à enfoncement limite est jugée meilleure pour la neige ; la revue consultée n'a pas fourni de paramètres numériques exploitables. [Revue Shenvi et al.](https://vtechworks.lib.vt.edu/bitstream/10919/113811/1/Manuscript_Review%20of%20Compressed%20Snow%20Mechanics_final-1.pdf)
- RÉS. L'air piégé porterait environ 40 % du poids d'un skieur sur neige tassée par le vent, et moins de 20 % en poudreuse fraîche. [Wu et al. 2005](https://meetings-archive.aps.org/dfd/2005/am/11)

### Inferences

- NOUS. La conversion de Mössner correspond à un angle de carre d'environ 55° pour les trois neiges (recalculé).
- NOUS. Enfoncement moyen e = √(2·N·tanθ/(H_V·L)), pour N = 800 N et L = 1,5 m, pression uniforme :

| H_V (N/mm³) | 20°    | 45° | 60° |
| ----------- | ------ | --- | --- |
| 0,04        | 3,1 mm | 5,2 | 6,8 |
| 0,21        | 1,4    | 2,3 | 3,0 |
| 1           | 0,6    | 1,0 | 1,4 |

- NOUS. Le même skieur tient ou décroche selon S_f / H_V : e limite d'environ 5,0 mm sur piste de course, 1,1 mm sur piste de loisir, 8,5 mm sur neige de printemps. La piste de loisir compacte serait donc la plus exigeante des trois. À présenter comme un résultat de modèle.
- NOUS. L'essai sur glace montre un optimum possible pour EI et un gain net avec GJ. Mais « EI moyen » et « GJ haut » ont les mêmes caractéristiques et diffèrent de 283 à 332 N. Cet écart entre séries (17 %) est du même ordre que les effets annoncés : ne pas en tirer une loi chiffrée.
- NOUS. Portance en poudreuse : une charge de 800 N sur un ski de 1,4 m × 0,10 m donne 5,7 kPa, et 2,9 kPa si elle est répartie sur deux skis. C'est l'ordre de grandeur de la résistance mesurée à 150-250 kg/m³. Un **indice relatif** charge/surface est défendable, une profondeur en centimètres ne l'est pas.
- Les duretés simulées par Truong (1e6 à 1e9 N/m³, soit 0,001 à 1 N/mm³) couvrent les neiges types mais pas la glace vive de Mössner.

### Gaps

- Aucun paramètre pression-enfoncement mesuré avec un ski en poudreuse, aucun modèle de déjaugeage exploitable en accès ouvert.
- Pas de H_V pour la glace vive ni pour le « crud ».
- Dépendance à la vitesse : S_f dynamique supposé plus faible que statique par Mössner, sans loi publiée ici.

## 5. Quelles données permettent de valider le modèle ?

### Takeaway

Trois niveaux de test sont possibles : des cas exacts pour vérifier le code (le meilleur est Caillaud 2021), des cas de laboratoire pour la poutre, et des ordres de grandeur sur neige. Aucune source ouverte ne fournit en même temps EI(x), charge, angle de carre et pression mesurée sur neige. La validation complète sur neige reste donc impossible aujourd'hui.

### Cited Findings

**V1. Contact complet sur plan rigide (cas exact)** [Caillaud et Gerstmayr 2021, tableau 2](https://link.springer.com/article/10.1007/s00707-021-03080-8)

- Entrées : R = 7050 mm, demi-longueur 550 mm, demi-largeur 124 mm au centre et 145,5 mm au bout, épaisseur 5,55 mm, E = 10 337 MPa, ϑ = 0,7 rad, I = t³·h/6 (h demi-largeur locale).

| Ligne de cotes                  | Force au bout, exacte | linéaire | Moment au bout, exact | linéaire     |
| ------------------------------- | --------------------- | -------- | --------------------- | ------------ |
| A, circulaire                   | −3,00 N               | −2,95 N  | 5177,72 N·mm          | 5166,46 N·mm |
| B, polynôme sans moment au bout | 22,40 N               | 22,37 N  | 0                     | 0            |

- Ligne B : h(s) = (y_M − y_N)/(5·x_N⁴)·s⁴ + 6·(y_N − y_M)/(5·x_N²)·s² + y_M.

**V2. Flexion trois points** : écart publié de 3 % au plus entre modèle à segments et théorie, pour EI uniforme. [Truong et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/315)

**V3. Raideur d'un ski réel** : Völkl Racetiger SL de 165 cm (123-68-104, R 12,7 m, 3200 g avec fixation). Raideur au milieu 5,49 ± 0,18 N/mm, appuis distants de la longueur nominale moins 280 mm, talon bridé. [Schwanitz et al. 2018](https://www.mdpi.com/2504-3900/2/6/305)

**V4. Flèche d'un ski réel** : 100 N à 730 mm de l'appui arrière, portée 1630 mm. Flèche maximale 25,3 mm (souple, à 869 mm du talon) et 22 mm (dur, à 929 mm). [Cuppone 2020](https://webthesis.biblio.polito.it/18689/1/tesi.pdf)

**V5. Indice de planéité de Sherbrooke** [Truong et Lussier Desbiens 2018, éq. 10 à 12](https://www.mdpi.com/2504-3900/2/6/315)

- F0 = 48·EI_moyen·(cambre + y_SC)/L_SC³, avec y_SC = R_sc·tanφ·(1 − √(1 − (L_SC/(2·R_sc))²)).
- Sur 179 skis, F0·L_SC² va de −144 à 112 N·m² à plat et de −21 à 324 N·m² à 45°.
- L'indice de stabilité M2 = Σ F_i·x_i² va de 0,1 à 98 N·m². Il croît avec l'angle et la charge, et décroît avec la dureté.

**V6. Tenue de la neige** : ψ limite de 81° et e limite de 5 mm (piste de course), 24° (neige molle), entrées en section 2. [Komissarov 2020](https://eprints.whiterose.ac.uk/168379/1/carving.pdf)

**V7. Pression mesurée sur plaque dure** : snowboard, 60 kg, 54,3°. Pics de 4,43 / 2,56 / 2,16 / 3,42 MPa (contact arrière, fixation arrière, fixation avant, contact avant), contre 5,13 / 2,72 / 2,64 / 5,29 calculés. Flèche longitudinale maximale de 15,7 à 32,5 mm selon la charge. [Caillaud et Gerstmayr 2018](https://arc.lib.montana.edu/snow-science/objects/ISSW2018_P09.4.pdf)

**V8. Ordres de grandeur sur neige**

- Rayons minimaux de 3,96 et 4,94 m, angles de carre d'environ 66 et 70°, skis de 14 m. [Reid et al. 2020](https://www.frontiersin.org/articles/10.3389/fspor.2020.00025/full)
- Traîneau sur deux skis, virages de 67 et 42 m de long : écart de trajectoire maximal 0,44 et 0,14 m. [Mössner et al. 2013](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/00DD7880EF30BFB651D61146B3EFC3FA/S0022143000203870a.pdf/measurement-of-mechanical-properties-of-snow-for-simulation-of-skiing.pdf)
- Atomic Redster G7 de 182 cm (R 19,6 m) : courbure non homogène, arrière déterminant, rayon déduit de la flèche environ 1,8 fois plus petit que celui de la trajectoire. EI non publié. [Thorwartl et al. 2023](https://www.mdpi.com/1424-8220/23/8/3997)
- EXT. Pression près de la carre en grand virage : environ 50 kPa en moyenne, pics jusqu'à 300 kPa. [Notice « Measurement of ski snow-pressure profiles »](https://www.sponet.de/sponet/Record/4014804)
- RÉS. Augmenter l'angle déplace la pression du centre vers spatule et talon ; augmenter la vitesse la ramène au centre. [Mössner et al. 2005](https://sponet.de/sponet/Record/4012460)
- RÉS. Le pic de pression est sous le centre de la chaussure si EI culmine là, et derrière si le ski est plus rigide sous le talon. [Yoneyama et al. 2021](https://lida.sport-iat.de/twm/Record/4067107?lng=en)

### Inferences

**Recalculs déjà faits (NOUS)**, à reprendre comme tests :

| Cas                                             | Attendu                | Recalculé                                |
| ----------------------------------------------- | ---------------------- | ---------------------------------------- |
| V1, ligne A, moment exact / linéaire            | 5177,72 / 5166,46 N·mm | 5177,73 / 5166,47                        |
| V1, ligne A, force exacte / linéaire            | 3,00 / 2,95 N          | 2,999 / 2,951                            |
| V1, ligne B, force exacte / linéaire            | 22,40 / 22,37 N        | 22,404 / 22,373                          |
| V6, piste de course                             | 81° ; 5 mm             | 81,1° ; 4,95 mm                          |
| V6, neige molle, pente non relevée              | 24°                    | 22,8° à plat, 24,1° sur 20°              |
| Conversion Mössner, angle déduit de A puis de B | identique              | 55,3 / 55,1 ; 55,2 / 55,2 ; 55,1 / 55,0° |

**Ordre conseillé** : V2 et V1 bloquants dans la CI (écart inférieur à 0,5 % en linéaire) ; puis limites de Howe, V5 et V6 ; puis les tendances de V8 en tests de signe (sens de variation), pas en valeurs.

- V3 et V4 ne valident pas EI(x), mais bornent un ski équivalent : environ 294 N·m² pour le Völkl (283 à 306 selon la dispersion). Pour V4, une poutre uniforme placerait le maximum à 789 mm au lieu de 869 et 929 mm : le profil variable est donc nécessaire.
- Exemple V5 : EI 240, L_SC 1,40 m, R 15 m, cambre 4 mm, 45° donne F0 = 85 N et F0·L² = 167 N·m², dans la plage publiée.

### Gaps

- L'ajustement publié de M2 (éq. 13, R² 0,891) est illisible dans le texte extrait. Lecture probable : 2,5472·(F0L²)^½ + 0,1541·Fy^{3/2}·k^{−1/3} + 0,0099·(F0L²)^½·Fy^{3/2}·k^{−1/3}. **Ne pas coder sans relire l'original.**
- Aucun jeu complet EI(x) + charge + angle + pression ou rayon mesuré sur neige.
- V4 : le profil EI(x) existe en figure 25 de la thèse, non numérisé ici.

## 6. Inertie de pivot, masse, vibrations : que ressent vraiment le skieur ?

### Takeaway

La masse est le meilleur prédicteur unique du ressenti de stabilité et d'amortissement. La rigidité de torsion et la répartition de EI pèsent sur l'accroche et la maniabilité. Les fréquences propres sont connues (premier mode vers 10 à 15 Hz), mais un amortisseur ajouté se sent à peine. Les études de ressenti portent sur peu de skieurs : elles donnent des tendances, pas des lois.

### Cited Findings

**Masse et ressenti**

- 192 skis, classements du média Blister : modèles linéaires avec R² ajusté moyen de 0,74, erreur de 14,9 % sur les skis de test. Masse, rayon, rocker avant et patin reviennent le plus souvent. [Audet et al. 2025](https://link.springer.com/article/10.1007/s12283-025-00511-w)
- La masse seule explique plus de 68 % de la variance des classements de suspension et d'amortissement. Pour la stabilité en neige trafolée, 150 g équivalent à environ 7 mm de cambre. Un auteur a cofondé Sooth Ski (conflit déclaré). [Audet et al. 2025](https://link.springer.com/article/10.1007/s12283-025-00511-w)
- 12 skis sur mesure, 23 skieurs, corrélations : déclenchement du virage et masse −0,72 ; aptitude à la vitesse et masse +0,69 ; polyvalence et masse −0,62, et GJ −0,62 ; accroche et cambre −0,59. [Brousseau et Lussier Desbiens 2018](https://www.mdpi.com/2504-3900/2/6/316)
- 10 skieurs, 4 paires de slalom : préférence pour une torsion rigide et une flexion souple. Les notes des experts suivent la torsion avant (r de 0,96 à 0,99, 4 points seulement). [Fischer et al. 2007](https://infoscience.epfl.ch/record/105097)

**Inertie de pivot**

- Valeurs anciennes citées : 0,80 kg·m² (slalom) et 1,154 kg·m² (descente), skis longs des années 1970. Mesure au pendule : I_cg = m·g·L·T²/(4π²) − m·L². [Lundin et Stoner](https://ojs.ub.uni-konstanz.de/cpa/article/view/905)
- EXT. ISO 6003 et ASTM F1722 définissent la mesure, autour du centre de gravité. [ASTM F1722](https://store.astm.org/f1722-15.html), [ISO 6003](https://www.iso.org/standard/72499.html)
- Une ligne de cotes profonde sur un ski long augmente l'inertie de pivot. [Truong et al. 2020](https://www.mdpi.com/2504-3900/49/1/135)

**Fréquences et amortissement**

| Source                                                                  | Montage                                   | Résultat                                                                |
| ----------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| [Schwanitz et al. 2018](https://www.mdpi.com/2504-3900/2/6/305)         | slalom 165 cm, arrière bridé              | 12,02 Hz, demi-vie 0,399 s ; avec amortisseur 11,39 Hz, 0,204 s         |
| [Cuppone 2020](https://webthesis.biblio.polito.it/18689/1/tesi.pdf)     | ski dur / souple                          | spatule 12,1 / 11,2 Hz ; talon 22,3 / 19,8 Hz                           |
| [Rice et al. 1994](https://arc.lib.montana.edu/snow-science/item/1380)  | avant du ski, bridé à la fixation, slalom | environ 10, 38 à 41, 91 à 99, 170 à 189 Hz                              |
| RÉS [Gosselin et al. 2021](https://lida.sport-iat.de/ta/Record/4074602) | sur neige, en virage                      | avant environ 22 et 66 Hz, arrière 37 Hz, modes couplés flexion-torsion |

- L'amortisseur n'a été identifié que par 61 % des essais (11 sur 18), avec des écarts de note de 5 % au plus, non significatifs. [Schwanitz et al. 2018](https://www.mdpi.com/2504-3900/2/6/305)
- RÉS. Les mesures de vibration en laboratoire prédisent souvent mal le comportement sur neige. [Gosselin et al. 2021](https://lida.sport-iat.de/ta/Record/4074602)
- Vibrations transmises au skieur : sous 8 Hz pour tous les types de ski, et de 8,5 à 35 Hz seulement quand il y a dérapage. [Supej et al. 2018](https://www.frontiersin.org/articles/10.3389/fphys.2018.00204)

### Inferences

- NOUS. Amortissement ζ = ln2/(2π·f·t½) : 2,3 % pour le ski de Schwanitz, 4,7 % avec amortisseur.
- NOUS. Inertie autour du pied : I = ∫ m(s)·(s − s_pied)² ds, ou I_cg + m·d². Une barre uniforme de 1,57 kg et 1,71 m donne m·L²/12 = 0,38 kg·m². C'est une estimation, sans mesure moderne pour la vérifier.
- NOUS. La fréquence suit √(EI/m)/L² : raideur et masse agissent en sens contraire, donc une fréquence seule ne dit pas si un ski est « amorti ».
- Pour le site : la masse et l'inertie sont calculables et utiles. L'amortissement ne l'est pas à partir des données de marque : afficher « inconnu » plutôt qu'un score.

### Gaps

- Aucune mesure publique d'inertie de pivot pour un ski alpin moderne.
- Unité et définition des coefficients d'amortissement de Fischer peu claires : non repris.
- Thèse de Boulder (Priest 2023), avec fréquences et amortissements mesurés : téléchargement refusé (503), non lue.
- Accès refusés et non contournés : core.ac.uk et apps.dtic.mil (403), PMC et ERDC (vérification de navigateur).

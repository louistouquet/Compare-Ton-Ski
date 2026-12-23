# Conception de la première version

Écrit le 23 décembre 2026, d'après `docs/questions.md` et `docs/research/`.

## Ce que l'écran doit réussir

Une personne ouvre la page, voit deux skis se plier dans la neige, change l'angle ou la neige, et repart en sachant ce qui les distingue, ce qui ne les distingue pas, et ce que personne ne peut dire faute de données.

Premier duo : Nordica Unleashed 98 en 162 cm et Völkl M7 Mantra en 163 cm. Deux skis presque aussi larges, aux intentions opposées.

## Ce que le modèle calcule

Le ski est une poutre de rigidité variable, posée sur la carre et chargée par la chaussure. La neige résiste selon le volume déplacé. L'équilibre donne la forme du ski, la pression tout le long et le rayon tracé.

| Grandeur                          | Montrée | Raison                                                                                 |
| --------------------------------- | ------- | -------------------------------------------------------------------------------------- |
| Rayon tracé par la carre          | oui     | Vient surtout des cotes et des rayons publiés                                          |
| Effort pour pivoter               | oui     | Vient surtout du poids publié                                                          |
| Longueur de carre dans la neige   | oui     | Dépend du rocker supposé : affiché comme tel                                           |
| Stabilité (étalement de pression) | oui     | Pour dire honnêtement qu'on ne peut pas trancher sans rigidité                         |
| Surface sous le ski               | oui     | Presque égale ; ne vaut pas une note de portance                                       |
| Accroche sur neige dure           | non     | Dépend de la torsion, que le modèle ne calcule pas encore                              |
| Amortissement                     | non     | Aucune mesure ni méthode fiable                                                        |
| Note globale                      | non     | Mélangerait des grandeurs sans rapport                                                 |

## Comment on évite de conclure à tort

1. Chaque valeur non publiée est une fourchette. Le modèle tire des dizaines de skis possibles dans ces fourchettes et montre l'intervalle qui en contient huit sur dix.
2. Un écart de moins de 5 % n'est jamais annoncé comme une différence. Ce seuil est un choix éditorial : aucune étude ne dit ce qu'un skieur perçoit.
3. Le calcul est refait en donnant aux deux skis les mêmes inconnues. Si la conclusion disparaît, l'écran dit qu'elle repose sur nos hypothèses.

## L'écran

**Idée** : tout est aligné sur la longueur du ski. La scène 3D et les courbes partagent la même échelle, du talon à la spatule, et un même curseur les traverse. Pas de grille de cartes, pas de grands chiffres isolés, pas d'écran de chargement.

- **Monde visuel** : ciel d'altitude bleu profond, neige, puis coupe du manteau neigeux où descendent les courbes. Les noms des skis sont écrits larges, comme un lettrage de topsheet. Orange pour l'un, violet pour l'autre, partout.
- **Ordre** : réglages, scène, pression, largeur, rigidité, réponses en phrases, puis tout ce qui est supposé et d'où vient chaque chiffre.
- **Deux niveaux** : la phrase d'abord, le détail chiffré ensuite.
- **3D honnête** : la forme vient du calcul. Toute amplification est affichée. Aucun décor ni logo de marque recopié.
- **Sans 3D** : les courbes, les phrases et les tableaux suffisent. La 3D est une vue en plus.
- **Accès** : tout se règle au clavier, l'animation respecte la préférence de mouvement réduit.

## Choix écartés

- **Un ski après l'autre avec une bascule** : fait travailler la mémoire, et cache les grands écarts.
- **Un simulateur de descente** : spectaculaire, mais impossible à vérifier aujourd'hui.
- **Un tableau de notes** : c'est ce que font déjà les boutiques, et ce que la personne ne veut plus.

## Ensuite

Mesurer une vraie paire (épaisseur, flexion trois points, cambre, rocker) réduirait l'incertitude plus que n'importe quel raffinement du calcul. Puis la torsion, le catalogue, le comparateur de fixations, la fiche sur le montage et les prix.

# Compléments : rappels de fixations, fiches officielles manquantes, textes français

Consultation : 2026-12-23. Complète `bindings_and_mounting.md` et `price_tracking.md`. **Ceci n'est pas un avis juridique.**

Niveaux : **[ouvert]** page lue (par un outil d'extraction automatique, à recontrôler avant d'entrer dans `data/`) ; **[extrait]** résumé de moteur de recherche, page non ouverte, à ne pas publier tel quel. Aucun tableau ni calcul de réglage de déclenchement.

## 1. Rappels

### France (RappelConso, données ouvertes) [ouvert]

Requête « fixation » et « ski » sur le jeu `rappelconso-v2-gtin-espaces` : 3 résultats, dont 2 fixations (le troisième concerne des chaussures Head). [Requête](https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/rappelconso-v2-gtin-espaces/records?where=search(*%2C%22fixation%22)%20and%20search(*%2C%22ski%22))

| Publié     | Produits                                                                                                    | Période concernée        | Risque                                                      | Fiche                                                            |
| ---------- | ----------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| 2023-09-29 | Salomon N MTN Pure, Summit (12 BR, 12 LSH, 5 BR, 9 BR), Tour                                                | 2022-05-01 au 2023-03-31 | La butée peut ne pas remplir sa fonction, le ski se détache | [12405](https://rappel.conso.gouv.fr/fiche-rappel/12405/interne) |
| 2023-09-29 | Atomic N Backland Pure, Summit (12 BR, 12 LSH, 5 BR, 9 BR, 9 LSH), Tour ; Armada N Tracer Summit 9 BR, Tour | idem                     | idem                                                        | [12404](https://rappel.conso.gouv.fr/fiche-rappel/12404/interne) |

- Conduite demandée : ne plus utiliser, rapporter au point de vente ou contacter le service consommateur.
- Les fiches RappelConso disent « achetés entre » ces dates ; Atomic et Santé Canada disent « fabriqués entre ». Retenir la formulation du fabricant et signaler l'écart.
- Le jeu ne remonte pas à toutes les années : l'absence d'un rappel ancien (LOOK 2018, Kingpin 2018) n'y prouve rien.

### Fabricants et autres autorités

- Atomic [ouvert] : fabrication du 1er mai 2022 au 31 mars 2023, rupture de l'axe de guidage des ressorts, butées remplacées gratuitement chez un revendeur. Date de publication non affichée. [Avis](https://www.atomic.com/en/safety-notice)
- Santé Canada [ouvert] : publié le 2023-11-09, mêmes modèles avec références, 6 incidents au Canada et 2 aux États-Unis, aucun blessé. [RA-74501](https://recalls-rappels.canada.ca/en/alert-recall/various-armada-atomic-and-salomon-brand-ski-bindings-recalled-due-fall-hazard)
- Marker [ouvert] : Kingpin 10 et 13 (y compris Demo) à nouveau logo, coloris or ou cuivre ; les autres graphismes ne sont pas concernés. Cesser d'utiliser, butées remplacées gratuitement, contact kingpin.exchange@marker.de. La page n'affiche ni date ni risque. [Rappel](https://markerbindings.com/en-fr/recall)
- Salomon : page [safety-notice](https://www.salomon.com/fr-fr/safety-notice) vue en lien seulement, non ouverte (site ayant refusé l'accès lors de la première recherche).

### Safety Gate (UE)

- Aucune alerte confirmée. Le portail officiel n'a pas été interrogé directement.
- Une copie tierce ([opendatasoft, « healthref-europe-rapex-en »](https://public.opendatasoft.com/explore/dataset/healthref-europe-rapex-en/)) renvoie 0 résultat pour « binding » et « ski » [ouvert]. Sa date de mise à jour est inconnue : ce n'est pas une preuve d'absence.
- [extrait] Un rapport hebdomadaire ancien (alerte 0063/09, 2009) viserait des fixations Atomic et Dynamic.
- Recherche web : aucun rappel récent trouvé pour Tyrolia, LOOK, Dynafit ou Plum. Recherche non exhaustive.

**À faire à la main** : chercher « binding » sur le [portail Safety Gate](https://ec.europa.eu/safety-gate-alerts/).

## 2. Fiches techniques

### LOOK (pages officielles Rossignol) [ouvert]

| Modèle (version lue) | Plage    | Hauteur butée / talon | Course élastique         | Masse   | Source                                                                                  |
| -------------------- | -------- | --------------------- | ------------------------ | ------- | --------------------------------------------------------------------------------------- |
| Pivot 2.0 15 GW B115 | Z 6-15   | 16,5 mm / 19 mm       | 45 mm butée, 28 mm talon | absente | [page](https://www.rossignol.com/us-en/pivot-2.0-15-gw-b115-blue-steel-FCNPA07000.html) |
| Pivot 2.0 13 GW B75  | Z 4,5-13 | 16,5 mm / 19 mm       | 45 mm butée, 28 mm talon | absente | [page](https://www.rossignol.com/us-en/pivot-2.0-13-gw-b75-black-metal-FCOPC11000.html) |
| NX 12 GW B110        | Z 3,5-12 | 14 mm / 19,5 mm       | non lue                  | absente | [page](https://www.rossignol.com/us-en/nx-12-gw-b110-black-FCOAN05000.html)             |

- Semelles : ISO 5355 A et ISO 23223 A.
- Réglage de longueur : Pivot 15 « -13/+6 mm », Pivot 13 « -12/+7 mm », NX 12 « 45 mm ».
- La NX 12 à 14 mm en butée contredit le 16,5 mm relevé sur SkiTalk. La page officielle prime.
- La « stand height » unique affichée ailleurs par Rossignol (19 ou 19,5 mm) correspond au talon.

### Dynafit ST Rotation 14

- [ouvert] « 605g », sans base ni frein précisés ; ni plage, ni hauteur, ni largeur de frein, ni certification sur les pages [R.-U.](https://www.dynafit.com/en-gb/st-rotation-14-binding-08-0000048967) et [É.-U.](https://www.dynafit.com/en-us/st-rotation-14-binding-08-0000048967).
- [extrait] La page produit officielle annoncerait « release values ... from DIN 7 to 14 ». Non retrouvé à la lecture : à confirmer dans un navigateur.

### Tyrolia Attack 14 GW

Aucune nouvelle donnée officielle (masse, hauteur, plage) : pas de catalogue ni de notice trouvés.

- [extrait, revendeurs et forums] Plage 4-14 ; hauteur 17 mm (talon ; SkiTalk : 12 mm en butée) ; masse 1010 à 1025 g par fixation, une source dit 865 g. Non publiable comme donnée de marque.
- [extrait, tyrolia.com] La marque rappelle que les Attack demandent un contrôle de hauteur de semelle.
- head.com avait répondu 429 : non retenté.

### Salomon et Atomic Strive, Shift

Aucune valeur officielle. armadasnow.com (même groupe, mêmes plateformes) a répondu 429 sur les deux pages tentées : [Strive 14 GW](https://www.armadasnow.com/en-us/products/strive-14-gw-rd0027-202600), [Shift² 13 MN](https://www.armadasnow.com/en-us/products/n-shift-13-mn-rd0038-202600).

| Modèle       | Plage | Masse annoncée                                | Hauteur                                    | Nature                                                                                                                        |
| ------------ | ----- | --------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Strive 14 GW | 5-14  | 980 g ou 1002 g, par fixation                 | 19,6 mm (une autre source : 22 mm mesurés) | [extrait] revendeurs ; freins 90, 100, 115, 130 mm                                                                            |
| Shift² 13 MN | 6-13  | 920 g par fixation (une autre source : 885 g) | 24,2 mm                                    | [extrait] revendeurs et presse ; [Blister](https://blisterreview.com/industry-news/redesigned-24-25-shift2-binding-announced) |

La plage de la Strive 14 GW (5-14) et de la Shift² (6-13) apparaît aussi dans des extraits de pages Armada [extrait, officiel du groupe, modèles sous marque Armada].

### ATK Raider 13 Evo

- La page officielle [atkbindings.com](https://atkbindings.com/en-ca/products/raider-13-evo) a de nouveau répondu 429.
- [extrait] 370 g (base non précisée ; un revendeur : 382 g en 97 mm), plage 5-13, réglage de longueur 25 mm. Positions de cales : les sources divergent.

### Point de vigilance sur la première note

Le [robots.txt de Sport-Conrad](https://www.sport-conrad.com/robots.txt) interdit tout le site à ClaudeBot, anthropic-ai et Claude-Web [ouvert]. `bindings_and_mounting.md` cite pourtant une page produit de ce site pour la Raider : **retirer cette source** ou la faire relire par un humain.

## 3. Textes français

### Accès

- Légifrance non interrogé (refus lors de la première recherche).
- La lecture d'une reproduction tierce de l'article L111-7 (justice.pappers.fr) a été **bloquée par le contrôle du mode automatique** (« Unauthorized Access »). Elle n'a pas été contournée : **le texte exact de L111-7 et D111-7 et suivants doit être relu par un humain sur Légifrance.**
- CPI : lu sur WIPO Lex (organisation internationale officielle), version consolidée au **15 novembre 2019**. Des modifications postérieures sont possibles (un extrait signale une version de L342-3 changée après novembre 2021).

### Code de la propriété intellectuelle, bases de données [ouvert, version 2019]

Source : [WIPO Lex, FR592](https://www.wipo.int/wipolex/en/text/540561). Résumé, pas le texte intégral.

- L341-1 : protège le producteur dont la constitution, la vérification ou la présentation de la base atteste un investissement substantiel, indépendamment du droit d'auteur.
- L341-2 : conditions de bénéficiaires (nationalité ou établissement) ; contenu non détaillé ici.
- L342-1 : il peut interdire l'extraction et la réutilisation de la totalité ou d'une partie substantielle. Droits cessibles et licenciables.
- L342-2 : aussi les extractions répétées et systématiques de parties non substantielles qui excèdent manifestement l'usage normal.
- L342-3 : sur une base mise à disposition du public, il ne peut pas interdire notamment l'extraction d'une partie non substantielle par une personne ayant un accès licite (clause contraire nulle) ; autres exceptions (privé non électronique, enseignement, recherche, fouille à des fins de recherche non commerciale). Aucune ne vise un comparateur.
- L342-3-1 : les mesures techniques de protection efficaces sont protégées.
- L342-4 : la transmission en ligne n'épuise pas le droit.
- L342-5 : 15 ans à compter du 1er janvier suivant l'achèvement ou la mise à disposition ; un nouvel investissement substantiel relance le délai.
- L343-1 et suivants (procédure, sanctions) : non lus.

### Code de la consommation

- L111-7 [extrait] : définit les opérateurs de plateforme, dont la comparaison d'offres, et impose une information loyale, claire et transparente sur le référencement, le classement, le déréférencement, les liens contractuels ou capitalistiques et la rémunération.
- L111-7-1 [extrait] : abrogé depuis le 17 février 2024. Il visait les bonnes pratiques des grandes plateformes. **Ne pas le citer comme applicable.**
- D111-7 [extrait, et source secondaire déjà lue dans `price_tracking.md`] : modifié par le [décret n° 2024-753 du 7 juillet 2024](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049894761).
- D111-10 et suivants : selon `price_tracking.md`, l'ancienne numérotation des comparateurs ; D111-10 et D111-11 traitent désormais des avis de consommateurs. Non vérifié ici. D111-8 non lu.
- Fiche officielle à ouvrir à la main : [economie.gouv.fr, comparateurs en ligne](https://www.economie.gouv.fr/particuliers/emprunter-et-sassurer/comparateurs-en-ligne-quelles-sont-les-obligations-dinformation) [extrait seulement].

### Ce que cela demande à un comparateur gratuit et non affilié

D'après les extraits et les sources secondaires, à confirmer sur Légifrance :

1. Une rubrique accessible depuis toutes les pages : critères de classement, référencement et déréférencement, absence (ou existence) de lien et de rémunération, composition du prix, exhaustivité, fréquence de mise à jour.
2. En tête de chaque liste : critère de tri par défaut (sauf si c'est le prix), exhaustivité ou non, référencement payant ou non.
3. Prix total, avec les frais obligatoires dont la livraison et les taxes, ou leur mode de calcul.
4. Mention « Annonces » seulement pour un classement acheté : sans objet ici.
5. Amendes citées : jusqu'à 75 000 € (personne physique), 375 000 € (personne morale).

La gratuité et l'absence d'affiliation ne dispensent pas à coup sûr : la portée de « à titre professionnel » reste à faire trancher.

Côté bases de données (inférence) : ne pas reprendre une partie substantielle du catalogue d'une boutique, ni répéter des extractions qui dépassent l'usage normal, sans accord écrit ; ne pas contourner de protection.

## 4. Ce qui demande un humain

- Lire sur Légifrance L111-7, D111-7, D111-8 et la version actuelle de L342-1 à L342-5.
- Chercher sur Safety Gate.
- Relever dans un navigateur, ou demander aux marques : Strive, Shift², Attack 14 GW, Raider, plage Dynafit, masses LOOK.
- Retrouver la notice ou le catalogue Tyrolia d'environ 2022 pour la fixation du porteur du projet.

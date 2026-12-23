# Décisions

Chaque entrée dit ce qui est choisi, pourquoi, et ce qui ferait changer d'avis.

## 1. Chaque valeur porte sa source (22 décembre 2026)

Les fiches officielles ne mesurent pas la même chose, et certaines grandeurs seront estimées. Une valeur est donc `manufacturer`, `measured` ou `estimated`, avec source ou méthode, et sa base quand il y a ambiguïté. Le format refuse une valeur sans origine.

## 2. TypeScript partout, moteur physique compris (22 décembre 2026)

Le même calcul doit tourner dans le navigateur du visiteur et dans les tests. Un seul langage garde aussi le projet accessible aux contributeurs. Python aurait de meilleurs outils scientifiques, mais imposerait un serveur ou une réécriture. À revoir si le modèle dépasse ce qu'un navigateur calcule en moins d'une seconde.

## 3. Données dans des fichiers JSON du dépôt, sans base de données (22 décembre 2026)

L'historique Git montre qui a changé quel chiffre et quand, ce qui sert l'indépendance du projet. Pas de serveur, donc presque aucun coût. À revoir si le catalogue ralentit la construction du site.

## 4. Site statique (22 décembre 2026)

Un projet financé par des dons doit coûter presque rien à héberger. Choix prévu : Astro, hébergé chez Cloudflare. Astro 7 demande Node 22.23 au moins.

## 5. Le simulateur physique est mis de côté (23 décembre 2026)

Un moteur de flexion du ski sur la neige a été écrit et relu. Le calcul est juste, mais il a besoin de la rigidité, du cambre et du rocker chiffrés, que presque aucune marque ne publie. Avec des fourchettes à la place, la plupart des conclusions dépendaient de nos hypothèses. Aucune base ouverte de rigidités mesurées n'a été trouvée.

Le code, ses corrections et l'ancienne page sont sur la branche `moteur-physique` (trois tests y échouent encore). Il redevient utile pour un ski dont la rigidité est mesurée, ou si SoothSki, qui les mesure, donne son accord.

## 6. Méthode de travail avec Claude Code (22 décembre 2026)

Tirée des guides Anthropic lus ce jour :

| Recommandation                                                                                                                                                                                                                                                                                        | Application ici                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [Consignes courtes](https://code.claude.com/docs/en/memory), détails chargés au besoin                                                                                                                                                                                                                | `CLAUDE.md` court, règles par dossier dans `.claude/rules`                      |
| [Un critère de réussite vérifiable](https://code.claude.com/docs/en/best-practices)                                                                                                                                                                                                                   | `npm run check`, relancé automatiquement en fin de tour                         |
| [Journal, liste de fonctionnalités en JSON, une à la fois](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)                                                                                                                                                         | `docs/progress.md`, `docs/features.json`, skill `next-step`                     |
| [Séparer celui qui fait et celui qui juge](https://www.anthropic.com/research/harness-design-long-running-apps)                                                                                                                                                                                       | agents `physics-reviewer` et `data-verifier`                                    |
| Effort `medium` au départ pour [Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) et [Sonnet 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6), plus haut si le gain le justifie | Sonnet `medium` pour contrôler les fiches, Opus `xhigh` pour relire la physique |

Le guide Opus 5.6 précise que ses textes de prompt visent les applications qui appellent l'API et n'ont pas à être ajoutés à Claude Code. Ils ne sont donc pas recopiés ici.

Aucun serveur MCP n'est imposé aux contributeurs : rien dans le projet n'en a besoin pour l'instant.

## 7. Seulement des comparaisons fiables (23 décembre 2026)

Décision de la personne qui guide le projet : si une information manque, on réduit ce qu'on compare au lieu de la supposer.

| Grandeur                              | Comparer ? | Condition                                                                                   |
| ------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| Longueur, patin                       | oui        | Longueur toujours. Patin seulement si la marque dit pour quelle taille (bilan : `data-coverage.md`) |
| Spatule, talon                        | oui        | Donnés pour la taille choisie, sinon le dire                                                  |
| Rayon                                 | oui        | Même sorte de rayon des deux côtés : un rayon unique ne se compare pas à quatre rayons de zone |
| Poids                                 | parfois    | Même base connue des deux côtés : par ski ou par paire, avec ou sans fixation                  |
| Matériaux, type de rocker, montage    | en mots    | Ce que la marque publie, sans en déduire un comportement chiffré                               |
| Rigidité, torsion, accroche, amorti   | non        | Pas de donnée comparable ; l'écran le dit                                                     |
| Note globale                          | non        | Mélangerait des grandeurs sans rapport                                                        |

Le poids est la donnée à débloquer en premier. Dans la meilleure étude disponible, il explique à lui seul plus de 68 % des différences de classement en amorti ([Audet et al. 2025](https://d-nb.info/1378200616/34)). Or les libellés des marques empêchent souvent de le comparer, y compris entre nos deux skis pilotes.

## 8. Refaire le design de zéro, avec de vrais skis (23 décembre 2026)

La première page n'a pas plu du tout. Elle ne sert pas de point de départ. La personne veut voir les vrais skis : leur image ou leur décor.

Les photos et décors des marques sont protégés. Pour chaque marque, chercher dans l'ordre : un espace presse dont les conditions autorisent cet usage, une photo sous licence libre, un accord écrit, une photo prise par nous. Enregistrer l'origine et les conditions de chaque image comme pour un chiffre. Sans droit clair, ne pas publier l'image et proposer un lien vers la fiche officielle.

**Premier résultat** (`docs/ski-images.md`) : seul Fischer autorise clairement un site à montrer ses photos. Pour les skis sans photo, les maquettes montrent un schéma fait des seules valeurs publiées et le disent. Aucune forme de ski n'est inventée.

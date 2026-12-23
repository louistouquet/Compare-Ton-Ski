# Décisions

Chaque entrée dit ce qui est choisi, pourquoi, et ce qui ferait changer d'avis.

## 1. Chaque valeur porte sa source (22 décembre 2026)

Les fiches officielles ne mesurent pas la même chose, et certaines grandeurs seront estimées. Une valeur est donc `manufacturer`, `measured` ou `estimated`, avec source ou méthode, et sa base quand il y a ambiguïté. Le format refuse une valeur sans origine.

## 2. TypeScript partout, moteur physique compris (22 décembre 2026)

Le même calcul doit tourner dans le navigateur du visiteur et dans les tests. Un seul langage garde aussi le projet accessible aux contributeurs. Python aurait de meilleurs outils scientifiques, mais imposerait un serveur ou une réécriture. À revoir si le modèle dépasse ce qu'un navigateur calcule en moins d'une seconde.

## 3. Données dans des fichiers JSON du dépôt, sans base de données (22 décembre 2026)

L'historique Git montre qui a changé quel chiffre et quand, ce qui sert l'indépendance du projet. Pas de serveur, donc presque aucun coût. À revoir si le catalogue ralentit la construction du site.

## 4. Site statique (22 décembre 2026)

Un projet financé par des dons doit coûter presque rien à héberger. Choix prévu : Astro, hébergé chez Cloudflare. La première page utilise Vite seul : elle est unique, et Astro 7 demande un Node plus récent. Passage à Astro quand il y aura plusieurs pages.

## 5. Un modèle physique par étages (proposé, à confirmer par la recherche)

1. **Géométrie et équilibre** : surface portante, longueur de carre, rayon selon l'angle, leviers autour du pied, effet du recul de montage.
2. **Poutre sur neige** : le ski fléchit et se tord, la fixation rigidifie une zone, la neige résiste. Donne la répartition de pression et le rayon réel.
3. **Mouvement** : inertie en rotation, vibrations, réception de saut.

Chaque étage est utile seul et n'est publié qu'une fois validé. Un simulateur complet dès le départ serait plus spectaculaire, mais impossible à vérifier.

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

## 7. Une inconnue est une fourchette, jamais un chiffre (23 décembre 2026)

Rigidité, cambre, rocker et point de montage ne sont pas publiés. Le modèle tire des skis possibles dans des fourchettes et ne conclut que si l'écart dépasse 5 % et tient dans la grande majorité des tirages. Un second calcul, avec les mêmes inconnues pour les deux skis, dit si la conclusion vient des skis ou de nos hypothèses. À revoir dès qu'une paire est mesurée.

## 8. Pas d'accroche, d'amortissement ni de note globale (23 décembre 2026)

L'accroche dépend de la torsion, que le modèle ne calcule pas. L'amortissement n'est mesuré par personne pour ces skis. Une note globale mélangerait des grandeurs sans rapport. L'écran le dit au lieu de combler le vide.

# Explication visuelle et conception du prototype

## 1. Sites du classement Adveris : qu'est-ce qui est vraiment innovant, réutilisable, ou nuisible ?

### Takeaway
La page est un classement « totalement subjectif » de l'agence (10 sites en tête, daté du 01/01/2026). Le principe le plus utile pour nous est celui de Terminal Industries (le scroll fait passer un objet 3D réaliste à sa vue filaire « structure ») ; le défaut le plus répandu est une longue attente ou un écran vide avant tout contenu.

### Cited Findings
Le top 10 est présenté comme subjectif, tiré d'une veille Awwwards et X ; la page liste aussi un top 10 2025, les années antérieures et d'autres inspirations, non visitées une à une — [Adveris](https://www.adveris.fr/sites-internet-innovants-de-l-annee/)

Visites faites le 23/12/2026 dans le navigateur intégré, fenêtre d'environ 1200 x 900. « Observé » = vu en capture ; les « + / - » sont mon jugement.

- **1. Terminal Industries** — Observé : camion 3D en silhouette sur ciel d'aube, plein écran, menu en barre translucide ; en faisant défiler, le même camion devient un modèle filaire sur fond noir. + un seul objet suivi du début à la fin, le scroll change le mode de lecture (aspect puis structure). - barre de défilement horizontale visible à cette taille. — [site](https://terminal-industries.com/)
- **2. Microsoft AI** — Observé : fond en dégradé organique mouvant, titre serif centré, navigation en barre simple, bouton « Accessibility Mode » permanent en bas à gauche ; plus bas, grille d'articles à la mise en page éditoriale. + interrupteur d'accessibilité visible, typographie calme. - hero vide tant que le chargement n'est pas fini et bandeau cookies ; l'esthétique « dégradé doux + serif » est très imitée. — [site](https://microsoft.ai/)
- **3. Lando Norris** — Observé : portrait détouré avec casque filaire 3D superposé, lignes topographiques en fond ; plus bas, typographie géante mêlant serif et grotesque, signature vert acide dessinée par-dessus. + un motif propre au sujet (lignes, signature) partout, identité impossible à confondre. - le texte superposé devient illisible à certains moments du scroll. — [site](https://landonorris.com/)
- **4. Bruno Simon** — Observé : monde 3D isométrique dans lequel on conduit un véhicule ; au chargement, aucune interface textuelle. + l'interaction est la navigation, très mémorable. - contenu invisible sans jouer ; inadapté à quelqu'un qui veut comparer deux produits. — [site](https://bruno-simon.com/)
- **5. Glenn Catteeuw** — Observé : écran d'entrée typographique, bouton « Enter » et « Enter without sound » ; puis liste géante de projets en capitales condensées sur un paysage de montagne 3D. + choix du son laissé à l'utilisateur, hiérarchie typographique très nette, la liste est le menu. - porte d'entrée avant le contenu. — [site](https://glenncatteeuw.com/)
- **6. 1X** — Observé : écran gris foncé encore vide après 6 à 10 s (accueil et /neo), alors que le texte de la page est bien présent dans le DOM (NEO, rubriques Utility, Design, Companion, Intelligence, FAQ). Rendu visuel non observé. - contenu masqué en attendant les animations ; certains titres sont découpés lettre par lettre, ce qui ressort lettre par lettre dans le texte extrait. — [site](https://www.1x.tech/neo)
- **7. Symphony of Vines (Unseen)** — Observé : portail de château en 3D, lumière volumétrique, ambiance sépia, encart « Accept and continue » (non accepté, donc expérience non parcourue). + direction artistique cohérente avec le récit. - porte de consentement, texte minuscule et peu contrasté. — [site](https://symphonyofvines.unseen.co/)
- **8. Ribbit** — Observé : d'abord un aplat violet avec un point ; après scroll, page claire, personnages 3D, vidéo, texte courbe. + mouvement avec une personnalité propre. - écran vide pendant plusieurs secondes, grands vides dans la page. — [site](https://ribbit.dk/)
- **9. Sun Metalon** — Observé : thème brun sombre, navigation en cellules de grille filaire, « Scrap In. → Supply Out. » comme schéma typographique, nom géant en bas. + la mise en page « dessin technique » (filets, cases) convient à un sujet industriel. - écran noir au début et après scroll (sections en attente d'animation), défilement horizontal parasite. — [site](https://sunmetalon.com/)
- **10. Ponpon Mania** — Observé : BD interactive très colorée, bouton « découvrir », page « chapitres », choix refuser/accepter les cookies clair. + univers dessiné sur mesure, à l'opposé du gabarit. - chargement de plus de 8 s (écran avec seul logo). — [site](https://ponpon-mania.com/fr)

Deux sites du top 2025 ouverts pour contrôle : [Kaizen](https://kaizen.makemepulse.com/) affiche un écran « click to start » après chargement ; [Igloo](https://www.igloo.inc/) était toujours sur son indicateur de chargement après plus de 20 s ici.

### Inferences
- Reprendre comme principes : (a) un seul objet, le ski, persistant à l'écran, dont on change la « couche de lecture » (aspect, structure en coupe, raideur, pression sur la neige) ; (b) motif graphique tiré du domaine (lignes de niveau, cotes, traces) ; (c) contrôles son/mouvement/accessibilité visibles ; (d) typographie très hiérarchisée plutôt que des cartes.
- Ne pas reprendre : écran de chargement ou d'entrée, scroll qui masque le contenu avant de l'animer, navigation par jeu, texte superposé à la 3D.
- Un comparateur est un outil : le premier écran doit être utilisable avant que la 3D soit chargée.

### Gaps
- Temps de chargement et écrans vides mesurés à l'œil dans le navigateur intégré (volet possiblement en arrière-plan, qui ralentit les animations) : ce ne sont pas des mesures de performance.
- Pas de test mobile, clavier ni mouvement réduit sur ces sites ; typographies non identifiées par leur nom ; son non écouté.

## 2. Explications interactives de la physique et conception de la comparaison

### Takeaway
Ce qui enseigne : une variable à la fois, un objet simple avant l'objet complet, un curseur à côté de la phrase qui l'explique. Pour comparer deux skis : superposer les courbes à la même échelle et afficher la différence calculée ; garder le côte à côte (idéalement en miroir) pour les formes 3D.

### Cited Findings
- L'article « Bicycle » de Ciechanowski (environ 15 500 mots) va d'une caisse en bois poussée par une force jusqu'au cadre complet : Forces, Moments, équilibres, stabilité, roues, cadre simple, flexion, contraintes. Chaque démonstration a un curseur ; la vue se fait tourner à la souris ; les mots du texte (force, curseur) portent la couleur de l'élément correspondant du dessin. L'auteur annonce qu'il a volontairement retiré frottement et traînée pour isoler les forces montrées — [Bicycle](https://ciechanow.ski/bicycle/)
- Sa section « Bending » explique la flexion d'une poutre : curseur de moment, choix du métal, lignes colorées montrant compression et traction, fibre neutre en pointillés, puis coloration des contraintes — [Bicycle](https://ciechanow.ski/bicycle/)
- Red Blob Games construit ses tutoriels par étapes : schéma, algorithme, puis interaction où le lecteur modifie les entrées et voit les sorties (points déplaçables, nombres que l'on fait glisser, calques affichables) — [Making of: line drawing](https://www.redblobgames.com/making-of/line-drawing/)
- Distill : faire prédire une tendance avant de montrer les données améliore le rappel et la compréhension (Kim et al. 2017) ; les quiz avec retour aident la mémorisation ; mots et images complémentaires valent mieux que l'un seul (Mayer). Limites : seule une fraction des lecteurs interagit (donnée du New York Times), le débat animation contre image fixe n'est pas tranché, et l'évaluation empirique des articles interactifs est limitée — [Distill, Communicating with Interactive Articles](https://distill.pub/2020/communicating-with-interactive-articles/)
- The Pudding (guide 2017 environ) : le scrollytelling marche surtout quand un seul graphique reste à l'écran et change ; il faut coder explicitement l'état de chaque étape car les lecteurs sautent ; le format pas à pas est plus simple ; penser mobile d'abord — [How to make dope shit, part 3](https://pudding.cool/process/how-to-make-dope-shit-part-3/)
- Étude contrôlée (Ondov et al., InfoVis 2018), tâches « plus grand écart » et « corrélation » sur barres, pentes, donuts : superposé > côte à côte horizontal > empilé vertical ; le côte à côte en miroir et la transition animée ont aussi donné des gains dans certains cas. Les auteurs disent qu'aucune règle simple ne ressort pour toutes les tâches — [Face to Face](https://cs.au.dk/~elm/pdf/face2face.pdf)
- Revue de 127 articles (L'Yi et al.) : pour reconnaître une relation précise, l'encodage explicite (tracer la différence) est le plus efficace ; la superposition rend visibles les petits écarts mais souffre du recouvrement ; le côte à côte préserve la lecture de chaque objet mais fait travailler la mémoire ; l'encodage explicite seul fait perdre le contexte, d'où les mises en page hybrides ; l'animation est à éviter pour détecter de grands écarts — [Comparative Layouts Revisited](https://arxiv.org/pdf/2009.00192)
- La même revue : en côte à côte, utiliser les mêmes échelles d'axes et fournir des repères correspondants ; sur mobile, afficher deux vues côte à côte est parfois impossible — [Comparative Layouts Revisited](https://arxiv.org/pdf/2009.00192)

### Inferences (propositions pour le prototype)
- Graphiques (raideur EI(x), cambrure, pression sur la neige, rayon) : deux courbes superposées, même axe des abscisses (position le long du ski), plus un bandeau « différence A - B » en dessous.
- Curseur spatial partagé : survoler x sur un graphique place une coupe au même x sur les deux skis 3D et surligne la phrase d'explication (vues liées).
- 3D : par défaut deux skis parallèles en miroir ; en option un « fantôme » filaire du ski B sur le ski A ; éviter deux surfaces opaques superposées.
- Une bascule animée A/B convient aux petits écarts seulement, et jamais comme unique moyen.
- Progression à la Ciechanowski : poutre qui plie, puis cambre, puis ski sur neige dure, puis carre et angle, puis comparaison. Avant de montrer le résultat : « à votre avis, lequel plie le plus au patin ? ».

### Gaps
- Aucune étude trouvée qui compare des mises en page pour des objets 3D déformables ; les résultats ci-dessus portent sur des graphiques 2D.
- Le bienfait des vues liées sur l'apprentissage n'est pas démontré par les sources ouvertes (Distill le dit sans étude à l'appui).

## 3. Pile web 3D (état au 23/12/2026)

### Takeaway
Three.js 0.188 ; WebGPURenderer retombe seul sur WebGL 2 mais le manuel le dit encore expérimental. Pour un maillage de ski déformé par une poutre, le calcul est très léger : WebGLRenderer classique suffit, dans un îlot Astro chargé à la demande, avec un SVG 2D comme version de base.

### Cited Findings
- Dernière version npm de three : 0.188.0 — [registre npm](https://registry.npmjs.org/three/latest). Versions r188 (21 décembre), r187 (30 octobre), r186 (24 septembre) ; r188 modifie WebGPURenderer (compileAsync réécrit, GPUTimer, dithering) — [releases](https://github.com/mrdoob/three.js/releases)
- WebGPURenderer : WebGPU par défaut, repli automatique WebGL 2, initialisation asynchrone (setAnimationLoop ou await renderer.init()), option forceWebGL. ShaderMaterial, onBeforeCompile et EffectComposer ne sont pas pris en charge (il faut TSL). Statut encore expérimental ; WebGLRenderer reste maintenu et recommandé pour les applications purement WebGL 2, sans grandes nouveautés prévues — [manuel WebGPURenderer](https://threejs.org/manual/#webgpurenderer)
- Mise à jour par image : on ne peut pas redimensionner un tampon ; on réécrit son contenu, on met needsUpdate = true, et on recalcule les volumes englobants si besoin — [manuel, How to update things](https://threejs.org/manual/#how-to-update-things)
- Support WebGPU (résumé de recherche, pages non ouvertes, à revérifier) : activé dans Safari 26 (iOS 26 et suivants), Chrome Android 12+ sur GPU Qualcomm/ARM depuis la version 121, Firefox Windows depuis 141 et macOS Apple Silicon depuis 145 ; Firefox Android et Linux pas en version stable — [threejsresources](https://threejsresources.com/webgpu/browser-support), [gpuweb, Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- Astro : version npm 7.5.3 — [registre npm](https://registry.npmjs.org/astro/latest). Les îlots gardent la page en HTML statique ; client:load, client:idle, client:visible — [Astro islands](https://docs.astro.build/en/concepts/islands/). client:only saute le rendu serveur, client:media hydrate selon une media query, client:visible accepte un rootMargin — [directives](https://docs.astro.build/en/reference/directives-reference/)
- WCAG 2.3.3 (niveau AAA) : les animations de mouvement déclenchées par l'interaction doivent pouvoir être désactivées sauf si essentielles ; techniques : prefers-reduced-motion en CSS (C39) et en JavaScript (SCR40) — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- Mesure maison (script dans le navigateur, PC 12 cœurs, Chrome 156) : 100 nœuds de poutre interpolés vers 4 800 sommets avec normales = environ 0,3 ms par image en JavaScript. Calcul seul : ni envoi au GPU, ni rendu, ni solveur inclus.

### Inferences
- Sur téléphone moyen, en supposant un processeur 5 à 10 fois plus lent que ce PC (hypothèse non mesurée), 1,5 à 3 ms par image, dans un budget de 16 ms. La faisabilité n'est pas le risque ; le remplissage des pixels (ombres, neige, post-traitement, densité d'écran) l'est davantage. Limiter pixelRatio à 2 et ne redessiner que si quelque chose change.
- Ne pas utiliser de squelette ni de shader : écrire les positions dans un BufferAttribute (DynamicDrawUsage) depuis w(x) (flèche) et theta(x) (torsion) du solveur. Solveur statique recalculé seulement quand un paramètre change.
- Les flèches réelles sont petites à l'écran : prévoir une amplification verticale, toujours affichée (« déformation x3 »).
- Recommandation : WebGLRenderer pour le prototype (rien ici ne demande du calcul GPU), rendu isolé derrière un module pour migrer plus tard.
- Accessibilité : la 3D est une vue en plus. Base : profil SVG (flèche le long du ski), tableau de valeurs, phrase de synthèse, présents dans le HTML statique ; ils servent aussi de repli sans WebGL. Toutes les commandes en éléments HTML natifs (range, radio, boutons de vue « profil / dessus / face » en remplacement de la rotation à la souris), annonce des résultats en aria-live, mouvement réduit = états finaux sans transition ni caméra animée. Les trois premiers canvas inspectés sur Bicycle n'avaient pas d'aria-label : ne pas copier ce point.

### Gaps
- Aucune mesure sur un vrai téléphone et aucun benchmark publié trouvé pour ce cas ; à mesurer dès le prototype.
- Poids du paquet three (WebGL contre WebGPU) non mesuré.

## 4. Montrer l'incertitude et servir débutant et expert

### Takeaway
Afficher une fourchette chiffrée avec le mot « estimé » fait passer l'incertitude avec peu de perte de confiance ; une réserve verbale vague fait pire. Pour deux publics : deux niveaux de divulgation au maximum, réponse en clair d'abord, détails à la demande.

### Cited Findings
- van der Bles et al. (PNAS 2020 ; 5 expériences dont une sur BBC News, 5 780 participants) : la fourchette chiffrée signale l'incertitude avec peu de perte de confiance ; une réserve verbale longue réduit davantage la confiance ; un simple mot comme « estimé » est peu remarqué (résumé de recherche, texte non ouvert) — [dépôt Cambridge](https://www.repository.cam.ac.uk/handle/1810/304699), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7149229)
- Fernandes et al. (CHI 2018, décisions de bus avec enjeu) : des dotplots de quantiles à 50 points donnent des décisions à environ 97 % de l'optimum, 5 points de plus que sans information, et plus régulières ; l'incertitude en texte fait moins bien (résumé de recherche) — [PDF](https://mucollective.northwestern.edu/files/2018-UncertainBusDecisions-CHI.pdf)
- Kale, Kay, Hullman (2020) : les affichages qui donnent la meilleure estimation de la taille d'un effet ne sont pas ceux qui donnent les meilleures décisions ; ajouter la moyenne biaise un peu en faisant négliger l'incertitude ; beaucoup d'utilisateurs suivent des heuristiques — [arXiv 2007.14516](https://arxiv.org/abs/2007.14516)
- Correll et Gleicher (2014) : avec des barres d'erreur sur histogramme, les valeurs dans la barre paraissent plus probables ; dégradés et violons sont proposés à la place (résumé de recherche) — [article](https://graphics.cs.wisc.edu/Papers/2014/CG14/Error%20Bars%20Considered%20Harmful%20Exploring%20Alternate%20Encodings%20for%20Mean%20and%20Error.pdf)
- NN/g : montrer d'abord l'essentiel, le reste à la demande avec un libellé clair ; deux niveaux sont le maximum pratique ; un seul chemin vers le détail ; tester avec de vrais utilisateurs — [Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- Effet d'inversion d'expertise : un guidage qui aide les novices peut gêner les experts (résumé de recherche) — [Kalyuga 2007](https://link.springer.com/article/10.1007%2Fs10648-007-9054-3)

### Inferences
- Courbes : bande d'incertitude en dégradé autour de la ligne estimée ; valeurs constructeur en trait plein, estimées en bande ; légende « manufacturer / measured / estimated » avec forme et texte, pas seulement la couleur.
- Verdict de comparaison : si les fourchettes rendent l'écart indiscernable, le dire (« pas de différence démontrable ») au lieu de désigner un gagnant. Calculer l'incertitude sur la différence A - B en tenant compte des erreurs communes aux deux skis (même modèle), sinon on la surestime.
- Formulation : « Raideur au patin estimée : 210 N·m² (entre 180 et 240) » (chiffres fictifs, format seulement). Pour le débutant, fréquences imagées plutôt qu'écarts-types : « dans 8 cas sur 10, A est plus raide que B ».
- Deux niveaux : « En clair » (phrase, 3D, une courbe) et « Détails » (toutes les courbes, hypothèses, sources, unités), un interrupteur mémorisé, même URL et mêmes objets ; le glossaire s'ouvre sur le terme.

### Gaps
- Aucune étude trouvée sur l'incertitude de sorties d'un modèle mécanique ni sur la compréhension par des skieurs.
- Les seuils de différence perceptible à ski (quel écart de raideur se sent ?) relèvent d'une autre note ; sans eux, le verdict ne doit pas parler de ressenti.

## 5. Ce qui fait « site générique ou fait par une machine », et comment l'éviter

### Takeaway
Les marqueurs sont connus et listés ; les éviter ne suffit pas. Ce qui distingue les bons sites vus ici : une idée visuelle tirée du sujet et un objet réel au centre.

### Cited Findings
- Guide Anthropic : éviter Inter, Roboto, Arial et polices système (et la convergence vers Space Grotesk), dégradés violets sur blanc, palettes timides, micro-interactions dispersées, mises en page prévisibles ; préférer une police affirmée avec grands contrastes de graisse et de taille, une couleur dominante et des accents nets, un mouvement orchestré, une profondeur d'arrière-plan liée au thème — [Prompting for frontend aesthetics](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)
- Catalogue Impeccable : petit surtitre au-dessus des titres, badge au-dessus du hero, titre hero surdimensionné, serif italique d'affiche, grilles de cartes identiques, cartes imbriquées, mise en page « gros chiffres », sections numérotées, verre dépoli, halos et dégradés radiaux, texte en dégradé, mode sombre à accents lumineux, fonds crème, gris sur couleur, points pulsants, bandeaux défilants, rebonds ; et côté texte : tirets cadratins en excès, slogans génériques, formules en opposition forcée — [impeccable.style/slop](https://impeccable.style/slop/)
- Sites forts observés : lignes topographiques et signature propres au pilote ([Lando Norris](https://landonorris.com/)), grille « dessin technique » ([Sun Metalon](https://sunmetalon.com/)), monde illustré sur mesure ([Ponpon Mania](https://ponpon-mania.com/fr)), typographie comme navigation ([Catteeuw](https://glenncatteeuw.com/)), objet unique vu en plein puis en filaire ([Terminal](https://terminal-industries.com/))

### Inferences
- Direction proposée : la « fiche d'atelier / relevé de montagne ». Cotes, échelles graduées, coupe du ski, lignes de niveau servant à quelque chose (cote, pente), fond neige mat froid (ni crème ni noir néon), deux couleurs de skis A et B constantes partout (texte, courbes, 3D), une troisième réservée à l'incertitude.
- Les visuels sont produits par le modèle (déformée réelle, carte de pression, trace de carre) plutôt que par des images décoratives ou générées.
- Textes : phrases vérifiables avec chiffres sourcés ; aucune promesse vague.
- Outillage : passer la maquette au contrôle Impeccable, mais partir d'une direction propre au ski, pas d'une liste d'interdits.

### Gaps
- Ces listes viennent de praticiens et d'un éditeur d'outil, pas d'études mesurant la perception « générique » par le public.

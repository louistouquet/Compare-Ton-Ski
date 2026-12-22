---

paths:

- "src/physics/**"
- "tests/physics/**"

---

- Unités SI dans tout le calcul. Convertir à l'entrée et à l'affichage, avec l'unité dans le nom (`lengthM`, `forceN`).
- Fonctions pures, sans accès réseau, fichier ou DOM : le même moteur tourne dans le navigateur et dans les tests.
- Chaque équation cite sa source (article, numéro d'équation) et son domaine de validité.
- Chaque modèle a trois sortes de tests : une solution analytique connue, un cas limite (charge nulle, ski infiniment rigide) et une comparaison à une mesure publiée quand elle existe.
- L'incertitude des entrées est propagée jusqu'au résultat. Si deux skis ne sont pas distinguables, le résultat le dit.

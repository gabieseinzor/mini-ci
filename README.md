# Mini CI : projet d'entraînement GitHub Actions

Petite app Vue (calculateur de prix) avec lint, tests et build,
pour s'entraîner à l'intégration continue.

## Lancer en local
    npm install
    npm run lint
    npm test
    npm run build

## Mise en place
1. Créer un repo GitHub vide, puis `git init`, `git add .`, `git commit`, `git push` sur `main`.
2. Onglet **Actions** : le workflow `CI` doit passer au vert.

## Exercices
1. **Branche + PR** : crée `feature/test-rouge`, pousse, ouvre une PR vers `main`.
2. **Test rouge** : dans `src/utils/prix.test.js`, change `120` en `121`. Pousse. Le job doit échouer à l'étape *Tests*, l'étape *Build* ne doit pas s'exécuter.
3. **Lint rouge** : dans `src/main.js`, ajoute `const inutile = 1`. Le job doit échouer à l'étape *Lint*, avant les tests (étapes rapides d'abord).
4. **Corrige** et vérifie que la PR repasse au vert.
5. **Protéger main** : Settings → Branches → règle sur `main` : PR obligatoire + check `ci` requis. Essaie ensuite de merger une PR rouge.
6. **Bonus** : ajoute un trigger sur tag (`tags: ['v*']`) et un job `build-docker`.
7. **Bonus** : ajoute un test sur une fonction `fraisDePort(prix)` que tu écris toi-même.

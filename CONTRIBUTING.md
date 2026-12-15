# Contribuer à Idle RPG

Ce document décrit comment on travaille sur le projet : branches, commits, pull requests, review et versions. Le cahier des charges reste la référence pour le contenu du jeu.

## Démarrer

Prérequis : Node.js 22 ou plus (la version exacte est dans `.nvmrc`).

```bash
npm install
npm run dev        # serveur de développement
npm run check      # tout ce que la CI vérifie : format, lint, types, tests
```

| Commande               | Rôle                                                       |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Lance le jeu en local avec rechargement à chaud.           |
| `npm test`             | Lance Vitest en mode surveillance.                         |
| `npm run test:run`     | Lance les tests une seule fois (comme la CI).              |
| `npm run lint`         | ESLint, avec règles TypeScript strictes. Zéro warning.     |
| `npm run lint:fix`     | Corrige automatiquement ce qu'ESLint sait corriger.        |
| `npm run format`       | Formate tout le code avec Prettier.                        |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers.           |
| `npm run typecheck`    | Vérifie les types (`tsc`, mode `strict`).                  |
| `npm run build`        | Construit la version de production dans `dist/`.           |
| `npm run check`        | Format, lint, types et tests : à lancer avant chaque push. |

Avec VS Code, installe les extensions recommandées (ESLint, Prettier, Vitest) : le code se formate à chaque sauvegarde.

## Le cycle d'un sous-élément

1. **Issue** : chaque sous-élément 0.X.Y a une issue avec des critères d'acceptation. On ne code rien sans issue.
2. **Branche** : on part toujours de `main` à jour.
3. **Code et tests** : petits commits, tests de la logique de jeu au fur et à mesure.
4. **Pull request** : on remplit le template, la CI doit être verte.
5. **Review** : Claude relit la PR et rend un verdict (voir plus bas).
6. **Merge** : en « Squash and merge », puis on supprime la branche.
7. **Validation** : une fois mergé, l'issue est fermée et on peut poser le tag de version.

## Branches

`main` est toujours stable : le code y compile et les tests passent. On ne pousse jamais directement dessus, tout passe par une PR.

Nom des branches : `type/version-description-courte`, en minuscules avec des tirets.

| Type        | Exemple                          | Usage                                       |
| ----------- | -------------------------------- | ------------------------------------------- |
| `feat/`     | `feat/0.1.1-statistiques`        | Nouveau sous-élément ou nouvelle fonction.  |
| `fix/`      | `fix/sauvegarde-version-absente` | Correction de bug.                          |
| `refactor/` | `refactor/formule-xp`            | Réorganisation du code sans changer le jeu. |
| `test/`     | `test/combat-cas-limites`        | Ajout ou correction de tests uniquement.    |
| `docs/`     | `docs/contributing`              | Documentation.                              |
| `chore/`    | `chore/maj-dependances`          | Outillage, dépendances, configuration, CI.  |

Une branche = une issue = une PR. Une PR doit rester petite : si elle dépasse quelques centaines de lignes, c'est sans doute qu'elle couvre plusieurs sous-éléments.

## Commits : Conventional Commits

Format : `type(portée facultative): description à l'impératif`

```
feat(personnage): ajouter les gains de stats par niveau
fix(sauvegarde): ignorer une sauvegarde sans champ version
test(xp): couvrir le passage de plusieurs niveaux d'un coup
refactor: extraire la courbe d'XP dans les données
docs: expliquer la migration de sauvegarde
chore: mettre à jour Vitest
```

Types : `feat`, `fix`, `refactor`, `test`, `docs`, `style` (formatage pur), `chore`, `ci`, `perf`.

Règles :

- Un commit fait une seule chose et laisse le projet dans un état qui compile.
- La description dit **quoi**, le corps du message (facultatif) dit **pourquoi**.
- Un changement qui casse la compatibilité (par exemple le format de sauvegarde sans migration) se signale par `!` : `feat(sauvegarde)!: ...`.

Comme les PR sont mergées en « Squash and merge », le **titre de la PR** devient le commit sur `main` : il doit lui aussi suivre ce format.

## Pull requests

- Le titre suit Conventional Commits.
- La description suit le template : ce que fait la PR, la section du cahier, comment tester, et `Closes #N` pour fermer l'issue au merge.
- La CI doit être verte avant de demander une review. Une PR rouge n'est pas relue.
- Ouvre la PR en brouillon (draft) si tu veux un avis avant d'avoir fini.

## Review

Claude relit chaque PR et laisse des commentaires sur les lignes concernées, puis un commentaire de verdict :

- **✅ OK pour merge** : la PR peut être mergée.
- **🔁 À corriger** : des points bloquants sont à traiter avant le merge.

Les commentaires sont classés ainsi :

- **Bloquant** : bug, test manquant sur de la logique de jeu, écart avec le cahier ou les critères de l'issue.
- **Suggestion** : amélioration conseillée, non bloquante.
- **Question** : pour comprendre un choix, ou pour te faire réfléchir à un cas.

Le but est d'apprendre : chaque commentaire explique le **pourquoi**. Claude ne donne pas la solution toute faite, sauf si tu la demandes.

Pour répondre à une review : pousse de nouveaux commits sur la même branche (pas de force-push pendant la review, pour garder l'historique des échanges), réponds aux commentaires, puis redemande une relecture.

> Claude passe par ton compte GitHub, et GitHub interdit d'approuver sa propre PR. Le verdict est donc un commentaire et non une « Approve » officielle.

## Tests

- Toute la logique de jeu (formules, combat, XP, sauvegarde) est testée avec Vitest.
- Les fichiers de test s'appellent `*.test.ts` et sont placés à côté du code testé.
- Un test vérifie un comportement, pas une implémentation : « un personnage niveau 1 qui gagne assez d'XP passe niveau 2 », plutôt que « la fonction appelle telle autre fonction ».
- Tout ce qui dépend du hasard ou de l'heure doit pouvoir être contrôlé dans un test.

## TypeScript

Le projet est en mode `strict`, avec `noUncheckedIndexedAccess` : lire `tableau[i]` ou `objet[clé]` renvoie un type qui peut être `undefined`, et il faut le gérer. C'est contraignant au début, mais ça évite beaucoup de bugs sur les données de jeu.

`any` est interdit par le lint. Si tu ne connais pas un type, préfère `unknown` et vérifie-le.

## Versions et CHANGELOG

- Chaque PR ajoute une ligne dans la section « Non publié » de `CHANGELOG.md`.
- Quand un sous-élément 0.X.Y est validé et mergé, on déplace ces lignes sous un titre de version, on met à jour `version` dans `package.json`, puis on pose un tag sur `main` :

```bash
git switch main && git pull
git tag -a v0.1.1 -m "v0.1.1"
git push origin v0.1.1
```

Le tag `v0.X.0` marque la fin d'une grande famille (par exemple `v0.1.0` quand toute la 0.1 est validée).

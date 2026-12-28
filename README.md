# TaskFlow

Application web d'apprentissage construite avec **Angular 22** : gestion d'une liste de tâches et complétion d'un profil utilisateur.

## Fonctionnalités

- **Tâches** : ajouter, cocher / décocher, supprimer, vider la liste (état réactif avec Signals)
- **Service partagé** : `TaskService` centralise la logique des tâches et est injecté dans le composant `TaskList`
- **API publique** : consommation de JSONPlaceholder avec `HttpClient` et affichage des données reçues
- **Profil** : formulaire avec email validé par Signals et nom géré par `ngModel`, confirmation dans une modale réutilisable (`ng-content`)
- **Communication enfant → parent** : le formulaire envoie le profil au composant racine via `output()`
- **Interface** : header sticky, navigation par sections, footer, design responsive

## Stack technique

- Angular 22 (composants standalone)
- TypeScript
- SCSS + variables CSS
- Vitest pour les tests unitaires

## Structure du repository

```
Taskflow/
├── README.md          # Vue d'ensemble du projet (ce fichier)
└── front-end/
    ├── README.md      # Documentation technique Angular détaillée
    └── src/           # Code de l'application
```

## Démarrer le projet

```bash
cd front-end
npm install
npm start
```

Puis ouvrir [http://localhost:4200](http://localhost:4200).

## Tests et build

```bash
cd front-end
npx ng test --watch=false
npm run build
```

## Ce qui a été mis en pratique

- `signal()`, `computed()`, `effect()`, `set()` / `update()`
- Services et injection de dépendances (`@Injectable({ providedIn: 'root' })`, `inject()`)
- Formulaires template-driven avec `[(ngModel)]` et validation
- Modèle de données TypeScript (`Profile`) et `output()` enfant → parent
- Projection de contenu avec `<ng-content />` et composant `Modal` réutilisable (`input()` / `output()`)
- Consommation d'une API REST avec `HttpClient` (`provideHttpClient()`, `Observable`, `subscribe`)
- Pipe personnalisé, nouvelle syntaxe `@if` / `@for`
- Architecture en composants standalone et styles SCSS scopés
- Design system avec variables CSS et mise en page responsive

## Documentation

La documentation détaillée du front-end Angular est disponible dans [front-end/README.md](front-end/README.md).

## Auteur

Développé par **ELMAHI Ayyoub** · 2027

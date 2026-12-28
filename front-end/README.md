# TaskFlow · Front-end Angular

> Documentation technique détaillée de l'application Angular.
> Vue d'ensemble du projet : [README principal](../README.md).

Application web d'apprentissage construite avec **Angular 22** (composants standalone, Signals, formulaires template-driven).
Elle permet de gérer une liste de tâches et de compléter un profil utilisateur.

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Ce qui a été mis en pratique](#ce-qui-a-été-mis-en-pratique)
- [Structure du projet](#structure-du-projet)
- [Démarrer le projet](#démarrer-le-projet)
- [Tests](#tests)
- [Journal des modifications](#journal-des-modifications)

## Aperçu

| Section | Contenu |
| --- | --- |
| **Accueil** | Carte de bienvenue avec badge, description et boutons de navigation |
| **Tâches** | Liste de tâches réactive : ajouter, cocher, supprimer, vider |
| **Profil** | Formulaire avec email (Signals) et nom (ngModel) + validation |
| **À propos** | Présentation des notions utilisées dans le projet |

La page est structurée avec un **header sticky**, un **main** et un **footer**, et est **responsive** (mobile, tablette, desktop).

## Fonctionnalités

- **Gestion des tâches** (Signals + service)
  - Toutes les opérations sont centralisées dans `TaskService`
  - Ajouter une tâche (`update`)
  - Cocher / décocher une tâche (`update` + `map`)
  - Supprimer une tâche (`update` + `filter`)
  - Vider la liste (`set`)
  - Compteur de tâches en direct
  - `effect()` qui journalise les changements du signal
  - `TaskList` injecte le service avec `inject()` et lit `tasks` en lecture seule (`asReadonly()`)

- **Formulaire de profil**
  - Email géré par un **signal** + validation avec `computed()` (format `nom@domaine.com`)
  - Nom géré par **ngModel** (`[(ngModel)]`) avec validation `required`, `dirty`, `touched`
  - Aperçu en direct des valeurs
  - Enregistrement conditionnel + réinitialisation
  - Le profil validé est **envoyé au parent** via `output()` : `ProfileForm` (enfant) → `App` (parent)

- **API publique** (`ApiTasks`)
  - Consommation de **JSONPlaceholder** (`/todos?_limit=5`), API gratuite sans clé
  - Appel HTTP via `HttpClient` dans `ApiService` (`getTodos()` retourne un `Observable`)
  - Affichage des données reçues : états chargement, erreur, liste des tâches
  - Bouton « Recharger » pour relancer l'appel

- **Modale réutilisable** (`Modal`)
  - Titre reçu par `input()` : `<app-modal title="...">`
  - Contenu HTML projeté par le parent avec `<ng-content />`
  - Fermeture par le bouton ✕, le clic sur le fond ou l'événement `(closed)`
  - Utilisée dans `App` pour confirmer l'enregistrement du profil

- **Interface**
  - Design system simple : variables CSS (couleurs, rayons, ombres)
  - Header avec navigation par ancres et actions (renommer / supprimer)
  - Footer avec liens et crédit
  - Entièrement responsive

## Ce qui a été mis en pratique

| Notion Angular | Où |
| --- | --- |
| `@Component` standalone | Tous les composants |
| `signal()`, `asReadonly()` | `TaskService`, `profile-form` |
| `computed()` | Validation de l'email, message d'erreur |
| `effect()` | Journalisation des tâches |
| `set()` / `update()` | `TaskService` (liste des tâches) |
| Service + injection de dépendances (`@Injectable({ providedIn: 'root' })`, `inject()`) | `TaskService` injecté dans `TaskList` |
| `@if` / `@for` (nouvelle syntaxe) | Templates |
| `[(ngModel)]` (FormsModule) | Nom du profil, nouvelle tâche |
| Validation template-driven (`ngModel`, `required`, `errors`) | Formulaire de profil |
| `output()` (communication enfant → parent) | `ProfileForm` → `App` |
| `input()` (données parent → enfant) | `Modal` (titre) |
| `<ng-content />` (projection de contenu) | `Modal` utilisé dans `App` |
| `HttpClient` + `provideHttpClient()` | `ApiService`, `app.config.ts` |
| Consommation d'une API REST (`Observable`, `subscribe`) | `ApiTasks` → JSONPlaceholder |
| Pipe personnalisé | `task-color-pipe.ts` |
| Interpolation & property binding | Tous les templates |
| Styles SCSS scopés + variables CSS | Tous les composants |
| Responsive (media queries, `clamp()`) | Styles globaux et composants |

## Structure du projet

```
front-end/
├── src/
│   ├── styles.css                     # Styles globaux + variables de design
│   ├── index.html
│   ├── main.ts
│   └── app/
│       ├── app.ts                     # Composant racine
│       ├── app.html                   # Header / main / footer
│       ├── app.css                    # Mise en page générale
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── home/                      # Section Accueil
│       ├── about/                     # Section À propos
│       ├── task-list/                 # Liste de tâches (Signals + TaskService)
│       ├── profile-form/              # Formulaire (Signal + ngModel)
│       ├── models/
│       │   ├── profile.model.ts        # Modèle de données Profile
│       │   ├── task.model.ts           # Modèle de données Task
│       │   └── api-todo.model.ts       # Modèle de données de l'API
│       ├── modal/                     # Modale réutilisable (input + ng-content)
│       ├── api-tasks/                 # Affichage des tâches de l'API (HttpClient)
│       ├── services/
│       │   ├── task.service.ts         # Service partagé de gestion des tâches
│       │   └── api.service.ts          # Service d'appel HTTP (JSONPlaceholder)
│       └── pipes/
│           └── task-color-pipe.ts     # Pipe personnalisé
├── angular.json
├── package.json
└── README.md
```

## Démarrer le projet

Prérequis : Node.js et npm.

```bash
npm install
npm start
```

Puis ouvrez [http://localhost:4200](http://localhost:4200). L'application se recharge automatiquement à chaque modification.

### Générer un composant

```bash
ng generate component nom-du-composant
```

### Build

```bash
npm run build
```

Les fichiers compilés sont générés dans `dist/`.

## Tests

```bash
npm test
```

Les tests unitaires utilisent [Vitest](https://vitest.dev/).

## Journal des modifications

### 2026-12-28 · Consommation d'une API avec HttpClient

- **Ajout** de `provideHttpClient()` dans `app.config.ts`.
- **Ajout** de `ApiService` (`src/app/services/api.service.ts`) : `getTodos()` appelle JSONPlaceholder avec `HttpClient`.
- **Ajout** du modèle `ApiTodo` (`src/app/models/api-todo.model.ts`).
- **Ajout** du composant `ApiTasks` : chargement, erreur, affichage des tâches reçues et bouton « Recharger ».
- **Ajout** d'un lien « API » dans la navigation (header et footer).

### 2026-12-28 · ng-content et composant Modal réutilisable

- **Ajout** du composant `Modal` (`src/app/modal/`) : titre via `input()`, contenu projeté via `<ng-content />`.
- **Ajout** d'un événement `closed` (`output()`) : fermeture par le bouton, le fond ou le parent.
- **Utilisation** de `<app-modal>` dans `App` pour confirmer l'enregistrement du profil.
- **Ajout** d'un signal `modalOpen` dans `App`.

### 2026-12-28 · Service TaskService et injection de dépendances

- **Ajout** de `TaskService` (`src/app/services/task.service.ts`) avec `@Injectable({ providedIn: 'root' })` : une seule instance partagée dans l'application.
- **Ajout** du modèle `Task` dans `src/app/models/task.model.ts`.
- **Déplacement** de l'ajout, la suppression, le cochage et le vidage des tâches dans `TaskService`.
- **Injection** du service dans `TaskList` avec `inject()`, la liste est lue via `asReadonly()`.
- **Allègement** de `TaskList` : le composant affiche, le service gère les données.

### 2026-12-19 · Formulaire de profil → parent

- **Ajout** du modèle `Profile` (`src/app/models/profile.model.ts`).
- **Ajout** d'un `output<Profile>()` dans `ProfileForm` : l'enfant envoie le profil validé au parent.
- **Ajout** d'un signal `lastProfile` dans `App` : le parent stocke et affiche le profil reçu.
- **Suppression** du message de succès local du formulaire (c'est le parent qui l'affiche maintenant).
- **Réorganisation** des README : la racine du repo contient la vue d'ensemble, ce fichier la documentation technique.

### 2026-12-19 · Layout et composants

- **Ajout** du composant `profile-form` : email avec Signals (`signal`, `computed`) et nom avec `ngModel`.
- **Ajout** du header et du footer avec liens de navigation.
- **Refonte** de `app.html` en structure sémantique `header` / `main` / `footer`.
- **Ajout** des sections `#home`, `#tasks`, `#profile`, `#about`.
- **Amélioration** du style de tous les composants (thème vert cohérent, cartes, ombres).
- **Ajout** d'un système de variables CSS global dans `styles.css`.
- **Responsive** complet : points de rupture à 720px, 560px et 480px.
- **Déplacement** des styles globaux de `app.css` vers `styles.css`.

---

Développé par **ELMAHI Ayyoub** · 2027

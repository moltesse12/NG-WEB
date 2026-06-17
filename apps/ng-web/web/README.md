# NG-WEB

Application web de gestion des interventions terrain pour **NG-Fields**.  
Interface d'administration développée avec Angular 22, authentifiée via Keycloak, et stylisée avec Tailwind CSS 4.

---

## Stack technique

| Technologie         | Version   |
|---------------------|-----------|
| Angular             | ^22.0.1   |
| TypeScript          | ~6.0.3    |
| Tailwind CSS        | ^4.1.12   |
| Lucide Icons        | ^1.20.0   |
| angular-oauth2-oidc | ^22.0.0   |
| AG Grid             | ^35.3.1   |
| Chart.js / ng2-charts | ^4.5.1  |
| Vitest              | ^4.0.8    |
| PostCSS             | ^8.5.3    |

---

## Prérequis

- Node.js >= 22
- npm >= 11
- Keycloak 26.6+ (ou l'instance Docker du projet NG-Fields)
- Backend NG-Fields API (`localhost:8080`)

---

## Installation

```bash
npm install
```

---

## Serveur de développement

```bash
npm start
# ou
ng serve
```

L'application est accessible sur `http://localhost:4200/`.  
Le rechargement automatique est actif.

### Proxy API

Le développement utilise le backend NG-Fields sur `http://localhost:8080/api` (configuré dans `src/environments/environment.ts`).

---

## Authentification (Keycloak)

L'application utilise **Keycloak** comme fournisseur OAuth2/OIDC.

| Réglage               | Valeur par défaut                |
|-----------------------|----------------------------------|
| Issuer URL            | `http://localhost:9090`          |
| Realm                 | `ng-fields`                      |
| Client ID             | `ng-fields-web`                  |
| Redirect URI          | `http://localhost:4200/callback` |

Le guard `AuthGuard` protège les routes principales.  
Le guard `RoleGuard` restreint l'accès à certaines fonctionnalités (ex. `ADMIN` requis pour la gestion des utilisateurs).

### Configuration Keycloak

1. Créer un realm `ng-fields` dans Keycloak
2. Créer un client `ng-fields-web` avec :
   - **Standard flow** activé
   - **Valid redirect URIs** : `http://localhost:4200/*`
3. Créer les rôles : `ADMIN`, `MANAGER`, `TECHNICIAN`

---

## Structure du projet

```
src/
├── app/
│   ├── core/auth/        # Configuration, service, interceptor, guards
│   ├── features/         # Pages métier (modules lazy)
│   │   ├── auth/         # Login / Register
│   │   ├── dashboard/    # Tableau de bord
│   │   ├── interventions/# Gestion des interventions
│   │   ├── clients/      # Gestion des clients
│   │   ├── users/        # Gestion des utilisateurs (admin)
│   │   ├── planning/     # Planning des interventions
│   │   └── notifications/# Centre de notifications
│   ├── layouts/          # Auth layout & Main layout (sidebar + header)
│   ├── shared/           # Pipes, modèles, composants réutilisables
│   ├── app.config.ts     # Providers racine
│   ├── app.routes.ts     # Configuration des routes
│   └── app.component.ts  # Point d'entrée
├── assets/               # Ressources statiques
├── environments/         # Configurations dev / prod
├── styles/               # Variables CSS, thème Tailwind
├── index.html
├── main.ts
└── styles.css            # Point d'entrée CSS global
```

---

## Variables d'environnement

| Fichier                | Usage     |
|------------------------|-----------|
| `environment.ts`       | Développement local |
| `environment.prod.ts`  | Production           |

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  keycloak: {
    issuer: 'http://localhost:9090/realms/ng-fields',
    redirectUri: 'http://localhost:4200/callback',
    clientId: 'ng-fields-web',
    scope: 'openid profile email roles offline_access',
    requireHttps: false
  }
};
```

---

## Build

```bash
npm run build
# ou
ng build
```

Les fichiers de production sont générés dans `dist/web/`.

Pour un build avec suivi des modifications :

```bash
npm run watch
```

---

## Tests

```bash
ng test
```

Les tests unitaires utilisent **Vitest** avec jsdom.

---

## Scripts disponibles

| Commande         | Description                          |
|------------------|--------------------------------------|
| `npm start`      | Démarre le serveur de dev            |
| `npm run build`  | Build production                     |
| `npm run watch`  | Build dev avec recompilation auto    |
| `npm test`       | Exécute les tests unitaires          |

---

## Dépendances principales

### Production
- **@angular/core** — Framework Angular 22 standalone
- **@lucide/angular** — Icônes SVG standalone (pas de module, imports par composant)
- **angular-oauth2-oidc** — Authentification OAuth2/OIDC
- **ag-grid-angular** — Tableaux de données avancés
- **chart.js / ng2-charts** — Graphiques
- **@angular/material** — Composants UI complémentaires

### Développement
- **Tailwind CSS 4** — Utilitaire CSS (configless, via `@import 'tailwindcss'`)
- **PostCSS** — Post-processeur CSS
- **Vitest** — Runner de tests
- **Prettier** — Formateur de code

---

## Conventions

- **Commits en français** — respect des conventions du projet NG-Fields
- **Composants standalone** — pas de NgModules
- **Icônes Lucide** — import individuel des composants (ex. `<svg lucideSun [size]="18">`)
- **Auth** — OAuth2 code flow avec PKCE (via `angular-oauth2-oidc`)
- **CSS** — Tailwind utility classes + variables CSS personnalisées dans `styles/`

---

## Liens utiles

- [Documentation Angular](https://angular.dev)
- [Lucide Icons](https://lucide.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [angular-oauth2-oidc](https://github.com/manfredsteyer/angular-oauth2-oidc)
- [AG Grid](https://ag-grid.com/angular)
- [Keycloak](https://www.keycloak.org)

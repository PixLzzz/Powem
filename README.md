# Powem

Application web full-stack de gestion et mise en valeur de contenus créatifs : poèmes, compétences et autres créations. Plateforme personnelle avec authentification et panneau d'administration.

## Stack technique

| Catégorie | Technologie |
|-----------|-------------|
| Frontend | Angular 21, Angular Material 21 |
| Styles | Bootstrap 5, CSS personnalisé |
| Base de données | Firebase Realtime Database |
| Authentification | Firebase Auth |
| Stockage fichiers | Cloudinary |
| Email | Firebase Cloud Functions + Nodemailer |
| Serveur | Nginx (Alpine) |
| Conteneurisation | Docker |
| Langage | TypeScript 5.9 |
| Tests | Vitest (`@angular/build:unit-test`) |
| CI | GitHub Actions → Docker Hub |

## Fonctionnalités

- Authentification utilisateur (Firebase Auth)
- CRUD complet sur les poèmes, compétences et contenus divers
- Upload d'images et de fichiers audio
- Formulaire de contact avec envoi d'email
- Panneau d'administration protégé
- Pages publiques de présentation
- Design responsive (mobile + desktop)

## Installation

### Prérequis

- Node.js 20.19+ ou 22+ (requis par Angular 21)
- npm
- Docker (optionnel, pour le déploiement)

### Développement local

```bash
# Installer les dépendances
cd Front
npm install

# Lancer le serveur de développement
npm start
```

L'application est accessible sur `http://localhost:1400/`

### Tests

```bash
cd Front
npm test -- --watch=false
```

Les tests n'utilisent jamais le vrai Firebase : les services et `firebase.auth()` sont remplacés par des faux hors ligne (`Front/src/testing/test-helpers.ts`).

### Build de production

```bash
cd Front
npm run build
```

### Déploiement Docker

```bash
# Build de l'image
docker build -t powem:latest .

# Lancer le conteneur
docker run -p 80:80 powem:latest
```

### Intégration continue

À chaque push sur `dev`, `main` ou `master`, GitHub Actions lance les tests puis, s'ils passent, publie l'image `pixlzzz/powem` sur Docker Hub (tags `latest` et nom de la branche).

### Cloud Functions

Le code des Cloud Functions (`Front/functions/`) n'est pas déployé automatiquement : leur déploiement nécessite le forfait Firebase Blaze (facturation à l'usage).

## Configuration

### Firebase

La configuration Firebase se trouve dans `Front/src/environments/environment.ts`.

### Cloud Functions (email)

```bash
firebase functions:config:set gmail.email="votre-email@gmail.com" gmail.password="votre-mot-de-passe-app"
```

## Structure du projet

```
Powem/
├── Front/                  # Application Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── models/     # Modèles de données
│   │   │   └── ...         # Composants et services (auth, firebase, upload, cloudinary)
│   │   ├── environments/   # Configuration des environnements
│   │   └── testing/        # Outils partagés pour les tests
│   ├── functions/          # Firebase Cloud Functions
│   └── firebase.json       # Configuration Firebase
├── Dockerfile              # Build multi-étapes
└── nginx.conf              # Configuration Nginx
```

## Routes

**Pages publiques :**
`/home` · `/poemHome` · `/skillHome` · `/other` · `/contact` · `/login`

**Pages protégées (admin) :**
`/addPoem` · `/poemList` · `/singlePoem/:id` · `/addSkill` · `/skillList` · `/singleSkill/:id` · `/otherList` · `/singleOther/:id`

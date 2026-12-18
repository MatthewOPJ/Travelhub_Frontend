# TravelHub – Frontend (TP2)

## Présentation du projet

TravelHub est une application web de planification et de gestion de voyages développée dans le cadre du TP2 du cours d'inforoute.

Le projet consiste à faire évoluer le TP1 en développant une application web complète, avec un frontend moderne réalisé avec Next.js et un backend développé avec Django.

L'application permet aux utilisateurs de gérer leurs voyages, leurs destinations et les activités associées.

## Technologies utilisées

# Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

# Backend
- Python
- Django
- Django REST Framework
- GraphQL

# Base de données et services externes
- PostgreSQL
- Supabase Storage
- Open-Meteo API
- Countries API

# Fonctionnalités principales

- Authentification des utilisateurs.
- Création, consultation, modification et suppression de voyages.
- Gestion des destinations associées aux voyages.
- Gestion des activités associées aux destinations.
- Téléversement et affichage d'images.
- Consultation des informations météorologiques.
- Récupération des informations sur les pays.
- Gestion des permissions et séparation des données entre utilisateurs.

# Structure du projet

Le projet est divisé en deux parties principales :

- **TravelHub_Frontend** : application web développée avec Next.js.
- **TravelHub** : backend développé avec Django, responsable de la logique métier, des API et de la communication avec la base de données.

## Installation du frontend (Next.js)

### Prérequis
- Node.js
- npm
- Git

### Étape 1 – Cloner le projet

```bash
git clone URL_DU_DEPOT
cd TravelHub_Frontend
```

### Étape 2 – Installer les dépendances

```bash
npm install
```

### Étape 3 – Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du dossier `TravelHub_Frontend`.

Ajouter les variables suivantes :

```env
SUPABASE_URL=VOTRE_URL_SUPABASE
SUPABASE_SECRET_KEY=VOTRE_CLE_SECRETE_SUPABASE
DJANGO_API_URL=http://localhost:8000
```

Remplacer les valeurs fictives par les informations de votre propre projet Supabase.

### Étape 4 – Démarrer le frontend

```bash
npm run dev
```

L'application sera accessible à l'adresse :

http://localhost:3000

### Étape 5 – Compiler le frontend

Pour vérifier que le frontend peut être compilé :

```bash
npm run build
```

### Étape 6 Installer le Backend (Django)

https://github.com/MatthewOPJ/TravelHub_TP1_Inforoute

### Liens pour les démonstrations

https://youtu.be/IxXjwbTUj8Y (CRUD)

# Auteurs

Matthew Philibert-Jones
Thomas Beaulieu

Projet réalisé dans le cadre du TP2 du cours d'inforoute.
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

https://github.com/MatthewOPJ/Travelhub_Frontend

### Prérequis
- Node.js
- npm
- Git

### Étape 1.1 – Cloner le projet

```bash
git clone URL_DU_DEPOT
cd TravelHub_Frontend
```

### Étape 1.2 – Installer les dépendances

```bash
npm install
```

### Étape 1.3 – Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du dossier `TravelHub_Frontend`.

Ajouter les variables suivantes :

```env
SUPABASE_URL=VOTRE_URL_SUPABASE
SUPABASE_SECRET_KEY=VOTRE_CLE_SECRETE_SUPABASE
DJANGO_API_URL=http://localhost:8000
```

Remplacer les valeurs fictives par les informations de votre propre projet Supabase.

### Étape 1.4 – Démarrer le frontend

```bash
npm run dev
```

L'application sera accessible à l'adresse :

http://localhost:3000

### Étape 1.5 – Compiler le frontend

Pour vérifier que le frontend peut être compilé :

```bash
npm run build
```

### Étape 2.1 Installer le Backend (Django)

https://github.com/MatthewOPJ/TravelHub_TP1_Inforoute

## Installation du backend

### Prérequis
- Python
- PostgreSQL
- Git

### Étape 2.2 – Cloner le projet

```bash
git clone URL_DU_DEPOT_BACKEND
cd NOM_DU_DOSSIER_BACKEND
```

### Étape 2.3 – Créer un environnement virtuel

```bash
python -m venv .venv
```

### Étape 2.4 – Activer l'environnement virtuel

Sous Windows PowerShell :

```powershell
.\.venv\Scripts\Activate.ps1
```

### Étape 2.5 – Installer les dépendances

```bash
pip install -r requirements.txt
```

### Étape 2.6 – Configurer les variables d'environnement

Créer un fichier `.env` à la racine du backend, au même endroit que `manage.py`.

Ajouter les variables suivantes :

```env
SECRET_KEY=VOTRE_CLE_DJANGO
DEBUG=1

DB_NAME=travelhub
DB_USER=travelhub_user
DB_PASSWORD=VOTRE_MOT_DE_PASSE
DB_HOST=localhost
DB_PORT=5432
```

Remplacer les valeurs fictives par les informations de votre propre environnement.

**Important :**
- Ne jamais publier le fichier `.env` sur GitHub.
- Ne jamais partager la clé secrète Django ou le mot de passe PostgreSQL.
- Le fichier `.env` doit être exclu du `.gitignore`.

### Étape 2.7 – Configurer la base de données PostgreSQL

Créer une base de données PostgreSQL nommée `travelhub` et un utilisateur ayant les permissions nécessaires.

### Étape 2.8 – Appliquer les migrations

```bash
python manage.py migrate
```

### Étape 2.9 – Démarrer le serveur Django

```bash
python manage.py runserver
```

Le backend sera accessible à l'adresse :

http://localhost:8000

### Liens pour les démonstrations

https://youtu.be/IxXjwbTUj8Y (CRUD)

# Auteurs

Matthew Philibert-Jones et
Thomas Beaulieu

Projet réalisé dans le cadre du TP2 du cours d'inforoute.
# SportSee — API

API REST de **SportSee**, un tableau de bord sportif : profil, score du jour, activité
quotidienne, durée moyenne des séances et performances de l'utilisateur.

**En ligne : [api.sportsee.stephanebazze.fr](https://api.sportsee.stephanebazze.fr/user/12)**.
Le front qui l'utilise : [sportsee.stephanebazze.fr](https://sportsee.stephanebazze.fr), code dans
[zarakeye/SportSee_frontend](https://github.com/zarakeye/SportSee_frontend).

## Contexte

Cette API a été **fournie par OpenClassrooms** pour le projet SportSee de ma formation de
développeur front-end. Elle sert des données de démonstration, écrites dans `app/data.js`, pour
deux utilisateurs (identifiants 12 et 18). Mon travail de formation portait sur le front : les
graphiques avec Recharts, et une couche de service qui met en forme les données de l'API.

Ce que j'ai fait sur ce dépôt ensuite, pour le faire tourner en production sur mon serveur :

- **la mise en conteneur** : image Node sans droits root, dépendances de production seulement ;
- **une route de santé** (`/health`), pour la supervision ;
- **le déploiement** derrière un reverse proxy Caddy, avec HTTPS, sur mon domaine.

## Points d'accès

| Méthode | URL | Contenu |
|---|---|---|
| `GET` | `/user/:id` | Profil, score du jour, chiffres clés (calories, protéines, glucides, lipides) |
| `GET` | `/user/:id/activity` | Activité quotidienne : poids et calories brûlées |
| `GET` | `/user/:id/average-sessions` | Durée moyenne des séances, par jour de la semaine |
| `GET` | `/user/:id/performance` | Performances par type d'effort (cardio, énergie, endurance…) |
| `GET` | `/health` | Santé de l'API |

Les données étant publiques et en lecture seule, l'API accepte les appels de toute origine
(CORS ouvert).

## Lancer le projet en local

```bash
yarn install
yarn dev          # http://localhost:3000/user/12
```

Ou avec Docker :

```bash
docker build -t sportsee-backend .
docker run -p 3000:3000 sportsee-backend
```

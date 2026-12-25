# SportSee — API

API REST de **SportSee**, un tableau de bord sportif : profil, score du jour, activité
quotidienne, durée moyenne des séances et performances de l'utilisateur.

**En ligne : [api.sportsee.stephanebazze.fr](https://api.sportsee.stephanebazze.fr/user/12)**.
Le front qui l'utilise : [sportsee.stephanebazze.fr](https://sportsee.stephanebazze.fr), code dans
[zarakeye/SportSee_frontend](https://github.com/zarakeye/SportSee_frontend).

## Contexte

Cette API a été **fournie par OpenClassrooms** pour le projet SportSee de ma formation de
développeur front-end. À l'origine, elle servait des données écrites en dur dans un fichier
JavaScript, pour deux utilisateurs (identifiants 12 et 18). Mon travail de formation portait sur
le front : les graphiques avec Recharts, et une couche de service qui met en forme les données.

Après la formation, je l'ai reprise côté back-end :

- **je l'ai migrée vers MongoDB**, avec des modèles Mongoose, sans changer un seul octet des
  réponses : le front n'a rien eu à modifier ;
- **je l'ai mise en conteneur** et déployée derrière un reverse proxy Caddy, avec HTTPS ;
- **je lui ai donné un utilisateur MongoDB dédié**, dont les droits se limitent à sa propre base.

## Stack

Node.js, Express 4, MongoDB avec Mongoose 8, Docker.

## Points d'accès

| Méthode | URL | Contenu |
|---|---|---|
| `GET` | `/user/:id` | Profil, score du jour, chiffres clés (calories, protéines, glucides, lipides) |
| `GET` | `/user/:id/activity` | Activité quotidienne : poids et calories brûlées |
| `GET` | `/user/:id/average-sessions` | Durée moyenne des séances, par jour de la semaine |
| `GET` | `/user/:id/performance` | Performances par type d'effort (cardio, énergie, endurance…) |
| `GET` | `/health` | Santé de l'API |

Chaque réponse est enveloppée dans `{ "data": … }`. Un utilisateur inconnu donne une 404 avec le
corps `"can not get user"`, comme dans l'API d'origine. Les données sont publiques et en lecture
seule : l'API accepte les appels de toute origine (CORS ouvert).

## Architecture

```
app/
├── index.js          démarrage : connexion à MongoDB, puis écoute du port
├── config.js         variables d'environnement, vérifiées au démarrage
├── database.js       connexion Mongoose
├── routes.js         une route par vue du tableau de bord
├── middleware.js     format des réponses : { data } ou 404
└── models/           User, Activity, AverageSessions, Performance
seed/
├── data.js           données de démonstration de l'énoncé
└── seed.js           peuplement de la base (yarn seed)
```

## Modélisation

Quatre collections, avec **un document par utilisateur** dans chacune :

| Collection | Contenu d'un document |
|---|---|
| `users` | `id`, `userInfos` (prénom, nom, âge), `todayScore` ou `score`, `keyData` |
| `activities` | `userId`, `sessions` : `{ day, kilogram, calories }` jour par jour |
| `averagesessions` | `userId`, `sessions` : `{ day (1 à 7), sessionLength }` |
| `performances` | `userId`, `kind` (numéro → libellé), `data` : `{ value, kind }` |

**Pourquoi les séances sont-elles imbriquées dans le document de l'utilisateur ?** Avec MongoDB,
on modélise d'après la façon dont les données sont lues. Chaque graphique du tableau de bord
affiche toutes les séances d'un utilisateur d'un coup, et elles sont peu nombreuses. Les ranger
dans le même document permet de servir une vue en une seule lecture, sans jointure. Il faudrait
séparer les séances dans leur propre collection si elles devenaient très nombreuses (un document
MongoDB est limité à 16 Mo), ou s'il fallait les interroger une par une.

**Les recherches passent par un index unique** sur `id` ou `userId`. Ces index garantissent aussi
qu'un utilisateur n'a qu'un document par collection.

**Les réponses ne contiennent que les données** : l'identifiant interne `_id` est exclu de la
projection, la clé de version de Mongoose est désactivée, et `lean()` renvoie des objets
JavaScript simples.

**Une incohérence de l'énoncé est conservée.** Le score du jour s'appelle `todayScore` pour
l'utilisateur 12 et `score` pour l'utilisateur 18. Le modèle prévoit les deux champs, parce que
le front a été écrit pour gérer ce cas.

## Peuplement de la base

`yarn seed` (ou `node seed/seed.js`) remplit la base à partir de `seed/data.js` :

- chaque document est d'abord **validé par son modèle Mongoose** (champs obligatoires, types,
  bornes) ;
- il est ensuite **remplacé**, ou créé s'il n'existe pas encore (`replaceOne` avec `upsert`). On
  peut donc relancer le script autant de fois qu'on veut, sans créer de doublons.

## La migration, et la preuve qu'elle ne change rien

Pendant la migration, les réponses des quatre routes ont été enregistrées pour les deux
utilisateurs, avant et après le passage à MongoDB, puis comparées. La migration n'a été validée
que parce que les huit réponses étaient identiques.

## Sécurité : un utilisateur MongoDB dédié

L'API ne se connecte pas avec le compte administrateur de MongoDB. Elle utilise un utilisateur
`sportsee` dont le seul rôle est `readWrite` **sur la base `sportsee`**. C'est le principe du
moindre privilège : si l'API était compromise, l'attaquant n'atteindrait aucune autre base du
serveur. Le mot de passe de cet utilisateur a été généré aléatoirement et n'existe que dans le
`.env` du serveur.

## Configuration

Voir [`.env.example`](.env.example) :

- `DATABASE_URL` : l'adresse MongoDB, avec l'utilisateur dédié, par exemple
  `mongodb://sportsee:<mot de passe>@mongodb:27017/sportsee?authSource=sportsee` ;
- `PORT` : facultatif, 3000 par défaut.

Si `DATABASE_URL` manque, le serveur refuse de démarrer.

## Lancer le projet en local

Prérequis : Node.js et MongoDB.

```bash
yarn install
cp .env.example .env      # puis renseigner DATABASE_URL
yarn seed                 # remplit la base
yarn dev                  # http://localhost:3000/user/12
```

// Remplit la base à partir des données de démonstration de l'énoncé (seed/data.js).
//
//   yarn seed
//   docker compose exec -T sportsee-backend node seed/seed.js
//
// Rejouable sans doublon : chaque document est REMPLACÉ (ou créé s'il manque), jamais ajouté.
// Chaque document est d'abord validé par son modèle Mongoose ; il est ensuite écrit tel quel,
// pour que l'API renvoie exactement les données d'origine, dans le même ordre de champs.
const mongoose = require('mongoose')
const { connectDatabase } = require('../app/database')
const User = require('../app/models/User')
const Activity = require('../app/models/Activity')
const AverageSessions = require('../app/models/AverageSessions')
const Performance = require('../app/models/Performance')
const { USER_MAIN_DATA, USER_ACTIVITY, USER_AVERAGE_SESSIONS, USER_PERFORMANCE } = require('./data')

const SOURCES = [
  { Model: User, key: 'id', documents: USER_MAIN_DATA },
  { Model: Activity, key: 'userId', documents: USER_ACTIVITY },
  { Model: AverageSessions, key: 'userId', documents: USER_AVERAGE_SESSIONS },
  { Model: Performance, key: 'userId', documents: USER_PERFORMANCE },
]

const main = async () => {
  await connectDatabase()
  for (const { Model, key, documents } of SOURCES) {
    await Model.createIndexes()
    for (const document of documents) {
      await new Model(document).validate()
      await Model.collection.replaceOne({ [key]: document[key] }, document, { upsert: true })
    }
    console.log(`✔ ${Model.collection.collectionName} : ${documents.length} document(s)`)
  }
}

main()
  .catch((error) => {
    console.error('❌ Peuplement impossible :', error.message)
    process.exitCode = 1
  })
  .finally(() => mongoose.disconnect())

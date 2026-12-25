// La configuration de l'API, lue une fois au démarrage. Une variable obligatoire manquante arrête
// le serveur tout de suite, avec son nom (jamais sa valeur). Le reste du code lit ce module.
require('dotenv').config()

const required = ['DATABASE_URL']
const missing = required.filter((name) => !process.env[name])
if (missing.length > 0) {
  console.error(`❌ Configuration invalide : variable(s) manquante(s) : ${missing.join(', ')}`)
  process.exit(1)
}

module.exports = {
  port: Number(process.env.PORT) || 3000,
  // Adresse MongoDB, avec l'utilisateur dédié à SportSee (droits sur la seule base sportsee).
  databaseUrl: process.env.DATABASE_URL,
}

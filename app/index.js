const express = require('express')
const cors = require('cors')
const config = require('./config')
const { connectDatabase } = require('./database')
const router = require('./routes')

const app = express()

// Données publiques et en lecture seule : l'API accepte les appels de toute origine.
app.use(cors())

// Santé de l'API (supervision)
app.get('/health', (req, res) => {
  res.status(200).send('OK')
})

app.use(router)

// Erreur inattendue (base injoignable…) : journalisée ici, message générique pour le client.
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error)
  res.status(500).json('internal server error')
})

// Le serveur n'écoute qu'une fois la base joignable.
connectDatabase()
  .then(() => {
    app.listen(config.port, '0.0.0.0', () => console.log(`Magic happens on port ${config.port}`))
  })
  .catch((error) => {
    console.error('❌ Connexion à MongoDB impossible :', error.message)
    process.exit(1)
  })

const mongoose = require('mongoose')
const config = require('./config')

/**
 * Ouvre la connexion à MongoDB. Une seule connexion, partagée par toute l'application : Mongoose
 * gère lui-même un pool de connexions derrière elle.
 */
const connectDatabase = () => mongoose.connect(config.databaseUrl)

module.exports = { connectDatabase }

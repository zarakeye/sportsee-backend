const mongoose = require('mongoose')

/**
 * La durée moyenne des séances d'un utilisateur, pour chaque jour de la semaine (1 = lundi).
 */
const averageSessionsSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true, unique: true },
    sessions: [
      {
        _id: false,
        day: { type: Number, required: true, min: 1, max: 7 },
        sessionLength: { type: Number, required: true },
      },
    ],
  },
  { collection: 'averagesessions', versionKey: false },
)

module.exports = mongoose.model('AverageSessions', averageSessionsSchema)

const mongoose = require('mongoose')

/**
 * L'activité quotidienne d'un utilisateur : son poids et les calories brûlées, jour par jour.
 * Les séances sont imbriquées dans le document de l'utilisateur : le graphique les lit toutes
 * d'un coup (voir le README, « Modélisation »).
 */
const activitySchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true, unique: true },
    sessions: [
      {
        _id: false,
        day: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
        kilogram: { type: Number, required: true },
        calories: { type: Number, required: true },
      },
    ],
  },
  { collection: 'activities', versionKey: false },
)

module.exports = mongoose.model('Activity', activitySchema)

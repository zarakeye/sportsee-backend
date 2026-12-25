const mongoose = require('mongoose')

/**
 * Les performances d'un utilisateur par type d'effort. `kind` associe un numéro à un libellé
 * (1 → cardio, 2 → énergie…), et chaque entrée de `data` donne une valeur pour un numéro.
 */
const performanceSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true, unique: true },
    kind: { type: Map, of: String, required: true },
    data: [
      {
        _id: false,
        value: { type: Number, required: true },
        kind: { type: Number, required: true },
      },
    ],
  },
  { collection: 'performances', versionKey: false },
)

module.exports = mongoose.model('Performance', performanceSchema)

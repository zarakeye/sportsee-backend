const mongoose = require('mongoose')

/**
 * Un utilisateur : identité, score du jour et chiffres clés de son alimentation.
 *
 * Le score du jour est rangé sous `todayScore` pour l'utilisateur 12 et sous `score` pour
 * l'utilisateur 18 : c'est une incohérence voulue de l'énoncé, que le front doit savoir gérer.
 * Les deux champs existent donc, et un seul est rempli.
 */
const userSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    userInfos: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      age: { type: Number, required: true },
    },
    todayScore: { type: Number, min: 0, max: 1 },
    score: { type: Number, min: 0, max: 1 },
    keyData: {
      calorieCount: { type: Number, required: true },
      proteinCount: { type: Number, required: true },
      carbohydrateCount: { type: Number, required: true },
      lipidCount: { type: Number, required: true },
    },
  },
  { collection: 'users', versionKey: false },
)

module.exports = mongoose.model('User', userSchema)

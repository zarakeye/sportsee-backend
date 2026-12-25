const express = require('express')
const User = require('./models/User')
const Activity = require('./models/Activity')
const AverageSessions = require('./models/AverageSessions')
const Performance = require('./models/Performance')
const { handleNoUserData } = require('./middleware')

const router = express.Router()

// Les réponses ne montrent pas les champs internes de MongoDB.
const HIDDEN_FIELDS = { _id: 0 }

/**
 * Crée la route qui lit, pour l'utilisateur de l'URL, un document de `Model` cherché par `key`
 * (`id` ou `userId`, champs indexés). `lean()` renvoie un objet JavaScript simple, sans la couche
 * Mongoose : plus rapide, et rien d'autre que les données dans la réponse.
 */
const findByUser = (Model, key) => async (req, res, next) => {
  try {
    const userData = await Model.findOne({ [key]: Number(req.params.id) }, HIDDEN_FIELDS).lean()
    return handleNoUserData(res, userData)
  } catch (error) {
    return next(error)
  }
}

router.get('/user/:id', findByUser(User, 'id'))
router.get('/user/:id/activity', findByUser(Activity, 'userId'))
router.get('/user/:id/average-sessions', findByUser(AverageSessions, 'userId'))
router.get('/user/:id/performance', findByUser(Performance, 'userId'))

module.exports = router

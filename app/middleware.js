/**
 * Répond avec les données trouvées, enveloppées dans `{ data }`, ou par une 404 si l'utilisateur
 * n'existe pas. Ce format est celui de l'API d'origine : le front en dépend.
 */
const handleNoUserData = (res, userData) => {
  if (!userData) {
    res.statusCode = 404
    return res.json('can not get user')
  }

  return res.json({ data: userData })
}

module.exports = {
  handleNoUserData,
}

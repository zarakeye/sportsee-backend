const express = require('express')
const cors = require('cors')

const router = require('./routes')

const app = express()
app.use(cors())

// Santé de l'API (supervision)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

const port = process.env.PORT || 3000

app.use(router)

app.listen(port, '0.0.0.0', () => console.log(`Magic happens on port ${port}`))

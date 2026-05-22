import 'dotenv/config'

import app from './src/interfaces/http/server.js'

async function start() {
  app.listen(process.env.PORT, () => {
    console.log(`Api converter files running on port ${process.env.PORT}`)
  })
}

start()
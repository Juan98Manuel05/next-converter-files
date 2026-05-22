
import express from 'express';

const PATH = "/api/v1"
const app = express()

app.use(express.json({ limit: "10kb" }))

app.get(`${PATH}/hi`, (req, res) => {
  res.status(200).json({
    "message": "Hi developers!"
  })
})


export default app
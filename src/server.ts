import express from 'express'
import cors from 'cors'
import ideasRouter from './features/ideas/ideas.route.ts'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (req, res) => {
  res.send('health check')
})

app.use('/api/ideas', ideasRouter)

export { app }

export default app

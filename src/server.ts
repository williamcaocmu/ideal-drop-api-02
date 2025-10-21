import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import ideasRouter from './features/ideas/ideas.route.ts'
import authRouter from './features/auth/auth.route.ts'

const app = express()

app.use(cors())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (req, res) => {
  res.send('health check')
})

app.use('/api/ideas', ideasRouter)
app.use('/api/auth', authRouter)

export { app }

export default app

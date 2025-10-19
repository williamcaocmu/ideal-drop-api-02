import { app } from './server.ts'
// import { env } from '../env.ts'

const PORT = 8000

app.listen(PORT, () => {
  console.log(`server running on port: ${PORT}`)
})

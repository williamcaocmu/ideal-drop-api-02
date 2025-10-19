import { Router } from 'express'
import { registerController } from './auth.controller.ts'

const authRouter = Router()

authRouter.post('/register', registerController)

export default authRouter

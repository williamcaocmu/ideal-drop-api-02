import { Router } from 'express'
import {
  registerController,
  loginController,
  logoutController,
  refreshTokenController,
} from './auth.controller.ts'

const authRouter = Router()

authRouter.post('/register', registerController)
authRouter.post('/login', loginController)
authRouter.get('/logout', logoutController)
authRouter.post('/refresh', refreshTokenController)

export default authRouter

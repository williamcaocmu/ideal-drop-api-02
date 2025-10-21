import type { Prisma } from '@prisma/client'
import { type NextFunction, type Request, type Response } from 'express'
import prisma from '../../lib/db.ts'
import {
  comparePassword,
  generateToken,
  hashPassword,
  verifyToken,
} from '../../lib/util.ts'

export const generateTokens = <T extends { id: string }>(payload: T) => {
  const expiresIn = process.env.JWT_EXPIRES_IN
  const refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN

  const token = generateToken(payload, expiresIn)
  const refreshToken = generateToken(payload, refreshExpiresIn)
  return { token, refreshToken }
}

export const registerController = async (
  req: Request<unknown, unknown, Prisma.UserCreateInput>,
  res: Response
) => {
  try {
    const { name, email, password } = req.body

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists',
      })
    }

    const hashedPassword = await hashPassword(password)

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    const payload = { id: newUser.id }

    const { token, refreshToken } = generateTokens(payload)

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'none',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    })

    return res.status(201).json({
      success: true,
      data: { token },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to register',
    })
  }
}

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    })

    // If user does not exist, return error
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      })
    }

    const isPasswordCorrect = await comparePassword(password, user.password)

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      })
    }

    const payload = { id: user.id }
    const { token, refreshToken } = generateTokens(payload)

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'none',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({
      success: true,
      data: { token },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to login',
    })
  }
}

export const logoutController = async (req: Request, res: Response) => {
  try {
    res.clearCookie('refreshToken', {
      httpOnly: true,
      sameSite: 'none',
      maxAge: 0,
    })
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to logout',
    })
  }
}

export const refreshTokenController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.refreshToken

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    })
  }

  const decodedToken = verifyToken(token) as { id: string }
  const userId = decodedToken.id

  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    })
  }

  const payload = { id: user.id }
  const newToken = generateToken(payload, process.env.JWT_EXPIRES_IN)

  return res.status(200).json({
    success: true,
    data: { token: newToken },
  })
}

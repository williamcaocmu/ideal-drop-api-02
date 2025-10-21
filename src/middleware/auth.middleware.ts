import { type NextFunction, type Request, type Response } from 'express'
import prisma from '../lib/db.ts'
import { verifyToken } from '../lib/util.ts'
import type { User } from '@prisma/client'

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    })
  }

  //   token ="Bearer <token>"
  const [, accessToken] = token.split(' ')
  const decoded = verifyToken(accessToken) as { id: string }

  try {
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      })
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      })
    }

    ;(req as Request & { user: User }).user = user

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    })
  }
}

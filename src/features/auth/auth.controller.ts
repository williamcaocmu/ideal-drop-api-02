import { type Request, type Response } from 'express'
import prisma from '../../lib/db.ts'
import type { Prisma } from '@prisma/client'
import bcrypt from 'bcrypt'
import jwt, { type SignOptions } from 'jsonwebtoken'
import { generateToken } from '../../lib/util.ts'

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

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    const payload = { id: newUser.id }

    const expiresIn = process.env.JWT_EXPIRES_IN as SignOptions['expiresIn']
    const token = generateToken(payload, expiresIn)
    const refreshExpiresIn = process.env
      .JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn']

    const refreshToken = generateToken(payload, refreshExpiresIn)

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

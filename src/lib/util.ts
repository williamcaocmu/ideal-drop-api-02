import jwt, { type SignOptions } from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export const generateToken = (payload: { id: string }, expiresIn: string) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: expiresIn as SignOptions['expiresIn'],
  })
}

export const verifyToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_SECRET)
}

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_ROUNDS))
  return await bcrypt.hash(password, salt)
}

export const comparePassword = async (
  password: string,
  hashedPassword: string
) => {
  return await bcrypt.compare(password, hashedPassword)
}

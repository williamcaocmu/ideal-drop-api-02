import jwt, { type SignOptions } from 'jsonwebtoken'

export const generateToken = (
  payload: { id: string },
  expiresIn: SignOptions['expiresIn']
) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn,
  })
}

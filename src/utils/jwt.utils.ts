import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET ');
}

export interface JwtPayload {
  userId: number;
  email: string;
  role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
}

export const generateToken = (payload: JwtPayload): string => {
  // Usar un valor numérico explícito para expiresIn (en segundos)
  return jwt.sign(payload, JWT_SECRET, { expiresIn: 60 * 60 * 24 * 7 }); // 7 días
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
};
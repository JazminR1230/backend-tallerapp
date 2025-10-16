import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../utils/jwt.utils';


const prisma = new PrismaClient();
const SALT_ROUNDS = 12;

// Interfaces locales
export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
}

export interface LoginUserInput {
  email: string;
  password: string;
}

export interface UserWithoutPassword {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: UserWithoutPassword;
    token: string;
  };
}

export class UserService {
  
  // Registrar nuevo usuario
  static async registerUser(input: RegisterUserInput): Promise<AuthResponse> {
    try {
      // Verificar si el usuario ya existe
      const existingUser = await prisma.user.findUnique({
        where: { email: input.email.toLowerCase() }
      });

      if (existingUser) {
        throw new Error('El email ya está registrado');
      }

      // Encriptar contraseña
      const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

      // Crear usuario en la base de datos
      const user = await prisma.user.create({
        data: {
          name: input.name.trim(),
          email: input.email.toLowerCase().trim(),
          password: hashedPassword,
          phone: input.phone?.trim() || null,
          address: input.address?.trim() || null,
          role: input.role
        }
      });

      // Si es MECANICO, crear registro en tabla Mechanic
      if (input.role === 'MECANICO') {
        await prisma.mechanic.create({
          data: {
            name: input.name.trim(),
            email: input.email.toLowerCase().trim(),
            password: hashedPassword,
            phone: input.phone?.trim() || null,
            license: '',
            description: '',
            userId: user.id
          }
        });
      }

      // Remover password del objeto de respuesta
      const { password, ...userWithoutPassword } = user;

      // Generar token JWT
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role
      });

      return {
        success: true,
        message: 'Usuario registrado exitosamente',
        data: {
          user: userWithoutPassword,
          token
        }
      };
    } catch (error: any) {
      throw new Error(error.message || 'Error al registrar usuario');
    }
  }

  // Login de usuario
  static async loginUser(input: LoginUserInput): Promise<AuthResponse> {
    try {
      // Buscar usuario por email
      const user = await prisma.user.findUnique({
        where: { email: input.email.toLowerCase() }
      });

      if (!user) {
        throw new Error('Credenciales inválidas');
      }

      // Verificar contraseña
      const isPasswordValid = await bcrypt.compare(input.password, user.password);

      if (!isPasswordValid) {
        throw new Error('Credenciales inválidas');
      }

      // Remover password del objeto de respuesta
      const { password, ...userWithoutPassword } = user;

      // Generar token JWT
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role
      });

      return {
        success: true,
        message: 'Login exitoso',
        data: {
          user: userWithoutPassword,
          token
        }
      };
    } catch (error: any) {
      throw new Error(error.message || 'Error en el login');
    }
  }

  // Obtener perfil de usuario
  static async getUserProfile(userId: number): Promise<UserWithoutPassword> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return user;
  }

  // Obtener todos los usuarios (solo para administradores)
  static async getAllUsers(): Promise<UserWithoutPassword[]> {
    return await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }
}
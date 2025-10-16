"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const client_1 = require("@prisma/client");
const jwt_utils_1 = require("../utils/jwt.utils");
const prisma = new client_1.PrismaClient();
const SALT_ROUNDS = 12;
class UserService {
    // Registrar nuevo usuario
    static async registerUser(input) {
        try {
            // Verificar si el usuario ya existe
            const existingUser = await prisma.user.findUnique({
                where: { email: input.email.toLowerCase() }
            });
            if (existingUser) {
                throw new Error('El email ya está registrado');
            }
            // Encriptar contraseña
            const hashedPassword = await bcryptjs_1.default.hash(input.password, SALT_ROUNDS);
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
            const token = (0, jwt_utils_1.generateToken)({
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
        }
        catch (error) {
            throw new Error(error.message || 'Error al registrar usuario');
        }
    }
    // Login de usuario
    static async loginUser(input) {
        try {
            // Buscar usuario por email
            const user = await prisma.user.findUnique({
                where: { email: input.email.toLowerCase() }
            });
            if (!user) {
                throw new Error('Credenciales inválidas');
            }
            // Verificar contraseña
            const isPasswordValid = await bcryptjs_1.default.compare(input.password, user.password);
            if (!isPasswordValid) {
                throw new Error('Credenciales inválidas');
            }
            // Remover password del objeto de respuesta
            const { password, ...userWithoutPassword } = user;
            // Generar token JWT
            const token = (0, jwt_utils_1.generateToken)({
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
        }
        catch (error) {
            throw new Error(error.message || 'Error en el login');
        }
    }
    // Obtener perfil de usuario
    static async getUserProfile(userId) {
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
    static async getAllUsers() {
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
exports.UserService = UserService;
//# sourceMappingURL=users.service.js.map
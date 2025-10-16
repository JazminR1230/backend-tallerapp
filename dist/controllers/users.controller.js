"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const users_service_1 = require("../services/users.service");
class UserController {
    // Registrar nuevo usuario
    static register = async (req, res) => {
        try {
            const result = await users_service_1.UserService.registerUser(req.body);
            res.status(201).json(result);
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };
    // Login de usuario
    static login = async (req, res) => {
        try {
            const result = await users_service_1.UserService.loginUser(req.body);
            res.json(result);
        }
        catch (error) {
            res.status(401).json({
                success: false,
                message: error.message
            });
        }
    };
    // Obtener perfil del usuario autenticado
    static getProfile = async (req, res) => {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: 'No autorizado'
                });
            }
            const user = await users_service_1.UserService.getUserProfile(userId);
            res.json({
                success: true,
                message: 'Perfil obtenido exitosamente',
                data: user
            });
        }
        catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    };
    // Obtener todos los usuarios (solo administradores)
    static getAllUsers = async (req, res) => {
        try {
            const users = await users_service_1.UserService.getAllUsers();
            res.json({
                success: true,
                message: 'Usuarios obtenidos exitosamente',
                data: users
            });
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };
}
exports.UserController = UserController;
//# sourceMappingURL=users.controller.js.map
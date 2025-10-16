import { Request, Response } from 'express';
import { UserService } from '../services/users.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class UserController {
  
  // Registrar nuevo usuario
  static register = async (req: Request, res: Response) => {
    try {
      const result = await UserService.registerUser(req.body);
      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  };

  // Login de usuario
  static login = async (req: Request, res: Response) => {
    try {
      const result = await UserService.loginUser(req.body);
      res.json(result);
    } catch (error: any) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
  };

  // Obtener perfil del usuario autenticado
  static getProfile = async (req: Request, res: Response) => {
    try {
      const userId = (req as AuthenticatedRequest).user?.userId;
      
      if (!userId) {
        return res.status(401).json({
          success: false,
          message: 'No autorizado'
        });
      }

      const user = await UserService.getUserProfile(userId);

      res.json({
        success: true,
        message: 'Perfil obtenido exitosamente',
        data: user
      });
    } catch (error: any) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  };

  // Obtener todos los usuarios (solo administradores)
  static getAllUsers = async (req: Request, res: Response) => {
    try {
      const users = await UserService.getAllUsers();

      res.json({
        success: true,
        message: 'Usuarios obtenidos exitosamente',
        data: users
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
}
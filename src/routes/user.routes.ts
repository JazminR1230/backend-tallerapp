import { Router } from 'express';
import { UserController } from '../controllers/users.controller';
import { authenticateToken, requireRole } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { registerUserSchema, loginUserSchema } from '../schemas/user.schema';

const router = Router();

// Rutas públicas
router.post('/register', validate(registerUserSchema), UserController.register);
router.post('/login', validate(loginUserSchema), UserController.login);

// Rutas protegidas
router.get('/profile', authenticateToken, UserController.getProfile);
router.get('/all', authenticateToken, requireRole(['ADMINISTRADOR']), UserController.getAllUsers);

export default router;
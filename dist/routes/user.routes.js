"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const validation_middleware_1 = require("../middleware/validation.middleware");
const user_schema_1 = require("../schemas/user.schema");
const router = (0, express_1.Router)();
// Rutas públicas
router.post('/register', (0, validation_middleware_1.validate)(user_schema_1.registerUserSchema), users_controller_1.UserController.register);
router.post('/login', (0, validation_middleware_1.validate)(user_schema_1.loginUserSchema), users_controller_1.UserController.login);
// Rutas protegidas
router.get('/profile', auth_middleware_1.authenticateToken, users_controller_1.UserController.getProfile);
router.get('/all', auth_middleware_1.authenticateToken, (0, auth_middleware_1.requireRole)(['ADMINISTRADOR']), users_controller_1.UserController.getAllUsers);
exports.default = router;
//# sourceMappingURL=user.routes.js.map
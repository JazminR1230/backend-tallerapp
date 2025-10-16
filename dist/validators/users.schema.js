"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    email: zod_1.z.string().email("El email debe ser válido"),
    password: zod_1.z.string().min(6, 'La contraseña debe tener al menos 6 caracteres')
        .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula')
        .regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
    name: zod_1.z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    phone: zod_1.z.string().optional(),
    address: zod_1.z.string().optional(),
    role: zod_1.z.enum(['ADMINISTRADOR', 'MECANICO', 'CLIENTE']).default('CLIENTE')
});
//# sourceMappingURL=users.schema.js.map
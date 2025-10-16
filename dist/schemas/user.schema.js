"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserSchema = exports.registerUserSchema = void 0;
const zod_1 = require("zod");
exports.registerUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            message: "El nombre es requerido"
        })
            .min(2, "El nombre debe tener al menos 2 caracteres")
            .max(100, "El nombre no puede exceder 100 caracteres"),
        email: zod_1.z.string({
            message: "El email es requerido"
        })
            .email("El email debe ser válido")
            .max(100, "El email no puede exceder 100 caracteres"),
        password: zod_1.z.string({
            message: "La contraseña es requerida"
        })
            .min(6, "La contraseña debe tener al menos 6 caracteres")
            .max(50, "La contraseña no puede exceder 50 caracteres"),
        phone: zod_1.z.string()
            .optional()
            .nullable(),
        address: zod_1.z.string()
            .max(200, "La dirección no puede exceder 200 caracteres")
            .optional()
            .nullable(),
        role: zod_1.z.enum(['ADMINISTRADOR', 'MECANICO', 'CLIENTE'], {
            message: "El rol debe ser ADMINISTRADOR, MECANICO o CLIENTE"
        }).default('CLIENTE')
    })
});
exports.loginUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string({
            message: "El email es requerido"
        })
            .email("El email debe ser válido")
            .max(100, "El email no puede exceder 100 caracteres"),
        password: zod_1.z.string({
            message: "La contraseña es requerida"
        })
            .min(1, "La contraseña es requerida")
            .max(50, "La contraseña no puede exceder 50 caracteres")
    })
});
//# sourceMappingURL=user.schema.js.map
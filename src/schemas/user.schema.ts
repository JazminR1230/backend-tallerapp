import { z } from 'zod';

export const registerUserSchema = z.object({
  body: z.object({
    name: z.string({
      message: "El nombre es requerido"
    })
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
    
    email: z.string({
      message: "El email es requerido"
    })
    .email("El email debe ser válido")
    .max(100, "El email no puede exceder 100 caracteres"),
    
    password: z.string({
      message: "La contraseña es requerida"
    })
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .max(50, "La contraseña no puede exceder 50 caracteres"),
    
    phone: z.string()
      .optional()
      .nullable(),
    
    address: z.string()
      .max(200, "La dirección no puede exceder 200 caracteres")
      .optional()
      .nullable(),
    
    role: z.enum(['ADMINISTRADOR', 'MECANICO', 'CLIENTE'], {
      message: "El rol debe ser ADMINISTRADOR, MECANICO o CLIENTE"
    }).default('CLIENTE')
  })
});

export const loginUserSchema = z.object({
  body: z.object({
    email: z.string({
      message: "El email es requerido"
    })
    .email("El email debe ser válido")
    .max(100, "El email no puede exceder 100 caracteres"),
    
    password: z.string({
      message: "La contraseña es requerida"
    })
    .min(1, "La contraseña es requerida")
    .max(50, "La contraseña no puede exceder 50 caracteres")
  })
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>['body'];
export type LoginUserInput = z.infer<typeof loginUserSchema>['body'];
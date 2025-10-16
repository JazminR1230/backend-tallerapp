import { z } from 'zod';

export const createUserSchema = z.object({
    email: z.string().email("El email debe ser válido"),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres')
                        .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula')
                        .regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    phone: z.string().optional(),
    address: z.string().optional(),
    role: z.enum(['ADMINISTRADOR', 'MECANICO', 'CLIENTE']).default('CLIENTE')
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
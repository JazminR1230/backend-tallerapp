import { z } from 'zod';
export declare const createUserSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    name: z.ZodString;
    phone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    role: z.ZodDefault<z.ZodEnum<{
        ADMINISTRADOR: "ADMINISTRADOR";
        MECANICO: "MECANICO";
        CLIENTE: "CLIENTE";
    }>>;
}, z.core.$strip>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
//# sourceMappingURL=users.schema.d.ts.map
export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    phone?: string | null;
    address?: string | null;
    role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
    createdAt: Date;
    updatedAt: Date;
}
export interface UserWithoutPassword {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    address?: string | null;
    role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
    createdAt: Date;
    updatedAt: Date;
}
export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
        user: UserWithoutPassword;
        token: string;
    };
}
export interface JwtPayload {
    userId: number;
    email: string;
    role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
    iat?: number;
    exp?: number;
}
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    errors?: any[];
}
//# sourceMappingURL=userTypes.d.ts.map
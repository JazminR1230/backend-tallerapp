export interface RegisterUserInput {
    name: string;
    email: string;
    password: string;
    phone?: string;
    address?: string;
    role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
}
export interface LoginUserInput {
    email: string;
    password: string;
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
export declare class UserService {
    static registerUser(input: RegisterUserInput): Promise<AuthResponse>;
    static loginUser(input: LoginUserInput): Promise<AuthResponse>;
    static getUserProfile(userId: number): Promise<UserWithoutPassword>;
    static getAllUsers(): Promise<UserWithoutPassword[]>;
}
//# sourceMappingURL=users.service.d.ts.map
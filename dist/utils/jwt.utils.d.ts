export interface JwtPayload {
    userId: number;
    email: string;
    role: 'ADMINISTRADOR' | 'MECANICO' | 'CLIENTE';
}
export declare const generateToken: (payload: JwtPayload) => string;
export declare const verifyToken: (token: string) => JwtPayload;
//# sourceMappingURL=jwt.utils.d.ts.map
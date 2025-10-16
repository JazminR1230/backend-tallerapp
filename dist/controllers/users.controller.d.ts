import { Request, Response } from 'express';
export declare class UserController {
    static register: (req: Request, res: Response) => Promise<void>;
    static login: (req: Request, res: Response) => Promise<void>;
    static getProfile: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    static getAllUsers: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=users.controller.d.ts.map
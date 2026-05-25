import { ZodError } from 'zod';
import { AuthService } from './auth.service.js';
import type { Request, Response } from 'express';
import { ValidateUserSchema, type IUserRegisterDto } from './auth.dto.js';
import type { Role } from '@/generated/prisma/index.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class AuthController {
    constructor(@inject(AuthService) private readonly authService: AuthService) {}

    Register = async (req: Request, res: Response): Promise<void> => {
        try {
            const data = ValidateUserSchema.parse(req.body);
            const dto: IUserRegisterDto = {
                email: data.email,
                name: data.name,
                password: data.password,
                role: data.role as Role,
            };

            await this.authService.registerUser(dto);

            res.status(201).json({ _message: 'user Created succecifully' });
            return;
        } catch (error) {
            if (error instanceof ZodError) {
                const flatErrors = error.flatten((e) => e.message);
                console.error('Validation error:', flatErrors);

                res.status(422).json({ _message: flatErrors, _custom: false });
                return;
            }

            if (error instanceof Error) {
                res.status(404).json({ _custom: false, _message: error.message });
                return;
            }

            console.log({ error });

            res.status(500).json({ _custom: false, _message: 'Internal server error' });
        }
    };

    Login = async (req: Request, res: Response) => {
        const data = ValidateUserSchema.pick({
            email: true,
            password: true,
        }).parse(req.body);
        try {
            const user = await this.authService.login({
                email: data.email,
                password: data.password,
            });

            const token = await this.authService.createJwtToken({ id: user.id, role: user.role });

            res.cookie('access-token', token, {
                httpOnly: true,
                maxAge: 1000 * 60 * 60 * 24,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
            });

            res.status(200).json({ _custom: true, _message: 'Login success' });
        } catch (error) {
            if (error instanceof ZodError) {
                const flatErrors = error.flatten((e) => e.message);
                console.error('Validation error:', flatErrors);

                res.status(422).json({ _message: flatErrors, _custom: false });
                return;
            }

            if (error instanceof Error) {
                res.status(404).json({ _custom: false, _message: error.message });
                return;
            }

            console.log({ error });

            res.status(500).json({ _custom: false, _message: 'Internal server error' });
        }
    };

    verifyToken = async (req: Request, res: Response) => {
        if (!req.userId) {
            return res.status(400).json({ _custom: true, _message: 'Missing user id in request' });
        }
        return res.status(200).json({ _message: 'Authenticated', id: req.userId });
    };

    getUser = async (req: Request, res: Response) => {
        if (!req.user) {
            return res.status(400).json({ _custom: true, _message: 'Missing user in request' });
        }
        return res.status(200).json({ data: req.user });
    };

    Logout = async (req: Request, res: Response) => {
        try {
            if (!req.jti || !req.userId) {
                return res
                    .status(400)
                    .json({ _custom: true, _message: 'Missing jti or userId in request' });
            }
            await this.authService.Logout({ jti: req.jti, uuid: req.userId });
            res.clearCookie('access-token');
            res.status(200).json({ _message: 'User logged out' });
        } catch (error) {
            console.log({ error });
            return res.status(500).json({ _message: 'Internal server error' });
        }
    };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { ZodError } from 'zod';
import { ValidateUserSchema } from '../auth/auth.dto.js';
import { SuperAdminService } from './admin.service.js';
import type { Request, Response } from 'express';
import { inject, injectable } from 'tsyringe';

@injectable()
export class SuperAdminController {
    constructor(@inject(SuperAdminService) private readonly adminService: SuperAdminService) {}

    REGISTER = async (req: Request, res: Response): Promise<Record<string, any>> => {
        const { email, name, password } = ValidateUserSchema.pick({
            email: true,
            name: true,
            password: true,
        }).parse(req.body);

        try {
            await this.adminService.RegistrerLandlordAccount({
                email,
                name,
                password,
            });

            return res.status(201).json({ _message: 'Landlord account Created succecifully' });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({ _message: error.message });
            }
            if (error instanceof ZodError) {
                const flatErrors = error.flatten((e) => e.message);
                console.error('Validation error:', flatErrors);
                return res.status(422).json({ _message: flatErrors });
            }

            return res.status(500).json({ _message: 'Internal server error' });
        }
    };

    UPDATE = async (req: Request, res: Response): Promise<Record<string, any>> => {
        try {
            const { name, id } = req.body as { name?: string; id: string };
            if (!req.userId) {
                throw new Error('User ID is missing.');
            }

            await this.adminService.UpdateLandlordAccounts({
                id,
                ...(name && { name }),
            });

            return res.status(200).json({ _message: 'Landlord account updated successfully' });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({ _message: error.message });
            }
            if (error instanceof ZodError) {
                const flatErrors = error.flatten((e) => e.message);
                console.error('Validation error:', flatErrors);
                return res.status(422).json({ _message: flatErrors });
            }

            return res.status(500).json({ _message: 'Internal server error' });
        }
    };

    GET_ALL = async (req: Request, res: Response) => {
        return;
    };
}

import { Role, type User } from '@/generated/prisma/index.js';
import z from 'zod';

export type IUserRegisterDto = Pick<User, 'email' | 'name' | 'password' | 'role'>;
export type IUserEntityDto = User;

export const ValidateUserSchema = z.object({
    name: z.string().trim().min(1, { error: 'User name is required' }),
    email: z
        .email({ error: 'A valid email address is required' })
        .trim()
        .min(1, 'Email address is required'),
    role: z
        .string()
        .trim()
        .min(1, 'Role is required')
        .refine((val) => ['SUPER_ADMIN', 'CARETAKER', 'LANDLORD'].includes(val), {
            error: "Role can only be: 'SUPER_ADMIN', 'CARETAKER', 'LANDLORD'",
        })
        .default(Role.CARETAKER),
    password: z
        .string()
        .trim()
        .min(1, 'Password is required')
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
            'Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character'
        ),
});
export const ValidateUserLoginSchema = z.object({
    email: z
        .email({ error: 'A valid email address is required' })
        .trim()
        .min(1, 'Email address is required'),

    password: z
        .string()
        .trim()
        .min(1, 'Password is required')
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
            'Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character'
        ),
});

import { db } from '@/lib/prisma.js';
import type { IUserRegisterDto, IUserEntityDto } from './auth.dto.js';
import type { IAuthInterface } from './auth.interface.js';
import { injectable } from 'tsyringe';

@injectable()
export class AuthRepository implements IAuthInterface {
    async getUserByEmail({ email }: { email: string }): Promise<IUserEntityDto | null> {
        const user = await db.user.findUnique({
            where: {
                email,
            },
        });

        return user;
    }

    async createUser({ email, name, password, role }: IUserRegisterDto) {
        await db.user.create({
            data: {
                name,
                password,
                email,
                role: role ?? 'CARETAKER',
            },
        });
    }

    async getUserById({
        uuid,
    }: {
        uuid: string;
    }): Promise<Omit<IUserEntityDto, 'password'> | null> {
        return await db.user.findUnique({
            where: {
                id: uuid,
            },
        });
    }

    async getUserByCUID({
        cid,
    }: {
        cid: number;
    }): Promise<Omit<IUserEntityDto, 'password'> | null> {
        return await db.user.findUnique({
            where: {
                cid: cid,
            },
        });
    }
}

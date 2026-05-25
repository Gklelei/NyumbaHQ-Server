import { db } from '@/lib/prisma.js';
import type { IUserRegisterDto } from '../auth/auth.dto.js';
import type { Property, User } from '@/generated/prisma/index.js';
import type { QueryParams } from '@/shared/types.js';
import type { IAdminInterface } from './admin.interface.js';
import { injectable } from 'tsyringe';

@injectable()
export class SuperAdminRepository implements IAdminInterface {
    async CreateLandlordAccounts(
        data: Pick<IUserRegisterDto, 'email' | 'name' | 'password'>
    ): Promise<void> {
        await db.user.create({
            data: {
                email: data.email,
                name: data.name,
                password: data.password,
                role: 'LANDLORD',
            },
        });
    }

    async UpdateLandlordAccounts(
        data: Partial<Pick<IUserRegisterDto, 'name'>> & { id: string }
    ): Promise<void> {
        await db.user.update({
            where: {
                id: data.id,
            },
            data: {
                ...(data.name !== undefined && { name: data.name }),
            },
        });
    }
    async DeleteLandlordAccounts(id: string): Promise<void> {
        await db.user.delete({
            where: {
                id,
            },
        });
    }

    async VoidLandLord(id: string): Promise<void> {
        await db.user.update({
            where: {
                id,
            },
            data: {
                isVoided: true,
            },
        });
    }

    async GetAllLandloardAccount({
        cursor,
        pageSize,
        search,
    }: QueryParams): Promise<Omit<User, 'password'>[]> {
        return await db.user.findMany({
            where: {
                role: 'LANDLORD',
                ...(search && {
                    OR: [
                        {
                            name: {
                                contains: search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            email: {
                                contains: search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),
            },

            take: Number(pageSize) || 10,
            ...(cursor && {
                skip: 1,
                cursor: {
                    id: cursor,
                },
            }),

            omit: {
                password: true,
            },

            orderBy: [
                {
                    createdAt: 'desc',
                },
                {
                    isVoided: 'asc',
                },
            ],
        });
    }

    async getLandlordAccount(
        id: string
    ): Promise<(Omit<User, 'password'> & { ownedProperties: Property[] }) | null> {
        return await db.user.findUnique({
            where: {
                id,
                role: 'LANDLORD',
            },
            include: {
                ownedProperties: true,
            },
            omit: {
                password: true,
            },
        });
    }

    async existingLandlordAccount(email: string): Promise<User | null> {
        return await db.user.findUnique({
            where: {
                email,
                role: 'LANDLORD',
            },
        });
    }
}

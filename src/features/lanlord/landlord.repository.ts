import { db } from '@/lib/prisma.js';
import type { PropertyWithCaretaker, QueryParams } from '@/shared/types.js';
import { injectable } from 'tsyringe';
import type { ILandlordInterface } from './land.interface.js';

@injectable()
export class LandlordRepository implements ILandlordInterface {
    async GetProperties({
        id,
        cursor,
        pageSize,
        search,
    }: QueryParams & { id: string }): Promise<PropertyWithCaretaker[]> {
        return await db.property.findMany({
            where: {
                ownerId: id,
                owner: {
                    role: 'LANDLORD',
                },
                ...(search && {
                    OR: [
                        {
                            name: {
                                contains: search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            address: {
                                contains: search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            caretaker: {
                                name: {
                                    contains: search,
                                    mode: 'insensitive',
                                },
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
            include: {
                caretaker: true,
            },
            orderBy: [
                {
                    rooms: {
                        _count: 'desc',
                    },
                },
                {
                    createdAt: 'desc',
                },
            ],
        });
    }
    async UpdateProfile() {}
    async CreateCaretaker() {}
}

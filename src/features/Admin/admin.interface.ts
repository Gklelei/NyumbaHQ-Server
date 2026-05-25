import type { Property, User } from '@/generated/prisma/index.js';
import type { IUserRegisterDto } from '../auth/auth.dto.js';
import type { QueryParams } from '@/shared/types.js';

export interface IAdminInterface {
    CreateLandlordAccounts(
        data: Pick<IUserRegisterDto, 'email' | 'name' | 'password'>
    ): Promise<void>;
    UpdateLandlordAccounts(
        data: Partial<Pick<IUserRegisterDto, 'name'>> & { id: string }
    ): Promise<void>;
    DeleteLandlordAccounts(id: string): Promise<void>;
    VoidLandLord(id: string): Promise<void>;
    GetAllLandloardAccount({
        cursor,
        pageSize,
        search,
    }: QueryParams): Promise<Omit<User, 'password'>[]>;
    getLandlordAccount(
        id: string
    ): Promise<(Omit<User, 'password'> & { ownedProperties: Property[] }) | null>;
    existingLandlordAccount(email: string): Promise<User | null>;
}

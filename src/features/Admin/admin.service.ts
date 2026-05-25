import { genSalt, hash } from 'bcryptjs';
import type { IUserRegisterDto } from '../auth/auth.dto.js';
import { SuperAdminRepository } from './admin.repository.js';
import { inject, injectable } from 'tsyringe';
import type { QueryParams } from '@/shared/types.js';
import type { User } from '@/generated/prisma/index.js';

@injectable()
export class SuperAdminService {
    constructor(@inject(SuperAdminRepository) private readonly adminRepo: SuperAdminRepository) {}

    async RegistrerLandlordAccount(data: Omit<IUserRegisterDto, 'role'>) {
        const existingLandlord = await this.adminRepo.existingLandlordAccount(data.email);
        const { email, name, password } = data;
        if (existingLandlord) {
            throw new Error('Email is already taken');
        }

        const salt = await genSalt(12);
        const pwdHash = await hash(password, salt);

        await this.adminRepo.CreateLandlordAccounts({
            email,
            name,
            password: pwdHash,
        });
    }

    async UpdateLandlordAccounts(data: Partial<Pick<IUserRegisterDto, 'name'>> & { id: string }) {
        const existingLandlord = await this.adminRepo.getLandlordAccount(data.id);
        if (!existingLandlord) {
            throw new Error('Landlord account not found');
        }

        await this.adminRepo.UpdateLandlordAccounts({
            ...data,
        });
    }

    async GetAllLandlords({
        cursor,
        pageSize,
        search,
    }: QueryParams): Promise<Omit<User, 'password'>[]> {
        const users = await this.adminRepo.GetAllLandloardAccount({
            cursor,
            pageSize,
            search,
        });

        if (!users) {
            throw new Error('No Landlors found');
        }

        return users;
    }
}

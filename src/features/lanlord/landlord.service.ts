import { inject, injectable } from 'tsyringe';
import { LandlordRepository } from './landlord.repository.js';
import { AuthRepository } from '../auth/auth.repository.js';
import type { PropertyWithCaretaker, QueryParams } from '@/shared/types.js';

@injectable()
export class LandLordService {
    constructor(
        @inject(LandlordRepository) private readonly landlordRepo: LandlordRepository,
        @inject(AuthRepository) private readonly authRepo: AuthRepository
    ) {}

    async GetLandlordProperties({
        id,
        cursor,
        pageSize,
        search,
    }: QueryParams & { id: string }): Promise<PropertyWithCaretaker[]> {
        const existingUser = await this.authRepo.getUserById({ uuid: id });

        if (!existingUser) {
            throw new Error('No account found matching the userId');
        }

        if (existingUser && existingUser.role !== 'LANDLORD') {
            throw new Error('No account found matching the userId');
        }

        const properties = await this.landlordRepo.GetProperties({
            id,
            cursor,
            pageSize,
            search,
        });

        if (!properties) {
            throw new Error('Landlord has no registered properties');
        }

        return properties;
    }
}

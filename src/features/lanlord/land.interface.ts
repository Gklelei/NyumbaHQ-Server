import type { PropertyWithCaretaker, QueryParams } from '@/shared/types.js';

export interface ILandlordInterface {
    GetProperties({
        id,
        cursor,
        pageSize,
        search,
    }: QueryParams & { id: string }): Promise<PropertyWithCaretaker[]>;
}

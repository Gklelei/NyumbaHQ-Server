/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Request, Response } from 'express';
import { inject, injectable } from 'tsyringe';
import { LandLordService } from './landlord.service.js';
import type { QueryParams } from '@/shared/types.js';

@injectable()
export class LandlordCotroller {
    constructor(@inject(LandLordService) private readonly landlordServive: LandLordService) {}
    GET_ALL_LANDLORD_PROPERTIES = async (
        req: Request,
        res: Response
    ): Promise<Record<string, any>> => {
        try {
            const { cursor, pageSize, search } = req.params as QueryParams;

            const properties = await this.landlordServive.GetLandlordProperties({
                id: req.userId,
                cursor,
                pageSize,
                search,
            });
            return res.status(200).json({ data: properties });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(400).json({ _message: error.message });
            }
        }
        return res.status(500).json({ _message: 'Internal server error' });
    };
}

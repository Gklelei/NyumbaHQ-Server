import type { IUserEntityDto, IUserRegisterDto } from './auth.dto.js';

export interface IAuthInterface {
    getUserByEmail({ email }: { email: string }): Promise<IUserEntityDto | null>;
    createUser(data: IUserRegisterDto): Promise<void>;
    getUserById({ uuid }: { uuid: string }): Promise<Omit<IUserEntityDto, 'password'> | null>;
    getUserByCUID({ cid }: { cid: number }): Promise<Omit<IUserEntityDto, 'password'> | null>;
}

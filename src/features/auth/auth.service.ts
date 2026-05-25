import type { Role } from '@/generated/prisma/index.js';
import type { IUserEntityDto, IUserRegisterDto } from './auth.dto.js';
import { AuthRepository } from './auth.repository.js';
import { hash, compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v7 as uuid } from 'uuid';
import { getRedis } from '@/lib/redis.js';
import { REDIS_KEYS } from '@/shared/redis.keys.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class AuthService {
    constructor(@inject(AuthRepository) private readonly authRepo: AuthRepository) {}

    async registerUser(userData: IUserRegisterDto) {
        const existingUser = await this.authRepo.getUserByEmail({ email: userData.email });

        if (existingUser) {
            throw new Error('Email is already taken');
        }

        const pwdHash = await hash(userData.password, 10);

        await this.authRepo.createUser({
            email: userData.email,
            name: userData.name,
            password: pwdHash,
            role: userData.role || 'CARETAKER',
        });
    }

    async createJwtToken({ id, role }: { id: string; role: Role }): Promise<string> {
        return jwt.sign({ role, userId: id, jti: uuid() }, process.env.JWT_SECRET!, {
            expiresIn: '24h',
        });
    }

    async login(data: Pick<IUserRegisterDto, 'email' | 'password'>): Promise<IUserEntityDto> {
        const existingUser = await this.authRepo.getUserByEmail({ email: data.email });

        if (!existingUser) {
            throw new Error('Invalid email or password');
        }

        const isPwd = await compare(data.password, existingUser.password);

        if (!isPwd) {
            throw new Error('Invalid email or password');
        }

        return existingUser;
    }

    async Logout({ jti, uuid }: { jti: string; uuid: string }): Promise<void> {
        const redis = getRedis();

        await redis.setex(REDIS_KEYS.tokens.jti({ jti, uuid }), 86400, jti);
    }
}

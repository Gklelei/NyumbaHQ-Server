/* eslint-disable @typescript-eslint/no-namespace */
import type { Role, User } from '@/generated/prisma/index.js';
import { db } from '@/lib/prisma.js';
import { getRedis } from '@/lib/redis.js';
import { REDIS_KEYS } from '@/shared/redis.keys.js';
import type { Request, Response, NextFunction } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';

declare global {
    namespace Express {
        interface Request {
            userId: string;
            cid: number;
            role: Role;
            jti: string;
            user: Pick<User, 'cid' | 'id' | 'name' | 'email' | 'role'>;
        }
    }
}

interface AuthPayload extends JwtPayload {
    userId: string;
    jti: string;
}

export const RequireJwt = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies['access-token'];

        if (!token) {
            return res.status(401).json({
                _custom: false,
                _message: 'Missing authentication token',
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as AuthPayload;

        const { userId: uuid, jti } = decoded;

        const rds = getRedis();

        const isBlocked = await rds.get(REDIS_KEYS.tokens.jti({ jti, uuid }));

        if (isBlocked) {
            return res.status(403).json({
                _custom: false,
                _message: 'Token has been revoked',
            });
        }

        const cachedUser = await rds.get(REDIS_KEYS.user.user({ uuid }));

        let user: Pick<User, 'cid' | 'id' | 'name' | 'email' | 'role'>;

        if (cachedUser) {
            user = JSON.parse(cachedUser);
        } else {
            const dbUser = await db.user.findUnique({
                where: { id: uuid },
                select: {
                    id: true,
                    cid: true,
                    name: true,
                    email: true,
                    role: true,
                },
            });

            if (!dbUser) {
                return res.status(401).json({
                    _custom: false,
                    _message: 'User not found',
                });
            }

            user = dbUser;

            await rds.set(REDIS_KEYS.user.user({ uuid }), JSON.stringify(user), 'EX', 900);
        }

        req.userId = user.id;
        req.cid = user.cid;
        req.role = user.role;
        req.jti = jti;
        req.user = user;

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);

        return res.status(401).json({
            _custom: false,
            _message: 'Authentication failed',
        });
    }
};

export const RequireLandlord = (req: Request, res: Response, next: NextFunction) => {
    const role = req.role;
    const ALLOWED_ROLES: Role[] = ['SUPER_ADMIN', 'LANDLORD'];

    if (!role) {
        return res.status(401).json({
            _custom: false,
            _message: 'Authentication required',
        });
    }

    if (!ALLOWED_ROLES.includes(role)) {
        return res.status(403).json({
            _custom: false,
            _message: 'Insufficient permissions',
        });
    }

    next();
};
export const RequireSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
    const role = req.role;
    const ALLOWED_ROLES: Role[] = ['SUPER_ADMIN'];

    if (!role) {
        return res.status(401).json({
            _custom: false,
            _message: 'Authentication required',
        });
    }

    if (!ALLOWED_ROLES.includes(role)) {
        return res.status(403).json({
            _custom: false,
            _message: 'Insufficient permissions',
        });
    }

    next();
};

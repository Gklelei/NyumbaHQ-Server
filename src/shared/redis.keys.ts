import type { Role } from '@/generated/prisma/index.js';

export const REDIS_KEYS = {
    user: {
        role: ({ cid, role }: { cid: string; role: Role }) => `role:${cid}-${role}`,
        user: ({ uuid }: { uuid: string }) => `user:${uuid}`,
    },
    tokens: {
        jti: ({ jti, uuid }: { jti: string; uuid: string }) => `tokens-jti:${jti}-${uuid}`,
    },
};

import { Redis } from 'ioredis';

let redis: Redis;

export const connectRedis = async (): Promise<void> => {
    redis = new Redis({
        host: process.env.REDIS_HOST! || '127.0.0.1',
        port: Number(process.env.REDIS_PORT!) || 6379,
        maxRetriesPerRequest: null,
    });

    redis.on('connect', () => {
        console.log(`Redis connected on worker ${process.pid}`);
    });

    redis.on('error', (err) => {
        console.error(`Redis error:`, err);
    });

    const pong = await redis.ping();
    console.log(`Redis PING response: ${pong}`);
};

export const getRedis = (): Redis => {
    if (!redis) {
        console.log('Redis client has not been initialized');
    }

    return redis;
};

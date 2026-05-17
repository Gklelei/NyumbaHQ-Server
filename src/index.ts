import dotenv from 'dotenv';
import { availableParallelism } from 'node:os';
import cluster from 'node:cluster';
import { CreateApp } from './lib/create.app.js';
import { connectRedis } from './lib/redis.js';

dotenv.config();

const PORT = (process.env.PORT as string) || '3030';
const NUM_OF_CPUS = availableParallelism();
const LESS_CPUS = parseInt(process.env.LESS_CPUS!) || 3;

if (cluster.isPrimary) {
    console.log(`Master process: ${process.pid} is running `);
    console.log(`Available cpu's:${NUM_OF_CPUS}`);

    const WORKERS = Math.max(1, NUM_OF_CPUS - LESS_CPUS);
    for (let i = 0; i < WORKERS; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, signal, code) => {
        console.log(`Worker ${worker.process.pid} died (code: ${code}, signal: ${signal})`);
        cluster.fork();
    });
} else {
    const BootStrapApp = async () => {
        try {
            await connectRedis();
            const app = CreateApp();

            app.listen(PORT, () => {
                console.log(
                    `Worker ${process.pid} started and  running on:http://localhost:${PORT}`
                );
            });
        } catch (error) {
            console.error('Failed to bootstrap worker:', error);
            process.exit(1);
        }
    };
    BootStrapApp();
}

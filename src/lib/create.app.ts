import express, { type Request, type Response } from 'express';
import AuthRouter from '../routes/auth.routes.js';
import AdminRouter from '../routes/admin.routes.js';
import cookieParser from 'cookie-parser';

import cors from 'cors';
export const CreateApp = () => {
    const app = express();
    app.use(express.json());
    app.use(
        cors({
            credentials: true,
            origin: [process.env.FRONTEND_URL!, 'http://localhost:3000'],
            methods: ['GET', 'POST', 'PATCH', 'DELETE'],
        })
    );
    app.use(cookieParser());

    app.use('/health', async (req: Request, res: Response) => {
        return res.status(200).json({ _custom: false, _message: 'Health is ok!' });
    });

    app.use('/api/v1/auth', AuthRouter);
    app.use('/api/v1/admin', AdminRouter);

    return app;
};

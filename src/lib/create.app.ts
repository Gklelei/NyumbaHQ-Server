import express, { type Request, type Response } from 'express';
import AuthRouter from '../routes/auth.routes.js';

export const CreateApp = () => {
    const app = express();
    app.use(express.json());

    app.use('/health', async (req: Request, res: Response) => {
        return res.status(200).json({ _custom: false, _message: 'Health is ok!' });
    });

    app.use('/api/v1/auth', AuthRouter);

    return app;
};

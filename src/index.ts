import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const PORT = (process.env.PORT as string) || '3030';

const app = express();
app.use(express.json());

app.use('/health', async (req: Request, res: Response) => {
    return res.status(200).json({ _custom: false, _message: 'Health is ok!' });
});

app.listen(PORT, () => {
    console.log(`Server running on:http://localhost:${PORT}`);
});

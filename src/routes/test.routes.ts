import express from 'express';
import { Queue } from 'bullmq';

import { getRedis, connectRedis } from '@/lib/redis.js';
import { welcomeEmailTemplate } from '@/templates/WelcomeEmail.js';

await connectRedis();

const app = express();

app.use(express.json());

const redis = getRedis();

const emailQueue = new Queue('foo', {
    connection: redis,
});

app.post('/api/test-email', async (req, res) => {
    try {
        const emailTemplate = welcomeEmailTemplate({
            fullName: 'John Doe',
            role: 'Property Manager',
            email: 'leleigideon97@gmail.com',
            password: 'TempPassword123',
            loginUrl: 'https://app.example.com/login',
            companyName: 'Prime Estates',
        });

        const job = await emailQueue.add('send-test', {
            to: 'leleigideon97@gmail.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
        });

        res.status(200).json({
            success: true,
            message: 'Email successfully added to queue',
            jobId: job.id,
        });
    } catch (error) {
        console.error('Queue Error:', error);

        res.status(500).json({
            success: false,
            error: 'Failed to queue job',
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

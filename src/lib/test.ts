/* eslint-disable @typescript-eslint/no-explicit-any */
import client from '@sendgrid/client';
import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';
import { Worker } from 'bullmq';

import { getRedis } from './redis.js';

dotenv.config();

client.setApiKey(process.env.SENDGRID_API_KEY!);

sgMail.setClient(client);

const redis = getRedis();

export const worker = new Worker(
    'foo',
    async (job) => {
        console.log(`[Worker] Processing job ${job.id}`);

        const msg = {
            to: job.data.to,
            from: process.env.SENDGRID_FROM_EMAIL! || 'hyumbaqh@cescawr.org',
            subject: job.data.subject,
            html: job.data.html,
        };

        try {
            const response = await sgMail.send(msg);

            console.log('SENDGRID RESPONSE:', response);

            console.log(`[Worker] Email sent`);
        } catch (err: any) {
            console.error('SENDGRID ERROR:', err.response?.body || err.message || err);

            throw err;
        }
    },
    {
        connection: redis,
    }
);

// backend/src/index.ts
import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { logger } from './lib/logger';
import { globalErrorHandler } from './utils/errorHandler';
import { publicRouter } from './routes/public.route';
import { adminRouter } from './routes/admin.route';
import { studentRouter } from './routes/student.route';
import { prisma } from './lib/prisma';

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({ origin: ['http://localhost:3000'], credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(logger);

// mount routes
app.use('/api/public', publicRouter);
app.use('/api/admin', adminRouter);
app.use('/api/student', studentRouter);

// errors
app.use(globalErrorHandler);

const port = Number(process.env.PORT || 8000);

async function start() {
    try {
        await prisma.$connect();
        console.log('✅ Database connected');

        const server = app.listen(port, () =>
            console.log(`Backend running on http://localhost:${port}`)
        );

        const graceful = async (signal: string) => {
            console.log(`\nReceived ${signal}. Shutting down...`);
            server.close(async (err?: Error) => {
                if (err) {
                    console.error('Error closing server:', err);
                    process.exit(1);
                }
                await prisma.$disconnect();
                console.log('✅ Prisma disconnected');
                process.exit(0);
            });
        };

        process.on('SIGINT', () => graceful('SIGINT'));
        process.on('SIGTERM', () => graceful('SIGTERM'));
    } catch (err) {
        console.error('Failed to start server — DB connection error:', err);
        await prisma.$disconnect().catch(() => { });
        process.exit(1);
    }
}

start();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { Api } from './api.js';
import { Database } from './database.js';

export function createApp(database: Database) {
    const app = express();

    app.use(helmet());
    app.use(cors());

    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000, 
        max: 1000, 
        standardHeaders: true,
        legacyHeaders: false,
        message: { error: 'Too many requests, please try again later.' }
    });
    app.use(limiter);

    app.use(express.json({ limit: '50mb' }));

    const API_KEY = process.env.API_KEY || 'reward-engine-key-2024';
    app.use((req, res, next) => {
        const apiKey = req.header('X-API-KEY');
        if (apiKey === API_KEY) {
            next();
        } else {
            res.status(401).json({ error: 'Unauthorized: Invalid or missing API Key' });
        }
    });

    const api = new Api(database, app);
    api.initRoutes();

    return app;
}

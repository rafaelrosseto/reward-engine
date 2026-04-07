import express from 'express';
import cors from 'cors';

import { Api } from './api.js';
import { Database } from './database.js';

const database = new Database();
const app = express();
app.use(cors());
app.use(express.json());

const api = new Api(database, app);

api.initRoutes();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Jolly Engine running on port ${PORT}`));
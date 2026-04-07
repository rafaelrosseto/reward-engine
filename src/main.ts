import express from 'express';
import { Api } from './api.js';
import { Database } from './database.js';

const database = new Database();
const app = express();
app.use(express.json());
const api = new Api(database, app);

api.initRoutes();

app.listen(3000, () => console.log('🚀 Jolly Engine running on port 3000'));
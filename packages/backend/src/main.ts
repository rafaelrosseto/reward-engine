import { createApp } from './app.js';
import { Database } from './database.js';

const database = new Database();
const app = createApp(database);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Jolly Engine running on port ${PORT}`));
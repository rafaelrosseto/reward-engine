import 'dotenv/config';
import { createApp } from './app.js';

import { Database } from './database.js';

try {
  const database = new Database();
  const app = createApp(database);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`🚀 Jolly Engine running on port ${PORT}`));
} catch (err) {
  console.error('💥 FATAL STARTUP ERROR:', err);
  process.exit(1);
}

process.on('unhandledRejection', (reason) => {
  console.error('🔥 Unhandled Rejection:', reason);
});
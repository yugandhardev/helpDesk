import mongoose from 'mongoose';

import { createApp } from './app.js';
import { readConfig } from './config.js';

const { port, mongoUri } = readConfig(process.env);
const app = createApp(() => mongoose.connection.readyState === 1);
const server = app.listen(port, () => console.info(`DeskFlow API listening on port ${port}.`));

// Start HTTP independently so liveness and readiness remain observable during connection setup.
if (mongoUri) {
  mongoose.connection.on('error', () => console.error('MongoDB connection error.'));
  void mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 }).catch(() => {
    console.error('MongoDB startup connection failed.');
  });
} else {
  console.warn('MONGODB_URI is missing. Database readiness is unavailable.');
}

/** Stop accepting HTTP connections before closing the database connection. */
function shutdown() {
  server.close(() => {
    void mongoose.disconnect().catch(() => {
      console.error('MongoDB shutdown failed.');
      process.exitCode = 1;
    });
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);

import app from './app.js';
import { config } from './config/env.js';
import connectDB from './config/db.js';

let server;

const startServer = async () => {
  try {
    // Connect to the database
    await connectDB();

    // Start the server
    server = app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port} in ${config.env} mode.`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

const exitHandler = () => {
  if (server) {
    server.close(() => {
      console.log('Server closed.');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  console.error('Unhandled Error:', error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  exitHandler();
});

// Handle termination signals
process.on('SIGTERM', () => {
  console.info('SIGTERM received, shutting down gracefully.');
  if (server) {
    server.close();
  }
});

startServer();

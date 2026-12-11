import express, { type ErrorRequestHandler } from 'express';

/** Build the HTTP app separately so tests can control database availability. */
export function createApp(isDatabaseReady: () => boolean) {
  const app = express();
  app.disable('x-powered-by');

  // Liveness stays independent of MongoDB so a database outage does not imply a dead process.
  app.get('/api/v1/health', (_request, response) => {
    response.json({ success: true, message: 'OK', data: { status: 'up' } });
  });

  app.get('/api/v1/ready', (_request, response) => {
    if (!isDatabaseReady()) {
      response.status(503).json({
        success: false,
        code: 'DATABASE_UNAVAILABLE',
        message: 'Database is unavailable.',
      });
      return;
    }

    response.json({ success: true, message: 'OK', data: { status: 'ready' } });
  });

  app.use((_request, response) => {
    response.status(404).json({ success: false, code: 'NOT_FOUND', message: 'Route not found.' });
  });

  // Driver errors can contain connection details. Keep public error messages generic.
  const handleError: ErrorRequestHandler = (_error, _request, response, next) => {
    if (response.headersSent) {
      next(_error);
      return;
    }

    response.status(500).json({
      success: false,
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred.',
    });
  };
  app.use(handleError);
  return app;
}

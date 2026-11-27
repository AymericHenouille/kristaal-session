import express from 'express';
import { config } from 'dotenv';
import { provideRoutes } from './routes/routes.js';

config({ quiet: true });

const app = provideRoutes(express());

const port = process.env['PORT'] ?? 3000;

app.listen(port, () => {
  console.info('🚀 Server stared on port:', port);
});

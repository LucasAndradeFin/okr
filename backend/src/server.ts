/**
 * Express Server
 */

import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ==================== MIDDLEWARES ====================

// Security
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Compression
app.use(compression());

// Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// ==================== ROUTES ====================

app.use('/api', routes);

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: '🎯 OKR Management System API',
    version: '1.0.0',
    docs: '/api/health',
  });
});

// ==================== ERROR HANDLING ====================

app.use(errorHandler);

// ==================== START SERVER ====================

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════╗
║   🎯 OKR Management System API       ║
║                                       ║
║   🚀 Server running on port ${PORT}     ║
║   📍 http://localhost:${PORT}            ║
║   🏥 Health: http://localhost:${PORT}/api/health
║                                       ║
║   Environment: ${process.env.NODE_ENV || 'development'}            ║
╚═══════════════════════════════════════╝
    `);
  });
}

export default app;

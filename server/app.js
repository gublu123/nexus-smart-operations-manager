import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import maintenanceRoutes from './routes/maintenanceRoutes.js';
import { createResourceRoutes } from './routes/resourceRoutes.js';
import { taskController, inventoryController } from './controllers/resourceController.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'nexus-api' }));
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/tasks', createResourceRoutes(taskController));
app.use('/api/inventory', createResourceRoutes(inventoryController));
app.use('/api/maintenance', maintenanceRoutes);

app.use((req, res) => res.status(404).json({ message: `Route ${req.originalUrl} not found` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: 'Invalid data supplied' });
  if (err.code === 11000) return res.status(409).json({ message: 'A record with this value already exists' });
  res.status(500).json({ message: 'Internal server error' });
});
export default app;

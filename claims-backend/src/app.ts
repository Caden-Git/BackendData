import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path'; // ✅ add this

import clientRoutes from './routes/clientRoutes';
import policyRoutes from './routes/policyRoutes';
import claimRoutes from './routes/claimRoutes';
import vehicleRoutes from './routes/vehicleRoutes';
import documentRoutes from './routes/documentRoutes'; // ✅ create & import this

dotenv.config();

const app = express();

const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

// ✅ serve /uploads folder
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ✅ routes
app.use('/api/clients', clientRoutes);
app.use('/api/policies', policyRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/documents', documentRoutes); // ✅ add this line

export default app;

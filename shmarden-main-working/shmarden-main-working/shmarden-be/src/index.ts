import express, { Request, Response } from 'express';
import cors from 'cors';
import parcelRoutes from './routes/parcels';
import chatRoutes from './routes/chat';

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

// CORS configuration
const corsOptions: cors.CorsOptions = {
  origin: ['http://localhost:3001', 'http://localhost:3001', 'http://127.0.0.1:3001', 'http://127.0.0.1:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// Routes
app.use('/api/parcels', parcelRoutes);
app.use('/api/chat', chatRoutes);

// Start server (avoid listening during Jest imports)
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
  });
}

export default app;

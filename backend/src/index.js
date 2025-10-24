import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import documentRoutes from './routes/documentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Document detection API is running' });
});

// API routes
app.use('/api/documents', documentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

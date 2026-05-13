import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import handler from './api/index.js';

const app = express();
app.use(cors());
app.use(express.json());

// Forward requests to the Vercel serverless function
app.all('/api', async (req, res) => {
  await handler(req, res);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🥭 Local MangoServer backend running on http://localhost:${PORT}`);
});

import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'node_backend' });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  console.log('Contact received', { name, email });
  // In production, integrate with an email provider here
  res.json({ success: true, received: { name, email, message } });
});

app.listen(port, () => console.log(`Node backend running on http://localhost:${port}`));

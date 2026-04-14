const express = require('express');
const cors = require('cors');
const app = express();

// CORS middleware
// app.use(cors());

app.use(express.json());

// Test route - simple response
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working' });
});

// Health check endpoint
app.get('/api/status', (req, res) => {
  res.json({ status: 'Online' });
});

// Catch all for debugging
app.use((req, res) => {
  console.log(`${req.method} ${req.path} - No handler found`);
  res.status(404).json({ error: 'Not found' });
});

const PORT = 5001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
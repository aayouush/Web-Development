require('dotenv').config();
const express = require('express');
const app = express();

console.log('Testing minimal server...');

// Basic middleware
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Test route works' });
});

console.log('Starting minimal server...');
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Minimal server running on port ${PORT}`);
});

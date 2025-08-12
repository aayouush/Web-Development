require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

console.log('Testing server with auth routes...');

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Basic middleware
app.use(express.json());

// Test just auth routes
try {
  console.log('Loading auth routes...');
  app.use('/api/auth', require('./routes/auth'));
  console.log('Auth routes loaded successfully');
} catch (error) {
  console.error('Error loading auth routes:', error);
}

// Test races routes
try {
  console.log('Loading races routes...');
  app.use('/api/races', require('./routes/races'));
  console.log('Races routes loaded successfully');
} catch (error) {
  console.error('Error loading races routes:', error);
}

// Test tickets routes
try {
  console.log('Loading tickets routes...');
  app.use('/api/tickets', require('./routes/tickets'));
  console.log('Tickets routes loaded successfully');
} catch (error) {
  console.error('Error loading tickets routes:', error);
}

// Test bookings routes
try {
  console.log('Loading bookings routes...');
  app.use('/api/bookings', require('./routes/bookings'));
  console.log('Bookings routes loaded successfully');
} catch (error) {
  console.error('Error loading bookings routes:', error);
}

// Test payments routes
try {
  console.log('Loading payments routes...');
  app.use('/api/payments', require('./routes/payments'));
  console.log('Payments routes loaded successfully');
} catch (error) {
  console.error('Error loading payments routes:', error);
}

// Test notifications routes
try {
  console.log('Loading notifications routes...');
  app.use('/api/notifications', require('./routes/notifications'));
  console.log('Notifications routes loaded successfully');
} catch (error) {
  console.error('Error loading notifications routes:', error);
}

// Test admin routes
try {
  console.log('Loading admin routes...');
  app.use('/api/admin', require('./routes/admin'));
  console.log('Admin routes loaded successfully');
} catch (error) {
  console.error('Error loading admin routes:', error);
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

console.log('Starting server...');
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

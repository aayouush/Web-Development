require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5005;

// Basic middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

console.log('Loading routes one by one...');

// Load routes one by one with error handling
try {
  console.log('1. Loading auth routes...');
  const authRoutes = require('./routes/auth');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes loaded');
} catch (error) {
  console.error('❌ Error with auth routes:', error.message);
}

try {
  console.log('2. Loading races routes...');
  const racesRoutes = require('./routes/races');
  app.use('/api/races', racesRoutes);
  console.log('✅ Races routes loaded');
} catch (error) {
  console.error('❌ Error with races routes:', error.message);
}

try {
  console.log('3. Loading tickets routes...');
  const ticketsRoutes = require('./routes/tickets');
  app.use('/api/tickets', ticketsRoutes);
  console.log('✅ Tickets routes loaded');
} catch (error) {
  console.error('❌ Error with tickets routes:', error.message);
}

try {
  console.log('4. Loading bookings routes...');
  const bookingsRoutes = require('./routes/bookings');
  app.use('/api/bookings', bookingsRoutes);
  console.log('✅ Bookings routes loaded');
} catch (error) {
  console.error('❌ Error with bookings routes:', error.message);
}

try {
  console.log('5. Loading admin routes...');
  const adminRoutes = require('./routes/admin');
  app.use('/api/admin', adminRoutes);
  console.log('✅ Admin routes loaded');
} catch (error) {
  console.error('❌ Error with admin routes:', error.message);
}

try {
  console.log('6. Loading notifications routes...');
  const notificationsRoutes = require('./routes/notifications');
  app.use('/api/notifications', notificationsRoutes);
  console.log('✅ Notifications routes loaded');
} catch (error) {
  console.error('❌ Error with notifications routes:', error.message);
}

try {
  console.log('7. Loading payments routes...');
  const paymentsRoutes = require('./routes/payments');
  app.use('/api/payments', paymentsRoutes);
  console.log('✅ Payments routes loaded');
} catch (error) {
  console.error('❌ Error with payments routes:', error.message);
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

console.log('Starting server...');
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

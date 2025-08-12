require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();

console.log('Testing full server structure...');

// Security middleware
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Middleware
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

console.log('Middleware loaded successfully');

// Database
console.log('Loading database...');
const db = require('./models');
console.log('Database loaded successfully');

// Routes
console.log('Loading routes...');
app.use('/api/auth', require('./routes/auth'));
console.log('Auth routes loaded');
app.use('/api/races', require('./routes/races'));
console.log('Races routes loaded');
app.use('/api/tickets', require('./routes/tickets'));
console.log('Tickets routes loaded');
app.use('/api/bookings', require('./routes/bookings'));
console.log('Bookings routes loaded');
app.use('/api/admin', require('./routes/admin'));
console.log('Admin routes loaded');
app.use('/api/notifications', require('./routes/notifications'));
console.log('Notifications routes loaded');
app.use('/api/payments', require('./routes/payments'));
console.log('Payments routes loaded');

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

console.log('All routes loaded successfully');

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

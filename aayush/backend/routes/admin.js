const express = require('express');
const { User, Race, Ticket, Booking, Payment } = require('../models');
const { adminAuth } = require('../middleware/auth');
const { generateTickets } = require('../utils/helpers');
const { Op } = require('sequelize');
const router = express.Router();

// Get dashboard stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalRaces = await Race.count();
    const totalBookings = await Booking.count();
    const totalRevenue = await Payment.sum('amount', {
      where: { status: 'completed' }
    });

    res.json({
      totalUsers,
      totalRaces,
      totalBookings,
      totalRevenue: totalRevenue || 0
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get dashboard overview
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalRaces = await Race.count();
    const totalBookings = await Booking.count();
    const totalRevenue = await Payment.sum('amount', {
      where: { status: 'completed' }
    });

    // Recent bookings
    const recentBookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] },
        { model: Race, as: 'race', attributes: ['name', 'date'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    res.json({
      stats: {
        totalUsers,
        totalRaces,
        totalBookings,
        totalRevenue: totalRevenue || 0
      },
      recentBookings
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Manage users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.like]: `%${search}%` } },
        { lastName: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }

    const users = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password'] },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create race
router.post('/races', adminAuth, async (req, res) => {
  try {
    const raceData = req.body;
    const race = await Race.create(raceData);

    // Generate tickets for the race
    if (race.totalSeats > 0) {
      await generateTickets(race.id, race.totalSeats, race.basePrice);
    }

    res.status(201).json(race);
  } catch (error) {
    console.error('Create race error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update race
router.put('/races/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const race = await Race.findByPk(id);
    if (!race) {
      return res.status(404).json({ message: 'Race not found' });
    }

    await race.update(updateData);
    res.json(race);
  } catch (error) {
    console.error('Update race error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete race
router.delete('/races/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if race has bookings
    const bookingCount = await Booking.count({ where: { raceId: id } });
    if (bookingCount > 0) {
      return res.status(400).json({ message: 'Cannot delete race with existing bookings' });
    }

    await Race.destroy({ where: { id } });
    res.json({ message: 'Race deleted successfully' });
  } catch (error) {
    console.error('Delete race error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all bookings
router.get('/bookings', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, raceId } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;
    if (raceId) where.raceId = raceId;

    const bookings = await Booking.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] },
        { model: Race, as: 'race', attributes: ['name', 'date'] },
        { model: Ticket, as: 'ticket' },
        { model: Payment, as: 'payment' }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get admin bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user status
router.put('/users/:id/status', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await user.update({ isActive });
    res.json({ message: 'User status updated successfully' });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user
router.put('/users/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Don't allow updating password through this route
    delete updateData.password;

    await user.update(updateData);
    
    // Return user without password
    const updatedUser = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });
    
    res.json(updatedUser);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking
router.put('/bookings/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.update(updateData);
    
    // Return updated booking with associations
    const updatedBooking = await Booking.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] },
        { model: Race, as: 'race', attributes: ['name', 'date'] },
        { model: Ticket, as: 'ticket' },
        { model: Payment, as: 'payment' }
      ]
    });
    
    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user
router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Don't allow deleting admin users
    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot delete admin users' });
    }

    // Check if user has active bookings
    const activeBookings = await Booking.count({ 
      where: { 
        userId: id, 
        status: { [Op.in]: ['confirmed', 'pending'] } 
      } 
    });
    
    if (activeBookings > 0) {
      return res.status(400).json({ message: 'Cannot delete user with active bookings' });
    }

    await User.destroy({ where: { id } });
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

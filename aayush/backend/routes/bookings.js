const express = require('express');
const { Booking, User, Race, Ticket, Payment } = require('../models');
const { auth } = require('../middleware/auth');
const { generateBookingNumber } = require('../utils/helpers');
const { sendEmail } = require('../utils/email');
const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { raceId, ticketId, specialRequests } = req.body;
    const userId = req.user.userId;

    // Check ticket availability
    const ticket = await Ticket.findByPk(ticketId, {
      include: [{ model: Race, as: 'race' }]
    });

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    if (ticket.status !== 'reserved') {
      return res.status(400).json({ message: 'Ticket must be reserved first' });
    }

    // Generate booking number
    const bookingNumber = generateBookingNumber();

    // Set expiration time (24 hours for payment)
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    // Create booking
    const booking = await Booking.create({
      userId,
      raceId,
      ticketId,
      bookingNumber,
      quantity: 1, // Single ticket per booking for now
      totalAmount: ticket.price,
      expiresAt,
      specialRequests
    });

    // Update ticket status
    await ticket.update({ status: 'booked' });

    const bookingWithDetails = await Booking.findByPk(booking.id, {
      include: [
        { model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] },
        { model: Race, as: 'race' },
        { model: Ticket, as: 'ticket' }
      ]
    });

    // Send confirmation email
    try {
      await sendEmail({
        to: bookingWithDetails.user.email,
        subject: 'Booking Confirmation',
        text: `Your booking ${bookingNumber} has been created. Please complete payment within 24 hours.`
      });
    } catch (emailError) {
      console.error('Failed to send booking email:', emailError);
    }

    res.status(201).json({
      message: 'Booking created successfully',
      booking: bookingWithDetails
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user bookings (must be before /:bookingNumber route)
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { status, limit, offset } = req.query;

    const where = { userId };
    if (status) where.status = status;

    const bookings = await Booking.findAll({
      where,
      include: [
        { model: Race, as: 'race' },
        { model: Ticket, as: 'ticket' },
        { model: Payment, as: 'payment' }
      ],
      order: [['createdAt', 'DESC']],
      limit: limit ? parseInt(limit) : undefined,
      offset: offset ? parseInt(offset) : undefined
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get booking by number
router.get('/:bookingNumber', auth, async (req, res) => {
  try {
    const { bookingNumber } = req.params;
    const userId = req.user.userId;

    const booking = await Booking.findOne({
      where: { bookingNumber, userId },
      include: [
        { model: Race, as: 'race' },
        { model: Ticket, as: 'ticket' },
        { model: Payment, as: 'payment' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel booking
router.put('/:bookingNumber/cancel', auth, async (req, res) => {
  try {
    const { bookingNumber } = req.params;
    const userId = req.user.userId;

    const booking = await Booking.findOne({
      where: { bookingNumber, userId },
      include: [{ model: Ticket, as: 'ticket' }]
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    // Update booking status
    await booking.update({ status: 'cancelled' });

    // Release ticket
    await booking.ticket.update({ status: 'available' });

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

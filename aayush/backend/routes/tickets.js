const express = require('express');
const { Ticket, Race } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get tickets for a race
router.get('/race/:raceId', async (req, res) => {
  try {
    const { raceId } = req.params;
    const { category, section } = req.query;

    const where = { raceId, status: 'available' };
    if (category) where.category = category;
    if (section) where.section = section;

    const tickets = await Ticket.findAll({
      where,
      include: [{
        model: Race,
        as: 'race',
        attributes: ['name', 'date', 'location']
      }],
      order: [['section', 'ASC'], ['row', 'ASC'], ['seatNumber', 'ASC']]
    });

    res.json(tickets);
  } catch (error) {
    console.error('Get tickets error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get seat map (must be before /:ticketId routes)
router.get('/race/:raceId/seatmap', async (req, res) => {
  try {
    const { raceId } = req.params;
    
    const tickets = await Ticket.findAll({
      where: { raceId },
      attributes: ['section', 'row', 'seatNumber', 'status', 'category', 'price']
    });

    // Group by section and row
    const seatMap = {};
    tickets.forEach(ticket => {
      if (!seatMap[ticket.section]) {
        seatMap[ticket.section] = {};
      }
      if (!seatMap[ticket.section][ticket.row]) {
        seatMap[ticket.section][ticket.row] = [];
      }
      seatMap[ticket.section][ticket.row].push(ticket);
    });

    res.json(seatMap);
  } catch (error) {
    console.error('Get seat map error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reserve ticket temporarily
router.post('/:ticketId/reserve', auth, async (req, res) => {
  try {
    const { ticketId } = req.params;
    const ticket = await Ticket.findByPk(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    if (ticket.status !== 'available') {
      return res.status(400).json({ message: 'Ticket not available' });
    }

    // Reserve for 15 minutes
    const reservedUntil = new Date(Date.now() + 15 * 60 * 1000);
    
    await ticket.update({
      status: 'reserved',
      reservedUntil
    });

    res.json({
      message: 'Ticket reserved successfully',
      ticket,
      expiresAt: reservedUntil
    });
  } catch (error) {
    console.error('Reserve ticket error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Release reservation
router.post('/:ticketId/release', auth, async (req, res) => {
  try {
    const { ticketId } = req.params;
    const ticket = await Ticket.findByPk(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    await ticket.update({
      status: 'available',
      reservedUntil: null
    });

    res.json({ message: 'Reservation released successfully' });
  } catch (error) {
    console.error('Release reservation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

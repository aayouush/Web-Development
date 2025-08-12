const express = require('express');
const { Race, Ticket } = require('../models');
const { Op } = require('sequelize');
const router = express.Router();

// Get all races
router.get('/', async (req, res) => {
  try {
    const { status, season, limit, offset } = req.query;
    
    const where = {};
    if (status) where.status = status;
    if (season) where.season = season;

    const races = await Race.findAll({
      where,
      include: [{
        model: Ticket,
        as: 'tickets',
        attributes: ['category', 'price'],
        required: false
      }],
      order: [['date', 'ASC']],
      limit: limit ? parseInt(limit) : undefined,
      offset: offset ? parseInt(offset) : undefined
    });

    res.json(races);
  } catch (error) {
    console.error('Get races error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get upcoming races
router.get('/upcoming/list', async (req, res) => {
  try {
    const races = await Race.findAll({
      where: {
        date: {
          [Op.gte]: new Date()
        },
        status: 'upcoming'
      },
      order: [['date', 'ASC']],
      limit: 10
    });

    res.json(races);
  } catch (error) {
    console.error('Get upcoming races error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get race calendar
router.get('/calendar/:year', async (req, res) => {
  try {
    const year = parseInt(req.params.year);
    const races = await Race.findAll({
      where: {
        season: year
      },
      order: [['date', 'ASC']]
    });

    // Group races by month
    const calendar = {};
    races.forEach(race => {
      const month = race.date.getMonth();
      if (!calendar[month]) {
        calendar[month] = [];
      }
      calendar[month].push(race);
    });

    res.json(calendar);
  } catch (error) {
    console.error('Get calendar error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get race by ID (must be after specific routes to avoid conflicts)
router.get('/:id', async (req, res) => {
  try {
    const race = await Race.findByPk(req.params.id, {
      include: [{
        model: Ticket,
        as: 'tickets',
        where: { status: 'available' },
        required: false
      }]
    });

    if (!race) {
      return res.status(404).json({ message: 'Race not found' });
    }

    res.json(race);
  } catch (error) {
    console.error('Get race error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

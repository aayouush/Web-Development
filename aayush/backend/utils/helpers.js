const { Ticket } = require('../models');
const { Op } = require('sequelize');

const generateBookingNumber = () => {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substr(2, 5).toUpperCase();
  return `F1-${timestamp.slice(-6)}-${random}`;
};

const generateTickets = async (raceId, totalSeats, basePrice) => {
  const tickets = [];
  const sections = ['A', 'B', 'C', 'D', 'E'];
  const categories = {
    'A': { category: 'premium', multiplier: 2.5 },
    'B': { category: 'vip', multiplier: 2.0 },
    'C': { category: 'grandstand', multiplier: 1.5 },
    'D': { category: 'grandstand', multiplier: 1.2 },
    'E': { category: 'general', multiplier: 1.0 }
  };

  const seatsPerSection = Math.floor(totalSeats / sections.length);
  const rowsPerSection = Math.ceil(seatsPerSection / 20); // 20 seats per row

  for (const section of sections) {
    for (let row = 1; row <= rowsPerSection; row++) {
      for (let seat = 1; seat <= 20; seat++) {
        if (tickets.length >= totalSeats) break;

        const sectionData = categories[section];
        tickets.push({
          raceId,
          section,
          row: row.toString().padStart(2, '0'),
          seatNumber: seat.toString().padStart(2, '0'),
          category: sectionData.category,
          price: (basePrice * sectionData.multiplier).toFixed(2),
          status: 'available'
        });
      }
      if (tickets.length >= totalSeats) break;
    }
    if (tickets.length >= totalSeats) break;
  }

  await Ticket.bulkCreate(tickets);
  return tickets.length;
};

const cleanupExpiredReservations = async () => {
  try {
    const now = new Date();
    await Ticket.update(
      { status: 'available', reservedUntil: null },
      {
        where: {
          status: 'reserved',
          reservedUntil: { [Op.lt]: now }
        }
      }
    );
  } catch (error) {
    console.error('Cleanup expired reservations error:', error);
  }
};

// Run cleanup every 5 minutes
setInterval(cleanupExpiredReservations, 5 * 60 * 1000);

module.exports = {
  generateBookingNumber,
  generateTickets,
  cleanupExpiredReservations
};

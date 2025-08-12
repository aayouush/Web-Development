const { User, Race, Ticket } = require('../models');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.findOrCreate({
      where: { email: 'admin@f1booking.com' },
      defaults: {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@f1booking.com',
        password: hashedPassword,
        role: 'admin'
      }
    });

    // Create test user
    const testPassword = await bcrypt.hash('test123', 10);
    await User.findOrCreate({
      where: { email: 'test@example.com' },
      defaults: {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: testPassword,
        role: 'user'
      }
    });

    // Create sample races
    const races = [
      {
        name: 'Monaco Grand Prix',
        location: 'Monte Carlo',
        country: 'Monaco',
        circuit: 'Circuit de Monaco',
        date: new Date('2025-05-25'),
        practiceDate: new Date('2025-05-23'),
        qualifyingDate: new Date('2025-05-24'),
        raceDate: new Date('2025-05-25'),
        description: 'The most prestigious race in Formula 1, held on the streets of Monte Carlo.',
        season: 2025,
        totalSeats: 50000,
        availableSeats: 50000,
        basePrice: 150.00,
        status: 'upcoming'
      },
      {
        name: 'British Grand Prix',
        location: 'Silverstone',
        country: 'United Kingdom',
        circuit: 'Silverstone Circuit',
        date: new Date('2025-07-06'),
        practiceDate: new Date('2025-07-04'),
        qualifyingDate: new Date('2025-07-05'),
        raceDate: new Date('2025-07-06'),
        description: 'The home of British motorsport, featuring high-speed corners and passionate fans.',
        season: 2025,
        totalSeats: 140000,
        availableSeats: 140000,
        basePrice: 120.00,
        status: 'upcoming'
      },
      {
        name: 'Italian Grand Prix',
        location: 'Monza',
        country: 'Italy',
        circuit: 'Autodromo Nazionale Monza',
        date: new Date('2025-09-07'),
        practiceDate: new Date('2025-09-05'),
        qualifyingDate: new Date('2025-09-06'),
        raceDate: new Date('2025-09-07'),
        description: 'The Temple of Speed - Monza offers incredible racing with passionate Italian fans.',
        season: 2025,
        totalSeats: 113860,
        availableSeats: 113860,
        basePrice: 110.00,
        status: 'upcoming'
      }
    ];

    for (const raceData of races) {
      const [race] = await Race.findOrCreate({
        where: { name: raceData.name, season: raceData.season },
        defaults: raceData
      });

      // Generate tickets for each race if they don't exist
      const existingTickets = await Ticket.count({ where: { raceId: race.id } });
      if (existingTickets === 0) {
        console.log(`Generating tickets for ${race.name}...`);
        
        // Generate tickets for different categories
        const ticketCategories = [
          { category: 'general', sections: ['E'], rows: 50, seatsPerRow: 20, multiplier: 1.0 },
          { category: 'grandstand', sections: ['C', 'D'], rows: 30, seatsPerRow: 20, multiplier: 1.3 },
          { category: 'vip', sections: ['B'], rows: 20, seatsPerRow: 15, multiplier: 2.0 },
          { category: 'premium', sections: ['A'], rows: 10, seatsPerRow: 10, multiplier: 2.5 }
        ];

        const tickets = [];
        for (const categoryData of ticketCategories) {
          for (const section of categoryData.sections) {
            for (let row = 1; row <= categoryData.rows; row++) {
              for (let seat = 1; seat <= categoryData.seatsPerRow; seat++) {
                tickets.push({
                  raceId: race.id,
                  section,
                  row: row.toString().padStart(2, '0'),
                  seatNumber: seat.toString().padStart(2, '0'),
                  category: categoryData.category,
                  price: (race.basePrice * categoryData.multiplier).toFixed(2),
                  status: 'available'
                });
              }
            }
          }
        }

        await Ticket.bulkCreate(tickets);
        console.log(`✅ Generated ${tickets.length} tickets for ${race.name}`);
      }
    }

    console.log('✅ Database seeding completed successfully!');
    console.log('\n🎯 You can now login with:');
    console.log('Admin: admin@f1booking.com / admin123');
    console.log('Test User: test@example.com / test123');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

module.exports = seedDatabase;

module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    raceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'races',
        key: 'id'
      }
    },
    section: {
      type: DataTypes.STRING,
      allowNull: false
    },
    row: {
      type: DataTypes.STRING,
      allowNull: false
    },
    seatNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    category: {
      type: DataTypes.ENUM('general', 'grandstand', 'vip', 'premium'),
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('available', 'reserved', 'booked'),
      defaultValue: 'available'
    },
    reservedUntil: {
      type: DataTypes.DATE
    }
  }, {
    timestamps: true,
    tableName: 'tickets',
    indexes: [
      {
        unique: true,
        fields: ['raceId', 'section', 'row', 'seatNumber']
      }
    ]
  });

  Ticket.associate = (models) => {
    Ticket.belongsTo(models.Race, {
      foreignKey: 'raceId',
      as: 'race'
    });
    Ticket.hasOne(models.Booking, {
      foreignKey: 'ticketId',
      as: 'booking'
    });
  };

  return Ticket;
};

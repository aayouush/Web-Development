module.exports = (sequelize, DataTypes) => {
  const Race = sequelize.define('Race', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false
    },
    circuit: {
      type: DataTypes.STRING,
      allowNull: false
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    practiceDate: {
      type: DataTypes.DATE
    },
    qualifyingDate: {
      type: DataTypes.DATE
    },
    raceDate: {
      type: DataTypes.DATE
    },
    description: {
      type: DataTypes.TEXT
    },
    image: {
      type: DataTypes.STRING
    },
    status: {
      type: DataTypes.ENUM('upcoming', 'ongoing', 'completed', 'cancelled'),
      defaultValue: 'upcoming'
    },
    totalSeats: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    availableSeats: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    basePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    season: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    timestamps: true,
    tableName: 'races'
  });

  Race.associate = (models) => {
    Race.hasMany(models.Ticket, {
      foreignKey: 'raceId',
      as: 'tickets'
    });
    Race.hasMany(models.Booking, {
      foreignKey: 'raceId',
      as: 'bookings'
    });
  };

  return Race;
};

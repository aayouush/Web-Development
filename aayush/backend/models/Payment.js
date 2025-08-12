module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'bookings',
        key: 'id'
      }
    },
    paymentMethod: {
      type: DataTypes.ENUM('card', 'paypal', 'bank_transfer', 'digital_wallet'),
      allowNull: false
    },
    paymentProvider: {
      type: DataTypes.STRING
    },
    transactionId: {
      type: DataTypes.STRING,
      unique: true
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: 'USD'
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
      defaultValue: 'pending'
    },
    paymentDate: {
      type: DataTypes.DATE
    },
    refundDate: {
      type: DataTypes.DATE
    },
    refundAmount: {
      type: DataTypes.DECIMAL(10, 2)
    },
    metadata: {
      type: DataTypes.JSON
    }
  }, {
    timestamps: true,
    tableName: 'payments'
  });

  Payment.associate = (models) => {
    Payment.belongsTo(models.Booking, {
      foreignKey: 'bookingId',
      as: 'booking'
    });
  };

  return Payment;
};

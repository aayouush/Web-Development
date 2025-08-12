const express = require('express');
const { Payment, Booking } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Process payment
router.post('/process', auth, async (req, res) => {
  try {
    const { bookingId, paymentMethod, paymentProvider, amount } = req.body;

    // Find booking
    const booking = await Booking.findByPk(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.userId !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Simulate payment processing
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Create payment record
    const payment = await Payment.create({
      bookingId,
      paymentMethod,
      paymentProvider,
      transactionId,
      amount,
      status: 'completed', // In real app, this would be 'processing' initially
      paymentDate: new Date()
    });

    // Update booking status
    await booking.update({ status: 'confirmed' });

    res.json({
      message: 'Payment processed successfully',
      payment,
      transactionId
    });
  } catch (error) {
    console.error('Process payment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get payment status
router.get('/:transactionId/status', auth, async (req, res) => {
  try {
    const { transactionId } = req.params;
    
    const payment = await Payment.findOne({
      where: { transactionId },
      include: [{
        model: Booking,
        as: 'booking',
        where: { userId: req.user.userId }
      }]
    });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json(payment);
  } catch (error) {
    console.error('Get payment status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Refund payment
router.post('/:transactionId/refund', auth, async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { amount, reason } = req.body;

    const payment = await Payment.findOne({
      where: { transactionId },
      include: [{
        model: Booking,
        as: 'booking',
        where: { userId: req.user.userId }
      }]
    });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Update payment record
    await payment.update({
      status: 'refunded',
      refundDate: new Date(),
      refundAmount: amount || payment.amount,
      metadata: { ...payment.metadata, refundReason: reason }
    });

    // Update booking status
    await payment.booking.update({ status: 'refunded' });

    res.json({ message: 'Refund processed successfully' });
  } catch (error) {
    console.error('Refund payment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

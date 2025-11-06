const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['TOPUP', 'PULSA', 'GAME_VOUCHER', 'TRANSFER'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  details: {
    phoneNumber: String,
    gameId: String,
    voucherType: String,
    recipientId: mongoose.Schema.Types.ObjectId
  },
  status: {
    type: String,
    enum: ['PENDING', 'SUCCESS', 'FAILED'],
    default: 'PENDING'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Transaction', transactionSchema)
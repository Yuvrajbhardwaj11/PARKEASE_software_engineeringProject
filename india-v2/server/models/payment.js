const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  reservation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reservation',
    required: true,
  },
  phase: {type:String,enum:['booking','exit'],default:'booking'},
  session: {type:mongoose.Schema.Types.ObjectId,ref:'Session'},
  amount: {
    type: Number,
    required: true,
  },
  method: {
    type: String,
    enum: ['card', 'wallet'],
    required: true,
  },
  status: {
    type: String,
    enum: ['succeeded', 'failed'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Payment', paymentSchema);
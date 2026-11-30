const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  reservation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reservation',
    required: true,
  },
  facility: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Facility',
    required: true,
  },
  slot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Slot',
    required: true,
  },
  slotId: {
    type: String,
    required: true,
  },
  ratePerHourAtEntry: {type:Number},
  exitPaymentConfirmed: {type:Boolean,default:false},
  exitAuthorizedUntil: {type:Date},
  paidAmount: {type:Number,default:0},
  exitPaymentMethod: {type:String,enum:['card','wallet']},
  entryTime: {
    type: Date,
    default: Date.now,
  },
  exitRequestTime: {
    type: Date,
  },
  billAmount: {
    type: Number,
  },
  exitTime: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['active', 'exit_requested', 'completed'],
    default: 'active',
  },
});

module.exports = mongoose.model('Session', sessionSchema);
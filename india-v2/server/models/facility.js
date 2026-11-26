const mongoose = require('mongoose');

const facilitySchema = new mongoose.Schema({
  owner: {type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  city: {type:String,enum:require('../india').map(c=>c.name),required:true,index:true},
  state: {type:String,required:true},
  country: {type:String,default:'India',immutable:true},
  currency: {type:String,default:'INR',immutable:true},
  evSlots: {type:Number,default:0},
  floorCount: {type:Number,default:1},
  deletedAt: {type:Date,default:null},
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  ratePerHour: {
    type: Number,
    required: true,
  },
  totalSlots: {
    type: Number,
    required: true,
  },
  availableSlots: {
    type: Number,
    required: true,
  },
  isActive: { type: Boolean, default: true },
  hasEV: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
    operatingHours: {
    open: { type: String, default: '00:00' },
    close: { type: String, default: '23:59' },
  },
  closedDates: [
    {
      type: String,
    },
  ],
  maintenanceMode: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model('Facility', facilitySchema);
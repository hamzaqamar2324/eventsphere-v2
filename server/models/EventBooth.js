import mongoose from 'mongoose';

const boothSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  boothNumber: {
    type: String,
    required: true
  },
  boothName: {
    type: String,
    required: true
  },
  boothType: {
    type: String,
    default: 'standard'
  },
  size: {
    type: String,
    default: '3x3'
  },
  floor: {
    type: String,
    default: 'Floor 1'
  },
  hall: {
    type: String,
    default: 'Hall A'
  },
  zone: {
    type: String,
    default: 'Main Exhibition Floor'
  },
  row: String,
  column: String,
  status: {
    type: String,
    enum: ['available', 'reserved', 'booked'],
    default: 'available'
  },
  description: String,
  price: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  discount: {
    type: Number,
    default: 0
  },
  model: {
    fileName: String,
    originalName: String,
    path: String,
    size: Number
  }
}, { timestamps: true });

const Booth = mongoose.model('Booth', boothSchema);

export default Booth;
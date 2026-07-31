import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  startTime: { type: String },
  endTime: { type: String },
  location: { type: String },
  venueType: { type: String },
  capacity: { type: Number },
  price: { type: Number },
  banner: { type: String },
  tickets: { type: Array },
  status: { type: String, default: 'upcoming' }
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);

export default Event;
import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  attendeeId: { type: String },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  ticketId: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now }
});

const AttendeeRegistration = mongoose.model('AttendeeRegistration', registrationSchema);

export default AttendeeRegistration;
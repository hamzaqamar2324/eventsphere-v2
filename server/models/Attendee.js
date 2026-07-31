const mongoose = require('mongoose');

const attendeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'attendee' }, // Ye lazmi hai taake admin panel mein filter ho sakay
  phone: { type: String },
  country: { type: String },
  ticket: { type: String, default: 'Regular' },
  status: { type: String, default: 'registered' },
  payment: { type: String, default: 'pending' },
  registered: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendee', attendeeSchema);
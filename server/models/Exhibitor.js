const mongoose = require('mongoose');

const exhibitorSchema = new mongoose.Schema({
  company: { type: String, required: true },
  owner: { type: String },
  email: { type: String, required: true },
  phone: { type: String },
  category: { type: String },
  boothSize: { type: String },
  payment: { type: String, default: 'unpaid' },
  status: { type: String, default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Exhibitor', exhibitorSchema);
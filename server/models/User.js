import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: { type: String },
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'attendee' },
  company: { type: String },
  title: { type: String },
  boothSize: { type: String },
  contact: { type: String },
  country: { type: String },
  ticket: { type: String, default: 'Regular' },
  status: { type: String, default: 'pending' },
  payment: { type: String, default: 'unpaid' }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
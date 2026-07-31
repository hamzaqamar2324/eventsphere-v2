import mongoose from 'mongoose';
import Event from '../models/Event.js';
import AttendeeRegistration from '../models/AttendeeRegistration.js';

// --- INLINE BOOTH SCHEMA & MODEL ---
const boothSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  boothNumber: { type: String, required: true },
  boothName: { type: String, required: true },
  boothType: { type: String, default: 'standard' },
  size: { type: String, default: '3x3' },
  floor: { type: String, default: 'Floor 1' },
  hall: { type: String, default: 'Hall A' },
  zone: { type: String, default: 'Main Exhibition Floor' },
  status: { type: String, enum: ['available', 'reserved', 'booked'], default: 'available' },
  price: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  model: {
    fileName: String,
    originalName: String,
    path: String,
    size: Number
  }
}, { timestamps: true });

const Booth = mongoose.models.Booth || mongoose.model('Booth', boothSchema);

// 1. Create Event (Admin)
export const createEvent = async (req, res) => {
  try {
    let eventData = { ...req.body };

    if (typeof eventData.tickets === 'string') {
      eventData.tickets = JSON.parse(eventData.tickets);
    }

    if (req.file) {
      eventData.banner = req.file.path;
    }

    const newEvent = new Event(eventData);
    await newEvent.save();

    res.status(201).json({
      success: true,
      message: 'Event created and saved to MongoDB successfully!',
      data: newEvent
    });
  } catch (err) {
    console.error('Error creating event:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};

// 2. Get All Events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, events });
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};

// 3. Register Attendee
export const registerEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    if (!eventId) {
      return res.status(400).json({ success: false, message: "Event ID is required" });
    }

    const ticketId = `ES-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRegistration = new AttendeeRegistration({ eventId, ticketId });
    await newRegistration.save();

    res.status(201).json({ success: true, message: "Successfully registered for the event!", ticketId });
  } catch (err) {
    console.error('Error registering event:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};

// 4. Get Registered Events
export const getMyRegisteredEvents = async (req, res) => {
  try {
    const registrations = await AttendeeRegistration.find().populate('eventId');
    const events = registrations.map(reg => {
      if (!reg.eventId) return null;
      return {
        _id: reg._id,
        title: reg.eventId.title,
        date: reg.eventId.startDate ? new Date(reg.eventId.startDate).toDateString() : "August 15, 2026",
        time: reg.eventId.startTime || "10:00 AM",
        location: reg.eventId.location || "Expo Center",
        status: "Upcoming",
        ticketId: reg.ticketId
      };
    }).filter(Boolean);

    res.status(200).json({ success: true, events });
  } catch (err) {
    console.error('Error fetching registered events:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};

// 5. Delete Event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({ success: false, message: "Event not found" });
    }

    res.status(200).json({ success: true, message: "Event deleted successfully from MongoDB!" });
  } catch (err) {
    console.error('Error deleting event:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};

// 6. Get Booth Configurations
export const getEventBoothConfigurations = async (req, res) => {
  try {
    const { eventId } = req.params;
    const configurations = await Booth.find({ eventId });

    res.status(200).json({ success: true, configurations: configurations || [] });
  } catch (err) {
    console.error("Get Booth Configurations Error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch booth configurations" });
  }
};

// 7. Save Enterprise Booths & 3D Models
export const saveEnterpriseBooths = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { boothsData } = req.body;

    if (!boothsData) {
      return res.status(400).json({ success: false, message: "Booth data is required" });
    }

    const parsedBooths = JSON.parse(boothsData);
    const uploadedFiles = req.files || [];

    const boothsToSave = parsedBooths.map((booth, index) => {
      const modelFile = uploadedFiles.find(file => file.fieldname === `boothModel_${index}`);
      
      return {
        ...booth,
        eventId,
        model: modelFile ? {
          fileName: modelFile.filename,
          originalName: modelFile.originalname,
          path: modelFile.path,
          size: modelFile.size
        } : null
      };
    });

    await Booth.deleteMany({ eventId });
    const savedBooths = await Booth.insertMany(boothsToSave);

    res.status(201).json({
      success: true,
      message: "Enterprise booths and 3D models saved successfully!",
      data: savedBooths
    });

  } catch (err) {
    console.error("Save Enterprise Booths Error:", err);
    res.status(500).json({ success: false, message: err.message || "Failed to save enterprise booths" });
  }
};
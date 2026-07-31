import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import Event from './models/Event.js'; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads/booth-models');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Static folder uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const JWT_SECRET = process.env.JWT_SECRET || "my_super_secret_key_eventsphere_123";

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/eventsphere")
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch(err => console.error("Connection Error:", err));

// ==================== EVENT BOOTH SCHEMA & MODEL REGISTRATION ====================
const eventBoothSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true, index: true },
  totalBooths: { type: Number, required: true },
  totalValuation: { type: Number, required: true },
  booths: [{
    boothNumber: String,
    boothName: String,
    boothType: String,
    size: String,
    floor: String,
    hall: String,
    zone: String,
    row: String,
    column: String,
    status: String,
    description: String,
    price: Number,
    currency: String,
    discount: Number,
    model: {
      fileName: { type: String, default: null },
      originalName: { type: String, default: null },
      path: { type: String, default: null },
      url: { type: String, default: null },
      size: { type: Number, default: 0 }
    }
  }]
}, { timestamps: true });

const EventBooth = mongoose.models.EventBooth || mongoose.model('EventBooth', eventBoothSchema);

// ==================== MULTER STORAGE CONFIG ====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); 
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const sanitizedName = file.originalname.replace(/\s+/g, '-').toLowerCase();
    cb(null, `${uniqueSuffix}-${sanitizedName}`);
  }
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === '.glb' || ext === '.gltf') {
    cb(null, true);
  } else {
    cb(new Error('Only .glb and .gltf 3D model files are allowed!'), false);
  }
};

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit for 3D models
  fileFilter: fileFilter
});

// ==================== AUTHENTICATION ROUTES ====================

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: "Invalid Email or Password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid Email or Password" });

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName || user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { fullName, email, password, role, company, title, contact, boothSize } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password are required" });

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) return res.status(400).json({ error: "Email is already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      fullName,
      username: email ? email.split('@')[0] : 'user_' + Date.now(),
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || 'attendee',
      company,
      title,
      contact,
      boothSize,
      status: 'pending'
    });
    await newUser.save();
    res.status(201).json({ message: "Account Created Successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to save user" });
  }
});

app.put('/api/users/change-password', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ error: "Access denied." });

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect current password" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: "Password updated successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update password" });
  }
});

// ==================== EVENT MANAGEMENT ROUTES ====================

app.post('/api/events/create', upload.single('banner'), async (req, res) => {
  try {
    let parsedTickets = [];
    if (req.body.tickets) parsedTickets = JSON.parse(req.body.tickets);

    const eventData = {
      title: req.body.title || req.body.name,
      slug: req.body.slug,
      description: req.body.description,
      shortDescription: req.body.shortDescription,
      category: req.body.category,
      tags: req.body.tags,
      venue: req.body.venue,
      address: req.body.address,
      country: req.body.country,
      city: req.body.city,
      mapUrl: req.body.mapUrl,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      regDeadline: req.body.regDeadline,
      timezone: req.body.timezone,
      capacity: req.body.capacity ? Number(req.body.capacity) : undefined,
      tickets: parsedTickets,
      metaTitle: req.body.metaTitle,
      metaDescription: req.body.metaDescription,
      metaKeywords: req.body.metaKeywords,
      status: req.body.status || 'draft',
      visibility: req.body.visibility || 'public',
      organizer: req.body.organizer,
      organizerEmail: req.body.organizerEmail,
      organizerPhone: req.body.organizerPhone,
      organizerWebsite: req.body.organizerWebsite,
      promoVideo: req.body.promoVideo,
      banner: req.file ? req.file.path : null
    };

    const newEvent = new Event(eventData);
    const savedEvent = await newEvent.save();
    res.status(201).json({ success: true, event: savedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==================== ENTERPRISE BOOTH CONFIGURATION ROUTES ====================

// 1. Save or Update Enterprise Booth Configurations with 3D Models
app.post('/api/events/:eventId/enterprise-booths', upload.any(), async (req, res) => {
  try {
    const { eventId } = req.params;
    const { totalBooths, totalValuation, boothsData } = req.body;

    if (!eventId || !boothsData) {
      return res.status(400).json({ success: false, message: 'Event ID and booths data are required.' });
    }

    const parsedBooths = JSON.parse(boothsData);
    const files = req.files || {};

    const processedBooths = parsedBooths.map((booth, index) => {
      const fileKey = `boothModel_${index}`;
      let modelMetadata = booth.model || { fileName: null, originalName: null, path: null, url: null, size: 0 };

      const foundFile = files.find ? files.find(f => f.fieldname === fileKey) : null;
      if (foundFile) {
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        modelMetadata = {
          fileName: foundFile.filename,
          originalName: foundFile.originalname,
          path: `/uploads/booth-models/${foundFile.filename}`,
          url: `${baseUrl}/uploads/booth-models/${foundFile.filename}`,
          size: foundFile.size
        };
      }

      return {
        ...booth,
        model: modelMetadata
      };
    });

    let eventBoothConfig = await EventBooth.findOne({ eventId });

    if (eventBoothConfig) {
      eventBoothConfig.totalBooths = totalBooths;
      eventBoothConfig.totalValuation = totalValuation;
      eventBoothConfig.booths = processedBooths;
      await eventBoothConfig.save();
    } else {
      eventBoothConfig = await EventBooth.create({
        eventId,
        totalBooths,
        totalValuation,
        booths: processedBooths
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Enterprise booths saved successfully!',
      data: eventBoothConfig
    });

  } catch (error) {
    console.error('Error saving enterprise booths:', error);
    return res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
  }
});

// 2. Fetch Booth Configurations for a Specific Event
app.get('/api/events/:eventId/booth-configurations', async (req, res) => {
  try {
    const { eventId } = req.params;
    
    const config = await EventBooth.findOne({ eventId });

    if (!config) {
      return res.status(200).json({ success: true, configurations: [] });
    }

    // Format booths to expose modelUrl directly for Three.js consumption
    const formattedBooths = config.booths.map(booth => ({
      ...booth.toObject(),
      modelUrl: booth.model?.url || null
    }));

    return res.status(200).json({ success: true, configurations: formattedBooths });
  } catch (error) {
    console.error('Error fetching booth configurations:', error);
    return res.status(500).json({ success: false, configurations: [], message: error.message || 'Internal Server Error' });
  }
});

// ==================== ATTENDEES & EXHIBITORS ROUTES ====================

app.get('/api/attendees', async (req, res) => {
  try {
    const attendees = await User.find({ 
      role: { $nin: ['exhibitor', 'admin', 'superadmin'] } 
    }).sort({ createdAt: -1 });
    res.json(attendees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch attendees" });
  }
});

app.post('/api/attendees', async (req, res) => {
  try {
    const { fullName, name, email, password, contact, phone, country, ticket, payment, status } = req.body;
    const finalFullName = fullName || name;
    const finalContact = contact || phone;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists in database" });
    }

    const hashedPassword = await bcrypt.hash(password || '123456', 10);
    const resolvedName = finalFullName || email.split('@')[0];

    const newAttendee = new User({
      fullName: resolvedName,
      username: resolvedName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'attendee',
      contact: finalContact || '',
      country: country || '',
      ticket: ticket || 'Standard',
      payment: payment || 'pending',
      status: status || 'pending'
    });

    const saved = await newAttendee.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Detailed Add Attendee Error:", error);
    res.status(500).json({ error: error.message || "Failed to save attendee to database" });
  }
});

app.put('/api/attendees/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.password;

    if (updateData.name && !updateData.fullName) updateData.fullName = updateData.name;
    if (updateData.fullName && !updateData.username) updateData.username = updateData.fullName;

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedUser) return res.status(404).json({ error: "Attendee not found" });
    res.json({ message: "Updated successfully", updatedUser });
  } catch (error) {
    res.status(500).json({ error: "Failed to update attendee" });
  }
});

app.delete('/api/attendees/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ error: "Attendee not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete attendee" });
  }
});

app.get('/api/exhibitors', async (req, res) => {
  try {
    const exhibitors = await User.find({ role: 'exhibitor' }).sort({ createdAt: -1 });
    res.json(exhibitors);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exhibitors" });
  }
});

app.post('/api/exhibitors', async (req, res) => {
  try {
    const { company, owner, email, password, phone, boothSize, payment, status } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password || '123456', 10);
    const exhibitorName = owner || company || email.split('@')[0];

    const newExhibitor = new User({
      fullName: exhibitorName,
      username: exhibitorName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'exhibitor',
      company,
      contact: phone,
      boothSize,
      payment: payment || 'unpaid',
      status: status || 'pending'
    });
    const savedExhibitor = await newExhibitor.save();
    res.status(201).json(savedExhibitor);
  } catch (error) {
    console.error("Detailed Add Exhibitor Error:", error);
    res.status(400).json({ error: error.message || "Failed to add exhibitor" });
  }
});

app.put('/api/exhibitors/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.password;
    if (updateData.owner && !updateData.fullName) updateData.fullName = updateData.owner;
    if (updateData.fullName && !updateData.username) updateData.username = updateData.fullName;

    const updatedExhibitor = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedExhibitor) return res.status(404).json({ error: "Exhibitor not found" });
    res.json(updatedExhibitor);
  } catch (error) {
    res.status(500).json({ error: "Failed to update exhibitor" });
  }
});

app.put('/api/exhibitors/:id/status', async (req, res) => {
  try {
    const updatedExhibitor = await User.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!updatedExhibitor) return res.status(404).json({ error: "Exhibitor not found" });
    res.json({ message: "Status updated", updatedExhibitor });
  } catch (error) {
    res.status(500).json({ error: "Failed to update status" });
  }
});

app.delete('/api/exhibitors/:id', async (req, res) => {
  try {
    const deletedExhibitor = await User.findByIdAndDelete(req.params.id);
    if (!deletedExhibitor) return res.status(404).json({ error: "Exhibitor not found" });
    res.json({ message: "Exhibitor removed successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete exhibitor" });
  }
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
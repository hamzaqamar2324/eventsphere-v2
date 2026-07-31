import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from './models/User.js';
import eventRoutes from './routes/eventRoutes.js'; // Event routes added

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // Static folder for serving uploaded images

const JWT_SECRET = process.env.JWT_SECRET || "my_super_secret_key_eventsphere_123";
const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/eventsphere")
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch(err => console.error("Connection Error:", err));

// --- MOUNT EVENT ROUTES ---
app.use('/api/events', eventRoutes);

// --- HELPER FUNCTION: VERIFY JWT TOKEN ---
const verifyToken = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
};

// --- AUTHENTICATION ROUTES ---

// LOGIN ROUTE
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ error: "Invalid Email or Password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid Email or Password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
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

// REGISTER ROUTE
app.post('/api/register', async (req, res) => {
  try {
    const { fullName, email, password, role, company, title, contact, boothSize } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already registered" });
    }

    const plainPassword = password || '123456';
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const formattedName = fullName || (email ? email.split('@')[0] : 'user_' + Date.now());

    const newUser = new User({
      fullName: formattedName,
      username: formattedName, // Username aur FullName ko sync rakha hai
      email: email.toLowerCase().trim(),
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
    console.error("Register Error:", error);
    res.status(500).json({ error: error.message || "Failed to save user" });
  }
});

// --- PROFILE & USER MANAGEMENT ROUTES ---

// GET LOGGED-IN USER PROFILE DATA
app.get('/api/users/me', async (req, res) => {
  try {
    const decoded = verifyToken(req);
    if (!decoded) {
      return res.status(401).json({ error: "Access denied. Invalid or missing token." });
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("Fetch Profile Error:", error);
    res.status(500).json({ error: "Failed to fetch user profile" });
  }
});

// UPDATE USER PROFILE DATA (UPDATED & FIXED ROUTE)
app.put('/api/users/profile', async (req, res) => {
  try {
    const decoded = verifyToken(req);
    if (!decoded) {
      return res.status(401).json({ error: "Access denied. Invalid or missing token." });
    }

    const { fullName, username, email, contact, title, company } = req.body;

    const nameToUpdate = fullName || username;

    const updateFields = {};
    if (nameToUpdate !== undefined) {
      updateFields.username = nameToUpdate; // Updates username field in DB
      updateFields.fullName = nameToUpdate; // Keeps fullName in sync
    }
    if (email !== undefined) updateFields.email = email.toLowerCase().trim();
    if (contact !== undefined) updateFields.contact = contact;
    if (title !== undefined) updateFields.title = title;
    if (company !== undefined) updateFields.company = company;

    const updatedUser = await User.findByIdAndUpdate(
      decoded.id,
      { $set: updateFields },
      { returnDocument: 'after' }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      message: "Profile updated successfully!",
      user: updatedUser
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// CHANGE PASSWORD ROUTE
app.put('/api/users/change-password', async (req, res) => {
  try {
    const decoded = verifyToken(req);
    if (!decoded) {
      return res.status(401).json({ error: "Access denied. Invalid or missing token." });
    }
    
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Both current and new passwords are required" });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect current password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.findByIdAndUpdate(decoded.id, { password: hashedPassword });

    res.json({ message: "Password updated successfully!" });
  } catch (error) {
    console.error("Change Password Error:", error);
    res.status(500).json({ error: "Failed to update password" });
  }
});

// NOTIFICATION SETTINGS ROUTE
app.put('/api/users/notifications', async (req, res) => {
  try {
    const decoded = verifyToken(req);
    if (!decoded) {
      return res.status(401).json({ error: "Access denied. Invalid or missing token." });
    }

    res.json({ message: "Notification preferences updated successfully!" });
  } catch (error) {
    console.error("Notification Sync Error:", error);
    res.status(500).json({ error: "Failed to sync notifications" });
  }
});

// PRIVACY SETTINGS ROUTE
app.put('/api/users/privacy', async (req, res) => {
  try {
    const decoded = verifyToken(req);
    if (!decoded) {
      return res.status(401).json({ error: "Access denied. Invalid or missing token." });
    }

    res.json({ message: "Privacy settings updated successfully!" });
  } catch (error) {
    console.error("Privacy Sync Error:", error);
    res.status(500).json({ error: "Failed to sync privacy preferences" });
  }
});

// --- ATTENDEE MANAGEMENT ROUTES ---

// GET ALL ATTENDEES
app.get('/api/attendees', async (req, res) => {
  try {
    const attendees = await User.find({ role: { $ne: 'exhibitor' } }).select('-password');
    res.json(attendees);
  } catch (error) {
    console.error("Fetch Attendees Error:", error);
    res.status(500).json({ error: "Failed to fetch attendees" });
  }
});

// ADD NEW ATTENDEE
app.post('/api/attendees', async (req, res) => {
  try {
    const { fullName, email, password, phone, country, ticket, payment, status } = req.body;

    if (!email || !fullName) {
      return res.status(400).json({ error: "Full Name and Email are required" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already registered" });
    }

    const plainPassword = password || '123456';
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const newAttendee = new User({
      fullName,
      username: fullName,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'attendee',
      contact: phone,
      country,
      ticket: ticket || 'Regular',
      payment: payment || 'unpaid',
      status: status || 'pending'
    });

    const savedAttendee = await newAttendee.save();
    
    const responseObj = savedAttendee.toObject();
    delete responseObj.password;

    res.status(201).json(responseObj);
  } catch (error) {
    console.error("Add Attendee Error:", error);
    res.status(400).json({ error: error.message || "Failed to add attendee" });
  }
});

// UPDATE ATTENDEE PROFILE
app.put('/api/attendees/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.password;

    const updatedAttendee = await User.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { returnDocument: 'after' }
    ).select('-password');

    if (!updatedAttendee) {
      return res.status(404).json({ error: "Attendee not found" });
    }
    res.json(updatedAttendee);
  } catch (error) {
    console.error("Update Attendee Error:", error);
    res.status(500).json({ error: "Failed to update attendee" });
  }
});

// UPDATE ATTENDEE STATUS
app.put('/api/attendees/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedAttendee = await User.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { returnDocument: 'after' }
    ).select('-password');

    if (!updatedAttendee) {
      return res.status(404).json({ error: "Attendee not found" });
    }
    res.json({ message: "Status updated successfully", updatedAttendee });
  } catch (error) {
    console.error("Attendee Status Update Error:", error);
    res.status(500).json({ error: "Failed to update status" });
  }
});

// DELETE ATTENDEE
app.delete('/api/attendees/:id', async (req, res) => {
  try {
    const deletedAttendee = await User.findByIdAndDelete(req.params.id);
    if (!deletedAttendee) {
      return res.status(404).json({ error: "Attendee not found" });
    }
    res.json({ message: "Attendee deleted successfully" });
  } catch (error) {
    console.error("Delete Attendee Error:", error);
    res.status(500).json({ error: "Failed to delete attendee" });
  }
});

// --- EXHIBITOR MANAGEMENT ROUTES ---

// GET ALL EXHIBITORS
app.get('/api/exhibitors', async (req, res) => {
  try {
    const exhibitors = await User.find({ role: 'exhibitor' }).select('-password');
    res.json(exhibitors);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exhibitors" });
  }
});

// ADD NEW EXHIBITOR
app.post('/api/exhibitors', async (req, res) => {
  try {
    const { company, owner, email, password, phone, boothSize, payment, status } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already registered" });
    }

    const plainPassword = password || '123456';
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const exhibitorName = owner || company || 'Exhibitor';

    const newExhibitor = new User({
      fullName: exhibitorName,
      username: exhibitorName,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'exhibitor',
      company,
      contact: phone,
      boothSize,
      payment: payment || 'unpaid',
      status: status || 'pending'
    });

    const savedExhibitor = await newExhibitor.save();
    
    const responseObj = savedExhibitor.toObject();
    delete responseObj.password;

    res.status(201).json(responseObj);
  } catch (error) {
    console.error("Add Exhibitor Error:", error);
    res.status(400).json({ message: error.message || "Failed to add exhibitor" });
  }
});

// UPDATE EXHIBITOR PROFILE
app.put('/api/exhibitors/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.password;

    const updatedExhibitor = await User.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { returnDocument: 'after' }
    ).select('-password');

    if (!updatedExhibitor) {
      return res.status(404).json({ error: "Exhibitor not found" });
    }
    res.json(updatedExhibitor);
  } catch (error) {
    console.error("Update Exhibitor Error:", error);
    res.status(500).json({ error: "Failed to update exhibitor" });
  }
});

// UPDATE EXHIBITOR STATUS (Approve)
app.put('/api/exhibitors/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedExhibitor = await User.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { returnDocument: 'after' }
    ).select('-password');

    if (!updatedExhibitor) {
      return res.status(404).json({ error: "Exhibitor not found" });
    }
    res.json({ message: "Status updated successfully", updatedExhibitor });
  } catch (error) {
    console.error("Status Update Error:", error);
    res.status(500).json({ error: "Failed to update status" });
  }
});

// DELETE EXHIBITOR
app.delete('/api/exhibitors/:id', async (req, res) => {
  try {
    const deletedExhibitor = await User.findByIdAndDelete(req.params.id);
    if (!deletedExhibitor) {
      return res.status(404).json({ error: "Exhibitor not found" });
    }
    res.json({ message: "Exhibitor rejected and removed successfully" });
  } catch (error) {
    console.error("Delete Exhibitor Error:", error);
    res.status(500).json({ error: "Failed to delete exhibitor" });
  }
});

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
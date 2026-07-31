import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';

// Helper function to send welcome email
const sendWelcomeEmail = async (email, username) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: '"EventSphere Team" <no-reply@eventsphere.com>',
            to: email,
            subject: "Welcome to EventSphere! 🎉 Registration Successful",
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px;">
                    <h2 style="color: #6366f1;">Welcome to EventSphere, ${username}! 🚀</h2>
                    <p>We are thrilled to have you join our immersive exhibition ecosystem.</p>
                    <p>Your account has been successfully created. You can now login to manage your booths, explore events, and connect with global innovators.</p>
                    <br/>
                    <a href="http://localhost:5173/SignInPage" style="background: #6366f1; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Login to Dashboard</a>
                    <p style="margin-top: 30px; font-size: 12px; color: #666;">Best regards,<br/>The EventSphere Team</p>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Email sending failed:", error);
    }
};

// 1. REGISTER USER
export const registerUser = async (req, res) => {
    try {
        const { username, email, password, role, company, title, boothSize, contact } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email is already registered" });
        }

        // Hash password securely
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user with hashed password and other fields
        const newUser = new User({ 
            username, 
            email, 
            password: hashedPassword, 
            role, 
            company, 
            title, 
            boothSize, 
            contact 
        });

        await newUser.save();

        // Send professional welcome email asynchronously
        await sendWelcomeEmail(newUser.email, newUser.username);

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. LOGIN USER
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        // Compare password with hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        res.status(200).json({ 
            message: "Login successful", 
            user: { id: user._id, username: user.username, email: user.email } 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
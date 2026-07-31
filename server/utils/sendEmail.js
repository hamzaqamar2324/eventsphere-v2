import nodemailer from "nodemailer";

export const sendWelcomeEmail = async (email, username) => {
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
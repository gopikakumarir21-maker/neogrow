import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const sendMail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
  service: "gmail",
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

    const mailOptions = {
      from: process.env.EMAIL_USER,
       to: to,     
      subject: subject,
      text: text,
    };

    await transporter.sendMail(mailOptions);

    console.log("📩 Email sent to:", to);
    return { success: true };
  } catch (err) {
    console.log("❌ Email Error:", err);
    return { success: false, error: err.message };
  }
};

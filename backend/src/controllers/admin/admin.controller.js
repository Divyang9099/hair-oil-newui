import Admin from "../../models/Admin.js";
import OTP from "../../models/OTP.js";
import generateToken from "../../services/token.service.js";
import sendEmail from "../../services/email.service.js";
import { generateOtp } from "../../services/otp.service.js";
import jwt from "jsonwebtoken";

// =======================
// ADMIN LOGIN
// =======================
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) {
      console.log(`Login Failed: Admin with email ${email} not found.`);
      return res.status(401).json({ message: "Invalid credentials" });
    }



    const isMatch = await admin.matchPassword(password);
    console.log(`Login Attempt for ${email}: Match Result = ${isMatch}`);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }



    res.json({
      token: generateToken(admin),
      user: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// CREATE ADMIN
// =======================
export const createAdmin = async (req, res) => {
  try {
    const adminCount = await Admin.countDocuments();
    const { name, email, password, role } = req.body;

    console.log(`Create Admin Attempt: ${email}, Total Admins: ${adminCount}`);

    // 🟢 BOOTSTRAP: FIRST ROOT ADMIN (NO AUTH)
    if (adminCount === 0) {
      console.log("Bootstrap mode: Creating first Root Admin...");
      const admin = await Admin.create({
        name,
        email,
        password,
        role: "ROOT_ADMIN",
      });

      return res.status(201).json({
        message: "Root admin created successfully",
        admin,
      });
    }

    // 🔒 AFTER BOOTSTRAP → MUST BE ROOT_ADMIN
    // Since we removed middleware, we check manually
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const requester = await Admin.findById(decoded.id);

    if (!requester || requester.role !== "ROOT_ADMIN") {
      return res.status(403).json({ message: "Only Root Admin can create staff" });
    }

    const exists = await Admin.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await Admin.create({
      name,
      email,
      password,
      role: role || "PRODUCT_MANAGER"
    });

    console.log(`Staff Created: ${email} with role ${admin.role}`);
    res.status(201).json(admin);
  } catch (error) {
    console.error("Create Admin Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// =======================
// FORGOT PASSWORD (SEND OTP)
// =======================
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await OTP.create({
      email,
      otp,
      purpose: "ADMIN_PASSWORD_RESET",
      expiresAt,
    });

    await sendEmail({
      to: email,
      subject: "🔑 Admin Password Reset OTP",
      text: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #333; text-align: center;">MyShop Security</h2>
          <hr style="border: none; border-top: 1px solid #eee;">
          <p>Hi <strong>${admin.name}</strong>,</p>
          <p>We received a request to reset your admin password. Use the code below to proceed:</p>
          <div style="background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #007bff; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 14px;">This OTP is valid for <strong>5 minutes</strong>. For security, do not share this code with anyone.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px;">
          <p style="color: #999; font-size: 12px; text-align: center;">
            If you did not request this, you can safely ignore this email.<br>
            — MyShop Security Team<br>
            <a href="mailto:support@myshop.com" style="color: #007bff; text-decoration: none;">support@myshop.com</a>
          </p>
        </div>
      `,
    });

    res.json({ message: "OTP sent to email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// RESET PASSWORD (VERIFY OTP)
// =======================
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword, password } = req.body;
    const finalPassword = newPassword || password;

    if (!finalPassword) {
      return res.status(400).json({ message: "New password is required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const otpRecord = await OTP.findOne({ email, otp, purpose: "ADMIN_PASSWORD_RESET" });

    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    admin.password = finalPassword; // Will be hashed by model pre-save hook
    await admin.save();

    // Delete OTP after success
    await OTP.deleteOne({ _id: otpRecord._id });

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// GET ALL ADMINS (ROOT ONLY)
// =======================
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select("-password").sort({ role: 1 });
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

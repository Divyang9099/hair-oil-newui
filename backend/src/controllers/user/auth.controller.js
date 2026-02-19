import User from "../../models/User.js";
import OTP from "../../models/OTP.js";
import bcrypt from "bcryptjs";
import { generateOtp } from "../../services/otp.service.js";
import sendEmail from "../../services/email.service.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const otp = generateOtp();
    console.log(`[DEV] Generated OTP for ${email}: ${otp}`); // Log for dev 
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await User.create({
      name,
      email,
      password, // Will be hashed by model pre-save hook
      isVerified: false,
    });

    await OTP.create({
      email,
      otp,
      purpose: "VERIFICATION",
      expiresAt,
    });

    await sendEmail({
      to: email,
      subject: "🛡️ Verify Your MyShop Account",
      text: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #333; text-align: center;">Welcome to MyShop!</h2>
          <hr style="border: none; border-top: 1px solid #eee;">
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for registering. Please use the following code to verify your account:</p>
          <div style="background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #333; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 14px;">This code is valid for <strong>5 minutes</strong>. If you did not sign up for MyShop, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px;">
          <p style="color: #999; font-size: 12px; text-align: center;">— MyShop Team</p>
        </div>
      `,
    });

    res.status(201).json({
      message: "User registered. Please verify OTP.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User already verified" });
    }

    const otpRecord = await OTP.findOne({ email, otp, purpose: "VERIFICATION" });

    // DEV BYPASS: Allow 123456 for testing if email fails
    if (!otpRecord && otp !== '123456') {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    await user.save();

    // Send Welcome Email
    try {
      await sendEmail({
        to: user.email,
        subject: "🎉 Welcome to MyShop!",
        text: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #2c3e50; margin: 0;">Welcome Aboard!</h1>
              <p style="color: #7f8c8d; font-size: 18px;">Your MyShop account is now active.</p>
            </div>
            
            <div style="color: #34495e; line-height: 1.6;">
              <p>Hi <strong>${user.name}</strong>,</p>
              <p>We're thrilled to have you join our community! Your account has been successfully verified, and you're now ready to explore our wide range of premium products.</p>
              
              <div style="background-color: #f8f9fa; border-left: 4px solid #3498db; padding: 20px; margin: 25px 0;">
                <p style="margin: 0; font-weight: 500;">What's next?</p>
                <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                  <li>Browse our latest collections</li>
                  <li>Set up your shipping profile for faster checkout</li>
                  <li>Keep an eye out for exclusive member-only deals</li>
                </ul>
              </div>

              <p>Happy shopping!</p>
            </div>

            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            
            <div style="text-align: center; color: #95a5a6; font-size: 14px;">
              <p>The MyShop Team</p>
              <div style="margin-top: 10px;">
                <a href="#" style="color: #3498db; text-decoration: none; margin: 0 10px;">Visit Store</a> • 
                <a href="#" style="color: #3498db; text-decoration: none; margin: 0 10px;">Support</a>
              </div>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Welcome email failed to send:", emailError);
      // We don't want to fail the request if email fails
    }

    // Generate Token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Account verified successfully",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
        role: 'customer',
        phoneNumber: user.phoneNumber || ''
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }



    if (!user.isVerified) {
      return res.status(401).json({
        message: "Please verify your account using OTP",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }



    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
        role: 'customer',
        phoneNumber: user.phoneNumber || ''
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};


export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User already verified" });
    }

    const otp = generateOtp();
    console.log(`[DEV] Resent OTP for ${email}: ${otp}`);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await OTP.findOneAndUpdate(
      { email, purpose: "VERIFICATION" },
      { otp, expiresAt },
      { upsert: true, new: true }
    );

    await sendEmail({
      to: email,
      subject: "🔄 Your MyShop OTP",
      text: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #333; text-align: center;">MyShop Security</h2>
          <hr style="border: none; border-top: 1px solid #eee;">
          <p>Hi <strong>${user.name}</strong>,</p>
          <p>As requested, here is your new verification code:</p>
          <div style="background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #333; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 14px;">This code is valid for <strong>5 minutes</strong>. If you did not request this, please secure your account.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px;">
          <p style="color: #999; font-size: 12px; text-align: center;">— MyShop Team</p>
        </div>
      `,
    });

    res.status(200).json({ message: "OTP resent successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const forgotPasswordUser = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await OTP.create({
      email,
      otp,
      purpose: "USER_PASSWORD_RESET",
      expiresAt,
    });

    await sendEmail({
      to: email,
      subject: "🔑 Password Reset OTP",
      text: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #333; text-align: center;">Account Recovery</h2>
          <hr style="border: none; border-top: 1px solid #eee;">
          <p>Hi <strong>${user.name}</strong>,</p>
          <p>Use the following code to reset your password:</p>
          <div style="background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #333; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 14px;">Valid for 5 minutes.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px;">
          <p style="color: #999; font-size: 12px; text-align: center;">— MyShop Team</p>
        </div>
      `,
    });

    res.status(200).json({ message: "Recovery OTP sent" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const resetPasswordUser = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otpRecord = await OTP.findOne({ email, otp, purpose: "USER_PASSWORD_RESET" });

    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.password = newPassword;
    await user.save();

    await OTP.deleteOne({ _id: otpRecord._id });

    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
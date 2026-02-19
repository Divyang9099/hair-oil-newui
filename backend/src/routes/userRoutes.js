import express from "express";
import {
  registerUser,
  verifyOtp,
  loginUser,
  resendOtp,
  forgotPasswordUser,
  resetPasswordUser,
} from "../controllers/user/auth.controller.js";

import protect from "../middlewares/userAuth.middleware.js";
import {
  getUserProfile,
  updateUserProfile
} from "../controllers/user/user.controller.js";


const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/resend-otp", resendOtp);
router.post("/forgot-password", forgotPasswordUser);
router.post("/reset-password", resetPasswordUser);

// Profile
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

export default router;

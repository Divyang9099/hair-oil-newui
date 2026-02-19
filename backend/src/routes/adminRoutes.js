import express from "express";
import {
  loginAdmin,
  createAdmin,
  forgotPassword,
  resetPassword,
  getAllAdmins
} from "../controllers/admin/admin.controller.js";

import protect from "../middlewares/adminAuth.middleware.js";
import allowRoles from "../middlewares/role.middleware.js";


const router = express.Router();

router.get("/all", protect, allowRoles("ROOT_ADMIN"), getAllAdmins);

router.post("/login", loginAdmin);

// CREATE ADMIN (Public for bootstrap, protected inside controller)
router.post(
  "/create",
  createAdmin
);

// forgot & reset password
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;

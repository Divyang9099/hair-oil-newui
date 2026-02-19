import express from "express";
import { checkCouponValidity } from "../controllers/user/coupon.controller.js";
import userProtect from "../middlewares/userAuth.middleware.js";

const router = express.Router();

router.post("/validate", userProtect, checkCouponValidity);

export default router;

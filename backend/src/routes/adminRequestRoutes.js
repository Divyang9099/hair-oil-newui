import express from "express";
import protect from "../middlewares/adminAuth.middleware.js";
import allowRoles from "../middlewares/role.middleware.js";
import {
    createRequest,
    getRequests,
    approveRequest,
    rejectRequest,
} from "../controllers/admin/request.controller.js";

const router = express.Router();

// Publicly available to any logged-in staff
router.post("/submit", protect, createRequest);

// Restricted to ROOT_ADMIN
router.get("/pending", protect, allowRoles("ROOT_ADMIN"), getRequests);
router.patch("/approve/:id", protect, allowRoles("ROOT_ADMIN"), approveRequest);
router.patch("/reject/:id", protect, allowRoles("ROOT_ADMIN"), rejectRequest);

export default router;

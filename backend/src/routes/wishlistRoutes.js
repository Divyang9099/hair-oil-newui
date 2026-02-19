import express from "express";
import { getWishlist, addToWishlist, removeFromWishlist, mergeWishlist } from "../controllers/user/wishlist.controller.js";
import userProtect from "../middlewares/userAuth.middleware.js";

const router = express.Router();

router.get("/", userProtect, getWishlist);
router.post("/add", userProtect, addToWishlist);
router.delete("/remove/:productId", userProtect, removeFromWishlist);
router.post("/merge", userProtect, mergeWishlist);

export default router;

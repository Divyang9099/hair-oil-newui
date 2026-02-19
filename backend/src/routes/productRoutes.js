import express from "express";
import protect from "../middlewares/adminAuth.middleware.js";
import identifyAdmin from "../middlewares/identifyAdmin.middleware.js";
import allowRoles from "../middlewares/role.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

router.post(
  "/",
  protect,
  allowRoles("PRODUCT_MANAGER", "ROOT_ADMIN"),
  upload.array("images", 5),
  createProduct
);

router.get("/", identifyAdmin, getProducts);
router.get("/:id", getProductById);

router.put(
  "/:id",
  protect,
  allowRoles("PRODUCT_MANAGER", "ROOT_ADMIN"),
  upload.array("images", 5),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  allowRoles("PRODUCT_MANAGER", "ROOT_ADMIN"),
  deleteProduct
);

export default router;

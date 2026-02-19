import express from "express";
import cors from "cors";

// ROUTES
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import userOrderRoutes from "./routes/userOrderRoutes.js";
import adminOrderRoutes from "./routes/adminOrderRoutes.js";
import adminCouponRoutes from "./routes/adminCouponRoutes.js";
import adminRequestRoutes from "./routes/adminRequestRoutes.js";
import userCouponRoutes from "./routes/userCouponRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";

const app = express();

// GLOBAL MIDDLEWARES
app.use(cors({
  origin: true,// Allow all origins in development for easy tunnel usage
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// LOGGING
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ADMIN ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/coupons", adminCouponRoutes);
app.use("/api/admin/requests", adminRequestRoutes);


// USER (CUSTOMER) ROUTES
app.use("/api/user", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/user/orders", userOrderRoutes);
app.use("/api/user/coupons", userCouponRoutes);
app.use("/api/wishlist", wishlistRoutes);

// PUBLIC ROUTES
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/debug", (req, res) => {
  res.send("Debug route working");
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "File too large. Max limit is 50MB." });
  }
  console.error("Server Error:", err);
  res.status(500).json({ message: err.message || "Something went wrong" });
});

export default app;

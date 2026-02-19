import mongoose from "mongoose";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Admin from "../models/Admin.js";
import { Upload } from "@aws-sdk/lib-storage";
import s3 from "../config/s3.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { name, price, stock, category, description } = req.body;

    if (!name || !price || !stock || !category) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const imageFiles = req.files || [];
    if (imageFiles.length < 2 || imageFiles.length > 5) {
      return res.status(400).json({ message: "Strict Enforcement: 2–5 images required" });
    }

    const imageUrls = [];
    for (const file of imageFiles) {
      const upload = new Upload({
        client: s3,
        params: {
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: `products/${Date.now()}-${file.originalname}`,
          Body: file.buffer,
          ContentType: file.mimetype,
        },
      });
      const result = await upload.done();
      imageUrls.push(result.Location);
    }

    const product = await Product.create({
      name,
      price,
      stock,
      category,
      description,
      images: imageUrls,
      createdBy: req.admin._id,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PRODUCTS (WITH SEARCH, FILTERING, PAGINATION, AND SORTING)
export const getProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      sort = "-createdAt",
      search,
      category,
      minPrice,
      maxPrice,
      stock
    } = req.query;

    let pageNum = Math.max(1, parseInt(page));
    let limitNum = Math.min(50, Math.max(1, parseInt(limit))); // Cap at 50

    console.log("Product Query Params:", { ...req.query, pageNum, limitNum });

    let filter = {};

    // 1. Permission & Visibility Filtering
    const { adminView } = req.query;
    if (adminView === "true") {
      if (req.admin && req.admin.role === "PRODUCT_MANAGER") {
        const rootAdmins = await Admin.find({ role: "ROOT_ADMIN" }).select("_id");
        const rootIds = rootAdmins.map(a => a._id);
        filter.$or = [
          { createdBy: req.admin._id },
          { createdBy: { $in: rootIds } },
          { createdBy: { $exists: false } },
          { createdBy: null }
        ];
      }
      // Admins see both active and inactive
    } else {
      // Customers only see active products
      filter.isActive = true;
    }

    // 2. Search filtering
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    // 3. Category filtering
    if (category && category !== "all") {
      filter.category = category;
    }

    // 4. Advanced Filters
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (stock === "inStock") {
      filter.stock = { $gt: 0 };
    } else if (stock === "outOfStock") {
      filter.stock = { $lte: 0 };
    }

    // 4. Execute query with Pagination and Sorting
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name")
        .populate("createdBy", "name email role")
        .sort(sort)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(filter)
    ]);

    console.log(`PAGINATION: Found ${products.length} products on page ${pageNum} / ${Math.ceil(total / limitNum)} (Total items matching: ${total})`);

    res.json({
      products,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum)
    });
  } catch (error) {
    console.error("GET_PRODUCTS_ERROR:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Permission check: ROOT_ADMIN can edit everything, PRODUCT_MANAGER only their own
    if (req.admin.role === "PRODUCT_MANAGER") {
      if (!product.createdBy || product.createdBy.toString() !== req.admin._id.toString()) {
        return res.status(403).json({ message: "Access denied: you can only edit your own products" });
      }
    }

    // 🖼️ MODERN IMAGE MERGING LOGIC
    let finalImages = [];

    // 1. Recover existing images that the user wants to keep
    if (req.body.existingImages) {
      try {
        finalImages = JSON.parse(req.body.existingImages);
      } catch (e) {
        console.error("Failed to parse existingImages:", e);
      }
    } else {
      // Fallback: if no existingImages provided, keep current ones (legacy support)
      finalImages = product.images || [];
    }

    // 2. Upload and Append new images
    if (req.files && req.files.length > 0) {
      const newUrls = [];
      for (const file of req.files) {
        const upload = new Upload({
          client: s3,
          params: {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: `products/${Date.now()}-${file.originalname}`,
            Body: file.buffer,
            ContentType: file.mimetype,
          },
        });
        const result = await upload.done();
        newUrls.push(result.Location);
      }
      // If new files are uploaded, we merge them with the kept images
      finalImages = [...finalImages, ...newUrls];
    }

    // 3. Strict Validation: Total must be 2-5
    if (finalImages.length < 2 || finalImages.length > 5) {
      return res.status(400).json({
        message: `Gallery Violation: Total images must be 2–5. Current count: ${finalImages.length}`
      });
    }

    product.images = finalImages;

    const { name, price, stock, category, description, isActive } = req.query.adminView === "true" ? req.body : req.body; // Logic remains same but extracting isActive
    if (name) product.name = name;
    if (price) product.price = price;
    if (stock) product.stock = stock;
    if (category) product.category = category;
    if (description) product.description = description;
    if (isActive !== undefined) product.isActive = (isActive === "true" || isActive === true);

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Permission check: ROOT_ADMIN can delete everything, PRODUCT_MANAGER only their own
    if (req.admin.role === "PRODUCT_MANAGER") {
      if (!product.createdBy || product.createdBy.toString() !== req.admin._id.toString()) {
        return res.status(403).json({ message: "Access denied: you can only delete your own products" });
      }
    }

    await product.deleteOne();
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category", "name");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

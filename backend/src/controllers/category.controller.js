import Category from "../models/Category.js";

// CREATE
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const exists = await Category.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const category = await Category.create({
      name,
      description,
      createdBy: req.admin._id
    });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ ALL
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate("createdBy", "name email role");
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // Permission check: ROOT_ADMIN can edit everything, PRODUCT_MANAGER only their own
    if (req.admin.role === "PRODUCT_MANAGER") {
      if (!category.createdBy || category.createdBy.toString() !== req.admin._id.toString()) {
        return res.status(403).json({ message: "Access denied: you can only edit categories you created." });
      }
    }

    // Only update allowed fields
    const { name, description } = req.body;
    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;

    await category.save();

    res.json(category);
  } catch (error) {
    console.error("Category Update Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // Permission check
    if (req.admin.role === "PRODUCT_MANAGER") {
      if (!category.createdBy || category.createdBy.toString() !== req.admin._id.toString()) {
        return res.status(403).json({ message: "Access denied: you can only delete categories you created." });
      }
    }

    await category.deleteOne();
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

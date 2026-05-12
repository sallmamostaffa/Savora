const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  getCategories,
  getFeatured,
  getProducts,
  updateCategory,
  updateProduct,
} = require("../controllers/productController");
const { adminOnly, protect } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`),
});
const upload = multer({ storage });

router.get("/", getProducts);
router.get("/featured", getFeatured);
router.get("/categories", getCategories);

router.post("/", protect, adminOnly, upload.single("image"), createProduct);
router.put("/:id", protect, adminOnly, upload.single("image"), updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

router.post("/categories", protect, adminOnly, createCategory);
router.put("/categories/:id", protect, adminOnly, updateCategory);
router.delete("/categories/:id", protect, adminOnly, deleteCategory);

module.exports = router;

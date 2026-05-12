const Product = require("../models/Product");
const Category = require("../models/Category");

const getProducts = async (req, res) => {
  const { category, featured } = req.query;
  const query = {};
  if (category) query.category = category;
  if (featured) query.featured = featured === "true";
  const products = await Product.find(query).populate("category").sort({ createdAt: -1 });
  res.json(products);
};

const getFeatured = async (req, res) => {
  const products = await Product.find({ featured: true }).populate("category").limit(6);
  res.json(products);
};

const getCategories = async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json(categories);
};

const createProduct = async (req, res) => {
  const payload = { ...req.body };
  if (req.file) payload.image = `/uploads/${req.file.filename}`;
  const product = await Product.create(payload);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const payload = { ...req.body };
  if (req.file) payload.image = `/uploads/${req.file.filename}`;
  const product = await Product.findByIdAndUpdate(req.params.id, payload, { new: true });
  res.json(product);
};

const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

const createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json(category);
};

const updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(category);
};

const deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
};

module.exports = {
  getProducts,
  getFeatured,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  updateCategory,
  deleteCategory,
};

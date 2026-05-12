const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Order = require("../models/Order");

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const register = async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already in use" });
  const user = await User.create({ name, email, password });
  return res.status(201).json({
    token: generateToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  return res.json({
    token: generateToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
  });
};

const profile = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json({ user: req.user, orders });
};

module.exports = { register, login, profile };

const Order = require("../models/Order");
const Product = require("../models/Product");

const createOrder = async (req, res) => {
  const { items, paymentMethod } = req.body;
  if (!items?.length) return res.status(400).json({ message: "Cart is empty" });

  const products = await Product.find({ _id: { $in: items.map((i) => i.productId) } });
  const normalized = items.map((item) => {
    const p = products.find((pr) => String(pr._id) === item.productId);
    return {
      product: p._id,
      name: p.name,
      price: p.price,
      image: p.image,
      quantity: item.quantity,
    };
  });
  const subtotal = normalized.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = subtotal > 40 ? 0 : 3;
  const total = subtotal + deliveryFee;
  const paymentStatus = paymentMethod === "online" ? "paid" : "pending";

  const order = await Order.create({
    user: req.user._id,
    items: normalized,
    paymentMethod,
    paymentStatus,
    subtotal,
    deliveryFee,
    total,
  });
  res.status(201).json(order);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
};

const updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus: req.body.orderStatus },
    { new: true }
  );
  res.json(order);
};

const getStats = async (_req, res) => {
  const orders = await Order.find();
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.orderStatus] = (acc[o.orderStatus] || 0) + 1;
    return acc;
  }, {});
  res.json({ totalOrders: orders.length, revenue, statusCounts });
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus, getStats };

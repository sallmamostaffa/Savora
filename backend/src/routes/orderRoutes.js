const express = require("express");
const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getStats,
  updateOrderStatus,
} = require("../controllers/orderController");
const { adminOnly, protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/mine", protect, getMyOrders);
router.get("/", protect, adminOnly, getAllOrders);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);
router.get("/stats/summary", protect, adminOnly, getStats);

module.exports = router;

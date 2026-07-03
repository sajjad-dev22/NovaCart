const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
} = require("../controllers/orderController");
const Product = require("../models/Product");

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrderById);
router.put("/:id", updateOrderStatus);
router.get("myorders",Product,getMyOrders)

module.exports = router;
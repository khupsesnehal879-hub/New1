const express = require("express");
const router = express.Router();

// ✅ Import controller as OBJECT
const orderController = require("../controllers/orderController");

// ✅ Import middleware (correct folder name)
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// 🔍 DEBUG (keep until everything is stable)
console.log("ORDER CONTROLLER KEYS:", Object.keys(orderController));
console.log("AUTH MIDDLEWARE:", typeof authMiddleware);
console.log("ADMIN MIDDLEWARE:", typeof adminMiddleware);

/**
 * USER ROUTES
 */

// Place order (COD)
router.post(
  "/",
  authMiddleware,
  orderController.createOrder
);

// Get logged-in user's orders
router.get(
  "/my-orders",
  authMiddleware,
  orderController.getUserOrders
);

/**
 * ADMIN ROUTES
 */

// Get all orders
router.get(
  "/all",
  authMiddleware,
  adminMiddleware,
  orderController.getAllOrders
);

// Update order status (Delivered / Cancelled)
router.put(
  "/:orderId/status",
  authMiddleware,
  adminMiddleware,
  orderController.updateOrderStatus
);

module.exports = router;

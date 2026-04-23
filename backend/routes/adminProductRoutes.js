const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/adminProductController");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

// ADMIN ONLY
router.get("/products", authMiddleware, adminMiddleware, getAllProducts);
router.post("/products", authMiddleware, adminMiddleware, addProduct);
router.put("/products/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/products/:id", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;

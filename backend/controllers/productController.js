const db = require("../config/db");

/**
 * GET ALL PRODUCTS
 */
exports.getAllProducts = (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/**
 * GET PRODUCT BY ID
 */
exports.getProductById = (req, res) => {
  const sql = "SELECT * FROM products WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result[0]);
  });
};

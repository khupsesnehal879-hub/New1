const db = require("../config/db");

/**
 * ADMIN: GET ALL PRODUCTS
 */
exports.getAllProducts = (req, res) => {
  const sql = "SELECT * FROM products ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("GET PRODUCTS ERROR:", err);
      return res.status(500).json({ message: "Failed to fetch products" });
    }
    res.json(results);
  });
};

/**
 * ADMIN: ADD PRODUCT
 */
exports.addProduct = (req, res) => {
  const { name, price, image, description } = req.body;

  if (!name || !price || !image) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO products (name, price, image, description)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, price, image, description || ""], (err, result) => {
    if (err) {
      console.error("ADD PRODUCT ERROR:", err);
      return res.status(500).json({ message: "Failed to add product" });
    }

    res.status(201).json({ message: "Product added", id: result.insertId });
  });
};

/**
 * ADMIN: UPDATE PRODUCT
 */
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, image, description } = req.body;

  const sql = `
    UPDATE products
    SET name = ?, price = ?, image = ?, description = ?
    WHERE id = ?
  `;

  db.query(sql, [name, price, image, description, id], err => {
    if (err) {
      console.error("UPDATE PRODUCT ERROR:", err);
      return res.status(500).json({ message: "Failed to update product" });
    }

    res.json({ message: "Product updated successfully" });
  });
};

/**
 * ADMIN: DELETE PRODUCT
 */
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], err => {
    if (err) {
      console.error("DELETE PRODUCT ERROR:", err);
      return res.status(500).json({ message: "Failed to delete product" });
    }

    res.json({ message: "Product deleted successfully" });
  });
};

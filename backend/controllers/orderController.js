const db = require("../config/db");

/**
 * USER: CREATE ORDER (COD)
 */
exports.createOrder = (req, res) => {
  const userId = req.user.id;
  const { cartItems, totalPrice, paymentMethod } = req.body;

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orderSql = `
    INSERT INTO orders
    (user_id, total_price, payment_method, payment_status, status)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    orderSql,
    [userId, totalPrice, paymentMethod || "COD", "Pending", "Pending"],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const orderId = result.insertId;

      const itemSql = `
        INSERT INTO order_items
        (order_id, product_id, quantity, price)
        VALUES ?
      `;
       
console.log("CART ITEMS:", cartItems);

      const values = cartItems.map(item => [
        orderId,
        Number(item.id || item.product_id),
        item.quantity,
        item.price,
      ]);

      db.query(itemSql, [values], err => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ success: true, orderId });
      });
    }
  );
};

/**
 * USER: GET OWN ORDERS
 */
exports.getUserOrders = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT o.id, o.total_price, o.status, o.payment_method,
           o.created_at,
           p.name, oi.quantity, oi.price
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.created_at DESC
  `;

  db.query(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

/**
 * ADMIN: GET ALL ORDERS
 */
exports.getAllOrders = (req, res) => {
  const sql = `
    SELECT o.id, o.total_price, o.status, o.created_at,
           u.name AS customer
    FROM orders o
    JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC
  `;

  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

/**
 * ADMIN: UPDATE ORDER STATUS
 */
exports.updateOrderStatus = (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  const allowed = ["Pending", "Delivered", "Cancelled"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  const sql = `UPDATE orders SET status = ? WHERE id = ?`;

  db.query(sql, [status, orderId], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order status updated" });
  });
};

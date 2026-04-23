const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ADMIN DASHBOARD DATA
router.get("/dashboard", (req, res) => {

  let data = {};

  // 1️⃣ Total Users
  db.query("SELECT COUNT(*) AS totalUsers FROM users", (err, result) => {
    if (err) return res.status(500).json(err);
    data.totalUsers = result[0].totalUsers;

    // 2️⃣ Total Products
    db.query("SELECT COUNT(*) AS totalProducts FROM products", (err, result) => {
      if (err) return res.status(500).json(err);
      data.totalProducts = result[0].totalProducts;

      // 3️⃣ Total Orders
      db.query("SELECT COUNT(*) AS totalOrders FROM orders", (err, result) => {
        if (err) return res.status(500).json(err);
        data.totalOrders = result[0].totalOrders;

        // 4️⃣ Total Sales
        db.query("SELECT SUM(total_price) AS totalSales FROM orders", (err, result) => {
          if (err) return res.status(500).json(err);
          data.totalSales = result[0].totalSales || 0;

          // 5️⃣ Recent Orders (User + Total Price + Status + Payment)
          db.query(`
            SELECT orders.id, users.name AS user, orders.total_price, orders.status, orders.payment_method, orders.payment_status, orders.created_at
            FROM orders
            JOIN users ON orders.user_id = users.id
            ORDER BY orders.created_at DESC
            LIMIT 10
          `, (err, orders) => {
            if (err) return res.status(500).json(err);
            data.orders = orders;

            // 6️⃣ Product Analysis (Stock & Sold)
            db.query("SELECT id, name, stock FROM products", (err, products) => {
              if (err) return res.status(500).json(err);

              // Calculate sold per product using order_items
              db.query(`
                SELECT p.name AS product_name, SUM(oi.quantity) AS sold
                FROM order_items oi
                JOIN products p ON oi.product_id = p.id
                GROUP BY p.name
              `, (err, soldData) => {
                if (err) return res.status(500).json(err);

                // Merge sold count into products
                const productMap = {};
                products.forEach(p => {
                  productMap[p.name] = {
                    id: p.id,
                    name: p.name,
                    stock: p.stock,
                    sold: 0,
                    remaining: p.stock
                  };
                });

                soldData.forEach(s => {
                  if (productMap[s.product_name]) {
                    productMap[s.product_name].sold = s.sold;
                    productMap[s.product_name].remaining = productMap[s.product_name].stock - s.sold;
                  }
                });

                data.products = Object.values(productMap);

                // Send final dashboard data
                res.json(data);
              });

            });

          });

        });

      });

    });

  });

});

// UPDATE DELIVERY STATUS
router.put("/deliver/:id", (req, res) => {

  const orderId = req.params.id;

  db.query(
    "UPDATE orders SET status='Delivered' WHERE id=?",
    [orderId],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({message:"Order Delivered Successfully"});

    }
  );

});

module.exports = router;
const db = require('../config/db');

// ADD MEMBER
exports.addMember = (req, res) => {
    const { seller_id, name, phone } = req.body;

    const sql = "INSERT INTO members (seller_id, name, phone) VALUES (?, ?, ?)";

    db.query(sql, [seller_id, name, phone], (err, result) => {
        if (err) return res.send(err);
        res.send("Member Added");
    });
};

exports.addProduct = (req, res) => {

    const { seller_id, name, description, price, cost_price, stock, member_id } = req.body;

    const sql = `
        INSERT INTO products 
        (seller_id, name, description, price, cost_price, stock, member_id, image, category)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        seller_id,
        name,
        description,
        price,
        cost_price,
        stock,
        member_id,
        "default.png",   // ✅ FIX
        "general"        // ✅ FIX
    ], (err, result) => {
        if (err) {
            console.log(err);
            return res.send(err);
        }

        res.send("Product Added Successfully");
    });
};
// DASHBOARD
exports.dashboard = (req, res) => {
    const seller_id = req.params.seller_id;

    const memberSql = "SELECT COUNT(*) AS total_members FROM members WHERE seller_id = ?";
    
    const productSql = `
        SELECT COUNT(*) AS total_products,
        SUM((price - cost_price) * stock) AS total_profit
        FROM products WHERE seller_id = ?
    `;

    db.query(memberSql, [seller_id], (err, m) => {
        if (err) return res.send(err);

        db.query(productSql, [seller_id], (err, p) => {
            if (err) return res.send(err);

            res.json({
                total_members: m[0].total_members || 0,
                total_products: p[0].total_products || 0,
                total_profit: p[0].total_profit || 0
            });
        });
    });
};

// MEMBER REPORT
exports.memberReport = (req, res) => {
    const seller_id = req.params.seller_id;

    const sql = `
        SELECT m.name,
        COUNT(p.id) AS total_products,
        SUM((p.price - p.cost_price) * p.stock) AS total_profit
        FROM members m
        LEFT JOIN products p ON m.id = p.member_id
        WHERE m.seller_id = ?
        GROUP BY m.id
    `;

    db.query(sql, [seller_id], (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
};

// GET PRODUCTS
exports.getProducts = (req, res) => {
    const seller_id = req.params.seller_id;

    const sql = "SELECT * FROM products WHERE seller_id = ?";

    db.query(sql, [seller_id], (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
};
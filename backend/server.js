const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const adminRoutes = require("./routes/adminRouter");

const adminLoginRoutes = require("./routes/adminloginrouter");

dotenv.config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());


// ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/admin/products", require("./routes/adminProductRoutes"));
app.use("/api/admin", adminRoutes);
app.use("/api/seller", require("./routes/sellerRoutes"));
app.use("/api/admin", adminLoginRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("GauGram Udyog API running");
});

// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

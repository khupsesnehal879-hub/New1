const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendEmail = require("../emailService");

/* ======================
   REGISTER USER
====================== */
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check existing user
    db.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
      async (err, existing) => {
        if (err) return res.status(500).json({ message: "DB error" });

        if (existing.length > 0) {
          return res.status(409).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
          [name, email, hashedPassword],
          (err, result) => {
            if (err) return res.status(500).json({ message: "Signup failed" });

            const userId = result.insertId;
             
              // ✅ SEND EMAIL
                 sendEmail(
                    email,
                   "Welcome to Gaugram Udyog",
                   "Registration successful! Your account has been created successfully. You can now log in and start using our services"
                );

            // ✅ AUTO LOGIN AFTER SIGNUP
            const token = jwt.sign(
              { id: userId, role: "user" },
              process.env.JWT_SECRET,
              { expiresIn: "7d" }
            );

            res.status(201).json({
              token,
              user: {
                id: userId,
                name,
                email,
                role: "user",
              },
            });
          }
        );
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================
   LOGIN USER
====================== */
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err || result.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    }
  );
};

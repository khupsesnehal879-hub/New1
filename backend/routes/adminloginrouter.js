const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/login", (req, res) => {

const { email, password } = req.body;

db.query(
"SELECT * FROM admins WHERE email=? AND password=?",
[email, password],
(err, result) => {

if (err) {
console.log(err);
return res.status(500).json({ message: "Server Error" });
}

if (result.length === 0) {
return res.json({ message: "Invalid Email or Password" });
}

res.json({
token: "admin123",
admin: {
name: result[0].name
}
});

});

});

module.exports = router;
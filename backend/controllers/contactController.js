
const db = require("../config/db"); 

/** * CREATE CONTACT MESSAGE */ 
exports.sendMessage = (req, res) => { 
console.log("🔥 CONTACT API HIT");
 console.log("📩 BODY:", req.body);

const { name, email, message } = req.body; 

if (!name || !email || !message) { 
return res.status(400).json({ message: "All fields are required" });
 }

 const sql = "insert into contact_messages (name, email, message) VALUES (?, ?, ?) "; 

db.query(sql, [name, email, message], (err) => 
{
 if (err) {
 console.error("❌ CONTACT INSERT ERROR:", err); 
return res.status(500).json({ message: "Failed to send message" });

 }

 res.status(201).json({ message: "Message sent successfully" });
 });
 };
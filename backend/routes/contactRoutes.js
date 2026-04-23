const express = require("express");
const router = express.Router();

const { sendMessage } = require("../controllers/contactController");

// PUBLIC ROUTE
router.post("/contact_messages", sendMessage);

module.exports = router;

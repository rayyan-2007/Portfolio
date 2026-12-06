const express = require("express");
const rateLimit = require("express-rate-limit");
const { pool } = require("../db");
const { notify } = require("../mailer");

const router = express.Router();

// Only 5 messages per hour from one person. This stops spam.
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many messages. Please try again later." },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/contact
router.post("/", limiter, async (req, res) => {
  try {
    const { name, email, message, website } = req.body || {};

    // Hidden field. Real people leave it empty, bots fill it.
    // We answer "ok" so the bot thinks it worked, but we save nothing.
    if (website) return res.status(201).json({ message: "Message sent." });

    const n = String(name || "").trim();
    const e = String(email || "").trim();
    const m = String(message || "").trim();

    if (n.length < 2 || n.length > 80)
      return res.status(400).json({ message: "Please enter your name (2 to 80 letters)." });
    if (!EMAIL_RE.test(e) || e.length > 120)
      return res.status(400).json({ message: "Please enter a valid email." });
    if (m.length < 10 || m.length > 2000)
      return res.status(400).json({ message: "Message must be 10 to 2000 letters." });

    // "?" placeholders = prepared statement. This blocks SQL injection.
    await pool.execute(
      "INSERT INTO messages (name, email, message, ip) VALUES (?, ?, ?, ?)",
      [n, e, m, String(req.ip || "").slice(0, 64)],
    );

    // Email is a bonus. If it fails, the message is still saved.
    notify({ name: n, email: e, message: m }).catch((err) =>
      console.error("Email notice failed:", err.message),
    );

    res.status(201).json({ message: "Message sent." });
  } catch (err) {
    console.error("POST /contact", err.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

module.exports = router;

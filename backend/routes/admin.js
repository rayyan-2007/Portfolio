const crypto = require("crypto");
const express = require("express");
const rateLimit = require("express-rate-limit");
const { pool } = require("../db");

const router = express.Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests. Please wait a little." },
});

// Compare two texts in constant time, so timing cannot reveal the key.
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// Middleware: only you (with the ADMIN_KEY) can pass.
function adminOnly(req, res, next) {
  const expected = process.env.ADMIN_KEY;
  if (!expected || expected.length < 8) {
    return res.status(503).json({ message: "ADMIN_KEY is not set on the server." });
  }
  const given = req.get("x-admin-key") || "";
  if (!safeEqual(given, expected)) {
    return res.status(401).json({ message: "Wrong admin key." });
  }
  next();
}

router.use(limiter, adminOnly);

// GET /api/admin/messages
router.get("/messages", async (_req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, name, email, message, is_read, created_at FROM messages ORDER BY created_at DESC, id DESC LIMIT 500",
    );
    res.json({ messages: rows });
  } catch (err) {
    console.error("GET /admin/messages", err.message);
    res.status(500).json({ message: "Server error." });
  }
});

// PATCH /api/admin/messages/:id/read   body: { is_read: true|false }
router.patch("/messages/:id/read", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: "Bad id." });
    const flag = req.body && req.body.is_read ? 1 : 0;
    const [r] = await pool.execute("UPDATE messages SET is_read = ? WHERE id = ?", [flag, id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Message not found." });
    res.json({ message: "Updated." });
  } catch (err) {
    console.error("PATCH /admin/messages/:id/read", err.message);
    res.status(500).json({ message: "Server error." });
  }
});

// DELETE /api/admin/messages/:id
router.delete("/messages/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: "Bad id." });
    const [r] = await pool.execute("DELETE FROM messages WHERE id = ?", [id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Message not found." });
    res.json({ message: "Deleted." });
  } catch (err) {
    console.error("DELETE /admin/messages/:id", err.message);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { pool, initDb } = require("./db");

const app = express();

// Railway and Vercel sit behind a proxy. This lets rate limits see the real IP.
app.set("trust proxy", 1);

app.use(helmet());

// Only your website may call this API from a browser.
const allowed = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      // No origin = tools like curl or the Railway health check
      if (!origin || allowed.includes(origin)) return cb(null, true);
      cb(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-admin-key"],
  }),
);

app.use(express.json({ limit: "20kb" }));

// ---------- Routes ----------
app.get("/", (_req, res) => res.json({ name: "Rayyan portfolio API", status: "running" }));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    console.error("Health check:", err.message);
    res.status(500).json({ status: "error", database: "not connected" });
  }
});

app.use("/api/contact", require("./routes/contact"));
app.use("/api/admin", require("./routes/admin"));

// ---------- Errors ----------
app.use((req, res) => res.status(404).json({ message: "Route not found." }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({ message: "This website is not allowed." });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Bad JSON." });
  }
  console.error(err);
  res.status(500).json({ message: "Server error." });
});

// ---------- Start ----------
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`API running on port ${PORT}`);
  try {
    await initDb();
    console.log("Database ready (table: messages)");
  } catch (err) {
    // The server stays up. /api/health will show the problem.
    console.error("Database setup failed:", err.message);
  }
});

const mysql = require("mysql2/promise");

const useSsl = String(process.env.DB_SSL || "true").toLowerCase() !== "false";

// One pool is shared by the whole app.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "portfolio",
  waitForConnections: true,
  connectionLimit: 5,
  connectTimeout: 15000,
  // TiDB Cloud needs a secure (TLS) connection
  ssl: useSsl ? { minVersion: "TLSv1.2", rejectUnauthorized: true } : undefined,
});

// Create the table when the server starts, so nothing has to be done by hand.
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id          INT AUTO_INCREMENT PRIMARY KEY,
      name        VARCHAR(80)   NOT NULL,
      email       VARCHAR(120)  NOT NULL,
      message     TEXT          NOT NULL,
      ip          VARCHAR(64)   NULL,
      is_read     TINYINT(1)    NOT NULL DEFAULT 0,
      created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_created (created_at)
    )
  `);
}

module.exports = { pool, initDb };

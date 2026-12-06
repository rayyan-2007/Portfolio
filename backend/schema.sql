-- Run this once in TiDB Cloud (SQL Editor) if you want to create the table by hand.
-- The server also creates it for you when it starts.

CREATE DATABASE IF NOT EXISTS portfolio;
USE portfolio;

CREATE TABLE IF NOT EXISTS messages (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(80)   NOT NULL,
  email       VARCHAR(120)  NOT NULL,
  message     TEXT          NOT NULL,
  ip          VARCHAR(64)   NULL,
  is_read     TINYINT(1)    NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_created (created_at)
);

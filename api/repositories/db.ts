import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../../data/app.db');
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }
  return db;
}

export function initDb(): void {
  const database = getDb();

  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      phone TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('customer', 'tailor', 'factory', 'admin')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS fabrics (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      code TEXT UNIQUE NOT NULL,
      composition TEXT NOT NULL,
      season TEXT NOT NULL,
      weight REAL NOT NULL,
      width REAL NOT NULL,
      price_per_meter REAL NOT NULL,
      stock_meter REAL NOT NULL DEFAULT 0,
      color_swatches TEXT NOT NULL,
      thumbnail TEXT,
      description TEXT,
      suitable_styles TEXT,
      care_instructions TEXT,
      physical_params TEXT,
      in_stock INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS fabric_stock_logs (
      id TEXT PRIMARY KEY,
      fabric_id TEXT NOT NULL,
      change_meter REAL NOT NULL,
      reason TEXT NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (fabric_id) REFERENCES fabrics(id)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_no TEXT UNIQUE NOT NULL,
      customer_id TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      style_type TEXT NOT NULL CHECK(style_type IN ('suit', 'shirt')),
      style_config TEXT NOT NULL,
      fabric_id TEXT NOT NULL,
      fabric_name TEXT NOT NULL,
      measurement_method TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending_payment',
      total_amount REAL NOT NULL,
      payment_no TEXT,
      paid_at TEXT,
      measurement_appointment TEXT,
      shipping_address TEXT NOT NULL,
      work_order_id TEXT,
      measurement_id TEXT,
      pattern_id TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (customer_id) REFERENCES users(id),
      FOREIGN KEY (fabric_id) REFERENCES fabrics(id)
    );

    CREATE TABLE IF NOT EXISTS measurements (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      customer_id TEXT NOT NULL,
      tailor_id TEXT NOT NULL,
      data TEXT NOT NULL,
      special_notes TEXT,
      photos TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (customer_id) REFERENCES users(id),
      FOREIGN KEY (tailor_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS patterns (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      measurement_id TEXT NOT NULL,
      version INTEGER NOT NULL DEFAULT 1,
      params TEXT NOT NULL,
      grading_result TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'approved', 'rejected')),
      approved_by TEXT,
      approved_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (measurement_id) REFERENCES measurements(id),
      FOREIGN KEY (approved_by) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS work_orders (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      order_no TEXT NOT NULL,
      pattern_id TEXT NOT NULL,
      measurement_id TEXT NOT NULL,
      customer_id TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      style_type TEXT NOT NULL,
      style_config TEXT NOT NULL,
      fabric_name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      current_station TEXT NOT NULL DEFAULT 'pending',
      priority TEXT NOT NULL DEFAULT 'normal',
      due_date TEXT,
      timeline TEXT NOT NULL DEFAULT '[]',
      qc_results TEXT NOT NULL DEFAULT '[]',
      fitting_result TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (pattern_id) REFERENCES patterns(id)
    );

    CREATE TABLE IF NOT EXISTS fitting_appointments (
      id TEXT PRIMARY KEY,
      work_order_id TEXT NOT NULL,
      customer_id TEXT NOT NULL,
      appointment_time TEXT NOT NULL,
      passed INTEGER,
      modifications TEXT,
      tailor_id TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (work_order_id) REFERENCES work_orders(id),
      FOREIGN KEY (customer_id) REFERENCES users(id),
      FOREIGN KEY (tailor_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS deliveries (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL UNIQUE,
      carrier TEXT,
      tracking_no TEXT,
      shipped_at TEXT,
      delivered_at TEXT,
      status TEXT NOT NULL DEFAULT 'preparing',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );

    CREATE TABLE IF NOT EXISTS aftersale_records (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('alteration', 'repair', 'remake')),
      description TEXT NOT NULL,
      photos TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      timeline TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );

    CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    CREATE INDEX IF NOT EXISTS idx_measurements_customer ON measurements(customer_id);
    CREATE INDEX IF NOT EXISTS idx_work_orders_status ON work_orders(status);
    CREATE INDEX IF NOT EXISTS idx_work_orders_station ON work_orders(current_station);
    CREATE INDEX IF NOT EXISTS idx_fabrics_in_stock ON fabrics(in_stock);
  `);
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

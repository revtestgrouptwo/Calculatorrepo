import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database(
  process.env.DATABASE_URL?.replace("file:", "") ?? "dev.db",
);
sqlite.pragma("journal_mode = WAL");
export const db = drizzle(sqlite, { schema });
export function initializeDatabase() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS borrowers (id TEXT PRIMARY KEY, name TEXT NOT NULL, sector TEXT NOT NULL, region TEXT NOT NULL, risk_band TEXT NOT NULL, risk_score INTEGER NOT NULL, total_exposure REAL NOT NULL, next_review TEXT NOT NULL, status TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS facilities (id TEXT PRIMARY KEY, borrower_id TEXT NOT NULL, name TEXT NOT NULL, type TEXT NOT NULL, committed REAL NOT NULL, drawn REAL NOT NULL, maturity TEXT NOT NULL, rate REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS financials (id TEXT PRIMARY KEY, borrower_id TEXT NOT NULL, period TEXT NOT NULL, revenue REAL NOT NULL, ebitda REAL NOT NULL, net_debt REAL NOT NULL, cash REAL NOT NULL, interest_expense REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS covenants (id TEXT PRIMARY KEY, borrower_id TEXT NOT NULL, name TEXT NOT NULL, metric TEXT NOT NULL, threshold REAL NOT NULL, operator TEXT NOT NULL, current_value REAL NOT NULL, headroom REAL NOT NULL, status TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS alerts (id TEXT PRIMARY KEY, borrower_id TEXT NOT NULL, severity TEXT NOT NULL, title TEXT NOT NULL, detail TEXT NOT NULL, created_at TEXT NOT NULL, acknowledged INTEGER NOT NULL DEFAULT 0, note TEXT);
    CREATE TABLE IF NOT EXISTS stress_runs (id TEXT PRIMARY KEY, borrower_id TEXT NOT NULL, revenue_shock REAL NOT NULL, margin_compression REAL NOT NULL, rate_shock REAL NOT NULL, result TEXT NOT NULL, created_at TEXT NOT NULL);
  `);
}

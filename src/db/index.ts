import { mkdirSync } from "node:fs";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

mkdirSync("data", { recursive: true });
const sqlite = new Database("data/credit.db");
sqlite.pragma("foreign_keys = ON");

export const db = drizzle(sqlite, { schema });

export function initializeDatabase() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS borrowers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS applications (id INTEGER PRIMARY KEY AUTOINCREMENT, borrower_id INTEGER NOT NULL REFERENCES borrowers(id), requested_amount REAL NOT NULL, purpose TEXT NOT NULL, term_months INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending', decision_reason TEXT, created_at TEXT NOT NULL, decided_at TEXT);
    CREATE TABLE IF NOT EXISTS loans (id INTEGER PRIMARY KEY AUTOINCREMENT, application_id INTEGER NOT NULL REFERENCES applications(id), borrower_id INTEGER NOT NULL REFERENCES borrowers(id), principal REAL NOT NULL, annual_interest_rate REAL NOT NULL, term_months INTEGER NOT NULL, monthly_payment REAL NOT NULL, total_repayable REAL NOT NULL, outstanding_balance REAL NOT NULL, next_due_date TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active', created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY AUTOINCREMENT, loan_id INTEGER NOT NULL REFERENCES loans(id), amount REAL NOT NULL, paid_at TEXT NOT NULL, note TEXT);
    CREATE INDEX IF NOT EXISTS applications_status_idx ON applications(status);
    CREATE INDEX IF NOT EXISTS loans_status_due_idx ON loans(status, next_due_date);
    CREATE INDEX IF NOT EXISTS payments_loan_idx ON payments(loan_id);
  `);
}

initializeDatabase();

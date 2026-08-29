import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const borrowers = sqliteTable("borrowers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  sector: text("sector").notNull(),
  region: text("region").notNull(),
  riskBand: text("risk_band").notNull(),
  riskScore: integer("risk_score").notNull(),
  totalExposure: real("total_exposure").notNull(),
  nextReview: text("next_review").notNull(),
  status: text("status").notNull(),
});
export const facilities = sqliteTable("facilities", {
  id: text("id").primaryKey(),
  borrowerId: text("borrower_id")
    .notNull()
    .references(() => borrowers.id),
  name: text("name").notNull(),
  type: text("type").notNull(),
  committed: real("committed").notNull(),
  drawn: real("drawn").notNull(),
  maturity: text("maturity").notNull(),
  rate: real("rate").notNull(),
});
export const financials = sqliteTable("financials", {
  id: text("id").primaryKey(),
  borrowerId: text("borrower_id")
    .notNull()
    .references(() => borrowers.id),
  period: text("period").notNull(),
  revenue: real("revenue").notNull(),
  ebitda: real("ebitda").notNull(),
  netDebt: real("net_debt").notNull(),
  cash: real("cash").notNull(),
  interestExpense: real("interest_expense").notNull(),
});
export const covenants = sqliteTable("covenants", {
  id: text("id").primaryKey(),
  borrowerId: text("borrower_id")
    .notNull()
    .references(() => borrowers.id),
  name: text("name").notNull(),
  metric: text("metric").notNull(),
  threshold: real("threshold").notNull(),
  operator: text("operator").notNull(),
  currentValue: real("current_value").notNull(),
  headroom: real("headroom").notNull(),
  status: text("status").notNull(),
});
export const alerts = sqliteTable("alerts", {
  id: text("id").primaryKey(),
  borrowerId: text("borrower_id")
    .notNull()
    .references(() => borrowers.id),
  severity: text("severity").notNull(),
  title: text("title").notNull(),
  detail: text("detail").notNull(),
  createdAt: text("created_at").notNull(),
  acknowledged: integer("acknowledged", { mode: "boolean" })
    .notNull()
    .default(false),
  note: text("note"),
});
export const stressRuns = sqliteTable("stress_runs", {
  id: text("id").primaryKey(),
  borrowerId: text("borrower_id")
    .notNull()
    .references(() => borrowers.id),
  revenueShock: real("revenue_shock").notNull(),
  marginCompression: real("margin_compression").notNull(),
  rateShock: real("rate_shock").notNull(),
  result: text("result").notNull(),
  createdAt: text("created_at").notNull(),
});

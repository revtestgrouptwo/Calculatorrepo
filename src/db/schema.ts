import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const borrowers = sqliteTable("borrowers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  createdAt: text("created_at").notNull(),
});

export const applications = sqliteTable("applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  borrowerId: integer("borrower_id").notNull().references(() => borrowers.id),
  requestedAmount: real("requested_amount").notNull(),
  purpose: text("purpose").notNull(),
  termMonths: integer("term_months").notNull(),
  status: text("status", { enum: ["pending", "approved", "declined"] }).notNull().default("pending"),
  decisionReason: text("decision_reason"),
  createdAt: text("created_at").notNull(),
  decidedAt: text("decided_at"),
});

export const loans = sqliteTable("loans", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  applicationId: integer("application_id").notNull().references(() => applications.id),
  borrowerId: integer("borrower_id").notNull().references(() => borrowers.id),
  principal: real("principal").notNull(),
  annualInterestRate: real("annual_interest_rate").notNull(),
  termMonths: integer("term_months").notNull(),
  monthlyPayment: real("monthly_payment").notNull(),
  totalRepayable: real("total_repayable").notNull(),
  outstandingBalance: real("outstanding_balance").notNull(),
  nextDueDate: text("next_due_date").notNull(),
  status: text("status", { enum: ["active", "overdue", "paid_off"] }).notNull().default("active"),
  createdAt: text("created_at").notNull(),
});

export const payments = sqliteTable("payments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  loanId: integer("loan_id").notNull().references(() => loans.id),
  amount: real("amount").notNull(),
  paidAt: text("paid_at").notNull(),
  note: text("note"),
});

import {
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const profiles = sqliteTable(
  "profiles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    age: integer("age").notNull(),
    city: text("city").notNull(),
    state: text("state").notNull(),
    denomination: text("denomination").notNull(),
    churchInvolvement: text("church_involvement").notNull(),
    faithPractice: text("faith_practice").notNull(),
    education: text("education").notNull(),
    profession: text("profession").notNull(),
    marriageTimeline: text("marriage_timeline").notNull(),
    about: text("about").notNull(),
    imageUrl: text("image_url").notNull(),
    verified: integer("verified", { mode: "boolean" }).notNull().default(false),
    profileComplete: integer("profile_complete", { mode: "boolean" })
      .notNull()
      .default(true),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => ({
    locationIdx: uniqueIndex("profiles_location_idx").on(
      table.city,
      table.name,
    ),
  }),
);

export const savedProfiles = sqliteTable(
  "saved_profiles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: integer("user_id").notNull(),
    profileId: integer("profile_id").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => ({
    savedUnique: uniqueIndex("saved_profiles_unique_idx").on(
      table.userId,
      table.profileId,
    ),
  }),
);

export const interests = sqliteTable("interests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  senderId: integer("sender_id").notNull(),
  recipientId: integer("recipient_id").notNull(),
  status: text("status", { enum: ["pending", "accepted", "declined"] })
    .notNull()
    .default("pending"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const matches = sqliteTable("matches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userOneId: integer("user_one_id").notNull(),
  userTwoId: integer("user_two_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  matchId: integer("match_id").notNull(),
  senderId: integer("sender_id").notNull(),
  body: text("body").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const blocks = sqliteTable("blocks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").notNull(),
  blockedUserId: integer("blocked_user_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const reports = sqliteTable("reports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reporterId: integer("reporter_id").notNull(),
  targetType: text("target_type", { enum: ["profile", "message"] }).notNull(),
  targetId: integer("target_id").notNull(),
  reason: text("reason").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

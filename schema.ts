import { text, pgTable, integer } from "drizzle-orm/pg-core";

export const guestsTable = pgTable("guests", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
});
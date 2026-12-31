import { sqliteTable, integer, text, index } from "drizzle-orm/sqlite-core";

export const options = sqliteTable("options", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  hexValue: text("hexValue").notNull(),
}, (table) => [
  index("name_index").on(table.name),
]);
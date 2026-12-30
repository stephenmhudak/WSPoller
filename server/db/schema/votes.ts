import { sqliteTable, integer, text, index } from "drizzle-orm/sqlite-core";

export const votes = sqliteTable("votes", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  optionId: text("optionId").notNull(),
}, (table) => [
  index("option_id_index").on(table.optionId),
]);
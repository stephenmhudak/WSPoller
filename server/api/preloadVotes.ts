import { defineHandler } from "nuxt/server";
import { count } from "drizzle-orm";
import { db, schema } from "../utils/db";
import type { Option } from "../../shared/interfaces/option";
import type { OptionCount } from "../../shared/interfaces/optionCount";

export default defineHandler(async (event) => {
  const options: Option[] = await db.select().from(schema.options);
  const votes = await db
    .select({ optionId: schema.votes.optionId, count: count() })
    .from(schema.votes)
    .groupBy(schema.votes.optionId);

  const optionCounts: OptionCount[] = options.map((option) => ({
    id: option.id,
    count: votes.find((v) => v.optionId === option.id)?.count ?? 0,
  }));

  return { options, optionCounts };
});

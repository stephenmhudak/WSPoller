import { defineHandler } from "nuxt/server";
import { count } from "drizzle-orm";
import { db, schema } from "../utils/db";
import type { OptionCount } from "../../shared/interfaces/optionCount";
import type { Option } from "../../shared/interfaces/option";

const votes: number[] = [10, 20, 40, 80, 160, 320];

const options: Option[] = [
  { id: "1", name: "Red", hexValue: "#FF0000" },
  { id: "2", name: "Green", hexValue: "#00FF00" },
  { id: "3", name: "Blue", hexValue: "#0000FF" },
  { id: "4", name: "Yellow", hexValue: "#FFFF00" },
  { id: "5", name: "Purple", hexValue: "#800080" },
  { id: "6", name: "Orange", hexValue: "#FFA500" },
];

async function seedOptions() {
  await db.delete(schema.options);

  await Promise.all(
    options.map(async (option) => {
      await db.insert(schema.options).values(option);
    }),
  );

  return options;
}

async function seedVotes() {
  const options = await db.select().from(schema.options);
  await db.delete(schema.votes);

  const optionCounts: OptionCount[] = [
    ...options.map((option, index) => ({
      id: option.id,
      count: votes[index] ?? 0,
    })),
  ];

  await Promise.all(
    optionCounts.map(async ({ id, count }) => {
      for (let i = 0; i < count; i++) {
        await db.insert(schema.votes).values({
          optionId: id,
        });
      }
    }),
  );
}

function getVoteOptionsWithCounts() {
  return db.select({
    optionId: schema.votes.optionId,
    count: count(),
  }).from(schema.votes).groupBy(schema.votes.optionId);
}

function getCounts() {
    return db.select({
      optionId: schema.votes.optionId,
      count: count(),
    }).from(schema.votes).groupBy(schema.votes.optionId);
}

export default defineHandler(async (event) => {
  await seedOptions();
  await seedVotes();
  
  const voteOptionsWithCounts = await getVoteOptionsWithCounts();
  const options = await db.select().from(schema.options);
  return {
    voteOptionsWithCounts: options.map(option => ({
      ...option,
      count: voteOptionsWithCounts.find(vc => vc.optionId === option.id)?.count ?? 0,
    }))
  };
});

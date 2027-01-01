import { createError, defineHandler, readBody } from 'nuxt/server';
import { count, eq } from 'drizzle-orm';
import type { OptionCount } from '../../shared/interfaces/optionCount';
import { db, schema } from '../utils/db';
import { broadcast } from '../utils/realtime';

async function validateRequest(optionId?: string) {
  if (!optionId) {
    throw createError({ status: 400, statusText: 'optionId is required' });
  }

  const option = await db.select().from(schema.options).where(eq(schema.options.id, optionId));
  if (option.length === 0) {
    throw createError({ status: 400, statusText: 'Invalid optionId' });
  }

  return optionId;
}

async function vote(optionId: string) {
  await db.insert(schema.votes).values({
    optionId,
  });
}

async function getVoteCounts() {
  const voteCounts = await db.select({
    optionId: schema.votes.optionId,
    count: count(),
  }).from(schema.votes).groupBy(schema.votes.optionId);
  const options = await db.select().from(schema.options);
  return options.map(option => ({
    ...option,
    count: voteCounts.find(vc => vc.optionId === option.id)?.count ?? 0,
  })) as OptionCount[];
}

export default defineHandler(async (event) => {
  const body = await readBody<{ optionId?: string }>(event);

  const optionId = await validateRequest(body?.optionId);
  await vote(optionId);
  const voteOptionsWithCounts = await getVoteCounts();
  broadcast('votes', { voteOptionsWithCounts });

  return 'success';
});
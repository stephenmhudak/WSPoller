import { createError, defineHandler, readBody } from 'nuxt/server';
import { count } from 'drizzle-orm';
import type { OptionCount } from '../../shared/interfaces/optionCount';
import { db, schema } from '../utils/db';
import { broadcast } from '../utils/realtime';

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
  if (!body?.optionId) {
    throw createError({ status: 400, statusText: 'optionId is required' });
  }

  await vote(body.optionId);
  const voteOptionsWithCounts = await getVoteCounts();
  broadcast('votes', { voteOptionsWithCounts });

  return 'success';
});
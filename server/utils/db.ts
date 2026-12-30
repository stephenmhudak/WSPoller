import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as options from "../db/schema/options";
import * as votes from "../db/schema/votes";

export const schema = { ...options, ...votes };

// Same database file as drizzle.config.ts
const client = createClient({ url: "file:.data/wspoller.db" });

export const db = drizzle(client, { schema });

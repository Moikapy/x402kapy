import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

export function getLocalDb() {
  const sqlite = new Database(".local/dev.db");
  sqlite.exec("PRAGMA journal_mode = WAL");
  return drizzle(sqlite, { schema });
}
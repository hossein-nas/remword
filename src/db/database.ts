import { Database } from "bun:sqlite";
import envPaths from "env-paths";
import { mkdirSync } from "fs";
import type { FlashCard } from "../ai/schema";

const paths = envPaths("remwords", { suffix: "" });
mkdirSync(paths.data, { recursive: true });

const db = new Database(`${paths.data}/words.sqlite`);

db.run(`
  CREATE TABLE IF NOT EXISTS words (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    term TEXT UNIQUE NOT NULL COLLATE NOCASE,
    data TEXT NOT NULL,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  )
`);

export type WordRow = { id: string; term: string; data: string; created_at: number };

export function saveWord(card: FlashCard): void {
  db.run(
    "INSERT OR REPLACE INTO words (term, data) VALUES (?, ?)",
    [card.term, JSON.stringify(card)]
  );
}

export function getWord(term: string): FlashCard | null {
  const row = db.query<WordRow, [string]>(
    "SELECT * FROM words WHERE term = ? COLLATE NOCASE"
  ).get(term);
  return row ? JSON.parse(row.data) : null;
}

export function listWords(limit: number, offset: number): { rows: WordRow[]; total: number } {
  const rows = db.query<WordRow, [number, number]>(
    "SELECT * FROM words ORDER BY created_at DESC LIMIT ? OFFSET ?"
  ).all(limit, offset);
  const { count } = db.query<{ count: number }, []>("SELECT COUNT(*) as count FROM words").get()!;
  return { rows, total: count };
}

export function getAllWords(): WordRow[] {
  return db.query<WordRow, []>("SELECT * FROM words ORDER BY created_at DESC").all();
}
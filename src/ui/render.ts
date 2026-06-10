import type { FlashCard } from "../ai/schema";

const c = {
  bold: (s: string) => `\x1b[1m${s}\x1b[0m`,
  dim: (s: string) => `\x1b[2m${s}\x1b[0m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  magenta: (s: string) => `\x1b[35m${s}\x1b[0m`,
};

export function renderCard(card: FlashCard): string {
  const lines: string[] = [];

  lines.push("");
  lines.push(
    `${c.bold(c.cyan(card.term))}  ${card.phonetic ? c.dim(card.phonetic) : ""}`
  );
  lines.push(c.dim("─".repeat(50)));
  lines.push(card.simple_definition);
  lines.push("");

  if (card.meanings.length) {
    lines.push(c.yellow("Meanings"));
    for (const m of card.meanings) {
      lines.push(`  ${c.bold("·")} ${m.definition}`);
      for (const ex of m.examples) {
        lines.push(`    ${c.dim(`"${ex}\"`)}`);
      }
    }
    lines.push("");
  }

  if (card.family_words && Object.keys(card.family_words).length) {
    lines.push(c.yellow("Word Family"));
    for (const [k, v] of Object.entries(card.family_words)) {
      lines.push(`  ${c.dim(k + ":")} ${v}`);
    }
    lines.push("");
  }

  if (card.synonyms?.length) {
    lines.push(`${c.green("Synonyms")}  ${card.synonyms.join(", ")}`);
  }
  if (card.antonyms?.length) {
    lines.push(`${c.magenta("Antonyms")}  ${card.antonyms.join(", ")}`);
  }
  lines.push("");

  return lines.join("\n");
}

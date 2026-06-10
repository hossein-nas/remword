import * as p from "@clack/prompts";
import { fetchDefinition } from "../ai/client";
import { saveWord, getWord } from "../db/database";
import { getConfig } from "../config/settings";
import { renderCard } from "../ui/render";

export async function commandDefine(term: string): Promise<void> {
  const cfg = getConfig();

  if (!cfg.apiKey) {
    p.log.error("No API key set. Run: def config apiKey <your-key>");
    process.exit(1);
  }

  // Check cache first
  const cached = getWord(term);
  if (cached) {
    process.stdout.write(renderCard(cached));
    p.log.info("(cached)");
    return;
  }

  const spin = p.spinner();
  spin.start(`Looking up "${term}"…`);

  try {
    const card = await fetchDefinition(term, cfg);
    spin.stop(`Done`);
    saveWord(card);
    process.stdout.write(renderCard(card));
  } catch (err) {
    spin.stop("Failed");
    p.log.error(String(err));
    process.exit(1);
  }
}

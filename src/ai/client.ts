import { createOpenAI } from "@ai-sdk/openai";
import { generateObject } from "ai";
import type { Config } from "../config/settings";
import { FlashCardSchema, SYSTEM_PROMPT, type FlashCard } from "./schema";

// Model-agnostic: OpenAI-compatible providers (OpenAI, OpenRouter, Ollama, Together, etc.)
// all use the same createOpenAI factory with a custom baseURL.
function buildProvider(cfg: Config) {
  return createOpenAI({
    apiKey: cfg.apiKey || "no-key",
    ...(cfg.baseURL ? { baseURL: cfg.baseURL } : {}),
  });
}

export async function fetchDefinition(term: string, cfg: Config): Promise<FlashCard> {
  const provider = buildProvider(cfg);
  const { object } = await generateObject({
    model: provider(cfg.model),
    schema: FlashCardSchema,
    system: SYSTEM_PROMPT,
    prompt: term,
  });
  return object;
}

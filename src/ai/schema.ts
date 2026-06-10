import { z } from "zod";

export const FlashCardSchema = z.object({
  term: z.string(),
  phonetic: z.string().optional(),
  simple_definition: z.string(),
  meanings: z.array(
    z.object({
      definition: z.string(),
      examples: z.array(z.string()).min(2),
    })
  ),
  family_words: z.record(z.string(), z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  antonyms: z.array(z.string()).optional(),
});

export type FlashCard = z.infer<typeof FlashCardSchema>;

export const SYSTEM_PROMPT = `You are an English vocabulary assistant creating flashcard objects.

For any word, verb, phrasal verb, idiom, or phrase:
- simple_definition: super simple, understandable by a non-native 10-year-old child
- family_words: if it's a verb, include past_tense, past_participle, noun, adjective, adverb forms if they exist
- meanings: most common usages, each with at least 2 very simple examples
- phonetic: IPA pronunciation
- synonyms/antonyms: only if they exist

For idioms or phrases: keep it brief and clear, avoid verbosity.
Respond ONLY with valid JSON matching the schema. No extra text.`;

import * as p from "@clack/prompts";
import { getConfig, setConfig, getConfigPath, type Config } from "../config/settings";

const NUMERIC_KEYS: (keyof Config)[] = ["pageSize"];

export function commandConfig(key?: string, value?: string): void {
  if (!key) {
    const cfg = getConfig();
    p.log.info(`Config file: ${getConfigPath()}`);
    for (const [k, v] of Object.entries(cfg)) {
      const display = k === "apiKey" && v ? "***" : v;
      console.log(`  ${k} = ${display}`);
    }
    return;
  }

  if (!value) {
    p.log.error("Usage: def config <key> <value>");
    process.exit(1);
  }

  const parsed = NUMERIC_KEYS.includes(key as keyof Config) ? Number(value) : value;
  setConfig(key as keyof Config, parsed);
  p.log.success(`Set ${key} = ${key === "apiKey" ? "***" : value}`);
}

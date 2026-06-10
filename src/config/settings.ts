import envPaths from "env-paths";
import { parse, stringify } from "smol-toml";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";

const paths = envPaths("remwords", { suffix: "" });
const CONFIG_FILE = `${paths.config}/config.toml`;

export type Config = {
  apiKey: string;
  model: string;
  baseURL?: string;
  pageSize: number;
};

const DEFAULTS: Config = {
  apiKey: "",
  model: "gpt-4o-mini",
  pageSize: 10,
};

export function getConfig(): Config {
  if (!existsSync(CONFIG_FILE)) return { ...DEFAULTS };
  const raw = readFileSync(CONFIG_FILE, "utf8");
  return { ...DEFAULTS, ...(parse(raw) as Partial<Config>) };
}

export function setConfig(key: keyof Config, value: string | number): void {
  const cfg = getConfig();
  (cfg as Record<string, unknown>)[key] = value;
  mkdirSync(paths.config, { recursive: true });
  writeFileSync(CONFIG_FILE, stringify(cfg as Record<string, unknown>));
}

export function getConfigPath(): string {
  return CONFIG_FILE;
}

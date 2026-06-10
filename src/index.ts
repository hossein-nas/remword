#!/usr/bin/env bun
import { commandDefine } from "./commands/define";
import { commandList } from "./commands/list";
import { commandConfig } from "./commands/config";

const [, , cmd, ...rest] = process.argv;

const BIN = "def"; // Change this when renaming the binary for npm publish

function usage(): void {
  console.log(`
  ${BIN} <term>                 Look up and save a word/phrase
  ${BIN} list                   Browse saved words (interactive)
  ${BIN} config                 Show current config
  ${BIN} config <key> <value>   Set a config value

  Config keys: apiKey, model, baseURL, pageSize
`);
}

switch (cmd) {
  case undefined:
  case "--help":
  case "-h":
    usage();
    break;

  case "list":
    await commandList();
    break;

  case "config":
    commandConfig(rest[0], rest[1]);
    break;

  default:
    // Everything else is treated as a term to define
    const term = [cmd, ...rest].join(" ").trim();
    await commandDefine(term);
}

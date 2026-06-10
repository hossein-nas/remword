# remwords

A CLI vocabulary flashcard app. Look up English words, phrases, and idioms — powered by AI, stored locally.

## Requirements

[Bun](https://bun.sh) >= 1.0.0

## Install

```sh
npm install -g remwords
```

## Usage

```sh
def <term>               # look up and save a word or phrase
def list                 # browse saved words (interactive TUI)
def config               # show config
def config <key> <value> # set a config value
```

## Config

| Key       | Default      | Description                          |
|-----------|--------------|--------------------------------------|
| apiKey    |              | Your OpenAI (or compatible) API key  |
| model     | gpt-4o-mini  | Model name                           |
| baseURL   |              | Custom API base URL (e.g. OpenRouter) |
| pageSize  | 10           | Words per page in list view          |

```sh
def config apiKey sk-...
def config model gpt-4o-mini
def config baseURL https://openrouter.ai/api/v1  # optional
```

Config is stored at:
- macOS: `~/Library/Preferences/remwords/config.toml`
- Linux: `~/.config/remwords/config.toml`

## List TUI keybindings

| Key | Action |
|-----|--------|
| `j` / `↓` / `Ctrl+J` | Move down |
| `k` / `↑` / `Ctrl+K` | Move up |
| `Enter` / `→` | View detail |
| `Esc` / `←` | Back to list |
| `/` or `s` | Enter search mode |
| `Esc` (in search) | Exit search |
| `q` | Quit |

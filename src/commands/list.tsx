import React, { useState } from 'react';
import { render, Box, Text, useInput, useApp } from 'ink';
import { getAllWords, getWord, type WordRow } from '../db/database';
import { getConfig } from '../config/settings';
import { renderCard } from '../ui/render';

function fuzzy(q: string, t: string): boolean {
  if (!q) return true;
  let i = 0;
  const ql = q.toLowerCase(), tl = t.toLowerCase();
  for (const ch of tl) { if (ch === ql[i]) i++; if (i === ql.length) return true; }
  return false;
}

function List({ words, pageSize }: { words: WordRow[]; pageSize: number }) {
  const { exit } = useApp();
  const [mode, setMode] = useState<'nav' | 'search'>('nav');
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [offset, setOffset] = useState(0);
  const [detail, setDetail] = useState<string | null>(null);

  const filtered = words.filter(r => fuzzy(query, r.term));
  const page = filtered.slice(offset, offset + pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.floor(offset / pageSize) + 1;

  useInput((input, key) => {
    if (detail) {
      if (key.escape || key.leftArrow) setDetail(null);
      return;
    }
    if (mode === 'search') {
      if (key.escape) { setMode('nav'); return; }
      if (key.backspace || key.delete) { setQuery(q => q.slice(0, -1)); setCursor(0); setOffset(0); return; }
      if (!key.ctrl && input) { setQuery(q => q + input); setCursor(0); setOffset(0); }
      return;
    }
    if (input === '/' || input === 's') { setMode('search'); return; }
    if (input === 'q') { exit(); return; }
    if (key.upArrow || input === 'k' || (key.ctrl && input === 'k')) {
      const next = Math.max(0, cursor - 1);
      setCursor(next);
      if (next < offset) setOffset(o => Math.max(0, o - pageSize));
    }
    if (key.downArrow || input === 'j' || (key.ctrl && input === 'j')) {
      const next = Math.min(filtered.length - 1, cursor + 1);
      setCursor(next);
      if (next >= offset + pageSize) setOffset(o => o + pageSize);
    }
    if (key.return || key.rightArrow) {
      const item = filtered[cursor];
      if (item) setDetail(item.term);
    }
  });

  if (detail) {
    const card = getWord(detail);
    return (
      <Box flexDirection='column'>
        <Text>{card ? renderCard(card) : `Not found: ${detail}`}</Text>
        <Text dimColor>Esc / ← to go back</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection='column'>
      <Box>
        <Text bold color='cyan'>Words </Text>
        <Text dimColor>page {currentPage}/{totalPages} · {filtered.length} results</Text>
        {mode === 'search' && <Text color='yellow'>  /{query}<Text inverse> </Text></Text>}
        {mode === 'nav' && <Text dimColor>  / to search · q to quit · Enter/→ for detail</Text>}
      </Box>
      <Box flexDirection='column' marginTop={1}>
        {page.map((r, i) => {
          const idx = offset + i;
          const selected = idx === cursor;
          return (
            <Text key={r.term} color={selected ? 'green' : undefined} bold={selected}>
              {selected ? '▶ ' : '  '}{r.term}
            </Text>
          );
        })}
      </Box>
      {filtered.length === 0 && <Text dimColor>no matches for "{query}"</Text>}
    </Box>
  );
}

export async function commandList(): Promise<void> {
  const words = getAllWords();
  if (words.length === 0) {
    console.log('No words yet. Try: def <term>');
    return;
  }
  const { pageSize } = getConfig();
  const { waitUntilExit } = render(<List words={words} pageSize={pageSize} />);
  await waitUntilExit();
}

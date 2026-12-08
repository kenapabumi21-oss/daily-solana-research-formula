import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA =
  'Daily 07:00 UTC: 1) Pull Birdeye prices, Helius flows, and Santiment sentiment for {WATCHLIST}. 2) Score each token 0-10 with a rules model: 24h volume +50%, new holders +200, whale buys over $50k; 7+ is a signal. 3) Alert 9+ to Telegram {CHAT} and email, 7-8 to Telegram only, once per token per 6h; mute repeats and scores under 7. 4) Queue alerts for human review — never auto-trade — and log each signal to SQLite with source and score. If Birdeye 429s, back off 60s, retry 3x, then use Jupiter prices; if data is missing, alert DATA GAP; never act on stale data. Cost cap $2/day; stop at cap.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');

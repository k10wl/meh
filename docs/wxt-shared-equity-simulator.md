## WXT Extension: Detect Games for Traders Simulator and Track Shared Equity

### References

- [WXT Docs](https://wxt.dev/)
- [Games for Traders: Trading Simulator](https://gamesfortraders.com/trading-simulator/)

### Prerequisites

- Node.js 18+
- pnpm or npm
- Chromium browser

### Initialize Project

- Create directory
- Initialize package.json
- Install WXT

```bash
mkdir wxt-shared-equity && cd wxt-shared-equity
pnpm init -y
pnpm add -D wxt@^0.20.11 typescript@^5 vite@^5
pnpm add @wxt-dev/storage
```

### Add Scripts

- Update package.json scripts

```json
{
  "type": "module",
  "scripts": {
    "dev": "wxt dev",
    "build": "wxt build",
    "zip": "wxt zip"
  }
}
```

### Add TS Config

- Create tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "~/*": ["./src/*"]
    }
  },
  "include": ["wxt.config.ts", "src"]
}
```

### Add WXT Config

- Create wxt.config.ts

```ts
import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    manifest_version: 3,
    name: 'Shared Equity Tracker',
    version: '0.0.1',
    permissions: ['storage'],
    host_permissions: ['https://gamesfortraders.com/*'],
    action: { default_title: 'Shared Equity' }
  }
});
```

### Project Structure

- Create directories

```bash
mkdir -p src/entrypoints
mkdir -p src/shared
```

### Shared Storage Module

- Create src/shared/equity.ts

```ts
import { defineStorage } from '@wxt-dev/storage';

export type EquityState = {
  equity: number;
  currency: string;
  updatedAt: number;
};

export const equityStorage = defineStorage<EquityState>('equity', {
  equity: 1000,
  currency: 'USD',
  updatedAt: 0
});

export async function readEquity(): Promise<EquityState> {
  const value = await equityStorage.getValue();
  return value;
}

export async function writeEquity(next: EquityState): Promise<void> {
  await equityStorage.setValue(next);
}

export async function adjustEquity(amount: number): Promise<EquityState> {
  const current = await readEquity();
  const equity = current.equity + amount;
  const updated: EquityState = { equity, currency: current.currency, updatedAt: Date.now() };
  await writeEquity(updated);
  return updated;
}
```

### Background Entry

- Create src/entrypoints/background.ts

```ts
import { onMessage } from 'wxt/sandbox';
import { adjustEquity, readEquity, writeEquity } from '~/shared/equity';

type Msg =
  | { type: 'equity:get' }
  | { type: 'equity:set'; equity: number; currency?: string }
  | { type: 'equity:adjust'; amount: number };

onMessage(async (msg: Msg) => {
  if (msg.type === 'equity:get') {
    return await readEquity();
  }
  if (msg.type === 'equity:set') {
    const current = await readEquity();
    const next = { equity: msg.equity, currency: msg.currency ?? current.currency, updatedAt: Date.now() };
    await writeEquity(next);
    return next;
  }
  if (msg.type === 'equity:adjust') {
    return await adjustEquity(msg.amount);
  }
});
```

### Content Script Entry

- Create src/entrypoints/content.ts

```ts
import { sendMessage } from 'wxt/runtime';

const url = location.href;
const match = /https:\/\/gamesfortraders\.com\/trading-simulator\//.test(url);
if (match) {
  const ui = document.createElement('div');
  ui.id = 'shared-equity';
  ui.style.position = 'fixed';
  ui.style.bottom = '12px';
  ui.style.right = '12px';
  ui.style.zIndex = '2147483647';
  ui.style.background = '#111827';
  ui.style.color = '#fff';
  ui.style.padding = '8px 12px';
  ui.style.borderRadius = '8px';
  ui.style.fontFamily = 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial';
  ui.style.fontSize = '12px';
  ui.style.boxShadow = '0 6px 18px rgba(0,0,0,0.25)';
  ui.innerText = 'Shared Equity: ...';
  document.documentElement.appendChild(ui);

  function setText(value: { equity: number; currency: string }) {
    ui.innerText = `Shared Equity: ${value.currency} ${value.equity.toFixed(2)}`;
  }

  sendMessage({ type: 'equity:get' } as any).then(setText);

  const observer = new MutationObserver(() => {
    const result = document.querySelector('#current-trade-result-value');
    if (!result) return;
    const text = result.textContent || '';
    const value = Number(text.replace(/[^-0-9.]/g, ''));
    if (Number.isFinite(value) && value !== 0) {
      sendMessage({ type: 'equity:adjust', amount: value } as any).then(setText);
    }
  });

  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
}
```

### Content Registration

- Create src/entrypoints/content.json

```json
{
  "matches": [
    "https://gamesfortraders.com/trading-simulator/*"
  ],
  "runAt": "document_idle"
}
```

### Background Registration

- Create src/entrypoints/background.json

```json
{
  "type": "background"
}
```

### Dev Run

- Start WXT dev server
- Load unpacked extension from printed path

```bash
pnpm dev
```

### Build

- Produce production bundle

```bash
pnpm build
```

### Zip

- Create distributable archive

```bash
pnpm zip
```

### Usage Notes

- Open simulator page
- Observe overlay with shared equity
- Trigger trade result updates
- Persist equity across tabs and sessions



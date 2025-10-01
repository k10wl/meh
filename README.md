# MEH — Modular Extension Harness

## Overview

Browser extension and tooling for tracking shared equity on the Games for Traders simulator using WXT. Includes an Agent Runner for sprint iteration and a contextless Sprint Verifier for validating `docs/`.

## Features

- Detect simulator at `https://gamesfortraders.com/trading-simulator/`
- Display HUD overlay with shared equity
- Persist state via `@wxt-dev/storage`
- Background messaging for get/set/adjust equity

## Requirements

- Node.js 18+
- pnpm or npm
- Chromium browser

## Quick Start

```bash
pnpm install
pnpm dev
```

Load the unpacked extension printed by `wxt dev`.

## Build

```bash
pnpm build
```

## Zip

```bash
pnpm zip
```

## Configuration

`wxt.config.ts` uses MV3 with `permissions: ["storage"]` and `host_permissions: ["https://gamesfortraders.com/*"]`.

## Structure

```text
wxt-shared-equity/
  package.json
  tsconfig.json
  wxt.config.ts
  src/
    entrypoints/
      background.ts
      background.json
      content.ts
      content.json
    shared/
      equity.ts
```

## Modules

- `src/shared/equity.ts`: storage and helpers
- `src/entrypoints/background.ts`: message router
- `src/entrypoints/content.ts`: HUD + observer
- `src/entrypoints/*.json`: registrations

## Messaging

- `equity:get`
- `equity:set` `{ equity, currency? }`
- `equity:adjust` `{ amount }`

## Defaults

- Equity state: `{ equity: 1000, currency: "USD", updatedAt: 0 }`
- Target URL: `https://gamesfortraders.com/trading-simulator/`

## Docs

- `docs/wxt-shared-equity-simulator.md`
- `docs/sprint-0-scaffolding.md`
- `docs/sprint-1-storage-module.md`
- `docs/sprint-2-background-messaging.md`
- `docs/sprint-3-content-ui-overlay.md`
- `docs/sprint-4-registrations.md`
- `docs/sprint-5-dev-build-zip.md`
- `docs/sprint-7-polishing.md`
- `docs/sprint-8-packaging-and-docs.md`
- `docs/agent-runner.md`
- `docs/llm-sprint-verifier.md`

## License

MIT

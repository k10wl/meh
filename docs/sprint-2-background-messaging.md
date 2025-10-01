## Sprint 2: Background Messaging

### Deliverables

- src/entrypoints/background.ts
- src/entrypoints/background.json

### File Structure

```text
src/entrypoints/background.ts
src/entrypoints/background.json
```

### Pseudo Code

```pseudo
handlers = Map {
  "equity:get" -> () => readEquity(),
  "equity:set" -> (p) => writeEquity({ equity: p.equity, currency: p.currency ?? readEquity().currency, updatedAt: now() }),
  "equity:adjust" -> (p) => adjustEquity(p.amount)
}
onMessage(msg) => handlers.get(msg.type)(msg)
background.json => { type: "background" }
```

### Todos

- Created src/entrypoints/background.ts
- Created src/entrypoints/background.json



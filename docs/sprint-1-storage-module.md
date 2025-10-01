## Sprint 1: Storage Module

### Deliverables

- src/shared/equity.ts

### File Structure

```text
src/shared/equity.ts
```

### Pseudo Code

```pseudo
equityStorage = defineStorage(key "equity", defaults { equity:1000, currency:"USD", updatedAt:0 })
readEquity() => equityStorage.getValue()
writeEquity(next) => equityStorage.setValue(next)
adjustEquity(amount) => current = readEquity(); next = { equity: current.equity + amount, currency: current.currency, updatedAt: now() }; writeEquity(next); return next
```

### Todos

- Created src/shared/equity.ts



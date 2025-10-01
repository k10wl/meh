## Sprint 3: Content Script + UI Overlay

### Deliverables

- src/entrypoints/content.ts
- src/entrypoints/content.json

### File Structure

```text
src/entrypoints/content.ts
src/entrypoints/content.json
```

### Pseudo Code

```pseudo
match = /https:\/\/gamesfortraders\.com\/trading-simulator\//.test(location.href)
match && mountOverlay()
mountOverlay():
  ui = div#shared-equity styled fixed bottom-right
  setText(s) => ui.innerText = `Shared Equity: ${s.currency} ${s.equity.toFixed(2)}`
  send("equity:get").then(setText)
  observer = new MutationObserver(onChange)
  observer.observe(document, { subtree:true, childList:true, characterData:true })
onChange():
  node = query #current-trade-result-value
  text = node?.textContent || ""
  value = Number(text.replace(/[^-0-9.]/g, ""))
  Number.isFinite(value) && value !== 0 && send("equity:adjust", { amount: value }).then(setText)
content.json => { matches: ["https://gamesfortraders.com/trading-simulator/*"], runAt: "document_idle" }
```

### Todos

- Created src/entrypoints/content.ts
- Created src/entrypoints/content.json



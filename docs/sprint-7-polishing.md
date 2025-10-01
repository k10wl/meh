## Sprint 7: Non-Functional Polishing

### Deliverables

- Styled HUD overlay
- Normalized number parsing
- Confirmed cross-tab persistence

### File Structure

```text
src/entrypoints/content.ts (styles, parsing tweaks)
```

### Pseudo Code

```pseudo
styles: fixed, bottom:12px, right:12px, dark bg, white text, radius, shadow
normalize(text) => text.replace(/[^-0-9.]/g, "") |> Number
format(state) => `${state.currency} ${state.equity.toFixed(2)}`
guard: value finite and non-zero before adjust
```

### Todos

- Modified HUD styles
- Modified parser normalization
- Confirmed storage defaults



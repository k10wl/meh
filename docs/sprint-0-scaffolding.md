## Sprint 0: Scaffolding

### Deliverables

- package.json, tsconfig.json, wxt.config.ts
- src/entrypoints/, src/shared/

### File Structure

```text
wxt-shared-equity/
  package.json
  tsconfig.json
  wxt.config.ts
  src/
    entrypoints/
    shared/
```

### Pseudo Code

```pseudo
mkdir wxt-shared-equity && cd wxt-shared-equity
pnpm init -y
add scripts: dev=wxt dev, build=wxt build, zip=wxt zip
tsconfig: target ES2022, module ESNext, strict true, paths ~/* -> src/*
wxt.config.ts: mv3, name, version, permissions [storage], host_permissions [gamesfortraders]
```

### Todos

- Created package.json
- Created tsconfig.json
- Created wxt.config.ts
- Created directories src/entrypoints and src/shared



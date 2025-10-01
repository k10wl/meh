# LLM Agent Runner: Sprint Iterator

## Scope
- Contextless execution
- Single-file runner
- Sequential sprint completion
- Proof via tests per sprint
- Conventional commits per sprint

## Sprint Sources
1. docs/sprint-0-scaffolding.md
2. docs/sprint-1-storage-module.md
3. docs/sprint-2-background-messaging.md
4. docs/sprint-3-content-ui-overlay.md
5. docs/sprint-4-registrations.md
6. docs/sprint-5-dev-build-zip.md
7. docs/sprint-6-llm-first-prompts.md
8. docs/sprint-7-polishing.md
9. docs/sprint-8-packaging-and-docs.md

## Runner State
- [ ] sprint-0
- [ ] sprint-1
- [ ] sprint-2
- [ ] sprint-3
- [ ] sprint-4
- [ ] sprint-5
- [ ] sprint-6
- [ ] sprint-7
- [ ] sprint-8

## Loop Contract
- Input: sprint document path from Sprint Sources
- Output: committed code, passing tests, state updated
- Order: strictly ascending by sprint number
- Termination: all sprints marked completed

## Loop Steps (Repeat For Each Sprint In Order)
1. Read sprint document
2. Derive atomic tasks
3. Implement tasks
4. Author tests for tasks
5. Execute test suite
6. Capture proof-of-tests
7. Stage changes
8. Commit with conventional message
9. Update Runner State checkbox

## Task Derivation Template
- Title: <sprint-number>: <sprint-title>
- Tasks:
  - Task-1
  - Task-2
  - Task-N
- Deliverables:
  - Artifacts list
  - Public API list

## Test Protocol
- Structure: unit scope
- Naming: <sprint-number>/<area>/<behavior>
- Include:
  - Positive case
  - Edge case
  - Failure case
- Execution:
  - Command: <test-command>
  - Environment: default

## Proof Template
```md
### Proof
- Test Command: <command>
- Summary: <counts>
- Key Outputs:
  - <test-name>: pass
  - <test-name>: pass
```

## Conventional Commit Template
- Type: feat
- Scope: sprint-<number>
- Subject: complete <sprint-title>
- Body:
  - Implements: tasks summary
  - Tests: coverage summary
  - Docs: references
- Footer:
  - Ref: docs/<file-name>

Example:
```
feat(sprint-0): complete scaffolding

Implements: project scaffolding and baseline modules
Tests: unit coverage for scaffolding behaviors
Docs: aligns with docs/sprint-0-scaffolding.md

Ref: docs/sprint-0-scaffolding.md
```

## State Update Rules
- Mark current sprint checkbox as completed
- Persist file changes
- Proceed to next sprint

## Completion Criteria
- All Runner State checkboxes checked
- Latest commit message corresponds to final sprint

## Execution Notes
- No out-of-band context
- No reordering of sprints
- No skipping sprints

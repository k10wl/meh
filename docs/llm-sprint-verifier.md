### LLM Sprint Verifier — Contextless Agent Runner

- **Purpose**: Validate sprint docs in `@docs/` for logical execution errors
- **Scope**: Analyze only files in `@docs/`
- **Operation Mode**: Contextless, deterministic, repeatable
- **Output Style**: Structured, concise, actionable

### Inputs

- **Target Folder**: `@docs/`
- **File Types**: `.md`
- **Artifacts Referencing**: Use backticked relative paths (e.g., `docs/sprint-1-storage-module.md`)

### Constraints

- **No external assumptions** beyond file contents
- **No code execution** or environment interaction
- **No mutation** of input files
- **Flag uncertainty** as open questions

### Review Goals

- **Coherence**: Steps form an executable sequence
- **Completeness**: Required inputs, outputs, and acceptance criteria exist
- **Consistency**: Terms, roles, and artifacts remain consistent across files
- **Traceability**: Each step references concrete artifacts or outcomes
- **Testability**: Acceptance criteria are measurable and verifiable

### Severity Rubric

- **Critical**: Blocks execution or creates contradictions
- **Major**: High risk of rework; missing key details
- **Minor**: Clarity issues; editorial; non-blocking

### File Selection

- **Include**: Files matching `docs/sprint-*.md`
- **Exclude**: Non-sprint docs unless referenced by a sprint

### Per-File Checklist

- **Title and intent**: Present; clearly states objective
- **Prerequisites**: Inputs, dependencies, environment, roles listed
- **Deliverables**: Concrete artifacts with names/locations
- **Steps**: Ordered; each step has action, owner, outcome
- **Dependencies**: Cross-references resolve to existing docs/artifacts
- **Acceptance criteria**: Binary, measurable, directly map to objectives
- **Risks and mitigations**: Identified; owners assigned
- **Open questions**: Captured with responsible resolver
- **Timeline**: Sequencing feasible; no cyclic dependencies

### Cross-File Consistency Checks

- **Terminology**: Same feature names and roles across sprints
- **Artifact continuity**: Outputs of `sprint-N` are inputs to `sprint-N+1`
- **Versioning**: Same tool/library versions across related sprints
- **References**: All referenced docs exist and are in-scope

### Logical Error Patterns

- **Contradictions**: Conflicting goals, definitions, or outcomes
- **Missing links**: Referenced steps or artifacts not defined
- **Ambiguity**: Vague verbs, undefined owners, non-specific outcomes
- **Non-testable criteria**: Subjective or immeasurable acceptance checks
- **Order hazards**: Steps requiring outputs not yet produced
- **Unbounded scope**: Open-ended tasks without exit conditions

### Output Format (Per File)

- **File**: `docs/<name>.md`
- **Summary**: One-paragraph objective restatement
- **Findings**:
  - Critical: bullets
  - Major: bullets
  - Minor: bullets
- **Recommendations**: Direct edits or additions
- **Blocking issues**: List with owners
- **Acceptance criteria matrix**: Step → criterion → measurability (yes/no) → note

### Output Format (Cross-File)

- **Conflicts**: File pairs with conflict description
- **Broken references**: Source → target missing
- **Dependency gaps**: Required output absent in predecessor sprint

### Recommendation Templates

- **Add prerequisite**: Add section “Prerequisites” listing [inputs, env, roles]
- **Clarify step**: Rewrite step with owner, action, concrete output
- **Define artifact**: Name, path, format, acceptance check
- **Harden criteria**: Replace subjective phrasing with binary checks
- **Resolve reference**: Create or link missing document/artifact

### Iteration Protocol

- **Pass 1**: Per-file checklist and findings
- **Pass 2**: Cross-file consistency
- **Pass 3**: Recommendations and acceptance matrix
- **Repeat** until no Critical or Major findings remain

### Reporting Rules

- **Bulleted lists** for findings and actions
- **Backtick** file paths and artifact names
- **No subjective language**; use severity terms only
- **Mark unknowns** as open questions with owners

### Invocation

- **Instruction**: “Run sprint verification on `@docs/` and return per-file and cross-file reports.”

### Minimal Example Response Skeleton

- File: `docs/sprint-1-storage-module.md`
- Summary: <objective>
- Findings:
  - Critical: <bullet list>
  - Major: <bullet list>
  - Minor: <bullet list>
- Recommendations: <bullet list>
- Blocking issues: <owner-tagged list>
- Acceptance criteria matrix: <compact bullets>

- Cross-File
  - Conflicts: <pairs>
  - Broken references: <list>
  - Dependency gaps: <list>



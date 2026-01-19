# CLAUDE.md

## Project Identity

- **Name**: my-project
- **Domain**: general
- **Tech Stack**: TypeScript

## Methodology

- **Primary**: pragmatic

## ENFORCER Rules (IMPORTANT)

Claude MUST use ENFORCER MCP tools for ALL tasks:

### Required Flow

1. **Task Start**: ALWAYS call `enforcer_start` with user request BEFORE doing any work
2. **After Each Action**: Call `enforcer_iterate` after each tool use (edit, bash, etc.)
3. **Task Complete**: Call `enforcer_complete` with success/failure when done
4. **When Stuck**: Call `enforcer_reflect` with trigger "stuck"
5. **Need Help**: Call `enforcer_request_capability` if lacking needed capability

### Loop Limits

| Loop | Max Iterations | When to Escalate |
|------|----------------|------------------|
| Micro | 5 | Same error 3x, no progress |
| Macro | 3 | All approaches failed |
| Meta | 2 | Cross-system coordination needed |

### Example Flow

```
User: "Fix the login bug"

Claude:
1. enforcer_start(task="Fix the login bug")
   → Gets: intent=debug, complexity=medium, loop=micro, max=5

2. [Reads code to understand issue]
   enforcer_iterate(action="Read auth.ts", result="Found null check missing")

3. [Fixes the code]
   enforcer_iterate(action="Edit auth.ts", result="Added null check")

4. [Tests the fix]
   enforcer_iterate(action="Run tests", result="All pass")

5. enforcer_complete(success=true, summary="Fixed null check in auth.ts")
   → Pattern extracted, ready for next task
```

---

## GENESIS Configuration

- **Ecosystem Installed**: false
- **N1 Plugin**: none
- **Active Layers**: [N2]

To generate ecosystem: Use `genesis_ecosystem` tool

---

## Dynamic State (Updated by ENFORCER)

### Current Analysis
```yaml
currentAnalysis: null
```

### Iterations
```yaml
iterations: 0
```

### Iteration History
```yaml
iterationHistory: []
```

### Stuck Detection
```yaml
stuckDetected: null
```

### Escalation
```yaml
escalation: null
```

### Last Completion
```yaml
lastCompletion: null
```

### Active Subagents
```yaml
activeSubagents: []
```

### Observability
```yaml
observability:
  recentLogs: []
  sessionMetrics:
    tasksCompleted: 0
    tasksFailed: 0
    patternsExtracted: 0
```
### Current Analysis
```yaml
currentAnalysis:
  task: test the MCP servers
  semantic:
    intent: test
    complexity: simple
    scope: micro
    confidence: 0.7
    keywords:
      - test
      - mcp
      - servers
    entities:
      - MCP
  loop: micro
  maxIterations: 5
  startTime: '2026-01-18T20:03:25.456Z'
```
### Iteration History
```yaml
iterationHistory: []
```

# How to Load and Verify Forge MCP Servers

## Step-by-Step Instructions

### Step 1: Completely Close Claude Code
- **Windows**: Close all Claude Code windows, check Task Manager and kill any `Claude.exe` processes
- **Verify**: No Claude Code processes running

### Step 2: Reopen Claude Code
- Launch Claude Code normally
- Wait for it to fully load (watch the splash screen)

### Step 3: Verify MCP Servers Loaded

**Method 1: Check Available Tools**
Send this message to Claude:
```
List all available MCP tools that start with "enforcer_" or "genesis_"
```

**Expected Response**:
```
Available ENFORCER tools:
- enforcer_start
- enforcer_iterate
- enforcer_complete
- enforcer_escalate
- enforcer_spawn
- enforcer_reflect
- enforcer_pattern
- enforcer_status
- enforcer_guidance
- enforcer_request_capability

Available GENESIS tools:
- genesis_analyze
- genesis_ecosystem
- genesis_capability
- genesis_promote
- genesis_feedback
```

**Method 2: Direct Tool Test**
Send this message to Claude:
```
Call enforcer_status to check if ENFORCER is working
```

**Expected Response**: Claude should call the tool and show a status report.

### Step 4: Full Functional Test

**Test ENFORCER**:
```
Use enforcer_start to begin a task: "test that MCP servers are working"
```

**Test GENESIS**:
```
Use genesis_analyze to analyze this directory: C:\Users\Tibz\Documents\forge-mcp-servers\enforcer-mcp
```

---

## Troubleshooting

### If Tools Not Available After Restart

1. **Check Config Path**:
   ```bash
   cat "$APPDATA\Claude\claude_desktop_config.json"
   ```
   Verify `forge-enforcer` and `forge-genesis` are present.

2. **Verify Files Exist**:
   ```bash
   ls "C:\Users\Tibz\Documents\forge-mcp-servers\enforcer-mcp\dist\index.js"
   ls "C:\Users\Tibz\Documents\forge-mcp-servers\genesis-mcp\dist\index.js"
   ```

3. **Check for Syntax Errors in Config**:
   ```bash
   cat "$APPDATA\Claude\claude_desktop_config.json" | jq .
   ```
   Should parse without errors.

4. **Manual Server Test**:
   ```bash
   echo '{"jsonrpc":"2.0","method":"tools/list","id":1}' | node "C:\Users\Tibz\Documents\forge-mcp-servers\enforcer-mcp\dist\index.js"
   ```
   Should return JSON with tools list.

---

## Success Indicators

✅ **ENFORCER is working if**:
- Tool `enforcer_status` returns a status report
- Tool `enforcer_start` analyzes a task and returns semantic analysis
- State is persisted to `CLAUDE.md` in your project

✅ **GENESIS is working if**:
- Tool `genesis_analyze` returns codebase analysis
- Tool detects project structure, domain, tech stack
- Tool recommends ecosystem plugins

---

## Current Status

- ✅ Config file: Correct
- ✅ Built files: Exist
- ✅ Direct invocation: Working
- ⚠️ Loaded in Claude: **NO** (needs restart)

**Next action**: Close and reopen Claude Code, then run the verification tests above.

# Blender Skills Project

Blender Skills Pack for Cursor, Claude Code, Kiro, Codex, Muse, and Antigravity with Blender MCP integration.

## Project Structure

```
.claude-plugin/          # plugin.json + marketplace.json
.claude/skills/          # 95 specialist skills + shared references
.cursor/mcp.json         # Blender MCP (Cursor)
.mcp.json                # Blender MCP (Claude Code)
docs/BLENDER_MCP_SETUP.md
```

## Agent Instructions

1. For Blender asset tasks, read **blender-director** first for complex work
2. When you or the user adopt a visual target, read `references/reference-image-match.md` and complete Reference Analysis before the next Blender action
3. **Check Blender MCP** — if connected, execute via MCP; never narrate UI steps
4. Read MCP tool schemas before calling (see `references/mcp-tools.md`)
5. Follow universal pipeline in `references/asset-pipeline.md`
6. Validate before export using `references/validation-checklist.md`
7. For reference tasks, also run `references/visual-match-checklist.md`
8. Use naming conventions from `references/naming-conventions.md`

## MCP Setup

Blender must be running with the BlenderMCP addon connected. See `docs/BLENDER_MCP_SETUP.md`.

## Key Files

- `QUICKSTART.md` — Installation
- `SKILLS_GUIDE.md` — Decision trees and workflows
- `README.md` — Overview

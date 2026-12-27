# Quick Start

Get the Blender Skills Pack running with Blender MCP.

## 1. Install Skills

### One command

From your project, with Node 18+:

```bash
npx --yes github:arjun988/blender-skills -- --agent cursor
npx --yes github:arjun988/blender-skills -- --agent all --pack lite
```

Use `--agent cursor|claude|muse|antigravity|kiro|codex|all`. `--pack lite` installs 19 core skills. `--skills hard-surface,materials` installs a custom list and always keeps `blender-director`. Shared `references/` is always copied.

No clone needed: download the full or lite zip from [GitHub Releases](https://github.com/arjun988/blender-skills/releases), then run `node bin/blender-skills.mjs --agent cursor`.

### Claude Code (Plugin — Recommended)

From your project or globally:

```bash
/plugin marketplace add arjun988/blender-skills
/plugin install blender-skills@blender-skills
```

### Claude Code (Manual)

Skills are at `.claude/skills/`. Copy to your project:

```bash
cp -r blender-skills/.claude/skills /path/to/your/project/.claude/skills/
```

### Cursor

Copy skills to Cursor's project skills folder.

**Windows**

```powershell
git clone https://github.com/arjun988/blender-skills.git
Copy-Item -Recurse -Force "blender-skills\.claude\skills\*" ".cursor\skills\"
```

**macOS / Linux**

```bash
git clone https://github.com/arjun988/blender-skills.git
mkdir -p .cursor/skills
cp -r blender-skills/.claude/skills/* .cursor/skills/
```

Or symlink if you prefer a single source of truth.

### Kiro

```bash
# Copy skill folders into your Kiro skills directory, then restart Kiro
cp -r blender-skills/.claude/skills/* /path/to/kiro/skills/
```

### Codex

```bash
# Mount or copy skills into your Codex skills path
cp -r blender-skills/.claude/skills/* /path/to/codex/skills/
# or: ln -s /path/to/blender-skills/.claude/skills /path/to/codex/skills/blender-skills
```

### Muse Code

Muse reads `SKILL.md` folders from `.agents/skills/`, `.claude/skills/`, and `.codex/skills/`.

```bash
# Project install
mkdir -p .agents/skills
cp -r blender-skills/.claude/skills/* .agents/skills/

# Or import Claude skills into Muse
muse skills import --from claude
```

On Windows, use the same copy into `.agents\skills\` or `%USERPROFILE%\.config\muse\skills\`. Trust the workspace when Muse asks, then restart the session.

### Antigravity

Antigravity loads workspace skills from `.agents/skills/<skill-folder>/SKILL.md`.

```bash
mkdir -p .agents/skills
cp -r blender-skills/.claude/skills/* .agents/skills/
```

Global install: copy the same folders into `~/.gemini/config/skills/` (`%USERPROFILE%\.gemini\config\skills\` on Windows).

### Other Agent Skills clients

Any client that loads Agent Skills can use this pack. Copy each skill folder (`SKILL.md` + `references/`) into that client's skills directory, keep folder names unchanged, and connect Blender MCP.

## 2. Connect Blender MCP

Full guide: [docs/BLENDER_MCP_SETUP.md](docs/BLENDER_MCP_SETUP.md)

**Quick version:**

1. Install [uv](https://docs.astral.sh/uv/getting-started/installation/)
2. Install BlenderMCP addon in Blender ([addon.py](https://github.com/ahujasid/blender-mcp/raw/main/addon.py))
3. In Blender sidebar (N) → **BlenderMCP** → **Connect to Claude**
4. Restart your agent — Cursor ships `.cursor/mcp.json`; Claude Code uses `.mcp.json`. Both launch `uvx` on Windows, macOS, and Linux.

## 3. First Prompt

Start complex tasks with the director skill:

```
Plan and create a game-ready sci-fi crate for Unity — 1500 tris, realistic PBR, export to FBX
```

The agent should:
1. Activate **blender-director** → output production brief
2. Route to **hard-surface** + **realistic-style**
3. Execute via Blender MCP (not UI walkthroughs)
4. Validate with **asset-optimization** → **export-pipeline**

## 4. Skill Routing Cheat Sheet

| Task | Skills |
|------|--------|
| Any new asset | blender-director |
| Sci-fi prop / weapon | hard-surface |
| Modular environment | environment-artist + geometry-nodes |
| Character | character-artist → retopology → rigging |
| Horror scene | horror-style + lighting + lowpoly-style |
| Meshy generate / retexture | meshy-3d → asset-optimization |
| Export to engine | asset-optimization → export-pipeline |

Full decision trees: [SKILLS_GUIDE.md](SKILLS_GUIDE.md)

## 5. Verify Setup

- [ ] Skills visible in agent context (try mentioning "blender-director")
- [ ] Blender MCP connected (green status in addon)
- [ ] Test: *"List objects in the current Blender scene"*
- [ ] Collections use `COL_` prefix, meshes use `SM_` prefix

## Documentation

| Doc | Purpose |
|-----|---------|
| [README.md](README.md) | Overview |
| [SKILLS_GUIDE.md](SKILLS_GUIDE.md) | Skill index and workflows |
| [CLAUDE.md](CLAUDE.md) | Project instructions for agents |
| [docs/BLENDER_MCP_SETUP.md](docs/BLENDER_MCP_SETUP.md) | MCP connection guide |
| [SECURITY.md](SECURITY.md) | `execute_blender_code` safety |

## Troubleshooting

**Skills not activating:** Ensure skills are in the client path: `.cursor/skills/` (Cursor), `.claude/skills/` (Claude Code), `.agents/skills/` (Muse / Antigravity), or your Kiro/Codex skills directory.

**MCP not connecting:** See [docs/BLENDER_MCP_SETUP.md](docs/BLENDER_MCP_SETUP.md) — usually uv PATH or Blender addon not started.

**Agent describes UI instead of executing:** Remind it: *"Use Blender MCP tools"* — skills enforce MCP-first in `.claude/skills/references/mcp-integration.md`.

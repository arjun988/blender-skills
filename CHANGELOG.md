# Changelog

All notable changes to the Blender Skills Pack.

Format: [Semantic Versioning](https://semver.org/) — `Major.Minor.Patch`

---

## [2.2.0] — 2026-12-27

### Added
- One-command installer (`npx --yes github:arjun988/blender-skills`) for Cursor, Claude Code, Muse, Antigravity, Kiro, and Codex
- Lite pack of 19 core production skills, plus `--skills` for a custom subset
- GitHub Release workflow that publishes full and lite zip archives on version tags
- Vercel Web Analytics on the documentation site

### Changed
- Version **2.1.0 → 2.2.0**
- Install docs cover the installer, lite pack, and release zips

---

## [2.1.0] — 2026-12-27

### Added
- Redesigned documentation site (blender-skills.vercel.app) with a Blender-inspired dark theme, node-graph, viewport, and dope-sheet visuals
- Independent coverage section quoting third-party audits, tests, and reviews with links to each source
- "Flagged in public, fixed in public" section listing reviewer-reported issues and their fixes
- Per-agent install tabs and live GitHub star and fork counts on the site

### Changed
- Version **2.0.0 → 2.1.0**
- Site metadata now sets `metadataBase`, Open Graph, and Twitter card fields
- Site sidebar links to `SECURITY.md` instead of the removed `ROADMAP.md`
- Privacy page covers all six agents and optional third-party services

---

## [2.0.0] — 2026-12-27

### Added
- **meshy-3d** skill for Meshy text-to-3D, image-to-3D, multi-image generation, retexture, and GLB import
- Cross-platform Blender MCP launch via `uvx` in `.mcp.json` and `.cursor/mcp.json`
- Install docs for Muse, Antigravity, Kiro, Codex, and other Agent Skills clients
- `scripts/validate-skills.py` schema validator and `.claude/skills` → `.cursor/skills` sync check
- GitHub Actions workflow for skill validation
- Issue templates, pull request template, and `SECURITY.md` for `execute_blender_code`

### Changed
- Skill count **94 → 95**
- Version **1.3.0 → 2.0.0**
- `blender-director` routes Meshy generate/retexture requests to `meshy-3d`
- Claude Code plugin install command is `/plugin install blender-skills@blender-skills`
- MCP setup docs cover Windows, macOS, and Linux
- `ROADMAP.md` refreshed for the 2.0 line

### Fixed
- Duplicate `role` key in `blender-director` frontmatter that blocked skill loading

---

## [1.3.0] — 2026-07-10

### Added
- Deep `references/` docs for production skills (prop, vehicle, hair, cloth, VFX, camera, compositing, physics, engine exports, LOD, collision, scene, QA, styles, vegetation, set-dressing, archviz, lookdev)
- **Extended art styles:** cartoon, comic-book, manga, pixel-art, hand-painted, painterly, stop-motion-craft, chibi, noir, minimalist, vector, retro-8bit, retro-16bit, hd-2d, frutiger-aero
- **Horror packs:** cosmic-eldritch, body-horror, analog-found-footage, liminal-space, folk-horror, mascot-puppet, dream-weirdcore, indie-horror-aesthetics
- **Worlds:** fantasy-worlds, sci-fi-punk-worlds, historical-worlds, apocalypse-worlds, biome-worlds
- **Moods:** cozy-wholesome, dark-gritty, dream-surreal, neon-retrofuturism, brutalist
- **Gameplay genre direction:** action-combat, shooter, rpg, survival, stealth, puzzle-platformer, metroidvania-roguelike, soulslike, strategy-sim, racing-sports, narrative-vn, card-party-idle, open-world-sandbox
- **character-archetypes**, **visual-console-eras**
- Subtype coverage map in `SKILLS_GUIDE.md` (genres/styles map into pack skills + refs)

### Changed
- Skill count **46 → 94**; references **~40 → 175**
- `blender-director` routing expanded for genre/style/world/mood packs

---

## [1.2.0] — 2026-07-10

### Added
- **Modeling:** `prop-artist`, `vehicle-artist`, `vegetation-artist`
- **Character / sim:** `hair-groom`, `cloth-sim`
- **Technical:** `vfx-fx`, `camera-cinematography`, `compositing`, `physics-sim`, `lookdev`
- **Pipeline:** `unity-export`, `unreal-export`, `godot-export`, `lod-pipeline`, `collision-proxy`, `scene-assembly`, `set-dressing`, `qa-review`, `archviz`
- **Styles:** `anime-style`, `voxel-style`, `isometric-style`, `psx-horror-style`
- Expanded `blender-director` routing tables and multi-skill workflows
- Updated `SKILLS_GUIDE.md` decision trees for new disciplines and engines

### Changed
- Skill count **23 → 46** (`version.json`, README, plugin metadata)
- `hard-surface` now defers dedicated vehicles to `vehicle-artist`
- `skill-routing.md` engine targets point at Unity/Unreal/Godot export skills

---

## [1.1.0] — 2026-07-05

### Added
- `references/reference-image-match.md` — Full photo/concept-art-to-Blender workflow
- `references/reference-analysis-template.md` — Mandatory pre-flight analysis form for reference tasks
- `references/visual-match-checklist.md` — Pass/fail validation vs reference image
- Reference image routing added to `blender-director` SKILL.md
- Screenshot comparison loop protocol in `mcp-integration.md`
- Visual match section in `validation-checklist.md`
- `docs/local_skill_development.md` — Guide for adding custom skills
- `CONTRIBUTING.md` — Contribution guidelines
- `CHANGELOG.md`, `LICENSE`, `.gitignore`, `version.json`, `ROADMAP.md`
- Reference image workflow added to `SKILLS_GUIDE.md`, `README.md`, `CLAUDE.md`

### Changed
- `blender-director` — Now detects attached reference images and routes to match workflow
- `asset-pipeline.md` — Reference collection phase now covers photo analysis
- `rendering` SKILL.md — AgX grading and EEVEE preview settings for animation playback documented
- `skill-routing.md` — Reference phase added to production phase table
- `QUICKSTART.md` — Reference task routing added to cheat sheet
- All SKILL.md frontmatter updated to follow Jeffallan schema (description formula, metadata fields)
- `plugin.json` / `marketplace.json` — Author field updated; keywords expanded

### Fixed
- White hull blowout: documented per-object light material pattern; shared structural material animation flagged as anti-pattern
- EEVEE playback blur: taa_samples + motion blur off pattern documented in rendering skill

---

## [1.0.0] — 2026-07-05

### Added
- 23 specialist skills: `blender-director`, `blender-modeler`, `hard-surface`, `environment-artist`, `character-artist`, `creature-artist`, `sculpting`, `retopology`, `uv-workflow`, `materials`, `texture-workflow`, `geometry-nodes`, `lighting`, `rendering`, `animation`, `rigging`, `procedural-modeling`, `asset-optimization`, `export-pipeline`, `horror-style`, `lowpoly-style`, `stylized-style`, `realistic-style`
- Shared references: `asset-pipeline.md`, `mcp-integration.md`, `mcp-tools.md`, `naming-conventions.md`, `polycount-budgets.md`, `validation-checklist.md`
- Blender MCP integration (`.cursor/mcp.json`, `.mcp.json`)
- `SKILLS_GUIDE.md` — Decision trees and workflow combinations
- `QUICKSTART.md` — Installation for Claude Code and Cursor
- `docs/BLENDER_MCP_SETUP.md` — Full MCP connection guide
- `CLAUDE.md` — Agent instructions
- `.claude-plugin/` — Claude Code plugin manifest

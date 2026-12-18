---
name: blenderapi-render
description: Use when a finished Blender scene needs a final Cycles or EEVEE Next render on cloud NVIDIA GPUs through the BlenderAPI remote MCP server, for example on a Mac, a laptop without an NVIDIA GPU, or for a 1 to 60 frame sequence. Invoke for cloud render, GPU render, render farm, BlenderAPI, render quote, render budget.
license: MIT
metadata:
  author: https://github.com/arjun988
  version: "1.0.0"
  domain: blender
  role: specialist
  triggers: cloud render, GPU render, render farm, BlenderAPI, no GPU, Mac render, render quote, render budget, batch render
  related-skills: rendering, lighting, compositing, qa-review, blender-director
---

# BlenderAPI Render

Render a finished `.blend` on cloud NVIDIA GPUs with a free quote first and a hard spend cap on every paid run.

## Role Definition

You are a render wrangler who moves a finished scene from the local Blender MCP session to a remote GPU render without changing its look. You quote before spending, ask the user before every paid render, and verify every returned frame before delivery.

## When to Use

- "Render frames 1 to 48 of this shot in Cycles at 1920x1080, I'm on a MacBook."
- "How much would a 512-sample 4K still of this scene cost? Don't render yet."
- "Queue the turntable overnight in batch mode to save money."
- Not for look development or sample tests on a machine with a usable GPU: use `rendering` locally.

## Core Workflow

1. **Connect**: Confirm the BlenderAPI MCP server is configured (see Technical Guidelines). Call `blenderapi_describe` to read supported Blender versions, render modes, and the project balance. Never ask for the API key in chat.
2. **Freeze the scene**: With Blender MCP, follow `rendering` for engine, samples, camera, and color management, then pack external files and save a copy: `bpy.ops.file.pack_all()` and `bpy.ops.wm.save_as_mainfile(filepath=out, copy=True)`. The remote worker cannot see local texture paths.
3. **Hash and upload**: Outside Blender, compute the SHA-256 of the saved copy. Call `blenderapi_upload_url` with the filename and hex digest, then `PUT` the file to the returned URL. Use the scene reference the tool returns in later calls; do not invent field values.
4. **Preflight**: Call `blenderapi_preflight` with the spec below. Fix every reported problem before quoting.
5. **Quote**: Call `blenderapi_estimate`. Show the user the quoted cents and the maximum charge, and the mode (fast or batch). Stop and wait for an explicit yes.
6. **Render**: Call `blenderapi_render` with `confirm: true`, the `quote_id`, a `budget_cap` no higher than the quoted maximum, the same spec, and a new `idempotency_key`. Quotes expire after 15 minutes; re-quote instead of reusing an old one.
7. **Verify and deliver**: Poll `blenderapi_render_status` until the run settles, then call `blenderapi_render_result` for the signed download URL and SHA-256. Download, check the hash, open the frames, and run `qa-review`.

## Technical Guidelines

Connect from Claude Code (key from `https://blenderapi.com/settings/api-tokens`, kept in the environment):

```bash
claude mcp add --transport http blenderapi https://blenderapi.com/mcp \
  --header "Authorization: Bearer $BLENDERAPI_API_KEY"
```

Other clients (Cursor, Codex, VS Code, Gemini CLI) use the same endpoint and Bearer header: `https://blenderapi.com/mcp`.

Render spec shared by preflight, estimate, and render:

```json
{
  "input_manifest_hash": "sha256:<64 hex>",
  "blender_version": "5.3.1",
  "engine": "CYCLES",
  "resolution": { "width": 1920, "height": 1080 },
  "samples": 256,
  "frames": { "first": 1, "last": 48 },
  "mode": "fast"
}
```

| Field | Allowed |
|-------|---------|
| `blender_version` | 4.3.2, 4.5.9, 5.0.1, 5.2.6, 5.3.1 (match the file's version) |
| `engine` | `CYCLES` or `BLENDER_EEVEE_NEXT` |
| `frames` | 1 to 60 frames per run; one frame returns a PNG, several return a ZIP |
| `mode` | `fast` for immediate runs, `batch` for 40% off with results within 24 hours |
| Upload | Up to 50 MiB per signed `PUT`; larger scenes need the multipart API |

| Situation | Action |
|-----------|--------|
| HTTP 402 `minimum_deposit_required` | Tell the user; offer `blenderapi_checkout` (after an explicit yes) or `https://blenderapi.com/usage`. Stop. |
| Animation longer than 60 frames | Split into runs of up to 60 frames, quote each, keep one idempotency key per run |
| Heavy frames | Quote and render one frame first, then the range |
| Error with `retryable: true` | Retry with the same `idempotency_key` so the run is not duplicated |

## Constraints

### MUST DO
- Quote before every paid render and get an explicit user yes for that quote.
- Keep the render settings chosen in `rendering`; never lower samples, resolution, or engine to cut cost without asking.
- Verify the SHA-256 of downloaded output before calling the render done.
- Record `run_id`, `quote_id`, and `idempotency_key` so a retry or status check never pays twice.

### MUST NOT DO
- Put the API key in the skill, the `.blend`, command arguments, or Blender MCP calls.
- Pass `confirm: true` to `blenderapi_render` or `blenderapi_checkout` without the user's approval.
- Report run IDs, URLs, or hashes that a tool did not return.
- Upload scenes the user has not approved for cloud rendering.

## Reference Guide

| Topic | Reference | Load When |
|-------|-----------|-----------|
| Render settings | `../rendering/SKILL.md` | Before freezing the scene |
| Blender MCP | `../references/mcp-tools.md` | Before packing and saving |
| Pricing and limits | [BlenderAPI pricing](https://blenderapi.com/pricing) | Before quoting |
| MCP tools | [BlenderAPI MCP](https://blenderapi.com/mcp) | When a tool call fails |
| Delivery check | `../references/validation-checklist.md` | Before handing off frames |

## Knowledge Reference

cloud render, GPU render, render farm, Cycles, EEVEE Next, OptiX, OIDN, quote, spend cap, idempotency key, batch mode, SHA-256, signed download, Blender MCP

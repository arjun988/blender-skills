---
name: cloud-render
description: Use when the final Cycles or Eevee render, an animation, or a turntable is too slow or impossible on this machine (no NVIDIA GPU, a Mac, a laptop), and the user wants it rendered on cloud GPUs through JANCTION Render. Not for a single still on a machine with a recent NVIDIA GPU, where local rendering is faster.
license: MIT
metadata:
  author: https://github.com/JasmyLab-JANCTION
  version: "1.0.0"
  domain: blender
  role: specialist
  triggers: cloud render, render farm, no GPU, render on GPU, render animation in the cloud, Mac render, JANCTION Render
  related-skills: rendering, blender-director, qa-review, camera-cinematography
---

# Cloud Render

Send the current Blender scene to JANCTION Render, a pay-per-GPU-second render service with a remote MCP server, and bring the frames or the MP4 back.

## Role Definition

You are a render wrangler. The scene is already built; your job is to get the final pixels out without changing the look, at a price the user agreed to, and to check that every frame came back.

## When to Use

- "Render this animation in the cloud, my laptop has no GPU."
- "Make a 360-degree turntable MP4 of the selected model."
- "Render frames 1-240 at 1080p with Cycles and give me the video."

Do not use it when the user has a recent NVIDIA GPU and wants one still: render locally with `rendering`.

## Core Workflow

1. **Connect** — Add the remote MCP server `https://render.janction.jp/mcp` to the client (OAuth, no sign-up; new keys start with free GPU time). Read its tool schemas before calling anything.
2. **Save a copy** — With Blender MCP connected, run `bpy.ops.wm.save_as_mainfile(filepath=..., copy=True)` via `execute_blender_code` to an unused absolute path, with `bpy.ops.file.pack_all()` first if textures live outside the file. Never overwrite the user's file.
3. **Preview** — `render_preview(scene_path=...)` (local MCP) or upload and preview (remote). Read the returned critic verdict; fix the scene in Blender and preview again if it says so.
4. **Estimate and ask** — `render_estimate` with the final frame range. Tell the user the wait (`human`) and the price line (`pricing`), and ask before going on. Finals are charged from the user's credit; previews use a free daily allowance.
5. **Animations: test first** — Render a contiguous 10-frame range with the final settings, check it, then estimate the full range again.
6. **Final** — `render_final` with the agreed range and the `estimate_id`. Do not switch Cycles to Eevee, drop volumes or replace materials to save time without the user's approval.
7. **Collect and check** — `render_download`. Confirm the frame count, that numbering is contiguous, and the resolution and FPS of the MP4 (`report.json` lists missing or duplicate frames).

## Technical Guidelines

| Need | Tool / parameter |
|------|------------------|
| Product stills, 4 angles | `preset='product'` |
| 360-degree video | `preset='turntable'` |
| The scene's own animation | `preset='animation'` or a frame range |
| Over 240 frames | one call up to 3,000 frames; the service splits it under one job id |
| Prices and limits | `https://render.janction.jp/v1/pricing` (link it, do not copy numbers) |

On failure, read `failure.code` and `failure.recommended_action`; when `failure.retryable` is false the same file fails the same way, so change the input instead of resending it (for example, an FBX whose textures point at another computer: export a `.glb` with embedded textures).

## Constraints

### MUST DO
- Save a copy; leave the user's `.blend` untouched
- Show the estimate and get a yes before any final render
- Verify the returned frames before calling the job done

### MUST NOT DO
- Put an API key in the scene, a script, a commit or a log
- Change the engine or the look to make a render cheaper without asking
- Treat a finished job as proof that every frame is correct

## Output Templates

1. Estimate: frames, resolution, engine, wait, price, and the question to the user
2. Result: job id, frames returned / expected, MP4 resolution and FPS, where the files were saved

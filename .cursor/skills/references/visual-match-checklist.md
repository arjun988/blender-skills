# Visual Match Checklist

Run after geometry, materials, lighting, and grading when a **reference image** was provided. See `mcp-tools.md` for viewport screenshots and bpy fallbacks.

**Pass threshold** — Rate the six fixed categories in the report. Count Match and Close toward a minimum of 80% of applicable categories, rounded up. For six applicable categories, five pass and four fail. Record custom features separately.

- Any auto-fail condition takes precedence. Report FAIL immediately.
- Mark a category N/A only when outside the match goal. Explain why and exclude it from the count.
- Report UNSCORED if no categories apply. If evidence is missing for any applicable category, mark that row Pending and report PARTIAL.
- Otherwise report PASS if the threshold is met and FAIL if it is missed.

## Comparison Method

1. Place the reference image beside the verified hero camera preview or a still rendered from that camera.
2. Rate each applicable category with evidence: **Match** / **Close** / **Miss**
3. For each **Miss**, add one actionable fix to the gap list.
4. Re-run after fixes (max 3 iterations).

---

## Camera & Composition

- [ ] Subject faces same general direction as reference
- [ ] Same viewing angle (3/4, side, low, high) — not reversed or top-down mismatch
- [ ] Subject occupies similar % of frame
- [ ] Horizon / vanishing consistent with reference
- [ ] Numpad 0 hero camera usable for review

## Silhouette & Proportions

- [ ] Overall length/width/height ratio reads similarly
- [ ] Major masses in correct positions (nose, mid, tail, engines)
- [ ] No missing large forms visible in reference
- [ ] No extra masses that contradict reference
- [ ] Readable at gameplay/mid distance (not only close-up)

## Depth & Surface Breakup

- [ ] Not a single flat box — panel lines, ribs, or steps visible
- [ ] Recessed vs raised areas create value contrast
- [ ] Chamfers/cylinders break 90° corners where reference shows them
- [ ] Greeble density in same ballpark (not empty or overcrowded)
- [ ] Windows, ports, vents placed on hull surfaces (not floating)

## Materials & Color

- [ ] Hull value range matches (dark enough, not blown white)
- [ ] Light/dark panel contrast present
- [ ] Metal reads as metal (roughness/specular appropriate)
- [ ] Glass/windows distinct from hull
- [ ] Emissive lights correct color (red nav, green starboard, etc.)
- [ ] Decals/logos present if in reference
- [ ] No shared-material animation blowing out hull

## Lighting

- [ ] Key light from same general direction as reference
- [ ] Shadow side not pure black unless reference is
- [ ] Rim/separation on subject edge if reference shows it
- [ ] Emissive elements visible but not overpowering
- [ ] Environment mood matches (space black vs studio vs planet glow)

## Rendering & Grading

- [ ] AgX (or project) color management active
- [ ] Exposure: hull detail visible, highlights not clipped
- [ ] Contrast level similar to reference
- [ ] Animation playback sharp (EEVEE preview settings)
- [ ] Final still acceptable at 1280×720+ hero camera

## Feature Checklist (customize per asset)

- [ ] _[Hero feature 1 from reference analysis]_
- [ ] _[Hero feature 2]_
- [ ] _[Hero feature 3]_

---

## Visual Match Report Template

```markdown
## Visual Match Report: [Asset Name]

**Reference:** [description]
**File:** [path]
**Iteration:** [1/2/3]
**Overall:** PASS / PARTIAL / FAIL / UNSCORED
**Auto-fail:** [none or reason]
**Score:** [Match + Close] / [applicable categories], minimum [round 0.8 × applicable up]
**Custom features:** [findings outside the score]

| Category | Rating | Notes |
|----------|--------|-------|
| Camera | Match / Close / Miss / N/A / Pending | |
| Silhouette | | |
| Depth | | |
| Materials | | |
| Lighting | | |
| Grading | | |

### Top Gaps (fix next)
1. 
2. 
3. 

### Screenshots
- Hero camera render captured: yes/no
- Compared to reference: yes/no
```

## Auto-Fail Conditions

Fail immediately and fix before delivery if any are true:

- A specific view is required and the camera shows the wrong side of the subject (e.g. rear instead of hero 3/4)
- Hull turns fully white during animation playback
- Reference requested full ship but camera shows only a small section
- Structural materials have emission keyframes
- Export mesh visible in viewport blocking review

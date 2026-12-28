# Technical coordination with blender-core

> Reference for: blender-director
> Load when: EL4CTEO’s `blender-core` is available in the skill catalog.

## One production brief

The Director owns creative decisions and final approval. Use local specialists for artistic and production requirements. User requirements and approved decisions override skill defaults.

**Before choosing technical specialists**, invoke the catalogued `blender-core` with the current task, exact target objects, approved constraints and expected result. Core owns technical execution and uses its own routing to select methods, existing tools and specialists. Assign one executor per operation. Core returns findings and limitations to the Director without starting another plan or delegating recursively.

## Execution

- For read-only audits, both packs inspect only. Skip scene setup (including the Director’s initial collection creation), edits and repairs.
- Use the live scene for relevant unsaved edits. Start background work from a verified, current working copy and pass each saved result to the next step. Isolate scene-replacing operations in disposable processes.
- If an operation fails, inspect the scene and any partial outputs before retrying or switching executors. If Core or a required tool is unavailable, continue locally with only the outstanding work.

## Visual approval

Successful execution alone cannot establish a pass. Core’s measurements and diagnostics support local `qa-review`, which compares screenshots against the original brief and references. If `qa-review` is absent, the Director performs that review using `../../references/validation-checklist.md` and, for reference tasks, `../../references/visual-match-checklist.md`. Credit only reviews actually performed.

Withhold approval until required checks pass. Recheck corrections against fresh screenshots and relevant technical checks. Report failed, skipped and unverified requirements.

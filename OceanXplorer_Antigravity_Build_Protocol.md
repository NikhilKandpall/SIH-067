         # Antigravity Build Protocol — OceanXplorer / INCOIS Ocean Digital Twin

## How to use this file

Run the prompts **one at a time** in Antigravity.

**Never paste all phases at once.**

After each phase:
1. Let Antigravity implement only that phase.
2. Make it run the requested verification commands.
3. Review the checkpoint output.
4. Only then send the next phase.

The build order follows the core end-to-end priority from the project specification:

**DATA → API → 3D OCEAN → DEPTH → TIME → OBSERVATIONS → PROFILE → COMPARISON → EXPLORATION**

The source specification explicitly says to prioritize a polished end-to-end MVP before advanced capabilities. It also requires a runnable demo-data mode independent of INCOIS infrastructure.

---

# MASTER RULES — APPLY TO EVERY PHASE

Paste this once at the beginning of the Antigravity conversation.

```text
You are the implementation agent for OceanXplorer, a production-quality browser-based 3D ocean visualization platform.

You must behave as a disciplined senior software engineer, not as a speculative solution generator.

SOURCE OF TRUTH
1. The OceanXplorer requirements supplied in this conversation are the primary product specification.
2. The existing repository is the source of truth for what has already been implemented.
3. Never invent external datasets, API responses, measurements, scientific values, credentials, infrastructure, or integrations.
4. Demo/simulated data must always be labeled as DEMONSTRATION DATA / SIMULATED DATA.
5. Never present simulated values as real INCOIS observations.
6. Never claim an external INCOIS service is connected unless the repository actually contains and successfully uses that service.
7. Never silently invent scientific thresholds, units, metadata, quality flags, or interpolation rules.
8. If a requirement is not yet implementable with the current repository, build the correct extension point or deterministic mock/demo implementation and clearly label it.

SCOPE CONTROL
- Implement ONLY the scope of the current phase.
- Do not jump ahead to future phases.
- Do not redesign completed working features unless the current phase requires it.
- Do not add unrelated dependencies, UI systems, backend systems, AI features, authentication, or infrastructure just because they may be useful later.
- Do not replace working code unnecessarily.
- Preserve existing behavior unless it conflicts with the current phase.

BEFORE CODING
1. Inspect the repository structure.
2. Identify the existing frontend, backend, data, scripts, configuration, and test setup.
3. Inspect package.json / pyproject / equivalent dependency files.
4. Inspect relevant existing source files.
5. Reuse existing utilities and conventions when possible.
6. State your understanding of the current repository in 5-10 concise points.
7. State exactly which files you expect to create/change.
8. State what is explicitly OUT OF SCOPE for this phase.

IMPLEMENTATION RULES
- Use TypeScript for frontend code.
- Keep React UI separate from 3D rendering logic.
- Keep scientific/data logic separate from presentation.
- Use typed interfaces and schemas.
- Prefer configuration-driven variable metadata.
- Avoid giant React components.
- Avoid hardcoded scientific logic scattered across components.
- Keep dataset adapters behind stable interfaces.
- Add error handling for API failures, missing data, invalid parameters, and unsupported browser capabilities.
- Do not expose secrets in frontend code.
- Use accessible labels and keyboard interaction where relevant.

SCIENTIFIC TRUST RULES
- Every scientific value shown in the UI must have a provenance path to either:
  a) configured demo data, or
  b) a real configured data source.
- Always show variable name and units where scientific data is displayed.
- Distinguish:
  REAL DATA
  DEMONSTRATION/SIMULATED DATA
  EDUCATIONAL SIMULATION
  VISUAL EFFECT
- Missing data, land, outside-domain data, and bad-quality observations must not be silently merged.
- Never silently interpolate.
- Never create fake observations to make a UI look populated.

VERIFICATION RULES
At the end of the phase:
1. Run the app.
2. Run the relevant tests/type checks/lint/build checks.
3. Fix errors before declaring the phase complete.
4. Report exact commands executed and whether they passed.
5. Report files changed.
6. Report what was visually verified.
7. Report known limitations.
8. Produce the CHECKPOINT REPORT using the required format below.

CHECKPOINT FORMAT
=== CHECKPOINT ===
Phase: <number and name>
Status: PASS / BLOCKED
Implemented:
- ...
Verified:
- ...
Commands run:
- ...
Evidence:
- ...
Known limitations:
- ...
Out of scope:
- ...
Next phase unlocked: YES / NO
=== END CHECKPOINT ===

HARD STOP
If a required verification fails:
- do not pretend the phase passed.
- fix the failure if it is within this phase.
- if it cannot be fixed without introducing out-of-scope work, mark BLOCKED and explain exactly why.
- do not continue to the next phase until the checkpoint is PASS.
```

---

# PHASE 0 — REPOSITORY DISCOVERY + IMPLEMENTATION BASELINE

## Prompt

```text
PHASE 0 — DISCOVER AND LOCK THE BASELINE.

Do not build product features yet.

Inspect the current repository thoroughly enough to determine:
- frontend framework
- backend framework
- package manager
- current entry points
- current routes/pages
- current 3D implementation, if any
- current data layer
- current test setup
- current build/dev commands
- current environment variables
- existing assets
- existing dependencies
- whether the repository is empty, partial, or already contains an implementation

Tasks:
1. Produce a concise repository map.
2. Identify what can be reused.
3. Identify architectural risks.
4. Propose the minimum directory structure needed for the OceanXplorer MVP.
5. Do NOT implement speculative features.
6. Do NOT install dependencies unless required and justified.
7. Create a BASELINE.md documenting:
   - how the repo currently runs
   - commands for frontend/backend
   - current known failures
   - intended MVP architecture
   - decisions made in this phase
8. If the app cannot currently run, fix ONLY the minimal setup required to obtain a clean baseline.

The target architecture should preserve separation between:
- frontend UI
- 3D engine
- scientific visualization
- data/API services
- dataset adapters
- education/gamification layers

Do not implement the advanced features yet.

Verification:
- run the existing app
- run the existing tests/type checks if present
- run a production build if possible

STOP after the baseline is documented.
Do not continue into feature implementation.
```

## Checkpoint

PASS only when:
- repository is understood
- baseline commands work, or known failures are documented
- BASELINE.md exists
- no speculative feature work was introduced

---

# PHASE 1 — PROJECT SCAFFOLD + SHARED CONTRACTS

## Prompt

```text
PHASE 1 — CREATE THE MINIMUM PRODUCTION-READY SCAFFOLD.

Implement only the architecture foundation.

Create or normalize the following conceptual structure:

frontend/
  components/
  ocean3d/
  charts/
  layers/
  education/
  gamification/
  services/
  types/

backend/
  api/
  datasets/
  models/
  services/
  processing/
  plugins/

data/
  demo/
  samples/

docs/
scripts/

Requirements:
1. Keep 3D rendering logic independent from business logic.
2. Create shared typed contracts/interfaces for:
   - Dataset
   - Variable
   - TimeStep
   - DepthLevel
   - Observation
   - Profile
   - Track
   - ScientificValue / DataPoint
   - LayerConfig
   - VisualizationState
3. Create a configuration-driven variable registry.
4. Include initial variable metadata for:
   - temperature
   - salinity
   - current_u
   - current_v
   - chlorophyll
   - oxygen
5. It is acceptable for some variables to be unavailable initially.
6. Do not fabricate values simply because metadata exists.
7. Create a central application state model for:
   - dataset
   - variable
   - depth
   - time
   - camera
   - visible layers
8. Add a health/status endpoint or equivalent backend health mechanism if a backend exists.
9. Add developer documentation explaining the architecture.

Do not build the full visualization yet.
```

## Checkpoint

PASS only when:
- project structure is coherent
- types compile
- variable metadata is centralized
- frontend/backend boundaries are clear
- no scientific data is fabricated

---

# PHASE 2 — DEMO SCIENTIFIC DATA + BACKEND DATA ENGINE

This phase is critical because the complete application must run without INCOIS infrastructure.

## Prompt

```text
PHASE 2 — BUILD A DETERMINISTIC DEMO DATA ENGINE.

Implement a self-contained demonstration-data layer.

The demo layer must provide:
- ocean temperature field
- salinity field
- current_u/current_v
- a small Argo-like observation set
- sample profile data
- sample bathymetry
- timestamps
- metadata

IMPORTANT:
These values are demonstration/simulated values.
They must never be labeled as real INCOIS data.
Use a visible DEMONSTRATION DATA state in the UI later.

Data requirements:
1. Make data deterministic so the same input produces the same output.
2. Keep the dataset small enough for local development.
3. Support at least:
   - several timestamps
   - multiple depth levels
   - a meaningful Indian Ocean / Bay of Bengal / Arabian Sea spatial region
4. Include missing-data handling.
5. Include units and metadata.
6. Use realistic ranges only as simulation values; do not imply they are measurements from a real source.
7. Do not download external datasets unless explicitly required by this phase.

Backend responsibilities:
- load demo data
- validate requests
- subset by variable
- subset by depth
- subset by time
- spatial filtering
- return only required data
- return metadata
- return errors for invalid requests

Create API endpoints following this conceptual contract:
GET /datasets
GET /datasets/{id}
GET /variables
GET /variables/{id}
GET /times
GET /depths
GET /grid
GET /slice
GET /observations
GET /observations/{id}
GET /profiles/{id}
GET /tracks/{id}
GET /metadata
GET /health

Use typed validation for query parameters.

Do not implement live INCOIS integration.
Do not claim OGC connectivity if it is not real.
Create adapter interfaces so live services can be added later.

Also add backend tests for:
- valid slice query
- invalid variable
- invalid depth
- invalid time
- observation lookup
- profile lookup
- metadata response
```

## Checkpoint

PASS only when:
- backend starts locally
- demo dataset loads locally
- API responses are deterministic
- tests pass
- no external service is required
- responses contain metadata/provenance
- demo data is clearly simulated

---

# PHASE 3 — FRONTEND SHELL + SCIENTIFIC CONTROL ROOM UI

## Prompt

```text
PHASE 3 — BUILD THE FRONTEND SHELL.

Implement a polished dark scientific interface around a central visualization area.

Layout:
CENTER:
- large 3D viewer area

LEFT PANEL:
- variable selector
- depth controls
- time controls
- layer manager

RIGHT PANEL:
- selected location
- latitude
- longitude
- depth
- selected variable value
- units
- data source
- dataset name
- timestamp
- data status / quality status

BOTTOM / OVERLAY:
- scientific legend/colorbar
- timeline
- loading/status messages where appropriate

Requirements:
1. Make the UI responsive.
2. Desktop is primary.
3. Tablet/mobile should collapse controls sensibly.
4. Use reusable components.
5. Do not make the panels dependent on a specific 3D library API.
6. Create a central VisualizationState.
7. Include a visible DATA STATUS indicator:
   DEMONSTRATION DATA
8. Include clear loading, empty, and error states.
9. Use accessible labels.
10. Do not yet implement advanced 3D effects.

The UI must be functional even while the central viewer is temporarily a placeholder.
```

## Checkpoint

PASS only when:
- UI is usable without visual glitches
- controls are wired to application state
- loading/error/empty states exist
- demo-data status is visible
- no advanced feature work was sneaked in

---

# PHASE 4 — CORE 3D OCEAN VIEWER

## Prompt

```text
PHASE 4 — IMPLEMENT THE CORE 3D OCEAN VIEWER.

Build the first real 3D visualization.

Requirements:
- interactive globe/ocean scene
- rotate
- pan
- zoom
- orbit/tilt where supported
- reset camera
- focus on Indian Ocean / India region
- ocean surface
- basic atmosphere
- coastline/context
- camera state separated from data state

Architectural rule:
The 3D viewer must be reusable and should not know about unrelated UI details.

Create a reusable viewer interface conceptually equivalent to:

<OceanViewer
  dataset="demo-ocean"
  variable="temperature"
  depth={0}
  time="..."
  showCurrents={false}
  showArgo={false}
/>

Also expose methods conceptually equivalent to:
setVariable(...)
setDepth(...)
setTime(...)
showLayer(...)
flyTo(...)
setColorScale(...)

Choose Three.js or CesiumJS based on the current repository and implementation constraints.
Do not add both unless there is a clear architectural reason.

Do not implement volumetric rendering, isosurfaces, marine life, AI, gamification, or live data.
```

## Checkpoint

PASS only when:
- globe is interactive
- camera controls work
- India/Indian Ocean can be reached
- reset/focus work
- viewer is isolated as a reusable component/module
- build and runtime are clean

---

# PHASE 5 — TEMPERATURE FIELD + DEPTH + TIME

## Prompt

```text
PHASE 5 — IMPLEMENT THE FIRST COMPLETE SCIENTIFIC FLOW.

Implement:
DATA → API → 3D FIELD → DEPTH → TIME

Start with TEMPERATURE only.

Requirements:
1. Fetch temperature data from the backend.
2. Render a surface/depth slice.
3. Add a depth slider.
4. Support exact depth selection where demo data permits.
5. Include depth presets such as:
   0m, 10m, 50m, 100m, 200m, 500m, 1000m, 2000m
   Only enable presets for which data actually exists.
6. Add time controls:
   previous
   play
   pause
   next
   timeline
   playback speed
7. Update data as depth/time changes.
8. Show:
   variable
   unit
   depth
   timestamp
   dataset/source
9. Add a scientific colorbar.
10. Allow:
   min
   max
   reverse
   palette selection
   linear/log only when valid for the variable
11. Clearly indicate missing/outside-domain data.
12. Do not silently interpolate.

Do not add salinity/currents/observations yet beyond the plumbing needed for this feature.
```

## Checkpoint

PASS only when:
- selecting temperature updates the actual field
- depth changes the field
- time changes the field
- play/pause works
- legend matches the displayed variable
- metadata is visible
- no fake values are produced by the frontend

---

# PHASE 6 — CURRENT VECTOR FIELD + ANIMATION

## Prompt

```text
PHASE 6 — ADD OCEAN CURRENTS.

Use the existing current_u/current_v demo data.

Implement:
- current vectors or particle visualization
- play/pause with time
- particle animation driven by the supplied velocity field
- adjustable:
  particle density
  speed
  trail length
  opacity
- ability to turn currents on/off

Rules:
1. The particles must be derived from the demo velocity field.
2. Do not invent trajectories unrelated to the data.
3. Do not create millions of individual DOM objects.
4. Use a GPU-friendly/WebGL-friendly approach.
5. Keep current rendering isolated from the UI layer.
6. Render gracefully when current data is unavailable.
7. Show CURRENT = DEMONSTRATION DATA in the data status.

Do not add marine life yet.
```

## Checkpoint

PASS only when:
- currents are toggleable
- particles move according to the available demo field
- controls work
- performance remains acceptable
- no fake data source is implied

---

# PHASE 7 — ARGO OBSERVATIONS + INSTRUMENT INTERACTION

## Prompt

```text
PHASE 7 — IMPLEMENT OBSERVATIONAL DATA INTERACTION.

Start with Argo-like demonstration observations only.

Render:
- float markers
- current location
- historical trajectory
- profile locations where available

On click, open a detail panel containing:
LOCATION
- latitude
- longitude
- depth
- timestamp

INSTRUMENT
- type
- ID
- mission/status
- source

MEASUREMENTS
- temperature
- salinity
- oxygen
- chlorophyll
Only display measurements that actually exist in the demo record.

CHARTS
- depth vs temperature
- depth vs salinity
- depth vs oxygen
- time vs temperature
- time vs salinity
Only show a chart when data exists.

Rules:
1. Clearly label all records as demonstration observations.
2. Never call them real INCOIS/Argo measurements.
3. Clicking a float must retrieve its data through the data layer, not from hardcoded UI values.
4. Add loading/error/empty states.
5. Hovering a chart should reveal the actual point values and units.
```

## Checkpoint

PASS only when:
- markers appear
- selecting a marker opens real demo-record data
- track and profiles work
- charts work from data
- missing measurements are handled honestly

---

# PHASE 8 — MODEL VS OBSERVATION COMPARISON

## Prompt

```text
PHASE 8 — ADD MODEL/OBSERVATION COMPARISON.

Implement a data-derived comparison workflow.

For a selected observation/profile:
1. Retrieve observation data.
2. Retrieve corresponding model/demo field data.
3. Align them only when the data supports the comparison.
4. Calculate difference.
5. Show:
   model
   observation
   difference
6. Add a profile comparison chart.
7. Add a time-series comparison if enough data exists.

Potential statistics:
- bias
- RMSE
- mean absolute error

IMPORTANT:
Only calculate statistics when enough valid paired data exists.
Do not display a metric just because the UI has a card for it.
If there is insufficient data, say so.

Show a clear provenance chain:
dataset → variable → timestamp → depth → observation/model source.

Do not imply that demo comparison results have scientific validation.
```

## Checkpoint

PASS only when:
- comparison is calculated from actual demo records
- invalid/missing pairs are excluded transparently
- charts are correct
- statistics are shown only when valid
- provenance is visible

---

# PHASE 9 — BATHYMETRY + UNDERWATER DEPTH EXPERIENCE

## Prompt

```text
PHASE 9 — ADD BATHYMETRY AND UNDERWATER EXPLORATION.

Implement:
- sample bathymetry layer
- ocean-floor relief
- underwater camera mode
- depth ruler
- visual depth transitions

Depth experience:
Surface
50m
100m
500m
1000m
2000m
Abyssal/deep region if supported by demo geometry

Optional educational depth zones:
- sunlight
- twilight
- midnight
- abyssal
- hadal

Rules:
1. Depth exaggeration may be visual only.
2. Add a visible "visual depth exaggeration" indicator if exaggeration is enabled.
3. Do not let fog/lighting obscure scientific labels and values.
4. The bathymetry is demonstration data unless backed by a real configured dataset.
5. Keep scientific layers readable while underwater.
6. Do not add marine life yet.
```

## Checkpoint

PASS only when:
- bathymetry is visibly different from a flat ocean
- underwater camera works
- depth ruler updates
- exaggeration is clearly labeled
- scientific values remain readable

---

# PHASE 10 — LAYER MANAGER + SCIENTIFIC TRUST UI

## Prompt

```text
PHASE 10 — BUILD THE SCIENTIFIC LAYER MANAGER.

Implement a professional layer manager.

Initial layers:
- Temperature
- Currents
- Salinity
- Chlorophyll
- Argo
- Bathymetry
- Coastline
- EEZ/context layer only if there is an actual configured dataset

Every layer needs:
- visibility
- opacity where appropriate
- configuration entry point
- legend where applicable
- metadata access

Implement a scientific data/provenance drawer or panel that can answer:
"Where did this value come from?"

Show:
- source
- dataset
- version where available
- date
- units
- resolution
- spatial coverage
- temporal coverage
- depth coverage
- processing status
- quality flags
- last updated

Important:
Do not populate metadata fields with invented values.
Use "Not available in demo dataset" when necessary.

Also implement explicit distinction between:
REAL DATA
DEMONSTRATION DATA
EDUCATIONAL SIMULATION
VISUAL EFFECT
```

## Checkpoint

PASS only when:
- layers can be toggled independently
- opacity works where relevant
- provenance panel is accurate
- missing metadata is explicitly marked unavailable
- no invented source claims exist

---

# PHASE 11 — SEARCH, SHARE, EXPORT, ACCESSIBILITY

## Prompt

```text
PHASE 11 — COMPLETE THE PRACTICAL USER WORKFLOW.

Implement only these features:

SEARCH
- place/region from a configured list
- coordinates
- observation/float ID
- dataset
- variable

Do not invent a global geocoder.
Use a deterministic local search index for demo mode if no real geocoder exists.

SEARCH RESULT ACTION:
- fly camera to location/observation when valid

SHARE:
Encode visualization state into a URL/query state containing supported fields such as:
lat
lon
depth
variable
time
dataset
visible layers

LOAD:
Opening a shared URL should restore the same supported state.

EXPORT:
- chart PNG
- CSV for selected/tabulated data where appropriate
- visualization screenshot

ACCESSIBILITY:
- keyboard navigation outside canvas
- readable text
- high-contrast option
- colorblind-friendly palettes
- non-color indicators
- accessible labels
- useful 2D fallback shell if feasible within current architecture

Do not add authentication or cloud storage.
```

## Checkpoint

PASS only when:
- search works for configured demo entities
- share URLs restore state
- exports contain correct current data
- accessibility controls work
- no fake external search service is implied

---

# PHASE 12 — EMBEDDABLE OCEAN VIEWER

## Prompt

```text
PHASE 12 — TURN THE 3D VIEWER INTO A REUSABLE COMPONENT.

Create a clean embedding interface so the viewer can be reused by another React application.

Target API shape:

<OceanViewer
  dataset="demo-ocean"
  variable="temperature"
  depth={100}
  time="..."
  showCurrents={true}
  showArgo={true}
/>

Programmatic controls should conceptually support:
viewer.setVariable(...)
viewer.setDepth(...)
viewer.setTime(...)
viewer.showLayer(...)
viewer.flyTo(...)
viewer.addDataset(...)
viewer.setColorScale(...)

Requirements:
1. Viewer rendering must not depend on the host application's page layout.
2. Host applications should be able to pass initial state.
3. Expose callbacks for:
   selection
   state change
   data error
4. Document the public API.
5. Add one small example host page/component showing embedding.
6. Do not duplicate the 3D engine.
7. Do not copy/paste viewer logic into the example.
```

## Checkpoint

PASS only when:
- the same viewer can render standalone and embedded
- the example host works
- public props/API are typed
- no duplicate rendering implementation exists

---

# PHASE 13 — PERFORMANCE, FALLBACKS, ERROR HANDLING

## Prompt

```text
PHASE 13 — HARDEN THE MVP.

Focus only on reliability/performance.

Implement:
- progressive loading
- lazy loading where appropriate
- request cancellation for stale data requests
- caching of repeated data requests
- Web Worker usage only where it provides a measurable benefit
- GPU-friendly particle rendering
- reduced particle density on lower-power devices
- graceful disabling of expensive effects
- error boundaries
- API timeout handling
- invalid-query handling
- 3D capability detection where relevant
- 2D fallback for advanced-3D failure

The app must never leave the user with a blank screen after an expected failure.

Loading state must explain:
- what dataset is loading
- what variable
- what depth
- what time

Performance goals:
- smooth interaction on a modern desktop
- graceful degradation on lower-end hardware
- mobile/tablet fallback
- expensive layers can be disabled

Do not optimize blindly.
Use measurements where possible.
Do not add infrastructure such as Kubernetes or cloud services in this phase.
```

## Checkpoint

PASS only when:
- intentional failures show useful UI
- expensive layers can be disabled
- stale requests do not overwrite newer state
- build/test checks pass
- a basic performance test has been recorded

---

# PHASE 14 — MVP JURY DEMO FLOW

## Prompt

```text
PHASE 14 — POLISH THE 3-MINUTE DEMO.

Do not add new major architecture.

Create a controlled startup/demo experience that demonstrates the core value quickly:

1. Start over the Indian Ocean.
2. Show temperature.
3. Show the scientific legend and demo-data status.
4. Move to 100m.
5. Play the timeline.
6. Enable currents.
7. Show animated particles.
8. Enable Argo.
9. Click a float.
10. Show its profile.
11. Compare model/demo field with observation/demo profile.
12. Enter underwater mode.
13. Show bathymetry/depth.
14. Optionally enable a clearly labeled educational marine-life layer only if it already exists.
15. Launch one Ocean Explorer mission only if the gamification module already exists.

Important:
The demo must never pretend simulated data is real operational data.

Add a small "Data & Scientific Integrity" information area explaining:
- demo mode
- actual source status
- variable units
- limitations

Make the experience visually impressive without reducing scientific readability.

Do not add AI, live feeds, multiplayer, VR, or other phase-2+ features.
```

## Checkpoint

PASS only when:
- a new user can reach the main flow without explanation
- demo works from a clean startup
- the full core path is demonstrable in a few minutes
- demo-data labeling is impossible to miss
- no feature depends on unavailable external infrastructure

---

# PHASE 15 — FULL MVP ACCEPTANCE TEST

## Prompt

```text
PHASE 15 — DO NOT BUILD. AUDIT THE MVP.

Perform a final acceptance audit against these capabilities:

1. Browser opens the application.
2. Globe can rotate/zoom.
3. Indian Ocean / Indian region can be reached.
4. Temperature can be selected.
5. Depth can be selected.
6. Temperature changes with depth.
7. Time changes the field.
8. Time animation works.
9. Currents can be enabled.
10. Current particles animate.
11. Argo markers can be enabled.
12. An Argo marker can be clicked.
13. Location and metadata appear.
14. Depth-temperature chart works.
15. Depth-salinity chart works where data exists.
16. Model/demo vs observation/demo comparison works.
17. Bathymetry works.
18. Underwater view works.
19. Layers can be toggled.
20. Scientific color scale can be changed.
21. Units are visible.
22. Dataset metadata is visible.
23. Demo dataset works without external infrastructure.
24. Performance is acceptable.
25. OceanViewer can be embedded.
26. Real/demo/simulation/effect states are clearly distinguished.

For each item report:
PASS / FAIL / PARTIAL

For every FAIL:
- identify exact file/function
- explain root cause
- do not silently fix unrelated systems

Then run:
- frontend type check
- frontend lint
- frontend build
- backend tests
- backend startup
- API smoke tests
- any relevant integration tests

Also inspect for:
- hardcoded scientific values
- fake claims about INCOIS
- invented external endpoints
- secrets
- unused dependencies
- giant components
- duplicated 3D logic
- missing error handling
- console errors

Do not add new features during this audit.
```

## Checkpoint

PASS only when:
- all critical MVP items pass
- no critical console/runtime errors remain
- no fake source claims exist
- build/tests are clean
- limitations are documented

---

# PHASE 16 — DOCUMENTATION + HANDOFF

## Prompt

```text
PHASE 16 — PREPARE THE PROJECT FOR HANDOFF.

Create/update:

README.md
docs/architecture.md
docs/data-model.md
docs/api.md
docs/dataset-adapters.md
docs/3d-engine.md
docs/scientific-integrity.md
docs/development.md
docs/deployment.md
docs/demo.md

README must cover:
- purpose
- architecture
- local setup
- frontend run
- backend run
- demo data
- API
- testing
- adding variables
- adding datasets
- adding observation sources
- embedding OceanViewer
- limitations
- deployment notes

Scientific documentation must explicitly explain:
- demo vs real data
- units
- provenance
- missing data
- quality flags
- interpolation policy
- visualization exaggeration
- assumptions and limitations

Do not claim completed capabilities that are not actually implemented.
```

## Final Checkpoint

```text
=== FINAL HANDOFF CHECKPOINT ===
Project status:
MVP READY / NOT READY

Runtime:
- frontend:
- backend:

Critical user flow:
DATA → API → 3D OCEAN → DEPTH → TIME → OBSERVATIONS → PROFILE → COMPARISON → EXPLORATION

Verification:
- typecheck:
- lint:
- build:
- backend tests:
- API smoke tests:
- manual demo:

Scientific integrity:
- demo data labeled:
- provenance visible:
- missing data handled:
- no invented external source claims:

Embeddability:
- OceanViewer standalone:
- OceanViewer embedded:

Known limitations:
- ...

Recommended next phase:
- ...

=== END FINAL HANDOFF CHECKPOINT ===
```

---

# POST-MVP EXPANSION ORDER

Only start these after the MVP checkpoint passes.

## Expansion A — More scientific variables
- salinity
- chlorophyll
- oxygen
- density
- sea-surface height
- mixed-layer depth

Use the same variable registry. Do not create one-off rendering code for each variable.

## Expansion B — More observations
Add adapters behind the existing Observation/DataSource interfaces:
- gliders
- CTDs
- moorings
- ADCP
- HF radar
- BGC sensors
- buoys
- ships
- AUVs

Do not change the viewer to understand each source's private format.

## Expansion C — Advanced 3D science
- volume rendering
- isosurfaces
- vertical transects
- advanced streamlines
- scientific cross-sections

Only enable features when the data resolution and browser performance justify them.

## Expansion D — Education + gamification
- Learn Ocean Science
- guided lessons
- missions
- discoveries
- badges
- progress
- story mode

Keep educational simulations clearly labeled and separate from real observations.

## Expansion E — Operational/disaster mode
Only integrate actual configured datasets:
- cyclone/ocean interaction
- waves
- currents
- SST anomalies
- coastal conditions
- tsunami context
- search-and-rescue conditions

Never fabricate alerts or thresholds.

## Expansion F — AI
Only after the data/state API is stable.

Target:
natural language → validated visualization state

Example:
"Show unusually warm water in the Bay of Bengal during the last 7 days."

AI must generate a structured request that is validated against available:
- datasets
- variables
- times
- depths
- regions

AI must not invent values.

---

# ANTI-HALLUCINATION GUARDRAILS FOR ANTIGRAVITY

Add this block to any phase where the agent starts becoming speculative:

```text
STOP SPECULATION.

For this phase you are NOT allowed to:
- invent an API endpoint
- invent a dataset
- invent a real-world measurement
- invent an INCOIS integration
- invent credentials
- invent package APIs without checking installed versions/source
- claim a feature works without running it
- claim tests pass without executing them
- silently replace unavailable data with plausible numbers
- silently interpolate scientific data
- create unrelated features
- rewrite completed architecture just because a different approach looks nicer

When information is unavailable:
1. inspect the repository
2. inspect installed package/source/documentation available locally
3. create a typed extension point or deterministic demo implementation
4. label the limitation explicitly
5. stop rather than guessing

Use evidence from the repository and executed verification commands.
```

---

# "DO NOT ANSWER — ACT" MODE

If Antigravity starts writing long explanations instead of implementing:

```text
ACTION MODE.

Do not give me a design essay.

For the current phase:
1. inspect
2. implement
3. test
4. run
5. fix
6. report checkpoint

Your response before implementation must be at most:
- understanding
- files to change
- commands you will run

Then perform the work.

At the end, provide only the required CHECKPOINT REPORT.
```

---

# "SAFE RECOVERY" MODE

Use this when Antigravity breaks a working feature:

```text
SAFE RECOVERY.

A previously passing feature has regressed.

Do not redesign the system.

1. Reproduce the failure.
2. Identify the smallest regression-causing change.
3. Restore the last known-good behavior.
4. Add or repair a regression test.
5. Re-run the relevant checks.
6. Do not continue to the next feature.

Report:
- regression cause
- files changed
- verification
- checkpoint status
```

---

# GOLDEN RULE FOR THE WHOLE BUILD

Never optimize for "most features implemented."

Optimize for:

**one trustworthy, runnable, end-to-end scientific experience at a time.**

The MVP is complete only when the browser can demonstrably execute:

**DATA → API → 3D OCEAN → DEPTH → TIME → OBSERVATIONS → PROFILE → COMPARISON → EXPLORATION**

with demo-data provenance clearly visible and without pretending simulated values are real.

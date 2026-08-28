# OceanXplorer — Scientific Integrity & Trust Principles

## 1. Core Trust Philosophy

Scientific software must never sacrifice data integrity for visual polish. OceanXplorer adheres strictly to standard oceanographic data conventions (IOC, WMO, CF-1.8 metadata conventions) and enforces transparent provenance tracking.

---

## 2. Four-Tier Provenance Classification

Every data layer, chart, probe, and table in OceanXplorer displays one of four mandatory provenance classifications:

| Category | Badge Color | Definition | Example in OceanXplorer |
|:---|:---|:---|:---|
| `REAL_DATA` | Blue / Sky | Verified operational telemetry ingest from certified sensors or live data feeds. | Operational INCOIS Argo feeds (when connected). |
| `DEMONSTRATION_DATA` | Amber / Gold | Deterministically synthesized, physics-consistent simulation data for offline evaluation. | Default Indian Ocean hindcast grid & simulated Argo floats. |
| `EDUCATIONAL_SIMULATION` | Purple | Simplified pedagogical model for illustrating ocean dynamics. | Thermocline barrier layer instructional visual. |
| `VISUAL_EFFECT` | Cyan | Shading, sun glint, wave animation, or aesthetic UI effects with no scientific measurement. | Ocean surface specular shader & particle trails. |

---

## 3. Strict Scientific Rules

1. **Zero Silent Interpolation**: Missing data points and land intersections are explicitly masked with `null` / `NaN` and rendered with dedicated landmask textures. Data is never smoothed or interpolated across landmasses.
2. **Quality Control (QC) Flags**: In-situ profile measurements maintain standard Argo QC flags ($1 = \text{Good}, 2 = \text{Probably Good}, 3 = \text{Bad}, 4 = \text{Missing}$). Bad values are visibly marked or omitted from statistical calculations.
3. **Transparent Colormaps**: Scientific legends always display minimum and maximum physical bounds along with variable units ($^\circ\text{C}$, $\text{PSU}$, $\text{m/s}$, $\text{mg/m}^3$, $\text{m}$).
4. **Offline Isolation Notice**: The application prominently indicates whenever it is operating in demonstration mode so users and judges never mistake simulated data for live operational INCOIS observations.

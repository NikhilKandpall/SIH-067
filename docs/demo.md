# OceanXplorer — 3-Minute Jury Demo Script

## 1. Overview

This document provides the exact narration and execution script for presenting OceanXplorer to evaluation juries, reviewers, and scientific stakeholders. The sequence takes exactly **3 minutes** and touches all 15 MVP capabilities.

Alternatively, click the **"Jury Demo (3-min)"** button in the top navigation bar to launch the built-in automated narration overlay.

---

## 2. Step-by-Step Walkthrough

### [0:00 - 0:25] Introduction & Basin Overview
- **Action**: Open `http://localhost:5173`. Camera starts positioned over the Arabian Sea and Bay of Bengal.
- **Narration**: *"Welcome to OceanXplorer — the 3D Ocean Digital Twin designed for INCOIS operations across the Indian Ocean basin. We are viewing high-resolution sea surface temperatures rendered in real-time WebGL directly in the browser with zero desktop installation."*
- **Key Visual**: 3D globe rotating smoothly, sharp coastlines, and thermal gradient.

---

### [0:25 - 0:50] Depth Slicing & Subsurface Thermocline
- **Action**: Move the Depth slider from `0m` to `100m`.
- **Narration**: *"Using the discrete hydrographic depth slider, we slice into the ocean volume. Notice the dramatic cooling from 28°C at the surface to 20°C at 100m, capturing the sharp thermocline boundary in the equatorial Indian Ocean."*
- **Key Visual**: Color shifts from warm reds/oranges to cooler greens and blues; depth indicator updates.

---

### [0:50 - 1:15] Temporal Dynamics & Current Vectors
- **Action**: Click the Timeline Play button, then toggle the **Currents** layer in the Layer Manager.
- **Narration**: *"OceanXplorer supports 4D temporal evolution. As we play through daily hindcast timesteps, we enable GPU current particles to visualize the strong seasonal Somali current and the anti-cyclonic Arabian Sea gyre."*
- **Key Visual**: Particle streamlines flowing along velocity vector fields across time steps.

---

### [1:15 - 1:45] In-Situ Argo Observing Assets & Profile Analysis
- **Action**: Toggle **Argo Floats** ON. Click float `WMO-6902765`.
- **Narration**: *"Here we see our simulated in-situ observing array of 22 Argo profiling floats. Clicking a float instantly loads its complete hydrographic profile from 0 to 2000 meters depth in the Telemetry Inspector."*
- **Key Visual**: Float billboard glows; right panel populates with metadata, position coordinates, and vertical T/S chart.

---

### [1:45 - 2:15] Model vs Observation Validation & Bathymetry
- **Action**: Click **"Run Model vs Float Comparison"**, then toggle **Bathymetry** and enter Underwater view.
- **Narration**: *"Our scientific comparison engine statistically collocates model fields with observational float data, computing Bias, RMSE, and MAE. Diving underwater reveals the ETOPO1 bathymetry of the Carlsberg Ridge and Sunda Trench."*
- **Key Visual**: Comparison modal with difference bars; underwater camera perspective showing seafloor relief.

---

### [2:15 - 2:45] Coordinate Probing, Export & Reusable Embedding
- **Action**: Click any ocean coordinate, click **Export** (CSV/PNG), and click **Embed Sandbox**.
- **Narration**: *"Users can probe any coordinate for precise values, export CSV tables for scientific analysis, share exact view states via deep-link URLs, or embed the lightweight `<OceanViewer />` component into any third-party web application."*
- **Key Visual**: Probed readout HUD; export preview dialog; embed sandbox page.

---

### [2:45 - 3:00] Conclusion & Scientific Trust
- **Action**: Open the **Scientific Trust & Provenance** drawer.
- **Narration**: *"All demonstration data is physics-informed, deterministically computed, and clearly labeled. OceanXplorer provides an auditable, extensible foundation ready for direct integration with live INCOIS operational data streams."*
- **Key Visual**: Provenance drawer displaying metadata schema, CRS, and zero-silent-interpolation policy.

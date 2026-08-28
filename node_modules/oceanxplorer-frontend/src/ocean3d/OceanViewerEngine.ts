/**
 * OceanViewerEngine — Pure Three.js 3D Ocean Scene Controller
 * 
 * Fully decoupled from React lifecycle. Manages its own WebGL context,
 * render loop, camera controls, scene graph, and disposal.
 * 
 * Architecture: This module owns:
 *  - WebGL renderer + scene + camera + lights
 *  - Orbit controls (rotate, pan, zoom, tilt)
 *  - Ocean surface mesh (sphere segment for Indian Ocean basin)
 *  - Atmosphere glow shell
 *  - Coastline / land mass outlines
 *  - Camera presets (flyTo Indian Ocean, Arabian Sea, Bay of Bengal)
 * 
 * This module does NOT own:
 *  - React state, UI panels, data fetching, or scientific business logic
 */

import * as THREE from 'three';
import { ScientificSlice, Observation, Track } from '../types/contracts';

// ─── Scientific Colormaps ───────────────────────────────────────────────────
export function getColormapRGB(
  val: number,
  minVal: number,
  maxVal: number,
  palette: string = 'Thermal',
  reverse: boolean = false
): [number, number, number] {
  let t = Math.max(0, Math.min(1, (val - minVal) / (maxVal - minVal || 1)));
  if (reverse) t = 1 - t;

  if (palette === 'Viridis') {
    // Purple -> Teal -> Green -> Yellow
    const r = Math.sin(t * Math.PI * 0.8 - 0.5) * 0.5 + 0.4;
    const g = t * 0.9 + 0.1;
    const b = Math.cos(t * Math.PI * 0.7) * 0.6 + 0.3;
    return [Math.max(0, Math.min(1, r)), Math.max(0, Math.min(1, g)), Math.max(0, Math.min(1, b))];
  } else if (palette === 'Coolwarm') {
    // Soft Blue -> Off-White -> Soft Red
    const r = t < 0.5 ? t * 1.6 : 0.8 + (t - 0.5) * 0.4;
    const g = t < 0.5 ? t * 1.6 : 0.8 - (t - 0.5) * 1.4;
    const b = t < 0.5 ? 0.9 - t * 0.2 : (1 - t) * 1.4;
    return [Math.max(0, Math.min(1, r)), Math.max(0, Math.min(1, g)), Math.max(0, Math.min(1, b))];
  } else if (palette === 'Spectral') {
    // Blue -> Cyan -> Yellow -> Orange -> Red
    const r = t < 0.33 ? 0 : t < 0.66 ? (t - 0.33) * 3 : 1;
    const g = t < 0.33 ? t * 3 : t < 0.66 ? 1 : (1 - t) * 3;
    const b = t < 0.33 ? 1 : t < 0.66 ? (0.66 - t) * 3 : 0;
    return [Math.max(0, Math.min(1, r)), Math.max(0, Math.min(1, g)), Math.max(0, Math.min(1, b))];
  } else {
    // Thermal (default): Deep Navy -> Cobalt -> Teal -> Gold -> Orange-Red
    const r = t < 0.35 ? t * 0.5 : t < 0.7 ? (t - 0.35) * 2.2 : 0.8 + (t - 0.7) * 0.67;
    const g = t < 0.2 ? t * 2.0 : t < 0.6 ? 0.4 + (t - 0.2) * 1.25 : (1 - t) * 2.2;
    const b = t < 0.3 ? 0.4 + t * 2.0 : t < 0.6 ? 1.0 - (t - 0.3) * 2.5 : 0.1;
    return [Math.max(0, Math.min(1, r)), Math.max(0, Math.min(1, g)), Math.max(0, Math.min(1, b))];
  }
}

// ─── Constants ────────────────────────────────────────────────────────────────
const ATMOSPHERE_COLOR = 0x38bdf8;
const GRID_COLOR = 0x1e3a5f;

// ─── Camera Presets ───────────────────────────────────────────────────────────
export interface CameraPreset {
  name: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<string, CameraPreset> = {
  INDIAN_OCEAN_OVERVIEW: {
    name: 'Indian Ocean Overview',
    position: [0, 25, 45],
    target: [0, 0, 0],
  },
  ARABIAN_SEA: {
    name: 'Arabian Sea',
    position: [-12, 18, 35],
    target: [-8, 0, 5],
  },
  BAY_OF_BENGAL: {
    name: 'Bay of Bengal',
    position: [12, 18, 35],
    target: [8, 0, 5],
  },
  EQUATORIAL_PROFILE: {
    name: 'Equatorial Cross-Section',
    position: [0, 8, 50],
    target: [0, -5, 0],
  },
  UNDERWATER_EXPLORE: {
    name: 'Underwater Exploration',
    position: [0, -5, 30],
    target: [0, -8, 0],
  },
};

// ─── Simplified Land Mask (matches backend demoEngine.ts) ─────────────────────
function isLandPoint(lat: number, lon: number): boolean {
  if (lat >= 8.2 && lat <= 25.0) {
    if (lat < 16.0 && lon >= 74.0 + (lat - 8.0) * 0.3 && lon <= 80.5 - (lat - 8.0) * 0.1) return true;
    if (lat >= 16.0 && lat <= 24.0 && lon >= 69.5 && lon <= 87.5) return true;
    if (lat >= 20.0 && lat <= 25.0 && lon >= 68.0 && lon <= 74.0) return true;
  }
  if (lat >= 5.9 && lat <= 9.8 && lon >= 79.5 && lon <= 81.9) return true;
  if (lat >= 12.0 && lat <= 25.0 && lon >= 45.0 && lon <= 58.0) {
    if (lon < 58.0 - (lat - 12.0) * 0.4) return true;
  }
  if (lat <= 12.0 && lon <= 51.0) {
    if (lat >= -5.0 && lon < 45.0 + (12.0 - lat) * 0.6) return true;
    if (lat < -5.0 && lon < 42.0) return true;
  }
  if (lat >= 10.0 && lat <= 25.0 && lon >= 94.0) return true;
  if (lat >= -5.0 && lat < 10.0 && lon >= 95.0 + (lat + 5.0) * 0.4) return true;
  return false;
}

// ─── Engine Class ─────────────────────────────────────────────────────────────
export class OceanViewerEngine {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private container: HTMLElement;
  private animationId: number | null = null;
  private clock: THREE.Clock;

  // Scene objects
  private oceanMesh: THREE.Mesh | null = null;
  private landGroup: THREE.Group;
  private atmosphereMesh: THREE.Mesh | null = null;
  private gridLines: THREE.Group;
  private ambientLight: THREE.AmbientLight;
  private directionalLight: THREE.DirectionalLight;
  private hemisphereLight: THREE.HemisphereLight;

  // Orbit controls (manual implementation to avoid extra dependency)
  private isDragging = false;
  private isPanning = false;
  private lastMouse = { x: 0, y: 0 };
  private spherical = { radius: 50, theta: Math.PI / 4, phi: Math.PI / 3 };
  private panOffset = new THREE.Vector3(0, 0, 0);
  private target = new THREE.Vector3(0, 0, 0);

  // Particle Velocity Field System (Phase 6)
  private particlePoints: THREE.Points | null = null;
  private particleCount = 2000;
  private particleSpeed = 1.0;
  private particleLifetimes: Float32Array | null = null;
  private particleMaxLifetimes: Float32Array | null = null;
  private uSliceData: (number | null)[][] | null = null;
  private vSliceData: (number | null)[][] | null = null;
  private particleVisible = true;

  // In-Situ Observation Markers & Drift Track Trajectories (Phase 7)
  private argoGroup: THREE.Group;
  private trackGroup: THREE.Group;
  private argoFloatsVisible = true;

  // Bathymetry + Underwater Depth Experience (Phase 9)
  private bathymetryGroup: THREE.Group;
  public readonly DEPTH_EXAGGERATION = 5.0;
  private bathymetryVisible = false;
  private currentDepthMeters = 0;

  // Maritime Context & Boundaries (Phase 10)
  private eezGroup: THREE.Group;

  public isBathymetryVisible(): boolean {
    return this.bathymetryVisible;
  }

  public getCurrentDepthMeters(): number {
    return this.currentDepthMeters;
  }

  // State tracking
  private _disposed = false;
  private resizeObserver: ResizeObserver | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    this.clock = new THREE.Clock();

    // ── Renderer ──
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setClearColor(0x020810, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    container.appendChild(this.renderer.domElement);

    // ── Camera ──
    this.camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      500
    );

    // ── Scene ──
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x020810, 0.008);

    // ── Lights ──
    this.ambientLight = new THREE.AmbientLight(0x4488cc, 0.5);
    this.scene.add(this.ambientLight);

    this.directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    this.directionalLight.position.set(30, 40, 20);
    this.scene.add(this.directionalLight);

    this.hemisphereLight = new THREE.HemisphereLight(0x88ccff, 0x002244, 0.4);
    this.scene.add(this.hemisphereLight);

    // ── Scene Objects ──
    this.landGroup = new THREE.Group();
    this.gridLines = new THREE.Group();
    this.argoGroup = new THREE.Group();
    this.trackGroup = new THREE.Group();
    this.bathymetryGroup = new THREE.Group();
    this.bathymetryGroup.visible = false;
    this.eezGroup = new THREE.Group();
    this.scene.add(this.landGroup);
    this.scene.add(this.gridLines);
    this.scene.add(this.argoGroup);
    this.scene.add(this.trackGroup);
    this.scene.add(this.bathymetryGroup);
    this.scene.add(this.eezGroup);

    this.buildOceanSurface();
    this.buildLandMasses();
    this.buildAtmosphere();
    this.buildLatLonGrid();
    this.buildStarfield();
    this.buildParticleSystem();
    this.buildBathymetryMesh();
    this.buildEEZBoundaries();

    // ── Initial Camera ──
    this.flyTo('INDIAN_OCEAN_OVERVIEW', false);

    // ── Controls ──
    this.setupControls();

    // ── Resize Observer ──
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // ── Start render loop ──
    this.animate();
  }

  // ─── Ocean Surface ──────────────────────────────────────────────────────────
  private buildOceanSurface() {
    // Flat plane representing the Indian Ocean basin
    const geometry = new THREE.PlaneGeometry(55, 40, 55, 40);
    geometry.rotateX(-Math.PI / 2);

    // Color vertices: ocean blue with slight variation
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);

      // Map mesh x/z to geographic lat/lon
      const lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
      const lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;

      if (isLandPoint(lat, lon)) {
        // Green-brown land
        colors[i * 3] = 0.08 + Math.random() * 0.04;
        colors[i * 3 + 1] = 0.18 + Math.random() * 0.06;
        colors[i * 3 + 2] = 0.1 + Math.random() * 0.03;

        // Elevate land slightly
        positions.setY(i, 0.3 + Math.random() * 0.2);
      } else {
        // Ocean: deep navy blue with subtle variations
        const depthTint = 0.02 + Math.abs(Math.sin(x * 0.3 + z * 0.2)) * 0.06;
        colors[i * 3] = depthTint * 0.4;
        colors[i * 3 + 1] = depthTint * 0.6 + 0.03;
        colors[i * 3 + 2] = depthTint + 0.08;

        // Gentle wave undulation
        const wave = Math.sin(x * 0.5) * Math.cos(z * 0.4) * 0.08;
        positions.setY(i, wave);
      }
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhongMaterial({
      vertexColors: true,
      flatShading: false,
      shininess: 60,
      specular: new THREE.Color(0x1a3a5f),
      transparent: true,
      opacity: 0.95,
    });

    this.oceanMesh = new THREE.Mesh(geometry, material);
    this.oceanMesh.position.set(0, 0, 0);
    this.scene.add(this.oceanMesh);
  }

  // ─── Land Mass Outlines ─────────────────────────────────────────────────────
  private buildLandMasses() {
    // Build coastline outlines by tracing land/ocean boundaries
    const coastPoints: THREE.Vector3[] = [];
    const step = 0.8;

    for (let lat = -15; lat <= 25; lat += step) {
      for (let lon = 45; lon <= 100; lon += step) {
        const isLand = isLandPoint(lat, lon);
        const neighbors = [
          isLandPoint(lat + step, lon),
          isLandPoint(lat - step, lon),
          isLandPoint(lat, lon + step),
          isLandPoint(lat, lon - step),
        ];
        const hasOceanNeighbor = neighbors.some((n) => !n);

        if (isLand && hasOceanNeighbor) {
          // Map geographic -> mesh coordinates
          const x = ((lon - 45.0) / 55.0) * 55.0 - 27.5;
          const z = ((lat - (-15.0)) / 40.0) * 40.0 - 20.0;
          coastPoints.push(new THREE.Vector3(x, 0.5, z));
        }
      }
    }

    if (coastPoints.length > 0) {
      const coastGeom = new THREE.BufferGeometry().setFromPoints(coastPoints);
      const coastMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.18,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
      });
      const coastDots = new THREE.Points(coastGeom, coastMat);
      this.landGroup.add(coastDots);
    }
  }

  // ─── Atmosphere Glow ────────────────────────────────────────────────────────
  private buildAtmosphere() {
    // Subtle glowing ring around the ocean basin perimeter
    const geometry = new THREE.RingGeometry(30, 35, 64);
    geometry.rotateX(-Math.PI / 2);

    const material = new THREE.MeshBasicMaterial({
      color: ATMOSPHERE_COLOR,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
    });

    this.atmosphereMesh = new THREE.Mesh(geometry, material);
    this.atmosphereMesh.position.set(0, -0.5, 0);
    this.scene.add(this.atmosphereMesh);
  }

  // ─── Lat/Lon Reference Grid ─────────────────────────────────────────────────
  private buildLatLonGrid() {
    const gridMat = new THREE.LineBasicMaterial({
      color: GRID_COLOR,
      transparent: true,
      opacity: 0.25,
    });

    // Latitude lines every 10°
    for (let lat = -10; lat <= 20; lat += 10) {
      const z = ((lat - (-15.0)) / 40.0) * 40.0 - 20.0;
      const pts = [new THREE.Vector3(-27.5, 0.02, z), new THREE.Vector3(27.5, 0.02, z)];
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      this.gridLines.add(new THREE.Line(geom, gridMat));
    }

    // Longitude lines every 10°
    for (let lon = 50; lon <= 100; lon += 10) {
      const x = ((lon - 45.0) / 55.0) * 55.0 - 27.5;
      const pts = [new THREE.Vector3(x, 0.02, -20), new THREE.Vector3(x, 0.02, 20)];
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      this.gridLines.add(new THREE.Line(geom, gridMat));
    }

    // Lat/Lon label sprites
    const labelPositions: { text: string; x: number; z: number }[] = [
      { text: '10°S', x: -28.5, z: (((-10) + 15) / 40) * 40 - 20 },
      { text: 'EQ', x: -28.5, z: ((0 + 15) / 40) * 40 - 20 },
      { text: '10°N', x: -28.5, z: ((10 + 15) / 40) * 40 - 20 },
      { text: '20°N', x: -28.5, z: ((20 + 15) / 40) * 40 - 20 },
      { text: '60°E', x: ((60 - 45) / 55) * 55 - 27.5, z: -21.5 },
      { text: '80°E', x: ((80 - 45) / 55) * 55 - 27.5, z: -21.5 },
    ];

    for (const lbl of labelPositions) {
      const sprite = this.makeTextSprite(lbl.text);
      sprite.position.set(lbl.x, 0.5, lbl.z);
      sprite.scale.set(3, 1.5, 1);
      this.gridLines.add(sprite);
    }
  }

  private makeTextSprite(text: string): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = 'transparent';
    ctx.fillRect(0, 0, 128, 64);
    ctx.font = '600 20px JetBrains Mono, monospace';
    ctx.fillStyle = '#4488aa';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 64, 32);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    });
    return new THREE.Sprite(material);
  }

  // ─── Starfield Background ──────────────────────────────────────────────────
  private buildStarfield() {
    const starCount = 800;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 1] = Math.random() * 120 + 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 300;
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xccddee,
      size: 0.15,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    this.scene.add(new THREE.Points(starGeom, starMat));
  }

  // ─── Manual Orbit Controls ──────────────────────────────────────────────────
  private setupControls() {
    const canvas = this.renderer.domElement;

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 0) {
        this.isDragging = true;
        this.isPanning = e.shiftKey;
      } else if (e.button === 2) {
        this.isDragging = true;
        this.isPanning = true;
      }
      this.lastMouse = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      this.lastMouse = { x: e.clientX, y: e.clientY };

      if (this.isPanning) {
        // Pan
        const panSpeed = 0.05;
        const right = new THREE.Vector3();
        const up = new THREE.Vector3();
        this.camera.getWorldDirection(new THREE.Vector3());
        right.setFromMatrixColumn(this.camera.matrixWorld, 0);
        up.setFromMatrixColumn(this.camera.matrixWorld, 1);
        this.panOffset.add(right.multiplyScalar(-dx * panSpeed));
        this.panOffset.add(up.multiplyScalar(dy * panSpeed));
        this.target.add(this.panOffset.clone());
        this.panOffset.set(0, 0, 0);
      } else {
        // Orbit
        this.spherical.theta -= dx * 0.005;
        this.spherical.phi = Math.max(0.15, Math.min(Math.PI - 0.15, this.spherical.phi - dy * 0.005));
      }
    });

    canvas.addEventListener('pointerup', (e) => {
      this.isDragging = false;
      this.isPanning = false;
      canvas.releasePointerCapture(e.pointerId);
    });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomSpeed = 1.08;
      if (e.deltaY > 0) {
        this.spherical.radius = Math.min(120, this.spherical.radius * zoomSpeed);
      } else {
        this.spherical.radius = Math.max(8, this.spherical.radius / zoomSpeed);
      }
    }, { passive: false });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // ─── Render Loop ────────────────────────────────────────────────────────────
  private animate = () => {
    if (this._disposed) return;
    this.animationId = requestAnimationFrame(this.animate);

    const elapsed = this.clock.getElapsedTime();

    // Animate ocean surface waves
    if (this.oceanMesh) {
      const pos = this.oceanMesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);

        // Map to geo to check land
        const lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
        const lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;

        if (!isLandPoint(lat, lon)) {
          const wave = Math.sin(x * 0.4 + elapsed * 0.6) * Math.cos(z * 0.3 + elapsed * 0.4) * 0.1;
          pos.setY(i, wave);
        }
      }
      pos.needsUpdate = true;
    }

    // Animate GPU ocean current velocity particles (Phase 6)
    this.animateParticles(0.016);

    // Update camera from spherical coords
    const sinPhi = Math.sin(this.spherical.phi);
    const cosPhi = Math.cos(this.spherical.phi);
    const sinTheta = Math.sin(this.spherical.theta);
    const cosTheta = Math.cos(this.spherical.theta);

    this.camera.position.set(
      this.target.x + this.spherical.radius * sinPhi * sinTheta,
      this.target.y + this.spherical.radius * cosPhi,
      this.target.z + this.spherical.radius * sinPhi * cosTheta
    );
    this.camera.lookAt(this.target);

    this.renderer.render(this.scene, this.camera);
  };

  // ─── Public API: Camera Presets ─────────────────────────────────────────────
  public flyTo(presetKey: string, animate = true) {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset) return;

    const targetPos = new THREE.Vector3(...preset.position);
    const targetLookAt = new THREE.Vector3(...preset.target);

    if (!animate) {
      this.target.copy(targetLookAt);
      // Compute spherical from position
      const offset = targetPos.clone().sub(targetLookAt);
      this.spherical.radius = offset.length();
      this.spherical.phi = Math.acos(Math.max(-1, Math.min(1, offset.y / this.spherical.radius)));
      this.spherical.theta = Math.atan2(offset.x, offset.z);
    } else {
      // Simple animated transition
      const startTarget = this.target.clone();
      const startRadius = this.spherical.radius;
      const startPhi = this.spherical.phi;
      const startTheta = this.spherical.theta;

      const offset = targetPos.clone().sub(targetLookAt);
      const endRadius = offset.length();
      const endPhi = Math.acos(Math.max(-1, Math.min(1, offset.y / endRadius)));
      const endTheta = Math.atan2(offset.x, offset.z);

      const duration = 1200;
      const startTime = performance.now();

      const step = () => {
        const now = performance.now();
        const t = Math.min(1, (now - startTime) / duration);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease in-out

        this.target.lerpVectors(startTarget, targetLookAt, ease);
        this.spherical.radius = startRadius + (endRadius - startRadius) * ease;
        this.spherical.phi = startPhi + (endPhi - startPhi) * ease;
        this.spherical.theta = startTheta + (endTheta - startTheta) * ease;

        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  public resetCamera() {
    this.flyTo('INDIAN_OCEAN_OVERVIEW', true);
  }

  // ─── Public API: Scene Configuration ────────────────────────────────────────
  public setGridVisible(visible: boolean) {
    this.gridLines.visible = visible;
  }

  // ─── Public API: Layer Visibility & Opacity Management (Phase 10) ────────────
  public setSurfaceOpacity(opacity: number) {
    if (this.oceanMesh && this.oceanMesh.material instanceof THREE.Material) {
      this.oceanMesh.material.opacity = Math.max(0.05, Math.min(1.0, opacity));
      this.oceanMesh.material.transparent = true;
    }
  }

  public setCoastlineVisible(visible: boolean) {
    this.landGroup.visible = visible;
  }

  public setCoastlineOpacity(opacity: number) {
    this.landGroup.traverse((obj) => {
      if (obj instanceof THREE.Points && obj.material instanceof THREE.Material) {
        obj.material.opacity = Math.max(0.1, Math.min(1.0, opacity));
        obj.material.transparent = true;
      }
    });
  }

  public setEEZVisible(visible: boolean) {
    this.eezGroup.visible = visible;
  }

  public setEEZOpacity(opacity: number) {
    this.eezGroup.traverse((obj) => {
      if (obj instanceof THREE.Line && obj.material instanceof THREE.Material) {
        obj.material.opacity = Math.max(0.1, Math.min(1.0, opacity));
        obj.material.transparent = true;
      }
    });
  }

  public setBathymetryOpacity(opacity: number) {
    this.bathymetryGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
        obj.material.opacity = Math.max(0.1, Math.min(1.0, opacity));
        obj.material.transparent = opacity < 0.99;
      }
    });
  }

  public setParticlesOpacity(opacity: number) {
    if (this.particlePoints && this.particlePoints.material instanceof THREE.Material) {
      this.particlePoints.material.opacity = Math.max(0.1, Math.min(1.0, opacity));
    }
  }

  // ─── Maritime Context: Indian Ocean EEZ Boundaries (Phase 10) ───────────────
  private buildEEZBoundaries() {
    while (this.eezGroup.children.length > 0) {
      const c = this.eezGroup.children[0];
      this.eezGroup.remove(c);
      if (c instanceof THREE.Line) { c.geometry.dispose(); (c.material as THREE.Material).dispose(); }
    }

    const eezMat = new THREE.LineDashedMaterial({
      color: 0xec4899,
      linewidth: 1.5,
      scale: 1,
      dashSize: 0.8,
      gapSize: 0.4,
      transparent: true,
      opacity: 0.6,
    });

    const eezPolylines: [number, number][][] = [
      // Arabian Sea EEZ corridor
      [[23.0, 66.0], [20.0, 67.5], [16.0, 69.0], [12.0, 70.5], [8.0, 71.5], [5.0, 72.5], [4.5, 74.0], [5.5, 76.5]],
      // Bay of Bengal EEZ corridor
      [[21.5, 89.0], [19.0, 86.5], [15.0, 83.5], [11.0, 81.5], [7.5, 81.5], [5.5, 79.5]],
      // Andaman & Nicobar EEZ corridor
      [[14.0, 91.0], [14.0, 94.5], [6.0, 94.5], [6.0, 91.5], [14.0, 91.0]]
    ];

    for (const poly of eezPolylines) {
      const pts = poly.map(([lat, lon]) => {
        const x = ((lon - 45.0) / 55.0) * 55.0 - 27.5;
        const z = ((lat - (-15.0)) / 40.0) * 40.0 - 20.0;
        return new THREE.Vector3(x, 0.35, z);
      });
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geom, eezMat);
      line.computeLineDistances();
      this.eezGroup.add(line);
    }
  }

  // ─── Public API: Scientific Field Data Update (Phase 5) ─────────────────────
  public updateDataSlice(
    slice: ScientificSlice | null,
    palette: string = 'Thermal',
    reverse: boolean = false
  ) {
    if (!this.oceanMesh || !slice) return;

    const geometry = this.oceanMesh.geometry;
    const positions = geometry.attributes.position;
    const colorAttr = geometry.attributes.color as THREE.BufferAttribute;
    const colors = colorAttr.array as Float32Array;

    const minObs = slice.minObserved ?? 4.0;
    const maxObs = slice.maxObserved ?? 32.0;

    // Shift 3D mesh elevation according to vertical depth level
    const targetY = -Math.min(15.0, (slice.depthMeters / 2000) * 12.0);
    this.oceanMesh.position.y = targetY;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);

      // Map x/z coordinates to geographic lat/lon
      const lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
      const lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;

      if (isLandPoint(lat, lon)) {
        colors[i * 3] = 0.08;
        colors[i * 3 + 1] = 0.16;
        colors[i * 3 + 2] = 0.1;
      } else {
        // Find row & col in 2D slice values matrix
        const row = Math.min(
          slice.resolution.rows - 1,
          Math.max(0, Math.round(((25.0 - lat) / 40.0) * (slice.resolution.rows - 1)))
        );
        const col = Math.min(
          slice.resolution.cols - 1,
          Math.max(0, Math.round(((lon - 45.0) / 55.0) * (slice.resolution.cols - 1)))
        );

        let val: number | null = null;
        if (slice.values && slice.values[row] && slice.values[row][col] !== undefined) {
          val = slice.values[row][col];
        }

        if (val !== null && !isNaN(val)) {
          const [r, g, b] = getColormapRGB(val, minObs, maxObs, palette, reverse);
          colors[i * 3] = r;
          colors[i * 3 + 1] = g;
          colors[i * 3 + 2] = b;
        } else {
          // Masked / missing
          colors[i * 3] = 0.02;
          colors[i * 3 + 1] = 0.04;
          colors[i * 3 + 2] = 0.08;
        }
      }
    }

    colorAttr.needsUpdate = true;
  }

  // ─── Public API: Particle Velocity Field System (Phase 6) ───────────────────
  public buildParticleSystem(count = 2000) {
    this.particleCount = count;
    if (this.particlePoints) {
      this.scene.remove(this.particlePoints);
      this.particlePoints.geometry.dispose();
      (this.particlePoints.material as THREE.Material).dispose();
      this.particlePoints = null;
    }

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.particleLifetimes = new Float32Array(count);
    this.particleMaxLifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this.respawnParticle(i, positions, colors);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    this.particlePoints = new THREE.Points(geometry, material);
    this.particlePoints.visible = this.particleVisible;
    this.scene.add(this.particlePoints);
  }

  private respawnParticle(
    i: number,
    positions: Float32Array,
    colors: Float32Array
  ) {
    let x = (Math.random() - 0.5) * 50;
    let z = (Math.random() - 0.5) * 36;
    let lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;
    let lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;

    let attempts = 0;
    while (isLandPoint(lat, lon) && attempts < 10) {
      x = (Math.random() - 0.5) * 50;
      z = (Math.random() - 0.5) * 36;
      lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;
      lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
      attempts++;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = 0.25 + Math.random() * 0.1;
    positions[i * 3 + 2] = z;

    // Bright cyan/sky-blue velocity vector particle
    colors[i * 3] = 0.2 + Math.random() * 0.2;
    colors[i * 3 + 1] = 0.7 + Math.random() * 0.3;
    colors[i * 3 + 2] = 0.95;

    if (this.particleLifetimes) this.particleLifetimes[i] = 0;
    if (this.particleMaxLifetimes) this.particleMaxLifetimes[i] = 3.0 + Math.random() * 4.0;
  }

  public updateVelocityField(uSlice: ScientificSlice | null, vSlice: ScientificSlice | null) {
    this.uSliceData = uSlice?.values ?? null;
    this.vSliceData = vSlice?.values ?? null;
  }

  public setParticlesVisible(visible: boolean) {
    this.particleVisible = visible;
    if (this.particlePoints) this.particlePoints.visible = visible;
  }

  public setParticleSpeed(speed: number) {
    this.particleSpeed = speed;
  }

  private animateParticles(delta: number) {
    if (!this.particlePoints || !this.particleVisible) return;

    const posAttr = this.particlePoints.geometry.attributes.position as THREE.BufferAttribute;
    const colorAttr = this.particlePoints.geometry.attributes.color as THREE.BufferAttribute;
    const positions = posAttr.array as Float32Array;
    const colors = colorAttr.array as Float32Array;

    const rows = this.uSliceData?.length || 26;
    const cols = this.uSliceData?.[0]?.length || 56;

    for (let i = 0; i < this.particleCount; i++) {
      if (this.particleLifetimes && this.particleMaxLifetimes) {
        this.particleLifetimes[i] += delta;
        if (this.particleLifetimes[i] >= this.particleMaxLifetimes[i]) {
          this.respawnParticle(i, positions, colors);
          continue;
        }
      }

      let x = positions[i * 3];
      let z = positions[i * 3 + 2];

      const lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
      const lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;

      if (isLandPoint(lat, lon)) {
        this.respawnParticle(i, positions, colors);
        continue;
      }

      // Sample velocity grid from uSliceData and vSliceData
      let u = 0.3; // Default eastward drift
      let v = 0.2; // Default northward drift

      if (this.uSliceData && this.vSliceData) {
        const r = Math.min(rows - 1, Math.max(0, Math.round(((25.0 - lat) / 40.0) * (rows - 1))));
        const c = Math.min(cols - 1, Math.max(0, Math.round(((lon - 45.0) / 55.0) * (cols - 1))));
        const uVal = this.uSliceData[r]?.[c];
        const vVal = this.vSliceData[r]?.[c];
        if (uVal !== null && uVal !== undefined && !isNaN(uVal)) u = uVal;
        if (vVal !== null && vVal !== undefined && !isNaN(vVal)) v = vVal;
      }

      // Particle position advection step
      const step = 0.08 * this.particleSpeed;
      x += u * step;
      z -= v * step;

      positions[i * 3] = x;
      positions[i * 3 + 2] = z;
    }

    posAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
  }

  // ─── Public API: Argo Observation Markers & Tracks (Phase 7) ────────────────
  public setArgoFloatsVisible(visible: boolean) {
    this.argoFloatsVisible = visible;
    this.argoGroup.visible = visible;
    this.trackGroup.visible = visible;
  }

  public updateArgoFloats(observations: Observation[], selectedId: string | null = null) {
    // Clear existing float meshes
    while (this.argoGroup.children.length > 0) {
      const child = this.argoGroup.children[0];
      this.argoGroup.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
        else child.material.dispose();
      }
    }

    if (!this.argoFloatsVisible || observations.length === 0) return;

    for (const obs of observations) {
      const isSelected = selectedId === obs.id;
      const x = ((obs.lon - 45.0) / 55.0) * 55.0 - 27.5;
      const z = ((obs.lat - (-15.0)) / 40.0) * 40.0 - 20.0;

      // Float sphere beacon pin
      const sphereGeom = new THREE.SphereGeometry(isSelected ? 0.6 : 0.4, 16, 16);
      const sphereMat = new THREE.MeshPhongMaterial({
        color: isSelected ? 0x06b6d4 : 0xf97316,
        emissive: isSelected ? 0x0891b2 : 0x9a3412,
        shininess: 80,
      });
      const floatMesh = new THREE.Mesh(sphereGeom, sphereMat);
      floatMesh.position.set(x, 0.5, z);
      floatMesh.userData = { floatId: obs.id, platform: obs.platformId };

      // Outer glowing aura ring
      const ringGeom = new THREE.RingGeometry(0.7, 1.1, 32);
      ringGeom.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isSelected ? 0x38bdf8 : 0xfb923c,
        transparent: true,
        opacity: isSelected ? 0.8 : 0.4,
        side: THREE.DoubleSide,
      });
      const auraMesh = new THREE.Mesh(ringGeom, ringMat);
      auraMesh.position.set(x, 0.45, z);

      this.argoGroup.add(floatMesh);
      this.argoGroup.add(auraMesh);
    }
  }

  public updateActiveTrack(track: Track | null) {
    // Clear existing track geometry
    while (this.trackGroup.children.length > 0) {
      const child = this.trackGroup.children[0];
      this.trackGroup.remove(child);
      if (child instanceof THREE.Line) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
    }

    if (!track || !track.points || track.points.length < 2) return;

    const points: THREE.Vector3[] = track.points.map((pt) => {
      const x = ((pt.lon - 45.0) / 55.0) * 55.0 - 27.5;
      const z = ((pt.lat - (-15.0)) / 40.0) * 40.0 - 20.0;
      return new THREE.Vector3(x, 0.4, z);
    });

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineDashedMaterial({
      color: 0x06b6d4,
      linewidth: 2,
      scale: 1,
      dashSize: 0.8,
      gapSize: 0.4,
    });
    const line = new THREE.Line(geometry, material);
    line.computeLineDistances();
    this.trackGroup.add(line);
  }

  public hitTestFloat(normalizedX: number, normalizedY: number): string | null {
    if (!this.argoGroup.visible) return null;
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2(normalizedX, normalizedY);
    raycaster.setFromCamera(mouseVector, this.camera);

    const intersects = raycaster.intersectObjects(this.argoGroup.children, true);
    for (const hit of intersects) {
      if (hit.object.userData && hit.object.userData.floatId) {
        return hit.object.userData.floatId;
      }
    }
    return null;
  }

  public getPresetKeys(): string[] {
    return Object.keys(CAMERA_PRESETS);
  }

  public getPresets(): Record<string, CameraPreset> {
    return { ...CAMERA_PRESETS };
  }

  // ─── Phase 9: Bathymetry Terrain Floor Mesh ──────────────────────────────────
  private buildBathymetryMesh() {
    // Clear old geometry
    while (this.bathymetryGroup.children.length > 0) {
      const c = this.bathymetryGroup.children[0];
      this.bathymetryGroup.remove(c);
      if (c instanceof THREE.Mesh) { c.geometry.dispose(); (c.material as THREE.Material).dispose(); }
    }

    const ROWS = 60;
    const COLS = 60;
    const geometry = new THREE.PlaneGeometry(55, 40, COLS - 1, ROWS - 1);
    geometry.rotateX(-Math.PI / 2);

    const positions = geometry.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(positions.count * 3);

    // Realistic Indian Ocean Bathymetric Geomorphology
    const seabedDepth = (lat: number, lon: number): number => {
      if (isLandPoint(lat, lon)) return 0;

      let depth = 3800.0; // Base abyssal plain

      // Ninety East Ridge (88°E - 90°E, 15°S - 10°N)
      const distNinetyEast = Math.abs(lon - 89.0);
      if (distNinetyEast < 2.0 && lat >= -15.0 && lat <= 10.0) {
        depth -= 2000.0 * (1.0 - distNinetyEast / 2.0);
      }

      // Carlsberg Ridge (NW-SE trending spreading center in Arabian Sea / W. Indian Ocean)
      const carlsbergAxis = 45.0 + (lat + 15.0) * 0.8;
      const distCarlsberg = Math.abs(lon - carlsbergAxis);
      if (distCarlsberg < 2.5 && lat >= -15.0 && lat <= 15.0) {
        depth -= 1800.0 * (1.0 - distCarlsberg / 2.5);
      }

      // Chagos-Laccadive Ridge (N-S volcanic ridge along 72.5°E)
      const distChagos = Math.abs(lon - 72.5);
      if (distChagos < 1.5 && lat >= -10.0 && lat <= 14.0) {
        depth -= 2200.0 * (1.0 - distChagos / 1.5);
      }

      // Sunda / Java Trench (subduction zone off Sumatra/Java, down to 6500m)
      if (lon >= 92.0 && lon <= 100.0 && lat >= -12.0 && lat <= 6.0) {
        const distTrench = Math.abs(lon - (94.0 + (lat + 12.0) * 0.4));
        if (distTrench < 1.8) {
          depth += 2400.0 * (1.0 - distTrench / 1.8);
        }
      }

      // Continental Shelves (shallow marine zones)
      if (lat >= 18.0 && lat <= 24.0 && lon >= 68.0 && lon <= 73.0) depth = Math.min(depth, 140.0);
      if (lat >= 19.0 && lat <= 23.0 && lon >= 86.0 && lon <= 92.0) depth = Math.min(depth, 90.0);
      if (lat >= 8.0 && lat <= 14.0 && lon >= 74.5 && lon <= 77.0) depth = Math.min(depth, 180.0);
      if (lat >= 8.0 && lat <= 16.0 && lon >= 79.5 && lon <= 82.5) depth = Math.min(depth, 200.0);

      // Micro-relief harmonics for natural seafloor texture
      depth += Math.sin(lat * 0.8) * Math.cos(lon * 0.7) * 120.0;

      return Math.max(20.0, Math.min(7000.0, depth));
    };

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const lon = 45.0 + ((x + 27.5) / 55.0) * 55.0;
      const lat = -15.0 + ((z + 20.0) / 40.0) * 40.0;

      const depthM = seabedDepth(lat, lon);
      // Visual depth exaggeration: maps 2000m to -10 scene units
      const yDisplace = isLandPoint(lat, lon) ? 0.2 : -(depthM / 2000.0) * 10.0;
      positions.setY(i, yDisplace);

      // Scientific Bathymetric Hypsometric Colormap
      if (isLandPoint(lat, lon)) {
        // Coastal land boundary
        colors[i * 3] = 0.06; colors[i * 3 + 1] = 0.12; colors[i * 3 + 2] = 0.08;
      } else if (depthM < 200) {
        // Continental Shelf (Sunlight zone): Turquoise / cyan highlight
        colors[i * 3] = 0.08; colors[i * 3 + 1] = 0.45; colors[i * 3 + 2] = 0.75;
      } else if (depthM < 1500) {
        // Upper slope & prominent oceanic ridges: Cobalt blue
        const f = (depthM - 200) / 1300;
        colors[i * 3] = 0.08 - f * 0.03; colors[i * 3 + 1] = 0.45 - f * 0.22; colors[i * 3 + 2] = 0.75 - f * 0.15;
      } else if (depthM < 3500) {
        // Mid slope to deep basin: Deep navy
        const f = (depthM - 1500) / 2000;
        colors[i * 3] = 0.05 - f * 0.02; colors[i * 3 + 1] = 0.23 - f * 0.12; colors[i * 3 + 2] = 0.60 - f * 0.25;
      } else if (depthM < 5000) {
        // Abyssal plain: Midnight dark blue
        const f = (depthM - 3500) / 1500;
        colors[i * 3] = 0.03 - f * 0.015; colors[i * 3 + 1] = 0.11 - f * 0.06; colors[i * 3 + 2] = 0.35 - f * 0.18;
      } else {
        // Hadal deep trenches (Sunda Trench): Deep abyssal violet/black
        colors[i * 3] = 0.012; colors[i * 3 + 1] = 0.035; colors[i * 3 + 2] = 0.12;
      }
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.8,
      metalness: 0.1,
      flatShading: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 0, 0);
    this.bathymetryGroup.add(mesh);
  }

  // ─── Phase 9: Toggle Bathymetry Visibility ───────────────────────────────────
  public toggleBathymetry(visible: boolean) {
    this.bathymetryVisible = visible;
    this.bathymetryGroup.visible = visible;
  }

  // ─── Phase 9: Underwater Camera Mode + Depth Fog Transition ─────────────────
  public setUnderwaterMode(depthMeters: number) {
    this.currentDepthMeters = depthMeters;
    const isUnderwater = depthMeters > 0;

    if (!isUnderwater) {
      // Surface: reset to space view fog
      this.scene.fog = new THREE.FogExp2(0x020810, 0.008);
      this.renderer.setClearColor(0x020810, 1);
    } else {
      // Exponential fog density increases with depth
      const baseDensity = 0.008;
      const depthFactor = Math.min(1.0, depthMeters / 2000.0);
      const fogDensity = baseDensity + depthFactor * 0.035;

      // Fog color transitions: surface-teal → midnight-blue → abyss-black
      let fogR: number, fogG: number, fogB: number;
      if (depthMeters < 200) {
        // Epipelagic: bright teal-blue
        const t = depthMeters / 200;
        fogR = 0.01 + t * 0.005; fogG = 0.07 + t * 0.02; fogB = 0.14 + t * 0.04;
      } else if (depthMeters < 1000) {
        // Mesopelagic: deep navy
        const t = (depthMeters - 200) / 800;
        fogR = 0.015 - t * 0.01; fogG = 0.09 - t * 0.06; fogB = 0.18 - t * 0.10;
      } else {
        // Bathypelagic: near-black deep ocean
        const t = Math.min(1, (depthMeters - 1000) / 1000);
        fogR = 0.005 - t * 0.003; fogG = 0.03 - t * 0.02; fogB = 0.08 - t * 0.06;
      }

      const fogColor = new THREE.Color(fogR, fogG, fogB);
      this.scene.fog = new THREE.FogExp2(fogColor.getHex(), fogDensity);
      this.renderer.setClearColor(fogColor, 1);
    }

    this.updateDepthLighting(depthMeters);
  }

  // ─── Phase 9: Depth Zone Dynamic Lighting ───────────────────────────────────
  public updateDepthLighting(depthMeters: number) {
    if (depthMeters <= 0) {
      // Surface: full sunlight
      this.ambientLight.intensity = 0.5;
      this.directionalLight.intensity = 1.2;
      this.hemisphereLight.intensity = 0.4;
    } else if (depthMeters < 200) {
      // Epipelagic sunlight zone (0–200m): gradual dimming
      const t = depthMeters / 200;
      this.ambientLight.intensity = 0.5 - t * 0.2;
      this.directionalLight.intensity = 1.2 - t * 0.6;
      this.hemisphereLight.intensity = 0.4 - t * 0.1;
    } else if (depthMeters < 1000) {
      // Mesopelagic twilight zone (200–1000m): dim blue twilight
      const t = (depthMeters - 200) / 800;
      this.ambientLight.intensity = 0.30 - t * 0.18;
      this.directionalLight.intensity = 0.60 - t * 0.48;
      this.hemisphereLight.intensity = 0.30 - t * 0.15;
      this.ambientLight.color.set(new THREE.Color(0.1, 0.18, 0.4));
    } else {
      // Bathypelagic midnight zone (1000m+): near-complete darkness
      // Keep hemisphere light at minimum so HUD labels stay legible
      const t = Math.min(1, (depthMeters - 1000) / 1000);
      this.ambientLight.intensity = 0.12 - t * 0.06;
      this.directionalLight.intensity = 0.12 - t * 0.08;
      this.hemisphereLight.intensity = 0.15; // floor — never zero so labels stay visible
      this.ambientLight.color.set(new THREE.Color(0.04, 0.06, 0.18));
    }
  }

  // ─── Phase 9: Depth Zone Info for HUD ───────────────────────────────────────
  public getDepthZoneInfo(depthMeters: number): {
    zone: string;
    color: string;
    emoji: string;
    exaggerated: boolean;
  } {
    if (depthMeters <= 0) return { zone: 'Surface', color: '#38bdf8', emoji: '🌊', exaggerated: false };
    if (depthMeters <= 200) return { zone: 'Epipelagic (Sunlight Zone)', color: '#22d3ee', emoji: '☀️', exaggerated: true };
    if (depthMeters <= 1000) return { zone: 'Mesopelagic (Twilight Zone)', color: '#818cf8', emoji: '🌒', exaggerated: true };
    if (depthMeters <= 4000) return { zone: 'Bathypelagic (Midnight Zone)', color: '#1e3a8a', emoji: '🌑', exaggerated: true };
    return { zone: 'Abyssal Zone', color: '#0f172a', emoji: '⬛', exaggerated: true };
  }

  // ─── Resize Handling ────────────────────────────────────────────────────────
  private handleResize() {
    if (this._disposed) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  // ─── Disposal ───────────────────────────────────────────────────────────────
  public dispose() {
    this._disposed = true;
    if (this.animationId !== null) cancelAnimationFrame(this.animationId);
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    // Traverse and dispose all geometries, materials, textures
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else if (obj.material) {
          obj.material.dispose();
        }
      }
      if (obj instanceof THREE.Sprite) {
        obj.material.map?.dispose();
        obj.material.dispose();
      }
    });

    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}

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
    this.scene.add(this.landGroup);
    this.scene.add(this.gridLines);

    this.buildOceanSurface();
    this.buildLandMasses();
    this.buildAtmosphere();
    this.buildLatLonGrid();
    this.buildStarfield();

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

  public getPresetKeys(): string[] {
    return Object.keys(CAMERA_PRESETS);
  }

  public getPresets(): Record<string, CameraPreset> {
    return { ...CAMERA_PRESETS };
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

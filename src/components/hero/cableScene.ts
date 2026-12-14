/**
 * Africa Cables — "Engineering in Every Layer"
 * Interactive 3D exploded view of a cable's internal components.
 *
 * Construction (single-core medium-voltage cable, IEC 60502-2, Cu/XLPE/CTS/PVC),
 * listed from the centre out — only layers that exist in this cable type:
 *   1. Copper conductor — 19 stranded wires (1 + 6 + 12), circular
 *   2. Conductor screen — extruded semi-conductive layer
 *   3. XLPE insulation
 *   4. Insulation screen — extruded semi-conductive layer
 *   5. Metallic screen — helically applied copper tape (tinned, silver finish)
 *   6. Outer sheath — red PVC
 * To match a different product, edit LAYERS below (radii and order).
 *
 * The layers float apart along one diagonal axis that passes through the
 * conductor, so they stay concentric while exploded.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CableSceneOptions = {
  rtl?: boolean;
  reducedMotion?: boolean;
  brandColor?: string;
};

export type CableSceneControls = {
  /** Pointer position relative to the canvas, each axis -1…1 (null = pointer left). */
  setPointer: (x: number | null, y?: number) => void;
  /** Relative drag in pixels (touch). */
  nudge: (dx: number, dy: number) => void;
  setScroll: (p: number) => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
};

/* ── Helpers ──────────────────────────────────────────────────────── */

class HelixCurve extends THREE.Curve<THREE.Vector3> {
  constructor(
    private x0: number,
    private x1: number,
    private radius: number,
    private pitch: number,
    private phase: number,
  ) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const x = this.x0 + (this.x1 - this.x0) * t;
    const a = this.phase + (x / this.pitch) * Math.PI * 2;
    return target.set(x, Math.cos(a) * this.radius, Math.sin(a) * this.radius);
  }
}

class Spring {
  value = 0;
  velocity = 0;
  target = 0;
  constructor(
    private k: number,
    private c: number,
  ) {}
  step(dt: number) {
    this.velocity += ((this.target - this.value) * this.k - this.velocity * this.c) * dt;
    this.value += this.velocity * dt;
  }
  get settled() {
    return Math.abs(this.target - this.value) < 2e-4 && Math.abs(this.velocity) < 2e-4;
  }
}

/** Hollow cylinder along +X with real wall thickness and softened edges. */
function sleeveGeometry(inner: number, outer: number, length: number, segments = 128) {
  const b = Math.min(0.012, (outer - inner) * 0.25); // edge softening
  const pts = [
    new THREE.Vector2(inner + b, 0),
    new THREE.Vector2(outer - b, 0),
    new THREE.Vector2(outer, b),
    new THREE.Vector2(outer, length - b),
    new THREE.Vector2(outer - b, length),
    new THREE.Vector2(inner + b, length),
    new THREE.Vector2(inner, length - b),
    new THREE.Vector2(inner, b),
    new THREE.Vector2(inner + b, 0),
  ];
  const g = new THREE.LatheGeometry(pts, segments);
  g.rotateZ(-Math.PI / 2); // lathe axis Y → X
  g.computeVertexNormals();
  return g;
}

/** Soft radial shadow texture for the "contact" shadow under the composition. */
function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(0,0,0,0.65)");
  g.addColorStop(0.5, "rgba(0,0,0,0.25)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ── Scene ────────────────────────────────────────────────────────── */

export function createCableScene(
  canvas: HTMLCanvasElement,
  { rtl = false, reducedMotion = false, brandColor = "#8c1c1c" }: CableSceneOptions = {},
): CableSceneControls {
  const isSmall = Math.min(window.innerWidth, window.innerHeight) < 700;
  const TAU = Math.PI * 2;
  const dir = rtl ? -1 : 1;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !isSmall;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  // Reflection environment for the metals. Rebuilt if the GPU drops the WebGL
  // context (otherwise copper and the silver tape render black afterwards).
  let envTexture: THREE.Texture | null = null;
  const buildEnvironment = () => {
    envTexture?.dispose();
    const pmrem = new THREE.PMREMGenerator(renderer);
    envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    scene.environment = envTexture;
  };
  buildEnvironment();
  const ENV_BASE = 0.45;
  scene.environmentIntensity = ENV_BASE;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200);
  camera.position.set(0, 0, 24);

  /* Cinematic studio lighting */
  const key = new THREE.DirectionalLight(0xfff1e2, 2.6); // warm key, top-left
  key.position.set(-7 * dir, 9, 9);
  key.castShadow = !isSmall;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  scene.add(key);

  const rim = new THREE.PointLight(0xff2a1a, 160, 40, 1.6); // ACC-red rim from behind
  rim.position.set(9 * dir, 3, -6);
  scene.add(rim);

  const copperBounce = new THREE.PointLight(0xff9a55, 25, 14, 2); // warm glow near the copper
  scene.add(copperBounce);

  const fill = new THREE.DirectionalLight(0xa8b8ff, 0.3); // cool fill from below
  fill.position.set(0, -8, 6);
  scene.add(fill);

  // Hover light: follows the cursor and sweeps highlights across the metals
  const sweep = new THREE.PointLight(0xffffff, 0, 30, 1.4);
  sweep.position.set(0, 0, 8);
  scene.add(sweep);

  /* Materials */
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const M = {
    copper: keep(new THREE.MeshPhysicalMaterial({ color: "#e08a50", metalness: 1, roughness: 0.2, clearcoat: 0.4, clearcoatRoughness: 0.2 })),
    copperCut: keep(new THREE.MeshPhysicalMaterial({ color: "#f6b07c", metalness: 1, roughness: 0.28 })),
    semicon: keep(new THREE.MeshPhysicalMaterial({ color: "#121214", roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4 })),
    xlpe: keep(new THREE.MeshPhysicalMaterial({
      color: "#ece7dc", roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.18,
      sheen: 0.5, sheenColor: new THREE.Color("#fff4e6"),
    })),
    tape: keep(new THREE.MeshPhysicalMaterial({ color: "#d9dde2", metalness: 1, roughness: 0.22, clearcoat: 0.3 })),
    sheath: keep(new THREE.MeshPhysicalMaterial({
      color: brandColor, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.25,
      sheen: 0.35, sheenColor: new THREE.Color("#ff7060"),
    })),
  };

  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => {
    keep(g);
    const o = new THREE.Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    return o;
  };

  /* ── Components (local axis = +X, front/copper end at +X) ── */
  const R_COND = 0.5;
  type Layer = {
    name: string;
    inner: number;
    outer: number;
    length: number;
    gapAfter: number; // spacing to the next (outer) layer along the axis
    material: THREE.Material;
  };
  // Centre → out. Radii are proportional to a typical 1×240 mm² 12/20 kV cable.
  const LAYERS: Layer[] = [
    { name: "conductor-screen", inner: R_COND + 0.005, outer: 0.57, length: 0.75, gapAfter: 0.95, material: M.semicon },
    { name: "xlpe", inner: 0.575, outer: 1.0, length: 1.4, gapAfter: 0.95, material: M.xlpe },
    { name: "insulation-screen", inner: 1.005, outer: 1.07, length: 0.85, gapAfter: 0.9, material: M.semicon },
    { name: "copper-tape", inner: 1.075, outer: 1.11, length: 1.0, gapAfter: 0.95, material: M.tape },
    { name: "sheath", inner: 1.13, outer: 1.36, length: 1.6, gapAfter: 0, material: M.sheath },
  ];

  const composition = new THREE.Group();
  type Part = {
    group: THREE.Group;
    index: number;
    phase: number;
    base: THREE.Vector3;
    body?: THREE.Group; // sleeve container that is stretched while the cable is "closed"
    x0?: number; // exploded start (local, before centring)
    length?: number;
    detailMesh?: THREE.Object3D; // fine detail hidden while stretched
  };
  const parts: Part[] = [];
  const detail = isSmall ? 0.6 : 1;

  // 1. Copper conductor — focal point, runs through every layer
  const conductor = new THREE.Group();
  const COND_FRONT = 2.2;
  let x = COND_FRONT - 1.2; // conductor exposed in front of the first layer
  const condBack = -9.4;
  const strandR = R_COND / 5;
  const strandLayers: [number, number, number][] = [
    [0, 1, 0],
    [strandR * 2, 6, 1],
    [strandR * 4, 12, -1], // outer layer laid in the opposite direction, as in real cables
  ];
  for (const [r, count, lay] of strandLayers) {
    for (let s = 0; s < count; s++) {
      const phase = (s / count) * TAU;
      const curve = r
        ? new HelixCurve(condBack, COND_FRONT, r, 9 * (lay || 1), phase)
        : new THREE.LineCurve3(new THREE.Vector3(condBack, 0, 0), new THREE.Vector3(COND_FRONT, 0, 0));
      conductor.add(mesh(new THREE.TubeGeometry(curve, Math.round(160 * detail), strandR * 0.985, Math.round(14 * detail), false), M.copper));
      for (const t of [0, 1]) {
        const cap = mesh(new THREE.CircleGeometry(strandR * 0.985, 14), M.copperCut);
        cap.position.copy(curve.getPoint(t));
        const tan = curve.getTangent(t);
        cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t ? tan : tan.negate());
        conductor.add(cap);
      }
    }
  }
  composition.add(conductor);
  parts.push({ group: conductor, index: 0, phase: 0, base: new THREE.Vector3() });

  // 2–6. Exploded layers, stepping back along the axis
  LAYERS.forEach((layer, i) => {
    const g = new THREE.Group();
    const x1 = x;
    const x0 = x1 - layer.length;
    // Geometry spans 0…length inside `body`; body is moved/stretched for the reveal
    const body = new THREE.Group();
    body.position.x = x0;
    body.add(mesh(sleeveGeometry(layer.inner, layer.outer, layer.length, Math.round(128 * detail)), layer.material));

    // Metallic screen: show the helically lapped copper tape edges
    let detailMesh: THREE.Object3D | undefined;
    if (layer.name === "copper-tape") {
      const edge = new HelixCurve(0.02, layer.length - 0.02, layer.outer + 0.003, 0.32, 0);
      detailMesh = mesh(new THREE.TubeGeometry(edge, Math.round(240 * detail), 0.007, 6, false), M.tape);
      body.add(detailMesh);
    }
    g.add(body);

    composition.add(g);
    parts.push({ group: g, index: i + 1, phase: (i + 1) * 1.3, base: g.position.clone(), body, x0, length: layer.length, detailMesh });
    x = x0 - layer.gapAfter;
  });

  // Centre the composition on its visual middle
  const box = new THREE.Box3().setFromObject(composition);
  const centre = box.getCenter(new THREE.Vector3());
  composition.children.forEach((c) => c.position.sub(centre));
  parts.forEach((p) => p.base.copy(p.group.position));
  const copperTipLocal = new THREE.Vector3(COND_FRONT, 0, 0).sub(centre);
  const CLOSED = { x0: condBack + 0.05, x1: COND_FRONT + 0.01 };

  /* ── Rig ── */
  const axisG = new THREE.Group(); // fixed diagonal axis
  axisG.add(composition);
  const turn = new THREE.Group(); // pointer-driven rotation
  turn.add(axisG);
  const rig = new THREE.Group(); // framing, float, entrance
  rig.add(turn);
  scene.add(rig);

  // Diagonal axis: copper end comes forward and toward the text side,
  // outer sheath recedes up and away on the outer side.
  const aim = new THREE.Vector3(-0.8 * dir, -0.34, 0.5).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const yAxis = up.clone().sub(aim.clone().multiplyScalar(up.dot(aim))).normalize();
  const zAxis = new THREE.Vector3().crossVectors(aim, yAxis);
  axisG.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(aim, yAxis, zAxis));

  // Soft contact shadow beneath the composition
  const shadowTex = keep(shadowTexture());
  const shadow = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(1, 1)),
    keep(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.75 })),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(11, 3.4, 1);
  rig.add(shadow);

  /* Framing per breakpoint */
  let frame = { x: 4.9, y: 0, s: 1 };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const a = camera.aspect;
    if (a < 0.8) frame = { x: 0.3, y: -3.3, s: 0.42 };
    else if (a < 1.25) frame = { x: 2.2, y: -2.3, s: 0.56 };
    else if (a < 1.6) frame = { x: 4.1, y: -0.6, s: 0.62 };
    else frame = { x: 5.1, y: -0.3, s: 0.78 };
    rig.scale.setScalar(frame.s);
    shadow.position.set(0, -3.1, -1);
    invalidate(2);
  };

  /* ── Motion ── */
  const yaw = new Spring(10, 5.2);
  const pitch = new Spring(10, 5.2);
  const spread = new Spring(9, 5); // per-layer parallax along the axis
  const hover = new Spring(8, 5.5);
  let pointer: { x: number; y: number } | null = null;
  let dragYaw = 0;
  let lastDrag = -Infinity;
  let scroll = 0;
  let start = performance.now();
  // Opening sequence: the cable appears closed, then is "stripped" layer by layer,
  // outer sheath first, each layer gliding back to its place in the exploded view.
  const INTRO = reducedMotion ? 0 : 1.1; // fade/settle of the closed cable
  const HOLD = 0.55; // closed cable rests a moment
  const STAGGER = 0.38; // between layers
  const REVEAL = 1.5; // each layer's glide
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const revealAt = (index: number, t: number) => {
    if (reducedMotion) return 1;
    const order = LAYERS.length - index; // sheath (outermost) first
    const t0 = INTRO + HOLD + order * STAGGER;
    return easeInOut(THREE.MathUtils.clamp((t - t0) / REVEAL, 0, 1));
  };
  const sequenceEnd = reducedMotion ? 0 : INTRO + HOLD + (LAYERS.length - 1) * STAGGER + REVEAL;
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
  const tmp = new THREE.Vector3();

  let running = true;
  let raf = 0;
  let last = performance.now();
  let lastRender = 0;
  let forceFrames = 2;
  let contextLost = false;
  function invalidate(n = 1) {
    forceFrames = Math.max(forceFrames, n);
    if (running && !raf && !contextLost) raf = requestAnimationFrame(loop);
  }

  function loop(now: number) {
    raf = 0;
    if (contextLost) return;
    const elapsed = Math.min((now - last) / 1000, 0.25);
    last = now;
    const steps = Math.max(1, Math.ceil(elapsed / (1 / 120)));
    const dt = elapsed / steps;
    const t = (now - start) / 1000;

    // Targets from the pointer (position-based → elegant, never spins away)
    const px = pointer?.x ?? 0;
    const py = pointer?.y ?? 0;
    if (now - lastDrag > 1200) dragYaw *= Math.exp(-elapsed * 1.5); // touch: ease back
    yaw.target = px * 0.42 + dragYaw;
    pitch.target = py * 0.22;
    spread.target = pointer ? px * 0.5 : 0;

    // Hover: is the cursor near the composition on screen?
    let near = 0;
    if (pointer) {
      rig.getWorldPosition(tmp).project(camera);
      const d = Math.hypot(px - tmp.x, (py - -tmp.y) * 0.8);
      near = THREE.MathUtils.clamp(1 - (d - 0.25) / 0.45, 0, 1);
    }
    hover.target = near;
    for (let i = 0; i < steps; i++) {
      yaw.step(dt);
      pitch.step(dt);
      spread.step(dt);
      hover.step(dt);
    }

    const k = INTRO ? easeOut(Math.min(1, Math.max(0, (t - 0.1) / INTRO))) : 1;
    const breathe = reducedMotion ? 0 : 1;

    turn.rotation.set(pitch.value, yaw.value + (1 - k) * -0.25 * dir, 0);
    rig.position.set(
      frame.x * dir + (1 - k) * 1.2 * dir,
      frame.y + breathe * Math.sin(t * 0.55) * 0.12 + scroll * 1.1,
      0,
    );

    // Layers: assemble from a tighter stack on entrance, then float independently
    parts.forEach((p) => {
      // r: 0 = closed cable, 1 = exploded. Independent motion only once separated.
      // (the conductor follows the innermost layer, which is revealed last)
      const r = revealAt(p.body ? p.index : 1, t);
      if (p.body && p.x0 !== undefined && p.length) {
        const a0 = THREE.MathUtils.lerp(CLOSED.x0, p.x0, r);
        const a1 = THREE.MathUtils.lerp(CLOSED.x1, p.x0 + p.length, r);
        p.body.position.x = a0;
        p.body.scale.x = (a1 - a0) / p.length;
        if (p.detailMesh) p.detailMesh.visible = r > 0.97;
      }
      const along = r * spread.value * (p.index - 2.5) * 0.12;
      const bob = r * breathe * Math.sin(t * 0.7 + p.phase) * 0.05 * (p.index ? 1 : 0.5);
      p.group.position.set(p.base.x + along, p.base.y + bob, p.base.z);
      p.group.rotation.x = r * breathe * Math.sin(t * 0.35 + p.phase) * 0.06;
    });

    // Lighting follows the pointer; reflections bloom on hover
    const h = hover.value;
    sweep.intensity = 90 * h;
    sweep.position.set(px * 9, -py * 6 + 2, 9);
    scene.environmentIntensity = ENV_BASE + 0.4 * h;
    copperBounce.position.copy(composition.localToWorld(tmp.copy(copperTipLocal)).add(new THREE.Vector3(0.6 * dir, 0.8, 1.6)));
    copperBounce.intensity = 25 + 20 * h;

    const moving = !(yaw.settled && pitch.settled && spread.settled && hover.settled) || t < sequenceEnd + 0.1;
    const minGap = moving || forceFrames > 0 ? 0 : reducedMotion ? Infinity : 33;
    if (now - lastRender >= minGap) {
      renderer.render(scene, camera);
      lastRender = now;
      if (forceFrames > 0) forceFrames--;
    }
    if (running && (moving || !reducedMotion || forceFrames > 0)) raf = requestAnimationFrame(loop);
  }

  // If the browser drops the GPU context (memory pressure, background tab, fast
  // scrolling on some GPUs), keep the canvas, then rebuild what three.js can't
  // restore by itself and redraw.
  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const onContextRestored = () => {
    contextLost = false;
    buildEnvironment();
    renderer.shadowMap.needsUpdate = true;
    resize();
    last = performance.now();
    invalidate(3);
  };
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  raf = requestAnimationFrame(loop);

  return {
    setPointer: (x, y = 0) => {
      pointer = x === null ? null : { x, y };
      invalidate();
    },
    nudge: (dx) => {
      lastDrag = performance.now();
      dragYaw = THREE.MathUtils.clamp(dragYaw + (dx / (canvas.clientWidth || 400)) * 2.2, -0.9, 0.9);
      invalidate();
    },
    setScroll: (p) => {
      scroll = p;
      invalidate();
    },
    setRunning: (r) => {
      if (r === running) return;
      running = r;
      if (r) {
        last = performance.now();
        forceFrames = Math.max(forceFrames, 2);
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        loop(last); // draw immediately, then continue on rAF
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    dispose: () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      envTexture?.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      start = 0;
    },
  };
}

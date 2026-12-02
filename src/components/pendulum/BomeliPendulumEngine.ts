import * as THREE from "three";

export interface BomeliPendulumOptions {
  questions?: { text: string; link?: string }[];
  answer?: string;
  answerLink?: string;
  colors?: {
    bg: string;     // Forest Green #10291B
    bg2: string;    // Botanical Green #24442E
    ink: string;    // Champagne Gold #D7C49A
    paper: string;  // Warm Ivory #F7F6F1
    tile: string;
  };
  wipe?: boolean;
  speed?: number;
  tileScale?: number;
  bottleTextureUrl?: string;
}

export const DEFAULTS: BomeliPendulumOptions = {
  questions: [
    { text: "Ready for a Fresh Start?", link: "#product" },
    { text: "Discover Your Daily Ritual.", link: "#product" },
    { text: "A Better Cleansing Experience.", link: "#product" },
  ],
  answer: "Meet BOMELI.",
  answerLink: "#product",
  colors: {
    bg: "#10291B",
    bg2: "#24442E",
    ink: "#D7C49A",
    paper: "#F7F6F1",
    tile: "#10291B",
  },
  wipe: true,
  speed: 0.95,
  tileScale: 1.05,
  bottleTextureUrl: "/brand/bomeli-real-bottle-clean.png",
};

export function createBomeliPendulum(el: HTMLElement, options: BomeliPendulumOptions = {}) {
  let cfg = { ...DEFAULTS, ...options, colors: { ...DEFAULTS.colors, ...(options.colors || {}) } };
  const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lineQ = el.querySelector(".pd-bomeli-q") as HTMLElement | null;
  const lineA = el.querySelector(".pd-bomeli-a") as HTMLElement | null;
  const qText = el.querySelector("[data-q]") as HTMLElement | null;
  const aText = el.querySelector("[data-a]") as HTMLElement | null;
  const sr = el.querySelector("[data-sr]") as HTMLElement | null;
  const svg = el.querySelector(".pd-bomeli-cord") as SVGSVGElement | null;
  const cord = svg?.querySelector("line") as SVGLineElement | null;
  const knotDot = svg?.querySelector("circle") as SVGCircleElement | null;
  const shadow = el.querySelector(".pd-bomeli-shadow") as HTMLElement | null;
  const wipe = el.querySelector(".pd-bomeli-wipe") as HTMLElement | null;
  const grab = el.querySelector(".pd-bomeli-grab") as HTMLElement | null;
  const hit = el.querySelector(".pd-bomeli-hit") as HTMLElement | null;
  const canvas = el.querySelector("canvas.pd-bomeli-gl") as HTMLCanvasElement;

  let questions = cfg.questions || [];

  // Three.js renderer
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    el.classList.add("pd-still");
    return { update() {}, destroy() {} };
  }

  renderer.setPixelRatio(Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);

  // Soft directional & bounce lights
  const dirLight1 = new THREE.DirectionalLight(0xfff7ee, 1.8);
  dirLight1.position.set(-1.2, 2.5, 3.0);
  scene.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0xd7c49a, 1.2);
  dirLight2.position.set(2.0, -1.0, 2.0);
  scene.add(dirLight2);

  const ambient = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(ambient);

  // Pendulum Group (Bottle assembly hanging from loop)
  const pendulumGroup = new THREE.Group();
  scene.add(pendulumGroup);

  // Champagne Gold Cord Loop Ring
  const hoopMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#D7C49A"),
    metalness: 0.9,
    roughness: 0.2,
  });
  const hoopGeo = new THREE.TorusGeometry(0.08, 0.02, 16, 32);
  const hoop = new THREE.Mesh(hoopGeo, hoopMat);
  hoop.position.set(0, 1.35, 0);
  pendulumGroup.add(hoop);

  // Knot connection point at the very top of the gold loop
  const loopTop = new THREE.Vector3(0, 1.43, 0);

  // Actual Real BOMELI Bottle photograph (aspect ratio 215 / 578 = ~0.372)
  const bottleAspect = 215 / 578;
  const bottleHeight = 2.65;
  const bottleWidth = bottleHeight * bottleAspect;

  const textureLoader = new THREE.TextureLoader();
  const bottleTex = textureLoader.load(cfg.bottleTextureUrl || "/brand/bomeli-real-bottle-clean.png");
  bottleTex.colorSpace = THREE.SRGBColorSpace;
  bottleTex.generateMipmaps = true;

  // Front facing photorealistic high-res cutout of the actual BOMELI bottle
  const bottleMat = new THREE.MeshBasicMaterial({
    map: bottleTex,
    transparent: true,
    alphaTest: 0.01,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const bottleMesh = new THREE.Mesh(new THREE.PlaneGeometry(bottleWidth, bottleHeight), bottleMat);
  bottleMesh.position.set(0, 0, 0.01);
  pendulumGroup.add(bottleMesh);

  let q = 0;
  function apply() {
    const { bg, bg2, ink, paper, tile } = cfg.colors!;
    const s = el.style;
    s.setProperty("--pd-bg", bg);
    s.setProperty("--pd-bg2", bg2);
    s.setProperty("--pd-ink", ink);
    s.setProperty("--pd-paper", paper);
    s.setProperty("--pd-tile", tile);
    s.setProperty("--pd-cord", "#D7C49A");

    questions = cfg.questions || [{ text: "Ready for a Fresh Start?", link: "#product" }];
    q %= questions.length;
    if (qText) qText.textContent = questions[q].text;
    if (aText) aText.textContent = cfg.answer || "Meet BOMELI.";
    if (sr) sr.textContent = `${questions.map((x) => x.text).join(" ")} ${cfg.answer}`;
    widest = null;
  }

  let W = 1, H = 1, phone = false, pivot = { x: 0, y: 0 }, L = 0, amp = 0, tileSize = 110, widest: any = null;
  const inkBox = (n: Node) => {
    const rg = document.createRange();
    rg.selectNodeContents(n);
    return rg.getBoundingClientRect();
  };

  const tileSizeFor = () =>
    Math.min(phone ? Math.min(W * 0.24, 95) : Math.min(Math.max(W * 0.09, 105), 150), H * 0.22) *
    (cfg.tileScale || 1);

  const pivotY = () => -H * (phone ? 1.6 : 1.1);

  function measureAll() {
    if (!qText || !aText) return;
    const hr = el.getBoundingClientRect();
    const keep = qText.textContent;
    let l = 1e9, rr = -1e9, t = 1e9, b = -1e9;
    const take = (x: DOMRect) => {
      l = Math.min(l, x.left - hr.left);
      rr = Math.max(rr, x.right - hr.left);
      t = Math.min(t, x.top - hr.top);
      b = Math.max(b, x.bottom - hr.top);
    };
    for (const x of questions) {
      qText.textContent = x.text;
      take(inkBox(qText));
    }
    qText.textContent = keep;
    take(inkBox(aText));
    widest = { l, r: rr, t, b };
  }

  function textBox() {
    if (widest) return widest;
    el.style.setProperty("--pd-shrink", "1");
    measureAll();
    return widest || { l: 0, r: W, t: H * 0.25, b: H * 0.45 };
  }

  function layout() {
    W = el.clientWidth || window.innerWidth;
    H = el.clientHeight || window.innerHeight;
    phone = W < 768;
    widest = null;
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.top = 0;
    camera.bottom = -H;
    camera.updateProjectionMatrix();
    svg?.setAttribute("viewBox", `0 0 ${W} ${H}`);
    fit(true);
  }

  function fit(snap?: boolean) {
    tileSize = tileSizeFor();
    const tb = textBox();
    pivot = { x: W / 2, y: pivotY() };
    const Lt = tb.b + tileSize * 1.35 - pivot.y;
    let a = Math.atan((Math.max(W / 2 - tb.l, tb.r - W / 2) + (phone ? 20 : 40)) / Math.max(1, tb.t - pivot.y));
    a = Math.min(a, Math.asin(Math.min(0.92, (W / 2 - tileSize * (phone ? 0.6 : 0.8)) / Lt)));
    L = snap || !L ? Lt : L + (Lt - L) * 0.15;
    amp = snap || !amp ? a : amp + (a - amp) * 0.15;
  }

  const ro = new ResizeObserver(() => layout());
  ro.observe(el);

  let phase = 0, kick = 0, kickV = 0, theta = 0, omega = 0, lastSide = 1, dragging: any = null, hist: any[] = [];
  function step(dt: number) {
    phase += (Math.PI * 2 * dt) / (3.6 / (cfg.speed || 1));
    const steady = REDUCED ? 0 : amp * Math.sin(phase);
    if (dragging) {
      kick = dragging.theta - steady;
      kickV = 0;
    } else {
      kickV += (-kick * 6.5 - kickV * 1.05) * dt;
      kick += kickV * dt;
    }
    const prev = theta;
    theta = Math.max(-1.1, Math.min(1.1, steady + kick));
    omega = (theta - prev) / Math.max(1e-4, dt);
  }

  function half(dx: number, dy: number, keepRight: boolean) {
    const pts = [[0, 0], [W, 0], [W, H], [0, H]];
    const out: number[][] = [];
    const px = pivot.x, py = pivot.y;
    const side = (x: number, y: number) => (dx * (y - py) - dy * (x - px)) * (keepRight ? -1 : 1);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      const sa = side(a[0], a[1]), sb = side(b[0], b[1]);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return out.length ? `polygon(${out.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})` : "polygon(0 0,0 0,0 0)";
  }

  const local = (e: PointerEvent) => {
    const b = el.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top };
  };
  const down = (e: PointerEvent) => {
    dragging = { theta };
    hist = [];
    if (grab) grab.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const p = local(e);
    dragging.theta = Math.atan2(p.x - pivot.x, p.y - pivot.y);
    hist.push({ t: performance.now(), a: dragging.theta });
    if (hist.length > 6) hist.shift();
  };
  const release = () => {
    if (!dragging) return;
    const v = hist.length > 1 ? (hist[hist.length - 1].a - hist[0].a) / Math.max(0.016, (hist[hist.length - 1].t - hist[0].t) / 1000) : 0;
    dragging = null;
    kickV = Math.max(-6, Math.min(6, v));
  };

  grab?.addEventListener("pointerdown", down);
  grab?.addEventListener("pointermove", move);
  grab?.addEventListener("pointerup", release);
  grab?.addEventListener("pointercancel", release);

  let lastHref = "";
  const setLink = (showingQ: boolean) => {
    const href = (showingQ && questions[q]?.link) || cfg.answerLink || "#";
    if (href !== lastHref && hit) {
      hit.setAttribute("href", href);
      lastHref = href;
    }
    if (hit) hit.setAttribute("aria-label", showingQ ? (questions[q]?.text || "") : (cfg.answer || ""));
  };

  let visible = true, raf = 0, last = performance.now(), alive = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf && alive) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });
  io.observe(el);

  function frame(now: number) {
    raf = 0;
    if (!visible || !alive) return;
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;

    fit(false);
    step(dt);

    const tx = pivot.x + Math.sin(theta) * L;
    const ty = pivot.y + Math.cos(theta) * L;

    // Smooth pendulum bottle placement & realistic swing tilt
    pendulumGroup.position.set(tx, -ty, 0);
    pendulumGroup.scale.setScalar(tileSize);
    pendulumGroup.rotation.set(0.03 + omega * 0.015, -theta * 0.35 + omega * 0.04, theta);
    pendulumGroup.updateMatrixWorld();

    const k = loopTop.clone().applyMatrix4(pendulumGroup.matrixWorld);
    const kx = k.x, ky = -k.y;

    if (cord) {
      cord.setAttribute("x1", String(pivot.x));
      cord.setAttribute("y1", String(pivot.y));
      cord.setAttribute("x2", String(kx));
      cord.setAttribute("y2", String(ky));
    }
    if (knotDot) {
      knotDot.setAttribute("cx", String(kx));
      knotDot.setAttribute("cy", String(ky));
    }

    const len = Math.hypot(kx - pivot.x, ky - pivot.y) || 1;
    const dx = (kx - pivot.x) / len;
    const dy = (ky - pivot.y) / len;

    const qClip = half(dx, dy, true);
    if (lineQ) lineQ.style.clipPath = qClip;
    if (lineA) lineA.style.clipPath = half(dx, dy, false);
    if (wipe) wipe.style.clipPath = cfg.wipe ? qClip : "";

    const side = Math.sign(omega);
    if (side < 0 && lastSide > 0 && theta > amp * 0.52 && !dragging && questions.length > 1) {
      q = (q + 1) % questions.length;
      if (qText) qText.textContent = questions[q].text;
    }
    if (side) lastSide = side;

    setLink(theta > 0);

    // Realistic drop shadow beneath bottle
    if (shadow) {
      shadow.style.width = `${tileSize * 0.8}px`;
      shadow.style.height = `${tileSize * 1.8}px`;
      shadow.style.transform = `translate(${tx - tileSize * 0.4}px, ${ty - tileSize * 0.2}px) rotate(${theta}rad)`;
    }
    if (grab) {
      grab.style.width = `${tileSize * 1.2}px`;
      grab.style.height = `${tileSize * 2.4}px`;
      grab.style.transform = `translate(${tx - tileSize * 0.6}px, ${ty - tileSize * 1.0}px)`;
    }

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  apply();
  layout();
  el.classList.add("pd-on");
  raf = requestAnimationFrame(frame);

  return {
    update(next: Partial<BomeliPendulumOptions> = {}) {
      const restart = next.questions !== undefined;
      cfg = { ...cfg, ...next, colors: { ...cfg.colors, ...(next.colors || {}) } };
      if (restart) q = 0;
      apply();
      layout();
    },
    destroy() {
      alive = false;
      el.classList.remove("pd-on");
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      grab?.removeEventListener("pointerdown", down);
      grab?.removeEventListener("pointermove", move);
      grab?.removeEventListener("pointerup", release);
      grab?.removeEventListener("pointercancel", release);
      hoopGeo.dispose();
      hoopMat.dispose();
      bottleMesh.geometry.dispose();
      bottleMat.dispose();
      bottleTex.dispose();
      renderer.dispose();
    },
  };
}

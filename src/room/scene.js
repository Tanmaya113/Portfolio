// The room at 2 am. Everything is built from simple shapes, so there are no models to download.
import {
  ACESFilmicToneMapping, AdditiveBlending, BoxGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight,
  Group, HemisphereLight, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry,
  PointLight, Raycaster, Scene, SphereGeometry, SRGBColorSpace, TextureLoader, TorusGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { DEMO, EXPERIENCE, SHELF } from "../data.js";
import { listen } from "./bus.js";
import * as paint from "./paint.js";
import picks from "../assets/moviesphere-picks.webp";

const { clamp, damp, lerp, smoothstep } = MathUtils;

// Where the camera looks for each page section: what to look at, from which side, and how much must fit.
const VIEWS = {
  hero: { at: [0.15, 1.15, 0.8], from: [0.5, 0.4, 1], fit: [6.3, 3.6] },
  evident: { at: [0, 1.2, 0.34], from: [0.1, 0.06, 1], fit: [1.3, 0.95] },
  moviesphere: { at: [2.25, 1.02, 0.3], from: [-0.12, 0.08, 1], fit: [1.5, 1.1] },
  more: { at: [-2.75, 1.63, 1.9], from: [1, 0.12, 0.08], fit: [1.8, 0.8] },
  experience: { at: [0, 2.2, 0.05], from: [-0.1, -0.08, 1], fit: [1.5, 1] },
  education: { at: [-2.75, 2.15, 1.9], from: [1, 0.05, 0.12], fit: [1.8, 1] },
  skills: { at: [-2.75, 0.98, 1.9], from: [1, 0.1, -0.08], fit: [1.8, 1.15] },
  terminal: { at: [0.88, 0.94, 0.48], from: [-0.3, 0.32, 1], fit: [0.8, 0.6] },
  contact: { at: [-1.95, 1.68, 0], from: [0.16, 0.02, 1], fit: [1.7, 1.9] },
};
const FOV = 36;

export function createRoom(el, { onReady, onTime, still }) {
  const small = window.innerWidth < 860;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ canvas: el, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: still });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = !small;
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.05, 40);
  const nightSky = new Color("#081a1d");
  const dawnSky = new Color("#40353f");
  scene.background = nightSky.clone();

  /* ---------- helpers ---------- */
  const cache = {};
  const mat = (color, rough = 0.8) => (cache[color + rough] ??= new MeshStandardMaterial({ color, roughness: rough }));
  const glow = (map) => new MeshBasicMaterial({ map, toneMapped: false });
  const add = (parent, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const m = new Mesh(geo, material);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = m.receiveShadow = !material.isMeshBasicMaterial;
    parent.add(m);
    return m;
  };
  const box = (w, h, d, r = 0.015) => (r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new BoxGeometry(w, h, d));
  const rod = (r, h, r2 = r, n = 24) => new CylinderGeometry(r2, r, h, n);
  const group = (x, y, z, ry = 0, go) => {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    g.userData.go = go;
    scene.add(g);
    return g;
  };

  /* ---------- shell ---------- */
  const wall = mat("#2a7272", 0.95);
  // Back wall with a real hole for the window.
  add(scene, box(0.5, 3, 0.12, 0), wall, -2.85, 1.5, -0.06);
  add(scene, box(4.75, 3, 0.12, 0), wall, 1.0, 1.5, -0.06);
  add(scene, box(1.3, 0.95, 0.12, 0), wall, -1.97, 0.475, -0.06);
  add(scene, box(1.3, 0.55, 0.12, 0), wall, -1.97, 2.725, -0.06);
  add(scene, box(0.12, 3, 4.12, 0), mat("#246464", 0.95), -3.12, 1.5, 1.94);
  add(scene, box(6.55, 0.14, 4.12, 0), mat("#4a2c20"), 0.1, -0.08, 1.94);
  for (let i = 0; i < 13; i++) add(scene, box(6.4, 0.02, 0.29, 0), mat(i % 3 ? "#8a5638" : "#7a4a30", 0.6), 0.12, 0, 0.17 + i * 0.306);
  add(scene, box(6.4, 0.1, 0.03, 0), mat("#184a4b"), 0.15, 0.06, 0.015);
  add(scene, rod(1.05, 0.02, 1.05, 48), mat("#d9553e", 1), 0.35, 0.02, 2.3);
  add(scene, rod(0.82, 0.022, 0.82, 48), mat("#f0a184", 1), 0.35, 0.022, 2.3);
  add(scene, rod(0.62, 0.024, 0.62, 48), mat("#d9553e", 1), 0.35, 0.024, 2.3);

  /* ---------- window ---------- */
  const win = group(-1.97, 1.7, 0, 0, "contact");
  const night = paint.canvas(640, 760, paint.sky);
  const dawn = paint.canvas(640, 760, paint.sky);
  night.paint(false);
  dawn.paint(true);
  add(win, new PlaneGeometry(1.9, 2.25), glow(night.texture), 0, 0, -0.3);
  const dawnPane = add(win, new PlaneGeometry(1.9, 2.25), new MeshBasicMaterial({ map: dawn.texture, transparent: true, opacity: 0, toneMapped: false }), 0, 0, -0.29);
  const frame = mat("#f3e6d3");
  for (const x of [-0.65, 0, 0.65]) add(win, box(x ? 0.07 : 0.035, 1.56, 0.1), frame, x, 0, 0);
  for (const y of [-0.75, 0.75]) add(win, box(1.37, 0.07, 0.1), frame, 0, y, 0);
  add(win, box(1.5, 0.05, 0.26), frame, 0, -0.79, 0.08);
  add(win, rod(0.02, 1.9), mat("#3b2a22"), 0, 0.93, 0.12, 0, 0, Math.PI / 2);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) add(win, rod(0.045, 1.75), mat("#e8785a", 1), side * (0.62 + i * 0.062), 0.05, 0.12 + (i % 2) * 0.03);
  // sill plant
  add(win, rod(0.06, 0.12, 0.08), mat("#d9553e"), -0.34, -0.7, 0.11);
  for (let i = 0; i < 7; i++) add(win, new ConeGeometry(0.022, 0.26, 6), mat("#4f9b62"), -0.34 + Math.sin(i * 2.2) * 0.05, -0.55, 0.11 + Math.cos(i * 2.2) * 0.04, Math.cos(i * 2.2) * 0.4, 0, -Math.sin(i * 2.2) * 0.45);
  const beam = add(scene, new PlaneGeometry(1.5, 2.4), new MeshBasicMaterial({ color: "#ffb27a", transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }), -1.6, 0.035, 1.5, -Math.PI / 2, 0, -0.25);

  /* ---------- desk ---------- */
  const wood = mat("#d1935f", 0.55);
  const dark = mat("#20282b", 0.45);
  const desk = group(0, 0, 0);
  add(desk, box(2.5, 0.06, 0.82), wood, 0, 0.74, 0.46);
  for (const x of [-1.15, 1.15]) for (const z of [0.12, 0.8]) add(desk, rod(0.025, 0.72, 0.035), dark, x, 0.36, z);
  add(desk, box(0.5, 0.5, 0.6), mat("#f3e6d3"), -0.85, 0.46, 0.42);
  for (const y of [0.34, 0.58]) { add(desk, box(0.44, 0.2, 0.02), mat("#e6d3ba"), -0.85, y, 0.73); add(desk, box(0.12, 0.02, 0.03), dark, -0.85, y + 0.04, 0.75); }

  const monitor = group(0, 0, 0, 0, "evident");
  add(monitor, box(1.16, 0.7, 0.05, 0.03), dark, 0, 1.24, 0.3);
  add(monitor, box(0.07, 0.3, 0.04), dark, 0, 0.92, 0.26);
  add(monitor, box(0.36, 0.02, 0.22), dark, 0, 0.78, 0.3);
  const evidentScreen = paint.canvas(1024, 592, paint.evident);
  add(monitor, new PlaneGeometry(1.1, 0.636), glow(evidentScreen.texture), 0, 1.24, 0.3265);
  add(monitor, box(0.52, 0.025, 0.17), mat("#f3e6d3"), -0.02, 0.785, 0.66);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) add(monitor, box(0.034, 0.014, 0.03, 0), mat((r * 5 + c) % 11 ? "#fffaf0" : "#d9553e"), -0.24 + c * 0.04, 0.802, 0.605 + r * 0.037);
  add(monitor, new SphereGeometry(0.04, 20, 12), mat("#f3e6d3"), 0.35, 0.78, 0.67).scale.set(0.8, 0.6, 1.25);

  const lap = group(0.88, 0.775, 0.5, -0.3, "terminal");
  add(lap, box(0.46, 0.018, 0.3), mat("#b9c4c6", 0.35), 0, 0.005, 0);
  add(lap, box(0.38, 0.004, 0.14, 0), dark, 0, 0.016, -0.03);
  const lid = new Group();
  lid.position.set(0, 0.012, -0.15);
  lid.rotation.x = -0.28;
  lap.add(lid);
  add(lid, box(0.46, 0.3, 0.014), mat("#b9c4c6", 0.35), 0, 0.15, 0);
  const lapScreen = paint.canvas(720, 450, paint.laptop);
  add(lid, new PlaneGeometry(0.43, 0.268), glow(lapScreen.texture), 0, 0.152, 0.0085);

  const lamp = group(-0.98, 0.77, 0.32, 0, "lamp");
  const red = mat("#d9553e", 0.4);
  add(lamp, rod(0.09, 0.025), red, 0, 0.012, 0);
  add(lamp, rod(0.012, 0.42), red, -0.05, 0.21, 0, 0, 0, 0.24);
  add(lamp, rod(0.012, 0.36), red, 0.04, 0.5, 0.03, 0.15, 0, -0.9);
  add(lamp, new CylinderGeometry(0.045, 0.12, 0.15, 28, 1, true), new MeshStandardMaterial({ color: "#d9553e", side: 2, roughness: 0.4 }), 0.2, 0.55, 0.06, 0.1, 0, 0.35);
  const bulb = add(lamp, new SphereGeometry(0.04, 16, 12), new MeshBasicMaterial({ color: "#ffe2b0" }), 0.215, 0.51, 0.065);

  const mug = group(-0.52, 0.77, 0.7);
  add(mug, rod(0.038, 0.09, 0.042), mat("#f3e6d3", 0.4), 0, 0.045, 0);
  add(mug, new CircleGeometry(0.036, 24), mat("#8a5230", 0.3), 0, 0.086, 0, -Math.PI / 2);
  add(mug, new TorusGeometry(0.026, 0.008, 8, 20), mat("#f3e6d3", 0.4), -0.045, 0.045, 0);

  /* ---------- chair, pushed back ---------- */
  const chair = group(1.25, 0, 2.05, -2.5);
  const seat = mat("#e0a23c", 0.9);
  add(chair, box(0.5, 0.09, 0.48, 0.04), seat, 0, 0.48, 0);
  add(chair, box(0.46, 0.55, 0.08, 0.04), seat, 0, 0.86, -0.24, -0.12);
  add(chair, box(0.06, 0.3, 0.03), dark, 0, 0.58, -0.25);
  add(chair, rod(0.03, 0.34), dark, 0, 0.27, 0);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    add(chair, box(0.28, 0.03, 0.045), dark, Math.cos(a) * 0.14, 0.09, Math.sin(a) * 0.14, 0, -a, 0);
    add(chair, new SphereGeometry(0.032, 12, 8), dark, Math.cos(a) * 0.27, 0.045, Math.sin(a) * 0.27);
  }

  /* ---------- pinboard: work experience ---------- */
  const board = group(0, 2.2, 0.02, 0, "experience");
  add(board, box(1.42, 0.86, 0.04), wood, 0, 0, 0);
  add(board, box(1.34, 0.78, 0.045, 0), mat("#b87a4a", 1), 0, 0, 0.002);
  const notes = EXPERIENCE.map((job, i) => {
    const p = paint.canvas(512, 420, paint.note);
    const redraw = () => p.paint({ title: job.org, lines: job.note, color: ["#ffe9a8", "#bfe8e0"][i] });
    add(board, box(0.58, 0.476, 0.004, 0), mat("#efe3c8"), [-0.33, 0.33][i], [0.06, -0.05][i], 0.028, 0, 0, [0.05, -0.04][i]);
    add(board, new PlaneGeometry(0.58, 0.476), new MeshStandardMaterial({ map: p.texture, roughness: 1 }), [-0.33, 0.33][i], [0.06, -0.05][i], 0.031, 0, 0, [0.05, -0.04][i]);
    add(board, new SphereGeometry(0.02, 14, 10), red, [-0.33, 0.33][i], [0.26, 0.15][i], 0.045);
    return redraw;
  });

  /* ---------- wall clock ---------- */
  const clock = group(1.18, 2.35, 0.02);
  add(clock, rod(0.2, 0.04, 0.2, 40), red, 0, 0, 0, Math.PI / 2);
  add(clock, new CircleGeometry(0.17, 40), mat("#fff6e6"), 0, 0, 0.022);
  for (let i = 0; i < 12; i++) add(clock, box(0.01, 0.028, 0.004, 0), dark, Math.sin((i * Math.PI) / 6) * 0.145, Math.cos((i * Math.PI) / 6) * 0.145, 0.025, 0, 0, (-i * Math.PI) / 6);
  const hands = [[0.085, 0.016], [0.13, 0.01]].map(([len, w], i) => {
    const g = new Group();
    add(g, box(w, len, 0.005, 0), dark, 0, len / 2, 0.03 + i * 0.006);
    clock.add(g);
    return g;
  });

  /* ---------- TV: MovieSphere ---------- */
  const tv = group(2.25, 0, 0.3, 0, "moviesphere");
  add(tv, box(1.55, 0.42, 0.42, 0.02), wood, 0, 0.3, 0);
  for (const x of [-0.65, 0.65]) add(tv, rod(0.018, 0.1, 0.025), dark, x, 0.05, 0);
  for (const x of [-0.38, 0.38]) add(tv, box(0.7, 0.32, 0.02), mat("#e2aa78", 0.55), x, 0.3, 0.21);
  add(tv, box(1.36, 0.86, 0.06, 0.03), dark, 0, 1.03, 0);
  add(tv, box(0.5, 0.03, 0.2), dark, 0, 0.53, 0);
  const film = new TextureLoader().load(picks, () => redraw());
  film.colorSpace = SRGBColorSpace;
  film.anisotropy = 8;
  add(tv, new PlaneGeometry(1.28, 0.79), glow(film), 0, 1.035, 0.0315);
  const plant = group(2.95, 0, 1.0);
  add(plant, rod(0.12, 0.28, 0.17), mat("#f3e6d3"), 0, 0.14, 0);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, tilt = 0.25 + (i % 4) * 0.17;
    const leaf = add(plant, new SphereGeometry(0.1, 12, 8), mat(i % 2 ? "#4f9b62" : "#3c8253"), Math.cos(a) * tilt * 0.55, 0.72 - tilt * 0.3 + (i % 3) * 0.13, Math.sin(a) * tilt * 0.55, 0, -a, -tilt * 1.5);
    leaf.scale.set(0.55, 2.4, 0.18);
  }

  /* ---------- shelf: toys for projects, books for skills ---------- */
  const shelf = group(-2.86, 0, 1.9, Math.PI / 2);
  const shelfWood = mat("#a9683f", 0.65);
  for (const x of [-0.82, 0.82]) add(shelf, box(0.05, 1.96, 0.34), shelfWood, x, 0.98, 0);
  for (const y of [0.1, 0.55, 1.0, 1.45, 1.94]) add(shelf, box(1.68, 0.045, 0.34), shelfWood, 0, y, 0);
  add(shelf, box(1.64, 1.9, 0.02, 0), mat("#6d3f27"), 0, 1, -0.16);
  const row = (y, h, go) => {
    const g = new Group();
    g.position.set(0, y, 0);
    g.userData.go = go;
    shelf.add(g);
    const hit = add(g, new PlaneGeometry(1.6, h), new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 0, h / 2, 0.16);
    hit.castShadow = false;
    return g;
  };

  const toyRow = row(1.473, 0.42, "more");
  const toys = [-0.62, -0.31, 0, 0.31, 0.62].map((x) => {
    const g = new Group();
    g.position.set(x, 0, 0.03);
    toyRow.add(g);
    return g;
  });
  const cream = mat("#f3e6d3", 0.5), yellow = mat("#f2b93f", 0.5), blue = mat("#3f74d9", 0.5), steel = mat("#c8d2d4", 0.35);
  { // freight truck
    const t = toys[0];
    add(t, box(0.15, 0.12, 0.1), yellow, -0.03, 0.11, 0);
    add(t, box(0.06, 0.08, 0.1), red, 0.085, 0.085, 0);
    add(t, box(0.02, 0.035, 0.08, 0), steel, 0.108, 0.1, 0);
    for (const wx of [-0.07, 0, 0.085]) add(t, rod(0.024, 0.11), dark, wx, 0.026, 0, Math.PI / 2);
  }
  { // auction gavel
    const t = toys[1];
    add(t, rod(0.065, 0.025), shelfWood, 0, 0.0125, 0);
    add(t, rod(0.034, 0.11), wood, 0, 0.1, 0, 0, 0, Math.PI / 2 - 0.25);
    for (const s of [-1, 1]) add(t, rod(0.038, 0.014), yellow, s * 0.043, 0.1 + s * 0.011, 0, 0, 0, Math.PI / 2 - 0.25);
    add(t, rod(0.01, 0.19), wood, 0.03, 0.2, 0, 0, 0, -0.25);
  }
  { // film reel
    const t = toys[2];
    add(t, rod(0.105, 0.03, 0.105, 40), steel, 0, 0.115, 0, Math.PI / 2);
    for (let i = 0; i < 5; i++) add(t, rod(0.026, 0.034), dark, Math.cos(i * 1.257) * 0.062, 0.115 + Math.sin(i * 1.257) * 0.062, 0, Math.PI / 2);
    add(t, rod(0.014, 0.036), red, 0, 0.115, 0, Math.PI / 2);
    add(t, box(0.1, 0.014, 0.07), dark, 0, 0.007, 0);
  }
  { // cassette
    const t = toys[3];
    add(t, box(0.21, 0.135, 0.03), blue, 0, 0.075, 0, -0.12);
    add(t, box(0.17, 0.07, 0.032, 0), cream, 0, 0.09, 0.001, -0.12);
    for (const s of [-1, 1]) add(t, rod(0.02, 0.036), dark, s * 0.045, 0.085, 0.001, Math.PI / 2 - 0.12);
  }
  { // router
    const t = toys[4];
    add(t, box(0.2, 0.045, 0.12), dark, 0, 0.03, 0);
    for (const s of [-1, 1]) add(t, rod(0.007, 0.17), dark, s * 0.085, 0.13, -0.04, 0, 0, -s * 0.14);
    for (let i = 0; i < 4; i++) add(t, new SphereGeometry(0.006, 8, 6), new MeshBasicMaterial({ color: "#8ff0b4" }), -0.05 + i * 0.03, 0.032, 0.061);
  }

  const COVERS = [["#d9553e", "#fff6e6"], ["#f2b93f", "#2a1c10"], ["#f3e6d3", "#184a4b"], ["#3f74d9", "#ffffff"], ["#184a4b", "#ffd9a0"], ["#f0a184", "#3a1710"]];
  const bookRows = [row(1.023, 0.42, "skills"), row(0.573, 0.42, "skills")];
  const spines = SHELF.flatMap((names, r) => {
    const w = 1.56 / names.length;
    return names.map((name, i) => {
      const [color, ink] = COVERS[(i * 5 + r * 2) % COVERS.length];
      const h = 0.33 + ((i * 7 + r * 3) % 5) * 0.015;
      const p = paint.canvas(Math.round(w * 860), Math.round(h * 860), paint.spine);
      const x = -0.78 + w * (i + 0.5);
      add(bookRows[r], box(w - 0.006, h, 0.22, 0.006), mat(color), x, h / 2, 0);
      add(bookRows[r], new PlaneGeometry(w - 0.012, h - 0.008), new MeshStandardMaterial({ map: p.texture, roughness: 0.8 }), x, h / 2, 0.1115);
      return () => p.paint(name, color, ink);
    });
  });
  const boxes = row(0.123, 0.4);
  for (const [x, c] of [[-0.52, cream], [0, red], [0.52, cream]]) { add(boxes, box(0.46, 0.3, 0.27, 0.02), c, x, 0.15, 0); add(boxes, box(0.12, 0.03, 0.02), dark, x, 0.2, 0.14); }

  const top = row(1.963, 0.6, "education");
  add(top, rod(0.085, 0.09, 0.1), dark, -0.35, 0.17, 0); // graduation cap on two books
  add(top, box(0.36, 0.05, 0.25), blue, -0.35, 0.025, 0, 0, 0.1);
  add(top, box(0.32, 0.05, 0.23), cream, -0.35, 0.075, 0, 0, -0.08);
  add(top, box(0.32, 0.014, 0.32, 0.004), dark, -0.35, 0.225, 0, 0, 0.6);
  add(top, rod(0.005, 0.13), yellow, -0.2, 0.165, 0.09);
  add(top, rod(0.014, 0.05), yellow, -0.2, 0.09, 0.09);
  const gold = new MeshStandardMaterial({ color: "#f2b93f", roughness: 0.3, metalness: 0.35 }); // contest trophy
  add(top, box(0.15, 0.06, 0.13), dark, 0.32, 0.03, 0);
  add(top, rod(0.05, 0.03, 0.02), gold, 0.32, 0.075, 0);
  add(top, rod(0.014, 0.09), gold, 0.32, 0.12, 0);
  add(top, rod(0.03, 0.14, 0.09), gold, 0.32, 0.22, 0);
  for (const s of [-1, 1]) add(top, new TorusGeometry(0.045, 0.01, 8, 20), gold, 0.32 + s * 0.085, 0.23, 0);

  /* ---------- light ---------- */
  const fill = new HemisphereLight("#8fc4d6", "#3a2018", 0.75);
  const front = new DirectionalLight("#9fc4ff", 0.5);
  front.position.set(3, 4, 6);
  const lampLight = new PointLight("#ffa45c", 7, 7, 1.7);
  lampLight.position.set(-0.76, 1.42, 0.62);
  lampLight.castShadow = !small;
  lampLight.shadow.mapSize.set(1024, 1024);
  lampLight.shadow.bias = -0.004;
  lampLight.shadow.radius = 5;
  const shelfLight = new PointLight("#ffbd82", 2.2, 3.4, 1.6);
  shelfLight.position.set(-1.5, 2.3, 2.1);
  const screenLight = new PointLight("#a9c1ff", 1.1, 2.4, 1.8);
  screenLight.position.set(0, 1.25, 0.8);
  const tvLight = new PointLight("#58b8ff", 2, 3, 1.8);
  tvLight.position.set(2.25, 1.05, 0.95);
  scene.add(fill, front, lampLight, shelfLight, screenLight, tvLight);
  for (const child of lamp.children) child.castShadow = false;
  renderer.shadowMap.autoUpdate = false;

  // Join the still shapes of each object that share a material. It cuts the work per frame to a fraction.
  const groups = [];
  scene.traverse((o) => { if (!o.isMesh && !o.isLight) groups.push(o); });
  for (const g of groups) {
    const same = new Map();
    for (const m of g.children) {
      if (!m.isMesh || m.material.isMeshBasicMaterial) continue;
      const key = m.material.uuid + m.castShadow;
      same.set(key, [...(same.get(key) ?? []), m]);
    }
    for (const list of same.values()) {
      if (list.length < 2) continue;
      const parts = list.map((m) => {
        m.updateMatrix();
        return (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix);
      });
      const joined = new Mesh(mergeGeometries(parts), list[0].material);
      joined.castShadow = joined.receiveShadow = list[0].castShadow;
      for (const m of list) { g.remove(m); m.geometry.dispose(); }
      parts.forEach((part) => part.dispose());
      g.add(joined);
    }
  }

  /* ---------- state ---------- */
  const sections = [...document.querySelectorAll("[data-view]")];
  const labels = [...document.querySelectorAll("[data-pin]")].map((node) => {
    const at = { evident: [0, 1.66, 0.3], moviesphere: [2.25, 1.56, 0.3], more: [-2.7, 1.25, 1.9], experience: [0, 2.72, 0], education: [-2.75, 2.45, 1.9], contact: [-1.95, 2.55, 0] }[node.dataset.pin];
    return { node, at: new Vector3(...at) };
  });
  let width = 1, height = 1, wide = true, target = 0, now = -1, dirty = true, raf = 0, last = 0, lampOn = 1, lampLevel = 1;
  let demo = { chosen: 0, start: -1e4 }, term = [], blink = true, lifted = -1, minutes = -1;
  const pointer = new Vector2(), drift = new Vector2(), spot = new Vector3(), look = new Vector3(), pin = new Vector3();
  const views = sections.map((s) => ({ ...VIEWS[s.dataset.view], name: s.dataset.view, side: s.dataset.side === "right" ? 1 : -1, pos: new Vector3(), look: new Vector3(), shift: 0 }));

  function measure() {
    width = el.clientWidth;
    height = el.clientHeight;
    wide = window.innerWidth >= 860;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, wide ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const panel = wide ? Math.min(width * 0.46, 540) : 0;
    const tan = Math.tan((FOV * Math.PI) / 360);
    for (const v of views) {
      // On wide screens the text covers one side, so the subject has to fit in what is left.
      const covered = v.name === "hero" ? panel * 1.1 : panel;
      const dist = Math.max(v.fit[0] / (2 * tan * camera.aspect * (1 - covered / width)), v.fit[1] / (2 * tan * (wide ? 0.82 : 0.9)));
      v.look.set(...v.at);
      v.pos.set(...v.from).normalize().multiplyScalar(dist).add(v.look);
      v.shift = (v.side * covered) / 2;
    }
    scroll();
    dirty = true;
  }

  // 0 at the first section, 1 at the second and so on. It moves while a section slides into place.
  function scroll() {
    const vh = window.innerHeight;
    const line = wide ? 0.95 : 1;
    target = 0;
    for (let i = 1; i < sections.length; i++) target += clamp((vh * line - sections[i].getBoundingClientRect().top) / (vh * 0.55), 0, 1);
    if (still) target = 0;
    if (calm) target = Math.round(target);
    wake();
  }

  function place() {
    const i = Math.min(Math.floor(now), views.length - 2);
    const t = smoothstep(now - i, 0, 1);
    const a = views[i], b = views[i + 1];
    spot.lerpVectors(a.pos, b.pos, t);
    look.lerpVectors(a.look, b.look, t);
    // Swing out into the room between two close-ups, so the camera never cuts through furniture.
    const out = Math.sin(t * Math.PI) * 0.22 * a.look.distanceTo(b.look);
    spot.x += out * 0.5;
    spot.z += out;
    camera.position.copy(spot);
    camera.position.x += drift.x * 0.12;
    camera.position.y += drift.y * 0.08;
    camera.lookAt(look);
    camera.setViewOffset(width, height, lerp(a.shift, b.shift, t), 0, width, height);

    const p = now / (views.length - 1);
    const morning = smoothstep(p, 0.72, 1);
    dawnPane.material.opacity = morning;
    beam.material.opacity = morning * 0.3;
    scene.background.lerpColors(nightSky, dawnSky, morning);
    fill.intensity = lerp(0.75, 1.7, morning);
    front.intensity = lerp(0.5, 1.6, morning);
    front.color.set("#9fc4ff").lerp(spotColor, morning);
    lampLight.intensity = 7 * lampLevel * lerp(1, 0.5, morning);
    bulb.material.color.setScalar(1).lerpColors(offBulb, onBulb, lampLevel);

    const clockMinutes = Math.round(120 + p * 250); // 2:00 am to 6:10 am
    hands[0].rotation.z = (-clockMinutes / 720) * Math.PI * 2;
    hands[1].rotation.z = (-clockMinutes / 60) * Math.PI * 2;
    if (clockMinutes !== minutes) onTime(`${Math.floor(clockMinutes / 60)}:${String(clockMinutes % 60).padStart(2, "0")} am`);
    minutes = clockMinutes;

    camera.updateMatrixWorld();
    for (const { node, at } of labels) {
      pin.copy(at).project(camera);
      node.style.transform = `translate(${((pin.x + 1) / 2) * width}px, ${((1 - pin.y) / 2) * height}px) translate(-50%, -100%)`;
    }
    document.documentElement.toggleAttribute("data-exploring", now > 0.12);
  }
  const spotColor = new Color("#ffc9a0"), onBulb = new Color("#ffe2b0"), offBulb = new Color("#5c4a3c");

  function frameLoop(time) {
    raf = 0;
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;
    let moving = false;
    const glide = (value, goal, speed, eps) => {
      if (Math.abs(goal - value) < eps) return goal;
      moving = true;
      return calm ? goal : damp(value, goal, speed, dt);
    };
    now = now < 0 ? target : glide(now, target, 5.5, 0.0008);
    drift.x = glide(drift.x, calm || !wide ? 0 : pointer.x, 3, 0.002);
    drift.y = glide(drift.y, calm || !wide ? 0 : pointer.y, 3, 0.002);
    lampLevel = glide(lampLevel, lampOn, 12, 0.01);
    toys.forEach((t, i) => {
      t.position.y = glide(t.position.y, i === lifted ? 0.05 : 0, 10, 0.0008);
      t.rotation.y = glide(t.rotation.y, i === lifted ? 0.6 : 0, 8, 0.004);
    });
    const sweep = calm ? 1 : clamp((time - demo.start) / 550, 0, 1);
    if (!demo.done) {
      evidentScreen.paint(DEMO, demo.chosen, 1 - (1 - sweep) ** 3);
      demo.done = sweep === 1;
      moving = true;
    }
    if (moving || dirty) {
      dirty = false;
      place();
      renderer.render(scene, camera);
    }
    if (moving) wake();
  }
  function wake() {
    if (raf || document.hidden) return;
    if (performance.now() - last > 200) last = performance.now() - 16;
    raf = requestAnimationFrame(frameLoop);
  }
  const redraw = () => { dirty = true; wake(); };

  /* ---------- input ---------- */
  const ray = new Raycaster(), cursor = new Vector2();
  function hitName(e) {
    const r = el.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(cursor, camera);
    let o = ray.intersectObjects(scene.children, true)[0]?.object;
    while (o && !o.userData.go) o = o.parent;
    return o?.userData.go;
  }
  const off = new AbortController();
  const on = (node, type, fn) => node.addEventListener(type, fn, { signal: off.signal, passive: true });
  on(window, "scroll", scroll);
  on(window, "pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
    if (e.target === el) el.style.cursor = hitName(e) ? "pointer" : "";
    wake();
  });
  on(el, "click", (e) => {
    const name = hitName(e);
    if (name === "lamp") { lampOn = 1 - lampOn; wake(); }
    else if (name) document.getElementById(name)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  });
  const deaf = [
    listen("claim", (i) => { demo = { chosen: i, start: performance.now() }; wake(); }),
    listen("toy", (i) => { lifted = i; wake(); }),
    listen("term", (lines) => { term = lines; lapScreen.paint(term, blink); redraw(); }),
  ];
  on(document, "visibilitychange", redraw);
  const blinker = calm ? 0 : setInterval(() => {
    if (views[Math.round(now)]?.name !== "terminal") return;
    blink = !blink;
    lapScreen.paint(term, blink);
    redraw();
  }, 530);
  const size = new ResizeObserver(measure);
  size.observe(el);

  /* ---------- start ---------- */
  const paintAll = () => {
    lapScreen.paint(term, true);
    [...notes, ...spines].forEach((draw) => draw());
    demo.done = false;
    redraw();
  };
  document.fonts.load('700 20px "Schibsted Grotesk Variable"').catch(() => {}).then(() => {
    if (off.signal.aborted) return;
    paintAll();
    measure();
    renderer.shadowMap.needsUpdate = true;
    requestAnimationFrame(() => requestAnimationFrame(onReady));
  });

  return () => {
    off.abort();
    deaf.forEach((stop) => stop());
    size.disconnect();
    clearInterval(blinker);
    cancelAnimationFrame(raf);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    renderer.dispose();
  };
}

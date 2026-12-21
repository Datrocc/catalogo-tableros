/* Vista 3D de los tableros para el prototipo de la tienda.
   COPIA de las partes de datos, texturas y 3D de ../index.html (el catálogo), sacada con un guion.
   Si el catálogo cambia, esta copia no se entera: hay que volver a sacarla. Ver LEEME.md. */
"use strict";
/* ───────── Datos ─────────
   La posición de cada producto en esta lista es su número en el enlace del dueño.
   No cambies el orden ni borres filas: los productos nuevos van al final. */
const M = [2.14, 2.44];
const RS = ["RH", "STD"];
const P = [
  { n: "Gris Suave", cat: "uni", m: M, e: [15], tipos: ["RH"], nuevo: 1, tex: { t: "liso", c: "#b9bbb8" } },
  { n: "Verde Senda", cat: "uni", m: [2.10, 2.44], e: [15], tipos: ["RH"], nuevo: 1, tex: { t: "liso", c: "#7a8a70" } },
  { n: "Amaya", cat: "mad", m: M, e: [15], tipos: ["RH"], nuevo: 1, tex: { t: "madera", c: "#cbad8b", d: "#a98863", k: .8, a: .6 } },
  { n: "Texas", cat: "uni", m: M, e: [15], tipos: ["RH"], nuevo: 1, tex: { t: "liso", c: "#cbc3b5" } },
  { n: "Azul Mediterráneo", cat: "uni", m: M, e: [15], tipos: RS, tex: { t: "liso", c: "#4c6370" } },
  { n: "Alaska", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, oferta: 1, tex: { t: "madera", c: "#d9d0bb", d: "#b3a587", k: .7, a: .8 } },
  { n: "Bavaria", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#b28c5a", d: "#83602f", k: .85, a: .8 } },
  { n: "Blanco Lineal", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#ece5e2", d: "#c9bcb7", k: .7, a: 0, recto: 1 } },
  { n: "Blanco Nieve", cat: "uni", m: M, e: [6, 15], tipos: RS, tex: { t: "liso", c: "#f6f6f4" } },
  { n: "Wengue", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#3a2f2c", d: "#1e1614", k: .9, a: .2, recto: 1 } },
  { n: "Cenizo", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#8f9193", d: "#62666a", k: 1, a: 1.6 } },
  { n: "Cerezo", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#7e3615", d: "#4f1c08", k: 1, a: .7 } },
  { n: "Roble Buralo", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#d8a05e", d: "#b37a3a", k: .75, a: .7 } },
  { n: "Croma", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#d9ba90", d: "#b08a5c", k: .8, a: 1.2, nudos: 1 } },
  { n: "Damasco", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#ba906b", d: "#94694a", k: .75, a: .9 } },
  { n: "Dolcetto", cat: "mad", m: M, e: [15], tipos: RS, tex: { t: "madera", c: "#7c5030", d: "#4c2a15", k: 1, a: .7 } },
  { n: "Duke", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#8e7053", d: "#684c33", k: .85, a: .9, nudos: 1 } },
  { n: "Gris Grafito", cat: "uni", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "liso", c: "#5c5d5f" } },
  { n: "Garden", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, oferta: 1, tex: { t: "madera", c: "#aa805a", d: "#7f5a38", k: .85, a: 1 } },
  { n: "Habana", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#8b6344", d: "#5f3e26", k: .95, a: 1.1 } },
  { n: "Mallorca", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#ddcbb1", d: "#bba584", k: .7, a: 1 } },
  { n: "Monaco", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#5f4737", d: "#3a271c", k: .95, a: .6 } },
  { n: "Negro", cat: "uni", m: M, e: [6, 15], tipos: RS, tex: { t: "liso", c: "#101010" } },
  { n: "Olmo Gris", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#9d8c79", d: "#76654f", k: .85, a: .3, recto: 1 } },
  { n: "Pietra Caspio", cat: "pie", m: M, e: [15], tipos: RS, tex: { t: "marmol", c: "#dccbbb", v: "#f6eee6", n: 9 } },
  { n: "Pizarra", cat: "pie", m: M, e: [15], tipos: RS, tex: { t: "marmol", c: "#131313", v: "#c4c4bd", n: 9 } },
  { n: "Cortex", cat: "pie", m: M, e: [6, 15], tipos: RS, tex: { t: "marmol", c: "#f1efe9", v: "#7f877f", n: 13 } },
  { n: "Siberia", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#a99d89", d: "#857862", k: .7, a: .4 } },
  { n: "Sonoma", cat: "mad", m: M, e: [6, 15], tipos: RS, tex: { t: "madera", c: "#d2b28a", d: "#a8834f", k: .9, a: 1.4 } },
  { n: "Taupe", cat: "uni", m: M, e: [6, 15], tipos: RS, tex: { t: "liso", c: "#b0a093" } },
  { n: "Telurian", cat: "mad", m: M, e: [6, 15, 35], tipos: RS, tex: { t: "madera", c: "#d0d1d1", d: "#a4a6a7", k: .75, a: 1 } },
  { n: "Terracota", cat: "uni", m: M, e: [15], tipos: RS, tex: { t: "liso", c: "#94655f" } },
  { n: "Textil Nórdico", cat: "pie", m: M, e: [6, 15], tipos: RS, tex: { t: "textil", c: "#ecebe6" } },
  { n: "Vicenza", cat: "mad", m: M, e: [6, 15], tipos: RS, oferta: 1, tex: { t: "madera", c: "#8b7b65", d: "#635540", k: .9, a: 1.1 } },
  { n: "Blanco alto brillo", cat: "bri", m: [1.22, 2.80], e: [18], tipos: RS, tex: { t: "liso", c: "#f6f6f4", brillo: 1 } },
  { n: "Espresso alto brillo", cat: "bri", m: [1.22, 2.80], e: [18], tipos: RS, tex: { t: "liso", c: "#b09a7c", brillo: 1 } },
  { n: "Diamond Gray alto brillo", cat: "bri", m: [1.22, 2.80], e: [18], tipos: RS, tex: { t: "liso", c: "#3f4043", brillo: 1, chispa: 1 } },
  { n: "MDF", cat: "cru", m: [1.82, 2.44], e: [2.7, 5.5, 9, 12, 15, 18], tipos: ["STD"], tex: { t: "mdf", c: "#c49a6c" } },
  { n: "Triplex mueblería", cat: "cru", m: [1.22, 2.44], e: [3.2, 4, 6, 9, 12, 15, 18], tipos: [], tex: { t: "madera", c: "#ddd0b8", d: "#bda985", k: .7, a: 1.3 } }
];
const CATS = [
  ["uni", "Unicolores", "Melamina unicolor"],
  ["mad", "Maderas", "Melamina madera"],
  ["pie", "Piedra y textil", "Melamina piedra o textil"],
  ["bri", "Alto brillo", "Tablero alto brillo"],
  ["cru", "MDF y triplex", "Tablero sin recubrir"]
];
const NOMBRE_CAT = Object.fromEntries(CATS.map(c => [c[0], c[2]]));
/* Foto real de cada acabado (carpeta fotos/), en el mismo orden que P.
   GIRO: fotos con la veta acostada, que se giran para el 3D. SOLO_TARJETA: fotos que no sirven como superficie 3D. */
const FOTOS = ["gris-suave", "verde-senda", "amaya", "texas", "azul-mediterraneo", "alaska", "bavaria", "blanco-lineal", "blanco-nieve", "wengue",
  "cenizo", "cerezo", "roble-buralo", "croma", "damasco", "dolcetto", "duke", "gris-grafito", "garden", "habana", "mallorca", "monaco", "negro",
  "olmo-gris", "pietra-caspio", "pizarra", "cortex", "siberia", "sonoma", "taupe", "telurian", "terracota", "textil-nordico", "vicenza",
  "blanco-alto-brillo", "espresso-alto-brillo", "diamond-gray-alto-brillo", "mdf", "triplex-muebleria"];
const GIRO = new Set([5, 6, 16, 38]);
const SOLO_TARJETA = new Set([34, 35, 36, 37]);
const fotos = new Map();

const $ = id => document.getElementById(id);
const coma = n => String(n).replace(".", ",");
const medida = p => coma(p.m[0].toFixed(2)) + " × " + coma(p.m[1].toFixed(2)) + " m";
const espesores = p => p.e.map(coma).join(" · ") + " mm";

/* ───────── Texturas dibujadas por código ───────── */
function azar(semilla) {
  let a = semilla >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function rgba(hex, alfa) {
  const v = parseInt(hex.slice(1), 16);
  return "rgba(" + (v >> 16) + "," + (v >> 8 & 255) + "," + (v & 255) + "," + alfa.toFixed(3) + ")";
}
function pintar(lienzo, tex, semilla, z) {
  const c = lienzo.getContext("2d"), w = lienzo.width, h = lienzo.height, r = azar(semilla * 7919 + 13);
  c.fillStyle = tex.c; c.fillRect(0, 0, w, h);
  if (tex.t === "madera") {
    const k = tex.k;
    for (let x = 0; x < w;) {
      const ancho = (12 + r() * 70) * z;
      c.fillStyle = rgba(r() < .55 ? tex.d : "#ffffff", (0.03 + r() * 0.10) * k);
      c.fillRect(x, 0, ancho, h); x += ancho * (.6 + r());
    }
    const fibras = Math.round(w / z * 0.9);
    for (let i = 0; i < fibras; i++) {
      const x0 = r() * w, amp = tex.recto ? 0 : (1 + r() * 5) * z, f = (0.002 + r() * 0.006) / z, fase = r() * 6.28;
      c.strokeStyle = rgba(r() < .75 ? tex.d : "#ffffff", (0.05 + r() * 0.22) * k);
      c.lineWidth = (0.4 + r() * 1.4) * z; c.beginPath();
      for (let y = 0; y <= h + 12; y += 12) { const x = x0 + Math.sin(y * f + fase) * amp; y ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
    }
    const arcos = Math.round(tex.a * w * h / (260000 * z * z));
    for (let i = 0; i < arcos; i++) {
      const cx = r() * w, cy = r() * h, anillos = 6 + r() * 8, rx = 3 + r() * 2, ry = 28 + r() * 14;
      for (let j = 1; j <= anillos; j++) {
        c.beginPath(); c.ellipse(cx, cy, j * rx * z, j * ry * z, 0, 0, 6.2832);
        c.strokeStyle = rgba(tex.d, (0.06 + r() * 0.10) * k); c.lineWidth = (0.6 + r()) * z; c.stroke();
      }
    }
    if (tex.nudos) for (let i = 0, n = Math.max(1, Math.round(arcos / 3)); i < n; i++) {
      const cx = r() * w, cy = r() * h, g = c.createRadialGradient(cx, cy, 0, cx, cy, 14 * z);
      g.addColorStop(0, rgba(tex.d, .55)); g.addColorStop(1, rgba(tex.d, 0));
      c.fillStyle = g; c.beginPath(); c.ellipse(cx, cy, 8 * z, 16 * z, 0, 0, 6.2832); c.fill();
    }
  } else if (tex.t === "marmol") {
    for (let i = 0; i < 16; i++) {
      const cx = r() * w, cy = r() * h, rad = (80 + r() * 220) * z, g = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, rgba(tex.v, .10)); g.addColorStop(1, rgba(tex.v, 0));
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    }
    const vetas = Math.round(tex.n * w * h / (500000 * z * z)) + 3;
    for (let i = 0; i < vetas; i++) {
      let x = r() * w, y = r() < .5 ? 0 : r() * h * .5, ang = 0.9 + r() * 0.9, grosor = (0.4 + r() * 2.2) * z;
      const alfa = 0.25 + r() * 0.5, pasos = 40 + r() * 80;
      for (let s = 0; s < pasos && y < h + 20 && x > -20 && x < w + 20; s++) {
        const nx = x + Math.cos(ang) * 9 * z * (r() < .5 ? 1 : -.4), ny = y + Math.sin(ang) * 9 * z;
        c.strokeStyle = rgba(tex.v, alfa * (0.5 + r() * .5)); c.lineWidth = Math.max(.3, grosor * (0.5 + r()));
        c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke();
        x = nx; y = ny; ang += (r() - .5) * 0.5; ang = Math.min(2.1, Math.max(.7, ang));
      }
    }
  } else if (tex.t === "textil") {
    for (let y = 0; y < h; y += 3 * z) { c.fillStyle = rgba("#6f6a5c", 0.03 + r() * 0.05); c.fillRect(0, y, w, z); }
    for (let x = 0; x < w; x += 3 * z) { c.fillStyle = rgba("#6f6a5c", 0.03 + r() * 0.05); c.fillRect(x, 0, z, h); }
  } else {
    const fuerte = tex.t === "mdf" || tex.t === "nucleo";
    const puntos = Math.round(w * h / (fuerte ? 22 : 500));
    for (let i = 0; i < puntos; i++) {
      c.fillStyle = rgba(r() < .5 ? "#000000" : "#ffffff", fuerte ? 0.05 + r() * 0.12 : 0.02);
      c.fillRect(r() * w, r() * h, (1 + r() * 2) * z, (1 + r() * 2) * z);
    }
    if (tex.chispa) for (let i = 0; i < w * h / 180; i++) { c.fillStyle = rgba("#ffffff", 0.10 + r() * 0.3); c.fillRect(r() * w, r() * h, 1.2 * z, 1.2 * z); }
  }
}

/* ───────── Estado que en el catálogo vive junto a la ficha ───────── */
let enFicha = -1;
let activa3d = false;
const sel = { vista: "tablero", esp: 15, tipo: "RH" };

/* ───────── Superficie real para el 3D ─────────
   Un mosaico cuadrado con la foto del acabado (veta en vertical) y el tamaño en metros que representa.
   Encima va un detalle fino de fibra y poro para que de cerca no se vea borroso. */
const TAM = window.matchMedia("(pointer: coarse)").matches ? 1024 : 2048;
let ruido = null;
function lienzo(t) { const cv = document.createElement("canvas"); cv.width = cv.height = t; return cv; }
function patronRuido(c) {
  if (!ruido) {
    ruido = lienzo(128); const x = ruido.getContext("2d"), d = x.createImageData(128, 128), r = azar(99);
    for (let k = 0; k < d.data.length; k += 4) { const v = r() * 255 | 0; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255; }
    x.putImageData(d, 0, 0);
  }
  return c.createPattern(ruido, "repeat");
}
/* Une el borde izquierdo con el derecho para que la veta se repita a lo ancho sin costura ni efecto espejo. */
function sinCostura(cv) {
  const T = cv.width, centro = lienzo(T), x = centro.getContext("2d");
  x.drawImage(cv, 0, 0);
  const g = x.createLinearGradient(0, 0, T, 0);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.14, "#000"); g.addColorStop(.86, "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
  x.globalCompositeOperation = "destination-in"; x.fillStyle = g; x.fillRect(0, 0, T, T);
  const corrida = lienzo(T), y = corrida.getContext("2d"); y.drawImage(cv, T / 2, 0); y.drawImage(cv, -T / 2, 0);
  const c = cv.getContext("2d"); c.drawImage(corrida, 0, 0); c.drawImage(centro, 0, 0);
}
function detalle(cv, tex) {
  if (tex.brillo) return;
  const c = cv.getContext("2d"), T = cv.width, r = azar(7), e = T / 2048;
  if (tex.t === "madera") for (let k = 0; k < T * 7; k++) {
    c.fillStyle = rgba(r() < .6 ? "#000000" : "#ffffff", .03 + r() * .06);
    c.fillRect(r() * T, r() * T, Math.max(1, e), (30 + r() * 170) * e);
  }
  c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = tex.t === "madera" ? .11 : .07;
  c.fillStyle = patronRuido(c); c.fillRect(0, 0, T, T); c.restore();
}
function mosaico(i) {
  const p = P[i], img = fotos.get(i);
  let cv = lienzo(TAM), tw = 1, th = 1, real = false;
  if (img && !SOLO_TARJETA.has(i)) {
    const c = cv.getContext("2d"); let w = img.naturalWidth, h = img.naturalHeight;
    c.imageSmoothingQuality = "high";
    if (GIRO.has(i)) { c.translate(TAM / 2, TAM / 2); c.rotate(Math.PI / 2); c.drawImage(img, -TAM / 2, -TAM / 2, TAM, TAM); c.setTransform(1, 0, 0, 1, 0, 0); [w, h] = [h, w]; }
    else c.drawImage(img, 0, 0, TAM, TAM);
    try { c.getImageData(0, 0, 1, 1); real = true; const k = (p.tex.t === "marmol" ? 1.2 : 0.8) / Math.min(w, h); tw = w * k; th = h * k; }
    catch (e) { cv = lienzo(TAM); } // abierto como archivo suelto, el navegador no presta la foto al 3D
  }
  if (!real) pintar(cv, p.tex, i + 1, TAM / 360);
  if (p.tex.t === "madera" || p.tex.t === "textil") sinCostura(cv);
  detalle(cv, p.tex);
  return { cv, tw, th };
}

/* ───────── Vista 3D ───────── */
const VISTAS = [
  ["muestra", "Muestra", p => "Muestra de 30 × 42 cm. El borde deja ver el espesor elegido."],
  ["tablero", "Tablero completo", p => "Tablero de " + medida(p) + " recostado en la pared, junto a una persona de 1,70 m."],
  ["mueble", "En un mueble", p => "Mueble bajo de 90 cm de ejemplo, con este acabado."]
];
let G = null;
const orb = { th: .7, ph: 1.0, r: 1, min: .3, max: 8, ty: 0, tx: 0, tz: 0, lim: 0, base: 0, libre: true };
const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FONDO = 0xe6e3dc;
const girar = v => orb.lim ? Math.min(orb.lim, Math.max(-orb.lim, v)) : v;

function iniciar3D() {
  if (G) return G;
  if (!window.THREE) return null;
  let render;
  try { render = new THREE.WebGLRenderer({ canvas: $("lienzo3d"), antialias: true }); } catch (e) { return null; }
  render.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  render.outputEncoding = THREE.sRGBEncoding;
  render.toneMapping = THREE.ACESFilmicToneMapping; render.toneMappingExposure = 0.98;
  render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFSoftShadowMap;
  const escena = new THREE.Scene(); escena.background = new THREE.Color(FONDO); escena.fog = new THREE.Fog(FONDO, 5, 14);
  const camara = new THREE.PerspectiveCamera(30, 1, 0.02, 80);
  escena.add(new THREE.HemisphereLight(0xffffff, 0xbdb8ae, 0.5));
  const sol = new THREE.DirectionalLight(0xfff3e4, 0.95); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 5;
  escena.add(sol); escena.add(sol.target);
  // Estudio para los reflejos: techo luminoso, dos ventanales y paredes en penumbra.
  const sala = new THREE.Scene(); sala.background = new THREE.Color(0xc9cbc6);
  const luz = new THREE.MeshBasicMaterial({ color: 0xffffff }), tibia = new THREE.MeshBasicMaterial({ color: 0xffe9cf }), sombra = new THREE.MeshBasicMaterial({ color: 0x4d524e });
  [[0, 6, 0, 9, .2, 9, luz], [-7, 2.5, 1, .2, 5, 5, luz], [7, 1.5, -2, .2, 3, 4, tibia], [0, -3, 0, 14, .2, 14, sombra], [0, 2, -8, 12, 7, .2, sombra], [0, 2, 9, 5, 4, .2, luz]].forEach(a => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(a[3], a[4], a[5]), a[6]); m.position.set(a[0], a[1], a[2]); sala.add(m);
  });
  const pm = new THREE.PMREMGenerator(render); escena.environment = pm.fromScene(sala, 0.04).texture; pm.dispose();
  // Piso con un grano muy leve, pared y guardaescoba.
  const gp = lienzo(256); pintar(gp, { t: "nucleo", c: "#d8d4cb" }, 3, 1);
  const xp = gp.getContext("2d"); xp.fillStyle = rgba("#d8d4cb", .72); xp.fillRect(0, 0, 256, 256);
  const tp = new THREE.CanvasTexture(gp); tp.encoding = THREE.sRGBEncoding; tp.wrapS = tp.wrapT = THREE.RepeatWrapping; tp.repeat.set(170, 170);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: tp, roughness: 0.93, envMapIntensity: 0.25 }));
  piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; escena.add(piso);
  const muro = new THREE.Group();
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(60, 9), new THREE.MeshStandardMaterial({ color: 0xf0ede7, roughness: 1, envMapIntensity: 0.2 }));
  pared.position.y = 4.5; pared.receiveShadow = true; muro.add(pared);
  const guarda = new THREE.Mesh(new THREE.BoxGeometry(60, 0.08, 0.012), new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.6 }));
  guarda.position.set(0, 0.04, 0.006); guarda.receiveShadow = true; muro.add(guarda); escena.add(muro);
  // Sombra de contacto: una mancha suave bajo el objeto, que lo asienta en el piso.
  const gs = lienzo(128), xs = gs.getContext("2d"), rg = xs.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, "rgba(0,0,0,.55)"); rg.addColorStop(.55, "rgba(0,0,0,.22)"); rg.addColorStop(1, "rgba(0,0,0,0)");
  xs.fillStyle = rg; xs.fillRect(0, 0, 128, 128);
  const contacto = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gs), transparent: true, depthWrite: false }));
  contacto.rotation.x = -Math.PI / 2; contacto.position.y = 0.002; escena.add(contacto);
  const grupo = new THREE.Group(); escena.add(grupo);
  G = { render, escena, camara, grupo, sol, muro, contacto, persona: null, cache: null, cuadro: 0, aniso: render.capabilities.getMaxAnisotropy() };
  conectarControles($("lienzo3d"));
  new ResizeObserver(ajustar).observe($("escena"));
  return G;
}
function ajustar() {
  if (!G) return;
  const e = $("escena"), w = e.clientWidth, h = e.clientHeight; if (!w || !h) return;
  G.render.setSize(w, h, false); G.camara.aspect = w / h; G.camara.updateProjectionMatrix();
}
function conectarControles(cv) {
  const dedos = new Map(); let pellizco = 0;
  const soltar = e => { dedos.delete(e.pointerId); pellizco = 0; };
  cv.addEventListener("pointerdown", e => { dedos.set(e.pointerId, [e.clientX, e.clientY]); orb.libre = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ } });
  cv.addEventListener("pointermove", e => {
    const antes = dedos.get(e.pointerId); if (!antes) return;
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size === 1) {
      orb.th = girar(orb.th - (e.clientX - antes[0]) * 0.008);
      orb.ph = Math.min(1.5, Math.max(0.2, orb.ph - (e.clientY - antes[1]) * 0.006));
    } else if (dedos.size === 2) {
      const p = [...dedos.values()], d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
      if (pellizco) orb.r = Math.min(orb.max, Math.max(orb.min, orb.r * pellizco / d));
      pellizco = d;
    }
  });
  cv.addEventListener("pointerup", soltar); cv.addEventListener("pointercancel", soltar);
  cv.addEventListener("wheel", e => { e.preventDefault(); orb.libre = false; orb.r = Math.min(orb.max, Math.max(orb.min, orb.r * Math.exp(e.deltaY * 0.0012))); }, { passive: false });
  cv.addEventListener("keydown", e => {
    const k = e.key; let usado = true;
    if (k === "ArrowLeft") orb.th = girar(orb.th - 0.15); else if (k === "ArrowRight") orb.th = girar(orb.th + 0.15);
    else if (k === "ArrowUp") orb.ph = Math.max(0.2, orb.ph - 0.1); else if (k === "ArrowDown") orb.ph = Math.min(1.5, orb.ph + 0.1);
    else if (k === "+" || k === "=") orb.r = Math.max(orb.min, orb.r * 0.9); else if (k === "-") orb.r = Math.min(orb.max, orb.r * 1.1);
    else usado = false;
    if (usado) { orb.libre = false; e.preventDefault(); }
  });
}
function cuadro() {
  if (!G || !activa3d) { if (G) G.cuadro = 0; return; }
  if (orb.libre && !quieto) orb.th = orb.lim ? orb.base + Math.sin(performance.now() / 2600) * 0.4 : orb.th + 0.0035;
  const s = Math.sin(orb.ph), c = G.camara;
  c.position.set(orb.tx + orb.r * s * Math.sin(orb.th), orb.ty + orb.r * Math.cos(orb.ph), orb.tz + orb.r * s * Math.cos(orb.th));
  c.lookAt(orb.tx, orb.ty, orb.tz);
  if (G.persona) G.persona.rotation.y = orb.th;
  G.render.render(G.escena, c);
  G.cuadro = requestAnimationFrame(cuadro);
}
function limpiar(grupo) {
  grupo.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map && !m.map.compartida) m.map.dispose(); m.dispose(); });
  });
  while (grupo.children.length) grupo.remove(grupo.children[0]);
  G.persona = null;
}
function soltarCache() { if (G && G.cache) { G.cache.t.dispose(); if (G.cache.b) G.cache.b.dispose(); G.cache = null; } }
/* Textura de color y de relieve del producto abierto; se reutiliza al cambiar de vista, espesor o tipo. */
function superficie(i) {
  if (G.cache && G.cache.i === i) return G.cache;
  soltarCache();
  const m = mosaico(i), p = P[i], ancho = p.tex.t === "marmol" ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
  const t = new THREE.CanvasTexture(m.cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = G.aniso; t.wrapS = ancho; t.wrapT = THREE.MirroredRepeatWrapping; t.compartida = true;
  let b = null;
  if (!p.tex.brillo) {
    const bc = lienzo(1024); bc.getContext("2d").drawImage(m.cv, 0, 0, 1024, 1024);
    b = new THREE.CanvasTexture(bc); b.wrapS = ancho; b.wrapT = THREE.MirroredRepeatWrapping; b.anisotropy = G.aniso; b.compartida = true;
  }
  return (G.cache = { i, t, b, tw: m.tw, th: m.th });
}
function matCara(p, s) {
  return p.tex.brillo
    ? new THREE.MeshPhysicalMaterial({ map: s.t, roughness: 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.15 })
    : new THREE.MeshStandardMaterial({ map: s.t, bumpMap: s.b, bumpScale: p.tex.t === "madera" ? 0.0016 : 0.0007, roughness: p.cat === "cru" ? 0.88 : 0.58, metalness: 0, envMapIntensity: 0.55 });
}
/* Borde del tablero: capas en el triplex; aglomerado en lo demás, verdoso si es RH. */
function matBorde(p, vertical) {
  const cv = lienzo(64);
  if (p.n.startsWith("Triplex")) {
    const c = cv.getContext("2d"), capas = 7;
    for (let k = 0; k < capas; k++) { c.fillStyle = k % 2 ? "#a3845a" : "#dccaa6"; vertical ? c.fillRect(k * 64 / capas, 0, 64 / capas + 1, 64) : c.fillRect(0, k * 64 / capas, 64, 64 / capas + 1); }
  } else {
    const color = p.tex.t === "mdf" ? "#b98f62" : sel.tipo === "RH" ? "#8fa585" : "#b79b74";
    pintar(cv, { t: "nucleo", c: color }, 5, 1);
  }
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, envMapIntensity: 0.3 });
}
/* Caja cuyas caras indicadas llevan el acabado a escala real (metros del mosaico), no estirado. */
function caja(w, h, d, mats, s, caras, desde) {
  const geo = new THREE.BoxGeometry(w, h, d);
  if (s) {
    const uv = geo.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    (caras || [0, 1, 2, 3, 4, 5]).forEach(f => { for (let k = f * 4; k < f * 4 + 4; k++) uv.setXY(k, (uv.getX(k) * dims[f][0] + (desde || 0)) / s.tw, uv.getY(k) * dims[f][1] / s.th); });
  }
  const m = new THREE.Mesh(geo, mats); m.castShadow = true; m.receiveShadow = true; return m;
}
function escenario(o) {
  const s = G.sol, c = s.shadow.camera;
  s.target.position.set(o.cx || 0, 0, o.cz || 0); s.position.set((o.cx || 0) + o.luz * 0.55, o.luz * 1.15, (o.cz || 0) + o.luz * 0.8);
  c.left = c.bottom = -o.luz; c.right = c.top = o.luz; c.near = 0.01; c.far = o.luz * 4; c.updateProjectionMatrix();
  s.shadow.bias = -0.0003; s.shadow.normalBias = o.luz * 0.004;
  G.muro.visible = o.pared !== undefined; if (G.muro.visible) G.muro.position.z = o.pared;
  G.contacto.scale.set(o.mancha[0], o.mancha[1], 1); G.contacto.position.set(o.cx || 0, 0.002, o.cz || 0);
  G.escena.fog.near = o.niebla[0]; G.escena.fog.far = o.niebla[1];
}
function armar() {
  if (!G || enFicha < 0) return;
  const p = P[enFicha], g = G.grupo, t = sel.esp / 1000;
  limpiar(g);
  const s = superficie(enFicha), cara = matCara(p, s);
  if (sel.vista === "muestra") {
    const b = matBorde(p, false);
    const m = caja(0.30, t, 0.42, [b, b, cara, cara, b, b], s, [2, 3], 0.1);
    m.position.y = t / 2 + 0.0005; m.rotation.y = 0.18; g.add(m);
    escenario({ luz: 0.5, mancha: [0.52, 0.66], niebla: [1.6, 5] });
    Object.assign(orb, { r: 1.0, min: 0.3, max: 2.2, tx: 0, ty: 0.02, tz: 0, th: 0.6, ph: 0.95, lim: 0 });
  } else if (sel.vista === "tablero") {
    const W = p.m[0], L = p.m[1], inclin = 0.085, pie = Math.sin(inclin) * L;
    const bv = matBorde(p, true), bh = matBorde(p, false);
    const m = caja(W, L, t, [bv, bv, bh, bh, cara, cara], s, [4, 5]);
    const eje = new THREE.Group(); m.position.set(0, L / 2, t / 2); eje.add(m); eje.rotation.x = -inclin; eje.position.z = pie; g.add(eje);
    const fig = document.createElement("canvas"); fig.width = 120; fig.height = 400;
    const c = fig.getContext("2d"); c.fillStyle = "rgba(58,66,62,.82)";
    c.beginPath(); c.arc(60, 34, 27, 0, 6.2832); c.fill();
    c.beginPath(); c.moveTo(22, 96); c.quadraticCurveTo(22, 68, 60, 68); c.quadraticCurveTo(98, 68, 98, 96); c.lineTo(92, 230); c.lineTo(84, 400); c.lineTo(64, 400); c.lineTo(60, 250); c.lineTo(56, 400); c.lineTo(36, 400); c.lineTo(28, 230); c.closePath(); c.fill();
    const tf = new THREE.CanvasTexture(fig); tf.encoding = THREE.sRGBEncoding;
    const persona = new THREE.Mesh(new THREE.PlaneGeometry(0.51, 1.70), new THREE.MeshBasicMaterial({ map: tf, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    persona.position.set(W / 2 + 0.55, 0.85, pie + 0.35); g.add(persona); G.persona = persona;
    escenario({ luz: 3.2, pared: 0, mancha: [W * 1.25, 0.7], cz: pie, niebla: [9, 24] });
    Object.assign(orb, { r: 6.4, min: 2.4, max: 9, tx: 0.25, ty: L / 2 - 0.1, tz: 0.1, th: 0.45, ph: 1.4, lim: 1.15 });
  } else {
    const W = 0.9, H = 0.72, D = 0.5, e = 0.018, zoc = 0.1;
    const pieza = (w, h, d, x, y, z, m, caras, desde) => { const b = caja(w, h, d, m, caras ? s : null, caras, desde); b.position.set(x, y + zoc, z); g.add(b); return b; };
    const todas = [0, 1, 2, 3, 4, 5];
    pieza(e, H, D, -(W - e) / 2, H / 2, 0, cara, todas); pieza(e, H, D, (W - e) / 2, H / 2, 0, cara, todas, 0.31);
    pieza(W - 2 * e, e, D, 0, e / 2, 0, cara, todas); pieza(W - 2 * e, e, D, 0, H - e / 2, 0, cara, todas);
    pieza(W - 2 * e, H, 0.006, 0, H / 2, -D / 2 + 0.003, cara, todas);
    const metal = new THREE.MeshStandardMaterial({ color: 0x1c1d1d, roughness: 0.42, metalness: 0.85, envMapIntensity: 0.9 });
    const anchoP = W / 2 - 0.0015;
    [-1, 1].forEach(lado => {
      pieza(anchoP - 0.0015, H - 0.004, e, lado * (anchoP / 2 + 0.0015), H / 2, D / 2 + e / 2 + 0.001, cara, todas, lado < 0 ? 0 : W / 2);
      pieza(0.01, 0.22, 0.01, lado * 0.045, H - 0.17, D / 2 + e + 0.028, metal);
      [0.08, -0.08].forEach(dy => pieza(0.008, 0.008, 0.026, lado * 0.045, H - 0.17 + dy, D / 2 + e + 0.013, metal));
    });
    const zocalo = caja(W - 0.004, zoc, D - 0.07, new THREE.MeshStandardMaterial({ color: 0x141615, roughness: 0.85, envMapIntensity: 0.15 })); zocalo.position.set(0, zoc / 2, -0.015); g.add(zocalo);
    const cq = lienzo(256); pintar(cq, { t: "nucleo", c: "#eeece7" }, 11, 1);
    const tq = new THREE.CanvasTexture(cq); tq.encoding = THREE.sRGBEncoding;
    const meson = caja(W + 0.02, 0.03, D + 0.03, new THREE.MeshStandardMaterial({ map: tq, roughness: 0.32, envMapIntensity: 0.7 })); meson.position.set(0, zoc + H + 0.015, 0.012); g.add(meson);
    escenario({ luz: 1.3, pared: -D / 2 - 0.004, mancha: [W * 1.5, D * 1.8], niebla: [4.5, 13] });
    Object.assign(orb, { r: 2.9, min: 1.2, max: 5, tx: 0, ty: 0.44, tz: 0, th: 0.55, ph: 1.25, lim: 1.25 });
  }
  orb.base = orb.th; orb.libre = true;
}

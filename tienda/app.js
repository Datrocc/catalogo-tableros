"use strict";
/* Prototipo de la tienda en línea (estilo A de los bocetos).
   No hay servidor, ni Loggro, ni pasarela: productos, precios y existencias son de ejemplo
   y el carrito, las ofertas y los pedidos se guardan solo en este navegador (localStorage).
   Usa de tableros3d.js: P, CATS, NOMBRE_CAT, FOTOS, fotos, VISTAS, sel, enFicha, activa3d, G y las funciones del 3D. */

const CLAVE = "tienda-prototipo-v1";
/* WhatsApp del almacén (Colombia, +57). */
const WHATSAPP = "https://wa.me/573225830623";
/* Dirección del almacén, sacada de Google Maps (Street View). Falta el número de la casa y el horario. */
const DIRECCION = "Tv. 14, Turbaco, Bolívar";
const PUNTO = "10.3348871,-75.4124774";
const COMO_LLEGAR = "https://www.google.com/maps/dir/?api=1&destination=" + PUNTO;
const CATEGORIAS = [["tableros", "Tableros"], ["herrajes", "Herrajes"], ["tornilleria", "Tornillería"], ["cantos", "Cantos"], ["pegantes", "Pegantes"], ["herramientas", "Herramientas"]];
const NOMBRE_CATEGORIA = Object.fromEntries(CATEGORIAS);

/* Productos de ejemplo. En la tienda real salen de Loggro. */
const PRODUCTOS = [
  { cod: "100245", n: "Bisagra cazoleta 35 mm cierre lento", cat: "herrajes", sub: "Bisagras", precio: 5200, ex: 86, medida: "35 mm", top: 1 },
  { cod: "100246", n: "Bisagra cazoleta 35 mm recta", cat: "herrajes", sub: "Bisagras", precio: 2900, ex: 140, medida: "35 mm" },
  { cod: "100310", n: "Bisagra piano 1,80 m", cat: "herrajes", sub: "Bisagras", precio: 21500, ex: 2, medida: "1,80 m", sinFoto: 1 },
  { cod: "100311", n: "Bisagra nudo 3 pulgadas, par", cat: "herrajes", sub: "Bisagras", precio: 6800, ex: 60, medida: "3 pulgadas", por: "Par" },
  { cod: "100315", n: "Bisagra para vidrio", cat: "herrajes", sub: "Bisagras", precio: 9400, ex: 25 },
  { cod: "100318", n: "Bisagra parche 165°", cat: "herrajes", sub: "Bisagras", precio: 7900, ex: 0, sinFoto: 1 },
  { cod: "100412", n: "Corredera telescópica 45 cm, par", cat: "herrajes", sub: "Correderas", precio: 18900, ex: 37, medida: "45 cm", por: "Par", top: 1 },
  { cod: "100520", n: "Manija de barra 128 mm", cat: "herrajes", sub: "Manijas", precio: 7600, ex: 120, medida: "128 mm", top: 1 },
  { cod: "100610", n: "Pata niveladora plástica", cat: "herrajes", sub: "Patas", precio: 1800, ex: 300 },
  { cod: "400110", n: "Tornillo drywall 6 × 1 pulgada, caja", cat: "tornilleria", sub: "Tornillos", precio: 12400, ex: 48, medida: "6 × 1 pulgada", por: "Caja", top: 1 },
  { cod: "400112", n: "Tornillo drywall 6 × 2 pulgadas, caja", cat: "tornilleria", sub: "Tornillos", precio: 19800, ex: 30, medida: "6 × 2 pulgadas", por: "Caja" },
  { cod: "400210", n: "Tornillo de ensamble 7 × 50 mm, bolsa de 100", cat: "tornilleria", sub: "Tornillos", precio: 16500, ex: 22, medida: "7 × 50 mm", por: "Bolsa" },
  { cod: "400310", n: "Minifix con perno", cat: "tornilleria", sub: "Uniones", precio: 1200, ex: 500 },
  { cod: "400410", n: "Tarugo de madera 8 mm, bolsa de 100", cat: "tornilleria", sub: "Uniones", precio: 6900, ex: 3, medida: "8 mm", por: "Bolsa", sinFoto: 1 },
  { cod: "200118", n: "Canto PVC blanco 22 mm, rollo", cat: "cantos", sub: "Canto PVC", precio: 32000, ex: 4, medida: "22 mm", por: "Rollo", top: 1 },
  { cod: "200120", n: "Canto PVC Sonoma 22 mm, rollo", cat: "cantos", sub: "Canto PVC", precio: 38500, ex: 15, medida: "22 mm", por: "Rollo" },
  { cod: "200122", n: "Canto PVC Wengue 22 mm, rollo", cat: "cantos", sub: "Canto PVC", precio: 38500, ex: 9, medida: "22 mm", por: "Rollo" },
  { cod: "200130", n: "Canto PVC gris grafito 22 mm, rollo", cat: "cantos", sub: "Canto PVC", precio: 36000, ex: 0, medida: "22 mm", por: "Rollo", sinFoto: 1 },
  { cod: "500110", n: "Pegante de contacto, galón", cat: "pegantes", sub: "Pegantes", precio: 64500, ex: 18, medida: "1 galón", por: "Galón", top: 1 },
  { cod: "500112", n: "Pegante de contacto, botella de 750 ml", cat: "pegantes", sub: "Pegantes", precio: 21900, ex: 40, medida: "750 ml", por: "Botella" },
  { cod: "500210", n: "Colbón para madera, 1 kg", cat: "pegantes", sub: "Pegantes", precio: 17800, ex: 26, medida: "1 kg" },
  { cod: "500310", n: "Silicona transparente, cartucho", cat: "pegantes", sub: "Siliconas", precio: 11200, ex: 55, por: "Cartucho" },
  { cod: "600110", n: "Broca Forstner 35 mm", cat: "herramientas", sub: "Brocas", precio: 28900, ex: 12, medida: "35 mm" },
  { cod: "600120", n: "Prensa en C de 4 pulgadas", cat: "herramientas", sub: "Prensas", precio: 24500, ex: 8, medida: "4 pulgadas" },
  { cod: "600130", n: "Flexómetro de 5 m", cat: "herramientas", sub: "Medición", precio: 15900, ex: 33, medida: "5 m" },
  { cod: "600140", n: "Escuadra de carpintero 30 cm", cat: "herramientas", sub: "Medición", precio: 22400, ex: 5, medida: "30 cm" }
];

/* Dibujos de ejemplo para cada producto, mientras llegan las fotos reales. [tipo, color] por código. */
const DIBUJO = {
  "100245": ["cazoleta"], "100246": ["cazoleta"], "100310": ["piano"], "100311": ["nudo"], "100315": ["nudo", "#BFDCE8"], "100318": ["cazoleta"],
  "100412": ["corredera"], "100520": ["manija"], "100610": ["pata"], "400110": ["tornillo"], "400112": ["tornillo"], "400210": ["tornillo"],
  "400310": ["minifix"], "400410": ["tarugo"], "200118": ["canto", "#F6F6F4"], "200120": ["canto", "#D2B28A"], "200122": ["canto", "#3A2F2C"], "200130": ["canto", "#5C5D5F"],
  "500110": ["galon"], "500112": ["botella", "#F2B705"], "500210": ["botella", "#FFFFFF"], "500310": ["cartucho"],
  "600110": ["broca"], "600120": ["prensa"], "600130": ["flexometro"], "600140": ["escuadra"]
};
const TRAZOS = {
  cazoleta: () => '<circle cx="34" cy="50" r="18" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><circle cx="34" cy="50" r="11" fill="#E8ECEA" stroke="#4F5D57" stroke-width="1.5"/><rect x="46" y="41" width="40" height="18" rx="3" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><rect x="52" y="46" width="16" height="8" rx="2" fill="#7C8B85"/><circle cx="78" cy="50" r="2.5" fill="#4F5D57"/>',
  piano: () => '<rect x="40" y="8" width="9" height="84" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/><rect x="51" y="8" width="9" height="84" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/><rect x="48" y="8" width="4" height="84" rx="2" fill="#4F5D57"/>' + [16, 30, 44, 58, 72, 86].map(y => `<circle cx="44.5" cy="${y}" r="1.6" fill="#4F5D57"/><circle cx="55.5" cy="${y}" r="1.6" fill="#4F5D57"/>`).join(""),
  nudo: c => `<rect x="24" y="26" width="23" height="48" rx="2" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><rect x="53" y="26" width="23" height="48" rx="2" fill="${c || "#B4BEBA"}" stroke="#4F5D57" stroke-width="2"/><rect x="46" y="20" width="8" height="60" rx="4" fill="#4F5D57"/>` + [36, 50, 64].map(y => `<circle cx="35" cy="${y}" r="2.2" fill="#4F5D57"/>${c ? "" : `<circle cx="65" cy="${y}" r="2.2" fill="#4F5D57"/>`}`).join(""),
  corredera: () => '<rect x="10" y="36" width="62" height="11" rx="2" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><rect x="28" y="52" width="62" height="11" rx="2" fill="#DDE3E0" stroke="#4F5D57" stroke-width="2"/>' + [18, 34, 50, 64].map(x => `<circle cx="${x}" cy="41.5" r="1.8" fill="#4F5D57"/><circle cx="${x + 18}" cy="57.5" r="1.8" fill="#4F5D57"/>`).join(""),
  manija: () => '<rect x="25" y="50" width="6" height="16" fill="#7C8B85"/><rect x="69" y="50" width="6" height="16" fill="#7C8B85"/><rect x="12" y="40" width="76" height="11" rx="5.5" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/>',
  pata: () => '<rect x="46" y="14" width="8" height="20" fill="#7C8B85"/><rect x="36" y="32" width="28" height="34" rx="3" fill="#4F5D57"/><ellipse cx="50" cy="70" rx="24" ry="7" fill="#16241F"/>',
  tornillo: () => [[32, 0], [50, 6], [68, 0]].map(([x, y]) => `<path d="M${x - 9} ${22 + y}h18l-5 8h-8z" fill="#7C8B85" stroke="#4F5D57" stroke-width="1.5"/><path d="M${x - 3} ${30 + y}h6v36l-3 10l-3-10z" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/>` + [36, 43, 50, 57].map(t => `<path d="M${x - 4} ${t + y + 3}l8-3" stroke="#4F5D57" stroke-width="1.5"/>`).join("")).join(""),
  minifix: () => '<rect x="48" y="44" width="38" height="8" rx="2" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/><circle cx="34" cy="48" r="18" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><path d="M34 37v22M23 48h22" stroke="#4F5D57" stroke-width="3" stroke-linecap="round"/>',
  tarugo: () => [[26, 30], [44, 38], [62, 30]].map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="38" rx="4" fill="#D9BA8C" stroke="#8A6A3C" stroke-width="1.5"/><path d="M${x + 4.5} ${y + 5}v28M${x + 8.5} ${y + 5}v28" stroke="#8A6A3C" stroke-width="1"/>`).join(""),
  canto: c => `<path d="M50 80h38v9H50z" fill="${c}" stroke="#4F5D57" stroke-width="1.5"/><circle cx="50" cy="52" r="33" fill="${c}" stroke="#4F5D57" stroke-width="2"/><circle cx="50" cy="52" r="25" fill="none" stroke="#4F5D57" stroke-width=".8" opacity=".5"/><circle cx="50" cy="52" r="18" fill="none" stroke="#4F5D57" stroke-width=".8" opacity=".5"/><circle cx="50" cy="52" r="11" fill="#E4E9E5" stroke="#4F5D57" stroke-width="2"/>`,
  galon: () => '<path d="M34 30q16-22 32 0" fill="none" stroke="#4F5D57" stroke-width="2.5"/><rect x="26" y="30" width="48" height="56" rx="4" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2"/><rect x="26" y="44" width="48" height="28" fill="#F2B705"/><rect x="34" y="53" width="32" height="4" rx="2" fill="#16241F"/><rect x="34" y="61" width="20" height="3" rx="1.5" fill="#16241F"/><rect x="26" y="30" width="48" height="6" rx="3" fill="#7C8B85"/>',
  botella: c => `<rect x="43" y="12" width="14" height="9" rx="2" fill="#0E5A43"/><path d="M45 21h10v10l9 10v42q0 5-5 5H41q-5 0-5-5V41l9-10z" fill="${c}" stroke="#4F5D57" stroke-width="2"/><rect x="36" y="50" width="28" height="22" fill="#0E5A43"/><rect x="41" y="58" width="18" height="3.5" rx="1.7" fill="#fff"/>`,
  cartucho: () => '<path d="M46 30l3-22h2l3 22z" fill="#DDE3E0" stroke="#4F5D57" stroke-width="1.5"/><rect x="38" y="30" width="24" height="56" rx="3" fill="#DDE3E0" stroke="#4F5D57" stroke-width="2"/><rect x="38" y="44" width="24" height="26" fill="#0E5A43"/><rect x="43" y="55" width="14" height="3.5" rx="1.7" fill="#fff"/><rect x="36" y="84" width="28" height="5" rx="2" fill="#7C8B85"/>',
  broca: () => '<rect x="46" y="10" width="8" height="44" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/><rect x="30" y="54" width="40" height="20" rx="2" fill="#7C8B85" stroke="#4F5D57" stroke-width="2"/><path d="M30 74l6 6M70 74l-6 6M46 74l4 12l4-12z" fill="#4F5D57" stroke="#4F5D57" stroke-width="2"/><path d="M38 54v20M62 54v20" stroke="#4F5D57" stroke-width="1.5"/>',
  prensa: () => '<path d="M68 20H32v60h36" fill="none" stroke="#0E5A43" stroke-width="10" stroke-linejoin="round"/><rect x="60" y="24" width="10" height="6" fill="#4F5D57"/><rect x="62" y="44" width="6" height="42" fill="#B4BEBA" stroke="#4F5D57" stroke-width="1.5"/><rect x="59" y="40" width="12" height="5" rx="1" fill="#4F5D57"/><rect x="54" y="88" width="22" height="5" rx="2.5" fill="#4F5D57"/>',
  flexometro: () => '<rect x="66" y="64" width="26" height="9" fill="#FFE27A" stroke="#4F5D57" stroke-width="1.5"/><path d="M72 64v4M78 64v5M84 64v4" stroke="#4F5D57" stroke-width="1"/><rect x="18" y="26" width="52" height="52" rx="10" fill="#F2B705" stroke="#4F5D57" stroke-width="2"/><circle cx="44" cy="52" r="15" fill="#16241F"/><circle cx="44" cy="52" r="4" fill="#F2B705"/>',
  escuadra: () => '<path d="M20 14h14v54h50v14H20z" fill="#B4BEBA" stroke="#4F5D57" stroke-width="2" stroke-linejoin="round"/>' + [24, 34, 44, 54].map(y => `<path d="M20 ${y}h6" stroke="#4F5D57" stroke-width="1.5"/>`).join("") + [44, 54, 64, 74].map(x => `<path d="M${x} 82v-6" stroke="#4F5D57" stroke-width="1.5"/>`).join("")
};
/* clase: "" tarjeta o carrito, "principal" ficha, "mini" miniatura (solo el dibujo). */
function dibujo(cod, clase) {
  const d = DIBUJO[cod], svg = d ? `<svg viewBox="0 0 100 100" aria-hidden="true">${TRAZOS[d[0]](d[1])}</svg>` : "";
  return clase === "mini" ? svg : `<div class="foto dibujo${clase ? " " + clase : ""}">${svg || "Foto del producto"}</div>`;
}

/* ───────── Utilidades ───────── */
const h = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plata = n => "$ " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const cien = n => Math.round(n / 100) * 100;
const sinTildes = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const isoDe = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function dia(mas) { const d = new Date(); d.setDate(d.getDate() + (mas || 0)); return isoDe(d); }
const fechaDia = iso => new Date(iso + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long" });
const hora = d => d.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" });
function cuando(ms) {
  const d = new Date(ms), iso = isoDe(d);
  return iso === dia(0) ? "Hoy, " + hora(d) : iso === dia(-1) ? "Ayer, " + hora(d) : fechaDia(iso);
}
const plural = (n, uno, varios) => n + " " + (n === 1 ? uno : varios);
let relojToast = 0;
function avisar(msg) { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(relojToast); relojToast = setTimeout(() => { t.hidden = true; }, 4200); }

/* ───────── Tableros como artículos de la tienda (precio y existencias inventados) ───────── */
const codTablero = i => String(300100 + i);
function precioTablero(i, esp, tipo) {
  const p = P[i], porMm = p.cat === "bri" ? 22000 : p.cat === "cru" ? (p.tex.t === "mdf" ? 6000 : 7000) : 12600;
  return cien(esp * porMm * (tipo === "STD" && p.tipos.length > 1 ? 0.9 : 1));
}
const existenciasTablero = (i, esp, tipo) => (i * 3 + Math.round(esp) * 2 + (tipo === "RH" ? 0 : 5)) % 17;
const idTablero = i => "T" + i + "-" + sel.esp + "-" + sel.tipo;
function variantes(i) { const p = P[i]; return p.e.flatMap(e => (p.tipos.length ? p.tipos : ["STD"]).map(t => articulo("T" + i + "-" + e + "-" + t))); }

/* ───────── Estado guardado en el navegador ───────── */
let estado;
function ofertaVigente(cod) {
  const o = estado.ofertas[cod], hoy = dia(0);
  return o && o.desde <= hoy && o.hasta >= hoy ? o : null;
}
/* Un artículo es lo que se puede echar al carrito: un producto o un tablero con su espesor y tipo. */
function articulo(id) {
  if (id[0] === "T") {
    const [i, e, tipo] = id.slice(1).split("-"), n = +i, esp = +e, p = P[n];
    if (!p || !p.e.includes(esp)) return null;
    const lista = precioTablero(n, esp, tipo);
    return {
      id, cod: codTablero(n), nombre: "Tablero " + p.n + " " + coma(esp) + " mm" + (p.tipos.length ? " " + tipo : "") + ", " + medida(p),
      lista, precio: p.oferta ? cien(lista * 0.9) : lista, oferta: !!p.oferta, ex: existenciasTablero(n, esp, tipo),
      unidad: "por lámina", foto: "../fotos/" + FOTOS[n] + ".jpg", url: "#/tablero/" + n
    };
  }
  const p = PRODUCTOS.find(x => x.cod === id); if (!p) return null;
  const o = ofertaVigente(p.cod);
  return { id, cod: p.cod, nombre: p.n, lista: p.precio, precio: o ? o.precio : p.precio, oferta: !!o, hasta: o && o.hasta, ex: p.ex, unidad: "c/u", foto: null, url: "#/producto/" + p.cod };
}
function nuevoPedido(cod, fecha, nombre, cel, pago, est, lineas) {
  return {
    cod, fecha, nombre, cel, pago, estado: est, factura: "", ref: pago === "linea" ? "SIMULADO-" + cod.slice(3) : "",
    items: lineas.map(l => ({ id: l.a.id, cod: l.a.cod, nombre: l.a.nombre, cant: l.cant, precio: l.a.precio, oferta: l.a.oferta })),
    total: lineas.reduce((s, l) => s + l.a.precio * l.cant, 0)
  };
}
function semilla() {
  estado = { carrito: {}, ofertas: { "100245": { precio: 4300, desde: dia(0), hasta: dia(6) } }, ocultos: [], pedidos: [], siguiente: 4827 };
  const ayer = (hh, mm) => { const d = new Date(); d.setDate(d.getDate() - 1); d.setHours(hh, mm, 0, 0); return d.getTime(); };
  [
    ["CC-4826", Date.now() - 32 * 60000, "linea", "listo", [["500110", 1]]],
    ["CC-4825", ayer(16, 5), "local", "entregado", [["100412", 4], ["100520", 4], ["400110", 2], ["200120", 1], ["500310", 1]]],
    ["CC-4824", ayer(11, 30), "linea", "entregado", [["600130", 1], ["500112", 1]]],
    ["CC-4819", Date.now() - 6 * 86400000, "local", "vencido", [["T28-15-RH", 1]]]
  ].forEach(([cod, fecha, pago, est, items]) => estado.pedidos.push(nuevoPedido(cod, fecha, "[CLIENTE]", "[CELULAR]", pago, est, items.map(([id, cant]) => ({ a: articulo(id), cant })))));
}
function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento: dura lo que dure la pestaña */ } }
function cargar() {
  try { const v = JSON.parse(localStorage.getItem(CLAVE)); if (v && v.carrito && v.ofertas && Array.isArray(v.pedidos) && Array.isArray(v.ocultos)) { estado = v; return; } } catch (e) { /* se vuelve a sembrar */ }
  semilla();
}
const lineas = () => Object.entries(estado.carrito).map(([id, cant]) => ({ a: articulo(id), cant })).filter(l => l.a && l.cant > 0);
function poner(id, cant) {
  const a = articulo(id), actual = estado.carrito[id] || 0, nuevo = Math.min(a.ex, actual + cant);
  if (nuevo <= actual) { avisar("Ya tienes en el carrito todas las que hay disponibles."); return false; }
  estado.carrito[id] = nuevo; guardar(); return true;
}

/* ───────── Piezas comunes ───────── */
const ATRAS = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const enlaceCarrito = () => `<a href="#/carrito">Carrito (${lineas().length})</a>`;
const cab = (atras, texto, conCarrito, extra, fijo) => `<header class="cab"><div class="fila"><a href="${atras}"${fijo ? "" : ' data-acc="atras"'}>${ATRAS}${fijo ? texto : "Atrás"}</a>${conCarrito ? enlaceCarrito() : ""}</div>${extra || ""}</header>`;
const pronto = (texto, msg, clase) => `<button type="button" class="${clase || "btn borde"}" data-acc="pronto" data-msg="${h(msg)}">${texto}</button>`;
function disponibilidad(ex) {
  return ex <= 0 ? '<p class="disp agotado">Agotado. Llega pronto</p>' : ex <= 5 ? `<p class="disp poco">Quedan ${ex}</p>` : '<p class="disp">Disponible</p>';
}
const MSG_AVISAME = "En la tienda real te avisaremos cuando llegue. En el prototipo todavía no.";
function noEsta(msg) {
  return { t: "No encontrado", html: `<div class="pag">${cab("#/", "Inicio", true)}<main><div class="vacio"><p>${h(msg)}</p><a class="btn" href="#/">Ir al inicio</a></div></main></div>` };
}

/* El tablero que se agrega desde una tarjeta: el espesor más usado (15 o 18 mm) si hay; si no, el primero con existencias. */
function preferida(i) {
  const p = P[i], v = variantes(i), esp = p.e.includes(15) ? 15 : p.e.includes(18) ? 18 : p.e[0];
  const usual = v.find(a => a.id === "T" + i + "-" + esp + "-" + (p.tipos[0] || "STD"));
  return usual.ex > 0 ? usual : v.find(a => a.ex > 0) || usual;
}
/* Lista única para buscar: productos publicados y tableros (un tablero, una tarjeta). */
function fichas() {
  const lista = PRODUCTOS.filter(p => !estado.ocultos.includes(p.cod)).map(p => {
    const a = articulo(p.cod);
    return { tipo: "p", a, nombre: p.n, cat: p.cat, texto: sinTildes(p.n + " " + p.sub + " " + NOMBRE_CATEGORIA[p.cat] + " " + p.cod), precio: a.precio, oferta: a.oferta, hay: a.ex > 0 };
  });
  P.forEach((p, i) => {
    const a = preferida(i), [, esp, tipo] = a.id.split("-");
    lista.push({ tipo: "t", i, a, nombre: "Tablero " + p.n, cat: "tableros", sub: NOMBRE_CAT[p.cat] + " · " + coma(esp) + " mm" + (p.tipos.length ? " " + tipo : ""), texto: sinTildes("tablero tableros " + p.n + " " + NOMBRE_CAT[p.cat] + " " + codTablero(i)), precio: a.precio, oferta: a.oferta, hay: a.ex > 0 });
  });
  return lista;
}
function tarjeta(f, nivel, conBoton) {
  const sello = f.oferta ? ' <span class="sello">Oferta</span>' : "";
  if (f.tipo === "t") return `<article class="card">
<a class="abre" href="#/tablero/${f.i}" tabindex="-1" aria-hidden="true"><img class="foto" src="../fotos/${FOTOS[f.i]}.jpg" alt="" loading="lazy"></a>
<div class="cuerpo"><h${nivel} class="nom"><a href="#/tablero/${f.i}">${h(f.nombre)}</a></h${nivel}>
<p class="sub">${f.sub}</p>
${f.oferta ? `<p class="antes empuje"><span class="oculto-visual">Antes </span>${plata(f.a.lista)}</p><p class="precio">${plata(f.precio)}${sello}</p>` : `<p class="precio empuje">${plata(f.precio)}</p>`}
${disponibilidad(f.a.ex)}
${f.hay ? `<button type="button" class="btn" data-acc="agregar" data-id="${f.a.id}">Agregar</button>` : pronto("Avísame", MSG_AVISAME)}
<a class="btn borde" href="#/tablero/${f.i}">Ver en 3D</a></div></article>`;
  const a = f.a;
  return `<article class="card">
<a class="abre" href="${a.url}" tabindex="-1" aria-hidden="true">${dibujo(a.cod)}</a>
<div class="cuerpo"><h${nivel} class="nom"><a href="${a.url}">${h(a.nombre)}</a></h${nivel}>
<p class="sub">[MARCA]</p>
${a.oferta ? `<p class="antes empuje"><span class="oculto-visual">Antes </span>${plata(a.lista)}</p><p class="precio">${plata(a.precio)}${sello}</p>` : `<p class="precio empuje">${plata(a.precio)}</p>`}
${disponibilidad(a.ex)}
${!conBoton ? "" : a.ex > 0 ? `<button type="button" class="btn" data-acc="agregar" data-id="${a.id}">Agregar</button>` : pronto("Avísame", MSG_AVISAME)}</div></article>`;
}

/* ───────── Inicio ───────── */
function vistaInicio() {
  const top = fichas().filter(f => f.tipo === "p" && PRODUCTOS.find(p => p.cod === f.a.cod).top);
  const of = estado.ofertas, hasta = Object.keys(of).filter(ofertaVigente).map(c => of[c].hasta).sort().pop();
  return {
    t: "Inicio", html: `<div class="pag">
<header class="cab alta">
<div class="fila"><h1 class="t marca">La Casa del Carpintero</h1>
<a class="mis" href="#/mis-pedidos">Mis pedidos</a>
<a class="carro" href="#/carrito" aria-label="Ver carrito, ${plural(lineas().length, "producto", "productos")}"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><span>${lineas().length}</span></a></div>
<form data-form="buscarInicio" role="search" style="display:flex;flex-direction:column;gap:6px">
<label for="q">Busca por nombre</label>
<div class="buscador"><div class="con-sug"><input id="q" type="search" placeholder="Bisagra, Sonoma, tornillo" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sug" aria-autocomplete="list"><ul id="sug" class="sug" role="listbox" aria-label="Sugerencias" hidden></ul></div><button>Buscar</button></div>
</form>
</header>
<main>
<nav class="chips" aria-label="Categorías" style="padding-bottom:16px">${CATEGORIAS.map(c => `<a class="chip" href="#/buscar?cat=${c[0]}">${c[1]}</a>`).join("")}</nav>
<div class="destacados">
<section class="oferton"><h2 class="t" style="font-size:30px;line-height:1.05">Ofertas de esta semana</h2>
<p style="font-size:15px">${hasta ? "Precios rebajados hasta el " + fechaDia(hasta) + "." : "Precios rebajados por pocos días."} Aplican en línea y en el local.</p>
<a class="btn oscuro" href="#/buscar?ofertas=1">Ver las ofertas</a></section>
<section class="caja gancho" style="padding:16px;gap:12px"><h2 class="t" style="font-size:24px;line-height:1.1">Gira el tablero en 3D antes de comprar</h2>
<div class="muestras">${[28, 9, 17, 8, 11].map(i => `<a href="#/tablero/${i}" aria-label="Ver ${P[i].n} en 3D"><img src="../fotos/${FOTOS[i]}.jpg" alt=""></a>`).join("")}</div>
<p class="suave" style="font-size:15px">Melaminas, alto brillo, MDF y triplex, con sus espesores y medidas.</p>
<a class="btn" href="#/buscar?cat=tableros">Ver los tableros</a></section>
</div>
<section class="seccion" style="padding-top:0;gap:12px">
<div class="encabezado"><h2 class="t" style="font-size:24px">Lo más buscado</h2><a href="#/buscar" style="font-weight:600;font-size:15px">Ver todo</a></div>
<div class="rejilla">${top.map(f => tarjeta(f, 3, true)).join("")}</div>
</section>
<section class="seccion"><h2 class="t" style="font-size:24px">Compra como prefieras</h2>
<div class="formas">
<div class="caja" style="gap:4px"><h3 style="font-size:16px">Paga en línea</h3><p class="suave" style="font-size:15px">Con tarjeta o transferencia, desde el celular.</p></div>
<div class="caja" style="gap:4px"><h3 style="font-size:16px">Arma el pedido y paga en el local</h3><p class="suave" style="font-size:15px">Llegas con el código del pedido y te lo alistamos en el mostrador.</p></div>
</div></section>
</main>
<footer class="pie">
<a class="btn amarillo" href="${WHATSAPP}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
<div class="par"><a href="${COMO_LLEGAR}" target="_blank" rel="noopener">Cómo llegar</a>${pronto("Escríbenos", "El buzón de mensajes todavía no está en el prototipo.", " ")}</div>
<p>${DIRECCION} · [HORARIO]<br>Productos y precios de ejemplo.</p>
</footer></div>`
  };
}

/* ───────── Sugerencias mientras se escribe en el buscador del inicio ───────── */
let sugActiva = -1;
function cerrarSugerencias() { const ul = $("sug"); if (ul && !ul.hidden) { ul.hidden = true; sugActiva = -1; $("q").setAttribute("aria-expanded", "false"); $("q").removeAttribute("aria-activedescendant"); } }
function sugerir() {
  const inp = $("q"), ul = $("sug"); if (!inp || !ul) return;
  const w = sinTildes(inp.value.trim()).split(/\s+/).filter(Boolean);
  if (!w.length) return cerrarSugerencias();
  /* Primero los que tienen una palabra que empieza por lo escrito; después, por nombre. */
  const empieza = x => sinTildes(x.nombre).split(" ").some(p => p.startsWith(w[0])) ? 1 : 0;
  const l = fichas().filter(x => w.every(p => x.texto.includes(p))).sort((a, b) => empieza(b) - empieza(a) || a.nombre.localeCompare(b.nombre, "es"));
  const top = l.slice(0, 6);
  ul.innerHTML = !l.length ? '<li class="nada">No hay productos con ese nombre.</li>'
    : top.map((x, i) => `<li role="option" id="sug-${i}" aria-selected="false"><a href="${x.a.url}" tabindex="-1">${x.a.foto ? `<img src="${x.a.foto}" alt="">` : dibujo(x.a.cod, "mini")}<span>${h(x.nombre)}</span><b>${plata(x.precio)}</b></a></li>`).join("")
    + (l.length > top.length ? `<li role="option" id="sug-${top.length}" aria-selected="false"><a class="todos" href="#/buscar?q=${encodeURIComponent(inp.value.trim())}" tabindex="-1">Ver los ${l.length} resultados</a></li>` : "");
  sugActiva = -1; ul.hidden = false; inp.setAttribute("aria-expanded", "true"); inp.removeAttribute("aria-activedescendant");
}
function moverSugerencia(paso) {
  const ops = [...document.querySelectorAll("#sug li[role=option]")]; if (!ops.length) return;
  sugActiva = (sugActiva + paso + ops.length + (sugActiva < 0 && paso < 0 ? 1 : 0)) % ops.length;
  ops.forEach((li, i) => li.setAttribute("aria-selected", String(i === sugActiva)));
  $("q").setAttribute("aria-activedescendant", ops[sugActiva].id); ops[sugActiva].scrollIntoView({ block: "nearest" });
}
document.addEventListener("keydown", e => {
  if (e.target.id !== "q") return;
  const abierta = $("sug") && !$("sug").hidden;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!abierta) sugerir(); else moverSugerencia(e.key === "ArrowDown" ? 1 : -1); }
  else if (e.key === "Escape" && abierta) { e.preventDefault(); cerrarSugerencias(); }
  else if (e.key === "Enter" && abierta && sugActiva >= 0) { e.preventDefault(); location.hash = document.querySelector("#sug li[aria-selected=true] a").getAttribute("href"); }
});
document.addEventListener("focusin", e => { if (e.target.id === "q") sugerir(); else if (!e.target.closest(".con-sug")) cerrarSugerencias(); });
document.addEventListener("pointerdown", e => { if (!e.target.closest(".con-sug")) cerrarSugerencias(); });

/* ───────── Buscar ───────── */
const fq = { q: "", cat: "", ofertas: false, hoy: false, orden: "menor" };
let ultimaBusqueda = "#/buscar";
function hashBusqueda() {
  const p = new URLSearchParams();
  if (fq.q) p.set("q", fq.q); if (fq.cat) p.set("cat", fq.cat); if (fq.ofertas) p.set("ofertas", "1"); if (fq.hoy) p.set("hoy", "1"); if (fq.orden !== "menor") p.set("orden", fq.orden);
  const s = p.toString(); return "#/buscar" + (s ? "?" + s : "");
}
function resultados() {
  const palabras = sinTildes(fq.q.trim()).split(/\s+/).filter(Boolean);
  const l = fichas().filter(f => (!fq.cat || f.cat === fq.cat) && (!fq.ofertas || f.oferta) && (!fq.hoy || f.hay) && palabras.every(w => f.texto.includes(w)));
  return l.sort(fq.orden === "nombre" ? (a, b) => a.nombre.localeCompare(b.nombre, "es") : fq.orden === "mayor" ? (a, b) => b.precio - a.precio : (a, b) => a.precio - b.precio);
}
const chipsBusqueda = () => `<button type="button" class="chip" data-acc="cat" data-v="" aria-pressed="${!fq.cat}">Todo</button>`
  + CATEGORIAS.map(c => `<button type="button" class="chip" data-acc="cat" data-v="${c[0]}" aria-pressed="${fq.cat === c[0]}">${c[1]}</button>`).join("")
  + `<button type="button" class="chip" data-acc="alternar" data-v="ofertas" aria-pressed="${fq.ofertas}">Solo ofertas</button>`
  + `<button type="button" class="chip" data-acc="alternar" data-v="hoy" aria-pressed="${fq.hoy}">Disponible hoy</button>`;
function pintarResultados() {
  const l = resultados(), q = fq.q.trim();
  $("cuenta").textContent = plural(l.length, "producto", "productos") + (q ? " con “" + q + "”" : "") + (fq.cat ? " en " + NOMBRE_CATEGORIA[fq.cat] : "") + (fq.ofertas ? ", en oferta" : "");
  $("resultados").innerHTML = l.map(f => tarjeta(f, 2, true)).join("");
  $("sinResultados").hidden = l.length > 0;
}
function cambioBusqueda(conChips) {
  ultimaBusqueda = hashBusqueda(); history.replaceState(history.state, "", ultimaBusqueda);
  if (conChips) { const foco = claveFoco(); $("chips").innerHTML = chipsBusqueda(); if (foco) { const el = document.querySelector(foco); if (el) el.focus(); } }
  pintarResultados();
}
function vistaBuscar(r) {
  fq.q = r.q.get("q") || ""; fq.cat = NOMBRE_CATEGORIA[r.q.get("cat")] ? r.q.get("cat") : ""; fq.ofertas = r.q.has("ofertas"); fq.hoy = r.q.has("hoy");
  fq.orden = ["mayor", "nombre"].includes(r.q.get("orden")) ? r.q.get("orden") : "menor";
  ultimaBusqueda = hashBusqueda();
  return {
    t: "Buscar", html: `<div class="pag">
${cab("#/", "Inicio", true, `<form data-form="nada" role="search" style="display:flex;flex-direction:column;gap:8px;padding-bottom:8px"><label for="q2">Busca por nombre</label><input id="q2" type="search" value="${h(fq.q)}" placeholder="Bisagra, Sonoma, tornillo" autocomplete="off"></form>`)}
<main>
<div class="chips corre" id="chips" role="group" aria-label="Filtros">${chipsBusqueda()}</div>
<div class="barra-resultados"><h1 id="cuenta" aria-live="polite"></h1>
<div><label for="orden" class="suave" style="font-size:14px">Orden</label>
<select id="orden">${[["menor", "Menor precio"], ["mayor", "Mayor precio"], ["nombre", "Nombre"]].map(o => `<option value="${o[0]}"${fq.orden === o[0] ? " selected" : ""}>${o[1]}</option>`).join("")}</select></div></div>
<div class="rejilla" id="resultados" style="padding:0 16px 20px"></div>
<div class="vacio" id="sinResultados" hidden><p>No encontramos productos con ese nombre. Prueba con otra palabra o pregúntanos por WhatsApp.</p><a class="btn borde" href="${WHATSAPP}" target="_blank" rel="noopener">Preguntar por WhatsApp</a></div>
</main></div>`, listo: pintarResultados
  };
}

/* ───────── Ficha de producto ───────── */
let cantProd = 1;
function vistaProducto(r) {
  const p = PRODUCTOS.find(x => x.cod === r.partes[1]);
  if (!p || estado.ocultos.includes(p.cod)) return noEsta("Ese producto no está en la tienda.");
  const a = articulo(p.cod), enCarro = estado.carrito[a.id] || 0, max = a.ex - enCarro;
  cantProd = Math.max(1, Math.min(cantProd, max));
  const existencias = a.ex <= 0 ? '<p class="disp agotado" style="font-size:15px">Agotado. Llega pronto</p>'
    : a.ex <= 5 ? `<p class="disp poco" style="font-size:15px">Quedan ${a.ex} en el almacén</p>`
      : `<p class="disp" style="font-size:15px;display:flex;align-items:center;gap:6px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${a.ex} disponibles en el almacén</p>`;
  const compra = a.ex <= 0 ? pronto("Avísame cuando llegue", MSG_AVISAME, "btn grande")
    : max <= 0 ? `<p class="suave">Ya tienes en el carrito las ${a.ex} disponibles.</p><a class="btn grande" href="#/carrito">Ver el carrito</a>`
      : `<div class="fila-titulo"><span id="cant" style="font-weight:600">Cantidad</span>
<div class="cantidad" role="group" aria-labelledby="cant"><button type="button" class="paso" data-acc="menosProd" aria-label="Quitar una"${cantProd <= 1 ? " disabled" : ""}>−</button><span aria-live="polite">${cantProd}</span><button type="button" class="paso" data-acc="masProd" aria-label="Agregar una"${cantProd >= max ? " disabled" : ""}>+</button></div></div>
${enCarro ? `<p class="suave" style="font-size:14px">Ya tienes ${enCarro} en el carrito.</p>` : ""}
<button type="button" class="btn grande" data-acc="alCarrito" data-id="${a.id}">Agregar al carrito</button>`;
  return {
    t: p.n, html: `<div class="pag">${cab(ultimaBusqueda, "Resultados", true)}
<main><div class="dos">
<div class="galeria">${dibujo(p.cod, "principal")}<div class="minis"><div>${dibujo(p.cod, "mini")}</div><div>Foto 2</div><div>Foto 3</div><div>Foto 4</div></div></div>
<div>
<section class="seccion" style="gap:8px">
<p class="suave" style="font-size:14px">${NOMBRE_CATEGORIA[p.cat]} / ${p.sub}</p>
<h1 class="t" style="font-size:30px;line-height:1.08">${h(p.n)}</h1>
<p class="suave" style="font-size:15px">[MARCA] · Código ${p.cod}</p>
<div class="precio-ficha"><p class="ahora">${plata(a.precio)}</p>${a.oferta ? `<p class="antes"><span class="oculto-visual">Antes </span>${plata(a.lista)}</p><p class="sello" style="font-size:13px;padding:3px 8px">Oferta hasta el ${fechaDia(a.hasta)}</p>` : ""}</div>
<p class="suave" style="font-size:14px">Precio por ${(p.por || "Unidad").toLowerCase()}, con IVA incluido.</p>
${existencias}
</section>
<section class="caja" style="margin:0 16px;gap:12px">${compra}
<a class="btn borde" style="min-height:46px" href="${WHATSAPP}?text=${encodeURIComponent("Hola, tengo una pregunta sobre: " + p.n + " (código " + p.cod + ")")}" target="_blank" rel="noopener">Preguntar por WhatsApp</a></section>
<section class="seccion" style="padding-top:20px;gap:8px"><h2 class="t" style="font-size:22px">Descripción</h2>
<p style="line-height:1.5">[DESCRIPCIÓN DEL PRODUCTO: para qué sirve, en qué se usa y qué trae el empaque. Sale de la hoja de Excel o del catálogo del proveedor.]</p></section>
<section class="seccion" style="gap:4px"><h2 class="t" style="font-size:22px">Datos</h2>
<dl><div class="dato"><dt>Marca</dt><dd>[MARCA]</dd></div>${p.medida ? `<div class="dato"><dt>Medida</dt><dd>${p.medida}</dd></div>` : ""}<div class="dato"><dt>Material</dt><dd>[MATERIAL]</dd></div><div class="dato"><dt>Se vende por</dt><dd>${p.por || "Unidad"}</dd></div></dl></section>
</div></div>
<p class="nota-pie">El precio y la disponibilidad vendrán de Loggro. Producto y precio de ejemplo. La imagen es un dibujo: aquí irán las fotos reales del almacén.</p>
</main></div>`
  };
}

/* ───────── Ficha de tablero con la vista 3D del catálogo ───────── */
const VISTAS_TIENDA = [["muestra", "Muestra"], ["tablero", "Tablero"], ["mueble", "Mueble"], ["plano", "Plano"]];
function panelTablero(i) {
  const p = P[i], a = articulo(idTablero(i)), enCarro = estado.carrito[a.id] || 0, vista = VISTAS.find(v => v[0] === sel.vista);
  const grupo = (rot, clave, ops, actual) => `<div class="opcion"><span class="rot" id="rot-${clave}">${rot}</span><div class="grupo" role="group" aria-labelledby="rot-${clave}">${ops.map(o => `<button type="button" class="op" data-acc="op" data-k="${clave}" data-v="${o[0]}" aria-pressed="${String(o[0]) === String(actual)}">${o[1]}</button>`).join("")}</div>`;
  const cual = coma(sel.esp) + " mm" + (p.tipos.length ? " " + sel.tipo : "");
  const otros = [...P.keys()].filter(k => k !== i).sort((x, y) => (P[y].cat === p.cat) - (P[x].cat === p.cat) || ((x - i + P.length) % P.length) - ((y - i + P.length) % P.length)).slice(0, 4);
  return `<section class="seccion" style="gap:14px">
<div><p class="suave" style="font-size:14px">Tableros / ${NOMBRE_CAT[p.cat]}${p.nuevo ? " · Colección nueva" : ""}</p><h1 class="t" style="font-size:32px;line-height:1.05">${h(p.n)}</h1></div>
${grupo("Cómo verlo", "vista", VISTAS_TIENDA, sel.vista)}<p class="suave" style="font-size:14px">${vista ? vista[2](p) : "Foto del acabado, de frente."}</p></div>
${grupo("Espesor", "esp", p.e.map(e => [e, coma(e) + " mm"]), sel.esp)}</div>
${p.tipos.length > 1 ? grupo("Tipo de tablero", "tipo", p.tipos.map(t => [t, t]), sel.tipo) + '<p class="suave" style="font-size:14px;line-height:1.4">RH resiste la humedad, para cocinas y baños. STD es el estándar. El color del borde en la vista 3D es ilustrativo.</p></div>' : ""}
</section>
<section class="caja" style="margin:0 16px">
<div class="fila-titulo" style="align-items:baseline"><p style="font-size:30px;font-weight:700;line-height:1">${plata(a.precio)}${a.oferta ? ` <span class="suave" style="font-size:16px;font-weight:400;text-decoration:line-through"><span class="oculto-visual">Antes </span>${plata(a.lista)}</span> <span class="sello" style="font-size:13px">Oferta</span>` : ""}</p><p class="suave" style="font-size:14px">por lámina, IVA incluido</p></div>
${a.ex <= 0 ? `<p class="disp agotado" style="font-size:15px">Agotado en ${cual}. Llega pronto</p>` : `<p class="disp${a.ex <= 5 ? " poco" : ""}" style="font-size:15px">${plural(a.ex, "lámina disponible", "láminas disponibles")} (${cual})</p>`}
${a.ex <= 0 ? pronto("Avísame cuando llegue", MSG_AVISAME, "btn grande") : enCarro >= a.ex ? `<p class="suave">Ya tienes en el carrito las ${a.ex} disponibles.</p><a class="btn grande" href="#/carrito">Ver el carrito</a>` : `<button type="button" class="btn grande" data-acc="alCarrito" data-id="${a.id}">Agregar al carrito</button>`}
</section>
<section class="seccion" style="padding-bottom:8px"><dl>
<div class="dato"><dt>Medida de la lámina</dt><dd>${medida(p)}</dd></div><div class="dato"><dt>Espesores</dt><dd>${espesores(p)}</dd></div><div class="dato"><dt>Acabado</dt><dd>${NOMBRE_CAT[p.cat]}</dd></div><div class="dato"><dt>Código</dt><dd>${a.cod}</dd></div></dl>
<p class="suave" style="font-size:14px;line-height:1.45">El tono cambia un poco según la pantalla. Pide una muestra física antes de decidir.</p></section>
<section class="seccion"><h2 class="t" style="font-size:22px">Otros acabados</h2>
<div class="otros">${otros.map(k => `<a href="#/tablero/${k}"><img src="../fotos/${FOTOS[k]}.jpg" alt="" loading="lazy">${h(P[k].n)}</a>`).join("")}</div></section>`;
}
function vistaTablero(r) {
  const i = /^\d+$/.test(r.partes[1] || "") ? +r.partes[1] : -1, p = P[i];
  if (!p) return noEsta("Ese tablero no está en la tienda.");
  sel.esp = p.e.includes(15) ? 15 : p.e.includes(18) ? 18 : p.e[0]; sel.tipo = p.tipos[0] || "STD";
  return {
    t: "Tablero " + p.n, html: `<div class="pag">${cab("#/buscar?cat=tableros", "Tableros", true)}
<main><div class="dos"><div class="col-escena" id="hueco"></div><div id="tabPanel">${panelTablero(i)}</div></div>
<p class="nota-pie">La vista 3D es la misma del catálogo de tableros. Precio y existencias de ejemplo.</p></main></div>`,
    listo() { abrir3D(i); }
  };
}
function abrir3D(i) {
  $("hueco").appendChild($("escena"));
  enFicha = i; activa3d = true;
  if (!fotos.has(i)) {
    const img = new Image(); img.alt = "";
    img.onload = () => { fotos.set(i, img); if (enFicha === i) { if (G) soltarCache(); mostrarVista(); } };
    img.src = "../fotos/" + FOTOS[i] + ".jpg";
  }
  mostrarVista();
}
function mostrarVista() {
  const p = P[enFicha], cv3 = $("lienzo3d"), cvp = $("lienzoPlano");
  if (sel.vista !== "plano" && iniciar3D()) {
    cvp.hidden = true; cv3.hidden = false; ajustar(); armar();
    if (!G.cuadro) G.cuadro = requestAnimationFrame(cuadro);
    $("pista").textContent = window.matchMedia("(pointer: coarse)").matches ? "Arrastra para girar. Pellizca para acercar." : "Arrastra para girar. Usa la rueda para acercar.";
    return;
  }
  if (G) { cancelAnimationFrame(G.cuadro); G.cuadro = 0; }
  cvp.width = 900; cvp.height = 700; const img = fotos.get(enFicha), c = cvp.getContext("2d");
  if (img) { const k = Math.max(900 / img.naturalWidth, 700 / img.naturalHeight), w = img.naturalWidth * k, al = img.naturalHeight * k; c.drawImage(img, (900 - w) / 2, (700 - al) / 2, w, al); }
  else pintar(cvp, p.tex, enFicha + 1, 2);
  cv3.hidden = true; cvp.hidden = false;
  $("pista").textContent = sel.vista === "plano" ? "" : "Tu navegador no pudo abrir la vista 3D. Esta es la vista plana del acabado.";
}
/* Antes de cambiar de pantalla la escena vuelve a su sitio, para no perderla con la vista que se borra. */
function cerrar3D() {
  if (enFicha < 0) return;
  activa3d = false; enFicha = -1;
  if (G) { cancelAnimationFrame(G.cuadro); G.cuadro = 0; limpiar(G.grupo); soltarCache(); }
  $("almacen3d").appendChild($("escena"));
}

/* ───────── Carrito ───────── */
const form = { nom: "", cel: "", ok: false };
let errores = {};
function textoCarrito(ls, encabezado) {
  return encabezado + "\n" + ls.map(l => l.cant + " × " + l.a.nombre + " (" + l.a.cod + "): " + plata(l.a.precio * l.cant)).join("\n") + "\nTotal: " + plata(ls.reduce((s, l) => s + l.a.precio * l.cant, 0));
}
function vistaCarrito() {
  const ls = lineas();
  if (!ls.length) return { t: "Carrito", html: `<div class="pag">${cab(ultimaBusqueda, "Seguir comprando", false, '<h1 class="t" style="font-size:30px;padding:0 4px 8px">Tu carrito</h1>')}<main><div class="vacio"><p>Tu carrito está vacío.</p><a class="btn" href="#/buscar">Ver productos</a></div></main></div>` };
  const unidades = ls.reduce((s, l) => s + l.cant, 0), lista = ls.reduce((s, l) => s + l.a.lista * l.cant, 0), total = ls.reduce((s, l) => s + l.a.precio * l.cant, 0);
  const err = k => errores[k] ? `<p class="error" id="err-${k}">${errores[k]}</p>` : "";
  const inval = k => errores[k] ? ` aria-invalid="true" aria-describedby="err-${k}"` : "";
  return {
    t: "Carrito", html: `<div class="pag">
${cab(ultimaBusqueda, "Seguir comprando", false, `<h1 class="t" style="font-size:30px;padding:0 4px 8px">Tu carrito, ${plural(ls.length, "producto", "productos")}</h1>`)}
<main><div class="dos">
<section class="seccion" style="flex-grow:1.4">${ls.map(l => `<article class="item">
<a class="abre" href="${l.a.url}" tabindex="-1" aria-hidden="true">${l.a.foto ? `<img class="foto" src="${l.a.foto}" alt="">` : dibujo(l.a.cod)}</a>
<div class="info"><h2><a href="${l.a.url}">${h(l.a.nombre)}</a></h2>
<p style="font-size:14px" class="${l.a.ex <= 5 ? "disp poco" : "suave"}">${plata(l.a.precio)} ${l.a.unidad}${l.a.oferta ? ", en oferta" : ""}${l.a.ex <= 5 ? ". Quedan " + l.a.ex : ""}</p>
<div class="fila-titulo"><div class="cantidad" role="group" aria-label="Cantidad de ${h(l.a.nombre)}"><button type="button" class="paso" data-acc="baja" data-id="${l.a.id}" aria-label="Quitar una unidad"${l.cant <= 1 ? " disabled" : ""}>−</button><span>${l.cant}</span><button type="button" class="paso" data-acc="sube" data-id="${l.a.id}" aria-label="Agregar una unidad"${l.cant >= l.a.ex ? " disabled" : ""}>+</button></div>
<p style="font-size:17px;font-weight:700">${plata(l.a.precio * l.cant)}</p></div>
<button type="button" class="quitar" data-acc="quitar" data-id="${l.a.id}">Quitar del carrito</button></div></article>`).join("")}</section>
<div style="padding-top:16px">
<section class="caja" style="margin:0 16px;gap:8px" aria-live="polite">
<p class="linea"><span>Productos (${plural(unidades, "unidad", "unidades")})</span><span>${plata(lista)}</span></p>
${lista > total ? `<p class="linea disp" style="font-size:15px"><span>Ahorras con las ofertas</span><span>− ${plata(lista - total)}</span></p>` : ""}
<p class="total" style="border-top:1px solid var(--linea)"><span>Total</span><span>${plata(total)}</span></p>
<p class="suave" style="font-size:14px">IVA incluido.</p></section>
<section class="seccion" style="padding-top:20px;gap:12px"><h2 class="t" style="font-size:24px">¿Cómo quieres comprar?</h2>
<form class="caja elegida" data-form="pedido" novalidate>
<h3 style="font-size:17px">Pagar en el local</h3>
<p class="suave" style="font-size:15px;line-height:1.4">Te damos un código. Lo muestras en el mostrador y te alistamos el pedido.</p>
<label class="rotulo" for="nom">Tu nombre</label><input id="nom" class="campo" type="text" autocomplete="name" value="${h(form.nom)}"${inval("nom")}>${err("nom")}
<label class="rotulo" for="cel">Tu celular</label><input id="cel" class="campo" type="tel" autocomplete="tel" inputmode="tel" value="${h(form.cel)}"${inval("cel")}>${err("cel")}
<div class="acepto"><input type="checkbox" id="acepto"${form.ok ? " checked" : ""}${inval("ok")}><span><label for="acepto">Autorizo el uso de mis datos para este pedido.</label> ${pronto("Ver la política de datos", "La política de datos la entrega la abogada del almacén. Todavía no está.", "enlace")}</span></div>${err("ok")}
<button class="btn grande">Generar mi pedido</button>
<p class="suave" style="font-size:13px">Prototipo: tu nombre y tu celular se guardan solo en este navegador.</p>
</form>
<div class="caja"><h3 style="font-size:17px">Pagar en línea</h3>
<p class="suave" style="font-size:15px;line-height:1.4">Con tarjeta, PSE o Nequi, por la pasarela de pagos Wompi.</p>
<a class="btn borde" href="#/pago">Pagar ${plata(total)} en línea</a></div>
<a style="display:flex;align-items:center;justify-content:center;min-height:44px;font-weight:600;text-align:center" href="${WHATSAPP}?text=${encodeURIComponent(textoCarrito(ls, "Hola, quiero cotizar este carrito:"))}" target="_blank" rel="noopener">Enviar este carrito por WhatsApp para cotizar</a>
</section></div>
</div></main></div>`
  };
}
function generarPedido() {
  const ls = lineas(); if (!ls.length) return;
  errores = {};
  if (!form.nom.trim()) errores.nom = "Escribe tu nombre para saber a quién entregarle el pedido.";
  if (form.cel.replace(/\D/g, "").length < 7) errores.cel = "Escribe tu celular, solo con números. Ejemplo: 300 123 4567.";
  if (!form.ok) errores.ok = "Marca la casilla para autorizar el uso de tus datos.";
  const primero = ["nom", "cel", "ok"].find(k => errores[k]);
  if (primero) { dibujar(true); $(primero === "ok" ? "acepto" : primero).focus(); return; }
  const cod = "CC-" + estado.siguiente++;
  estado.pedidos.unshift(nuevoPedido(cod, Date.now(), form.nom.trim(), form.cel.trim(), "local", "alistar", ls));
  estado.carrito = {}; guardar();
  location.hash = "#/pedido/" + cod;
}

/* ───────── Pago en línea (simulado) ─────────
   En la tienda real aquí se abre la ventana de pagos de Wompi. El prototipo no pide datos de pago ni cobra:
   solo deja escoger cómo termina el pago para mostrar qué pasa después. */
const MEDIOS = [["tarjeta", "Tarjeta de crédito o débito"], ["pse", "PSE (cuenta bancaria)"], ["nequi", "Nequi"], ["bancolombia", "Botón Bancolombia"]];
let medio = "tarjeta", pagoRechazado = false;
function vistaPago() {
  const ls = lineas();
  if (!ls.length) return noEsta("Tu carrito está vacío: no hay nada que pagar.");
  const total = ls.reduce((s, l) => s + l.a.precio * l.cant, 0);
  return {
    t: "Pago en línea (simulación)", html: `<div class="pag">${cab("#/carrito", "Volver al carrito", false)}
<main class="angosto">
<section class="seccion" style="padding-top:20px">
<div class="simulacion"><strong>Simulación de pago</strong><p>En la tienda real, en este punto se abre la ventana de pagos de Wompi y el cliente paga allá. Aquí no se piden datos de tarjeta ni de banco y no se cobra nada.</p></div>
${pagoRechazado ? '<p class="error" role="alert" style="font-size:15px">Pago rechazado (simulado). No se hizo ningún cobro y tu carrito sigue igual. Puedes intentar otra vez o pagar en el local.</p>' : ""}
<div class="caja" style="gap:0"><h1 style="font-size:17px;padding-bottom:6px">Vas a pagar</h1>
${ls.map(l => `<p class="linea raya"><span>${l.cant} × ${h(l.a.nombre)}</span><span>${plata(l.a.precio * l.cant)}</span></p>`).join("")}
<p class="total" style="padding-top:10px"><span>Total</span><span>${plata(total)}</span></p>
<p class="suave" style="font-size:14px;padding-top:4px">IVA incluido. A nombre de ${form.nom.trim() ? h(form.nom.trim()) : "[NOMBRE DEL CLIENTE]"}.</p></div>
<div class="opcion"><span class="rot" id="rot-medio">Medio de pago (solo de muestra)</span>
<div class="grupo" role="group" aria-labelledby="rot-medio">${MEDIOS.map(m => `<button type="button" class="op" data-acc="medio" data-v="${m[0]}" aria-pressed="${medio === m[0]}">${m[1]}</button>`).join("")}</div></div>
<button type="button" class="btn grande" data-acc="pagoAprobado">Simular pago aprobado</button>
<button type="button" class="btn borde" data-acc="pagoRechazado">Simular pago rechazado</button>
<a style="display:flex;align-items:center;justify-content:center;min-height:44px;font-weight:600" href="#/carrito">Cancelar y volver al carrito</a>
</section>
<p class="nota-pie">Por definir con el almacén y su contador: la cuenta de Wompi y qué medios de pago se activan.</p>
</main></div>`
  };
}
function pagar() {
  const ls = lineas(); if (!ls.length) return;
  const cod = "CC-" + estado.siguiente++;
  const p = nuevoPedido(cod, Date.now(), form.nom.trim() || "[CLIENTE]", form.cel.trim() || "[CELULAR]", "linea", "alistar", ls);
  p.medio = MEDIOS.find(m => m[0] === medio)[1];
  estado.pedidos.unshift(p); estado.carrito = {}; guardar();
  location.hash = "#/pedido/" + cod;
}

/* ───────── Pedido para recoger ───────── */
const buscarPedido = cod => estado.pedidos.find(p => p.cod === String(cod || "").toUpperCase());
const QR = '<svg role="img" aria-label="Código QR del pedido (dibujo de ejemplo, no se puede leer)" width="148" height="148" viewBox="0 0 21 21" style="background:#fff;padding:10px;border-radius:8px" shape-rendering="crispEdges"><path fill="#16241F" d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z"/><path fill="#fff" d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z"/><path fill="#16241F" d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 0h1v2H8zM10 1h2v1h-2zM9 3h1v2H9zM11 3h2v1h-2zM8 6h2v1H8zM12 5h1v3h-1zM0 8h2v1H0zM3 8h1v2H3zM5 9h3v1H5zM9 8h2v2H9zM14 8h1v1h-1zM16 8h3v1h-3zM20 9h1v2h-1zM1 10h2v1H1zM6 11h1v2H6zM8 11h3v1H8zM12 10h2v2h-2zM15 10h2v1h-2zM17 11h2v2h-2zM0 12h1v1H0zM3 12h2v1H3zM9 13h2v2H9zM13 13h2v1h-2zM8 15h1v3H8zM10 16h2v1h-2zM13 15h1v2h-1zM15 14h2v2h-2zM18 14h3v1h-3zM19 16h1v2h-1zM15 17h3v1h-3zM9 19h3v1H9zM13 18h1v3h-1zM15 19h2v2h-2zM18 19h3v1h-3z"/></svg>';
function valeHasta(p) { const d = new Date(p.fecha + 48 * 3600000); return fechaDia(isoDe(d)) + ", " + hora(d); }
function vistaPedido(r) {
  const p = buscarPedido(r.partes[1]);
  if (!p) return noEsta("No hay un pedido con ese código en este navegador.");
  const enLinea = p.pago === "linea";
  const texto = "Mi pedido en La Casa del Carpintero: " + p.cod + "\n" + p.items.map(i => i.cant + " × " + i.nombre).join("\n") + "\nTotal: " + plata(p.total);
  return {
    t: "Pedido " + p.cod, html: `<div class="pag">${cab("#/", "Inicio", false, "", true)}
<main class="angosto">
<section class="codigo">${enLinea ? '<p class="sello" style="background:#16241F;color:#fff;font-size:14px;padding:4px 10px">Pago aprobado (simulado)</p>' : ""}<h1 style="font-size:17px;font-weight:600">Muestra este código en el mostrador</h1>
<p class="t num">${p.cod}</p>${QR}
<p style="font-size:15px;line-height:1.4"><strong>${ESTADO_CLIENTE[p.estado]}</strong><br>A nombre de ${h(p.nombre)}<br>${enLinea ? "Referencia del pago: " + p.ref : "Válido hasta el " + valeHasta(p) + " (plazo de ejemplo)"}</p></section>
<section class="seccion" style="padding-top:20px"><h2 class="t" style="font-size:24px">Qué sigue</h2>
<ol style="padding-left:22px;line-height:1.5;display:flex;flex-direction:column;gap:6px"><li>Ve al almacén con este código.</li><li>Muéstralo en el mostrador: ya sabemos qué pediste.</li><li>${enLinea ? "Revisas y te llevas tu pedido: ya está pago." : "Revisas, pagas en caja y te llevas tu pedido."}</li></ol>
<p class="por-decidir">Por decidir con el almacén: si el pedido aparta la mercancía y por cuánto tiempo. Aquí se le dirá al cliente.</p></section>
<section class="caja" style="margin:0 16px;gap:0"><h2 style="font-size:17px;padding-bottom:6px">Tu pedido</h2>
${p.items.map(i => `<p class="linea raya"><span>${i.cant} × ${h(i.nombre)}</span><span>${plata(i.precio * i.cant)}</span></p>`).join("")}
<p class="total" style="padding-top:10px"><span>${enLinea ? "Total pagado en línea" : "Total a pagar en caja"}</span><span>${plata(p.total)}</span></p>
<p class="suave" style="font-size:14px;padding-top:4px">${enLinea ? "IVA incluido. Pago simulado con " + h(p.medio || "la pasarela") + ": no se cobró nada." : "IVA incluido. El precio se confirma en caja con el de ese día."}</p></section>
<section class="seccion"><iframe class="mapa" title="Mapa del almacén" loading="lazy" referrerpolicy="no-referrer" src="https://www.google.com/maps?q=${PUNTO}&z=17&hl=es&output=embed"></iframe>
<p style="font-size:15px;line-height:1.45">${DIRECCION}<br>[HORARIO DE ATENCIÓN]</p>
<a class="btn grande" href="${COMO_LLEGAR}" target="_blank" rel="noopener">Cómo llegar</a>
<div class="rejilla-2">${pronto("Guardar imagen", "Guardar el código como imagen todavía no está en el prototipo.")}<a class="btn borde" href="${WHATSAPP}?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar al almacén por WhatsApp</a></div>
<a style="display:flex;align-items:center;justify-content:center;min-height:44px;font-weight:600" href="#/mis-pedidos">Ver mis pedidos</a>
</section>
<p class="nota-pie">En el mostrador, el vendedor busca el código en el <a href="#/panel/pedidos/${p.cod}">panel del almacén</a> y factura en Loggro.</p>
</main></div>`
  };
}

/* ───────── Mis pedidos (lo que ve el cliente) ─────────
   El prototipo no tiene cuentas: muestra los pedidos hechos en este navegador (los de ejemplo del panel no son del cliente). */
const ESTADO_CLIENTE = { alistar: "Lo estamos alistando", listo: "Listo para recoger", entregado: "Entregado", vencido: "Venció sin recoger" };
const misPedidos = () => estado.pedidos.filter(p => +p.cod.slice(3) >= 4827);
let errorCodigo = "";
function vistaMisPedidos() {
  const l = misPedidos(), unidades = p => p.items.reduce((s, i) => s + i.cant, 0);
  return {
    t: "Mis pedidos", html: `<div class="pag">${cab("#/", "Inicio", true, '<h1 class="t" style="font-size:30px;padding:0 4px 8px">Mis pedidos</h1>')}
<main class="angosto" style="max-width:720px">
<section class="seccion">${l.length ? l.map(p => `<article class="caja pedido-mio">
<div class="fila-titulo"><h2 class="t" style="font-size:26px;letter-spacing:.03em">${p.cod}</h2><span class="est ${p.estado}">${ESTADO_CLIENTE[p.estado]}</span></div>
<p class="suave" style="font-size:15px">${cuando(p.fecha)} · ${plural(unidades(p), "unidad", "unidades")} · ${p.pago === "linea" ? "Pagado en línea" : p.estado === "entregado" ? "Pagado en el local" : "Se paga en el local"}</p>
<p style="font-size:15px;line-height:1.4">${p.items.map(i => i.cant + " × " + h(i.nombre)).join("<br>")}</p>
<div class="fila-titulo separado"><p style="font-size:20px;font-weight:700">${plata(p.total)}</p><a class="btn${p.estado === "entregado" || p.estado === "vencido" ? " borde" : ""}" href="#/pedido/${p.cod}">Ver el código</a></div>
</article>`).join("") : '<div class="vacio" style="margin:0"><p>Todavía no has hecho pedidos desde este celular o computador.</p><a class="btn" href="#/buscar">Ver productos</a></div>'}</section>
<section class="seccion" style="padding-top:0"><form class="caja" data-form="miCodigo" novalidate>
<h2 style="font-size:17px">¿Hiciste el pedido en otro celular?</h2>
<label class="rotulo" for="miCod">Escribe el código del pedido</label>
<div class="buscador"><input id="miCod" class="campo" type="text" placeholder="CC-4827" autocomplete="off" autocapitalize="characters"${errorCodigo ? ' aria-invalid="true" aria-describedby="err-miCod"' : ""}><button class="btn" style="flex:none">Buscar</button></div>
${errorCodigo ? `<p class="error" id="err-miCod">${h(errorCodigo)}</p>` : ""}
</form></section>
<p class="nota-pie">Prototipo: aquí salen los pedidos hechos en este navegador. Por decidir para la tienda real: cómo reconoce el cliente sus pedidos sin crear cuenta (por ejemplo, con el código y su número de celular).</p>
</main></div>`
  };
}

/* ───────── Panel del almacén ───────── */
let panelCat = "herrajes", filtroPed = "todos";
const of = { cod: "", precio: "", desde: dia(0), hasta: "", error: "" };
const cabPanel = () => `<header class="cab-panel"><div class="con-atras"><a href="#/" data-acc="atras">${ATRAS}Atrás</a><p class="t">La Casa del Carpintero <span>Panel del almacén</span></p></div>
<form data-form="codigo"><label for="cod">Buscar pedido por código</label><input id="cod" class="campo" type="text" placeholder="CC-4827" autocomplete="off"><button class="btn amarillo">Buscar</button></form></header>`;
const menuPanel = enPedidos => `<nav class="menu" aria-label="Secciones del panel">
<a href="#/panel"${enPedidos ? "" : ' aria-current="page"'}>Productos</a>
<a href="#/panel" data-acc="ir" data-v="fotos">Fotos y descripciones</a>
<a href="#/panel" data-acc="ir" data-v="ofertas">Ofertas</a>
<a href="#/panel/pedidos"${enPedidos ? ' aria-current="page"' : ""}>Pedidos y compras</a>
<a href="#/panel" data-acc="pronto" data-msg="El buzón de mensajes todavía no está en el prototipo.">Mensajes del buzón</a></nav>`;
function vistaPanel(r) {
  if (r.partes[1] === "pedidos") return vistaPanelPedidos(r);
  const filas = PRODUCTOS.filter(p => panelCat === "todas" || p.cat === panelCat);
  const activas = Object.entries(estado.ofertas).filter(([, o]) => o.hasta >= dia(0));
  const elegido = PRODUCTOS.find(p => p.cod === of.cod);
  return {
    t: "Panel del almacén", html: `<div class="pag">${cabPanel()}<div class="panel">${menuPanel(false)}
<div class="contenido">
<section class="caja loggro"><div style="display:flex;flex-direction:column;gap:4px;min-width:0">
<h1 style="font-size:18px">Conectado a Loggro (simulado)</h1>
<p>Última actualización: hoy a las 6:00 a. m. Precios y existencias se traen solos cada [FRECUENCIA].</p>
<p>${PRODUCTOS.length + P.length} productos en Loggro · ${PRODUCTOS.length + P.length - estado.ocultos.length} publicados · ${PRODUCTOS.filter(p => p.sinFoto).length} sin foto</p></div>
${pronto("Actualizar ahora", "El prototipo no está conectado a Loggro: los datos son de ejemplo.", "btn")}</section>

<section id="productos" class="caja">
<div class="fila-titulo"><h2 class="t" style="font-size:26px">Productos</h2>
<div><label for="panelCat" style="font-size:14px;font-weight:600">Categoría</label>
<select id="panelCat" class="campo" style="width:170px"><option value="todas"${panelCat === "todas" ? " selected" : ""}>Todas</option>${CATEGORIAS.slice(1).map(c => `<option value="${c[0]}"${panelCat === c[0] ? " selected" : ""}>${c[1]}</option>`).join("")}</select>
<button type="button" class="btn borde" data-acc="publicarCat">${panelCat === "todas" ? "Publicar todos" : "Publicar toda la categoría"}</button></div></div>
<p class="suave" style="font-size:15px">Nombre, precio y existencias vienen de Loggro y no se editan aquí. Aquí solo decides cuáles se ven en la tienda. Los tableros se manejarán igual; en el prototipo no salen en esta tabla.</p>
<div class="desliza"><table class="prod"><thead><tr><th scope="col">Publicar</th><th scope="col">Código</th><th scope="col">Producto</th><th scope="col">Precio Loggro</th><th scope="col">Existencias</th><th scope="col">Foto</th><th scope="col">Oferta</th></tr></thead>
<tbody>${filas.map(p => { const o = ofertaVigente(p.cod); return `<tr><td><input type="checkbox" id="pub-${p.cod}" data-pub="${p.cod}"${estado.ocultos.includes(p.cod) ? "" : " checked"} aria-label="Publicar ${h(p.n)}"></td><td>${p.cod}</td><th scope="row">${h(p.n)}</th><td>${plata(p.precio)}</td><td>${p.ex}</td><td>${p.sinFoto ? '<span class="falta">Falta</span>' : "Tiene"}</td><td>${o ? `<span class="sello" style="font-size:15px;font-weight:600;padding:2px 8px">${plata(o.precio)}</span>` : ""}</td></tr>`; }).join("")}</tbody></table></div>
</section>

<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start">
<section id="fotos" class="caja" style="flex:1 1 340px;min-width:0"><h2 class="t" style="font-size:26px">Fotos y descripciones, en bloque</h2>
<div class="soltar"><p style="font-weight:600">Arrastra aquí todas las fotos juntas</p>
<p class="suave" style="font-size:15px;line-height:1.45">Cada foto se une sola a su producto si el archivo se llama como el código: 100245.jpg, 100245-2.jpg</p>
${pronto("Elegir fotos", "Subir fotos todavía no está en el prototipo.", "btn")}</div>
<ul style="padding-left:20px;font-size:15px;line-height:1.6"><li>[N] fotos unidas a su producto</li><li>[N] fotos sin producto: revisa el nombre del archivo</li></ul>
<div class="fila-titulo separado"><p style="font-size:15px;line-height:1.45;flex:1 1 200px">Descripciones, marca y categoría: se suben en una hoja de Excel, una fila por código.</p>${pronto("Subir Excel", "Subir la hoja de Excel todavía no está en el prototipo.")}</div></section>

<section id="ofertas" class="caja" style="flex:1 1 340px;min-width:0"><h2 class="t" style="font-size:26px">Crear una oferta</h2>
<form data-form="oferta" novalidate style="display:flex;flex-direction:column;gap:12px">
<label class="rotulo">Producto<select id="ofProd" class="campo"><option value="">Elige un producto</option>${PRODUCTOS.map(p => `<option value="${p.cod}"${of.cod === p.cod ? " selected" : ""}>${p.cod} ${h(p.n)}</option>`).join("")}</select></label>
<div class="rejilla-2">
<label class="rotulo">Precio en Loggro<input id="ofLoggro" class="campo" type="text" readonly value="${elegido ? plata(elegido.precio) : ""}"></label>
<label class="rotulo">Precio de oferta<input id="ofPrecio" class="campo" type="text" inputmode="numeric" placeholder="$" value="${h(of.precio)}"></label>
<label class="rotulo">Desde<input id="ofDesde" class="campo" type="date" value="${of.desde}"></label>
<label class="rotulo">Hasta<input id="ofHasta" class="campo" type="date" value="${of.hasta}"></label></div>
${of.error ? `<p class="error" id="ofError" role="alert">${of.error}</p>` : ""}
<p class="suave" style="font-size:14px;line-height:1.45">Al terminar la fecha, el producto vuelve solo al precio de Loggro. Queda guardado quién creó la oferta.</p>
<button class="btn" style="align-self:flex-start">Crear oferta</button></form>
<div class="separado" style="display:flex;flex-direction:column;gap:6px"><h3 style="font-size:16px">Ofertas activas</h3>
${activas.length ? activas.map(([cod, o]) => `<p style="font-size:15px;line-height:1.45">${h(PRODUCTOS.find(p => p.cod === cod).n)}: ${plata(o.precio)} ${o.desde > dia(0) ? "desde el " + fechaDia(o.desde) + " " : ""}hasta el ${fechaDia(o.hasta)}. Creada por [USUARIO]. <button type="button" class="enlace" data-acc="terminar" data-id="${cod}">Terminar ahora</button></p>`).join("") : '<p class="suave" style="font-size:15px">No hay ofertas activas.</p>'}</div>
</section></div>
<p class="suave" style="font-size:14px">Prototipo con datos de ejemplo. En la tienda real solo entra quien el almacén autorice.</p>
</div></div></div>`
  };
}
function crearOferta() {
  const p = PRODUCTOS.find(x => x.cod === of.cod), precio = parseInt(of.precio.replace(/\D/g, ""), 10);
  of.error = !p ? "Elige el producto." : !(precio > 0 && precio < p.precio) ? "El precio de oferta debe ser menor que el de Loggro (" + plata(p.precio) + ")."
    : !of.desde ? "Pon desde qué día va la oferta." : !of.hasta || of.hasta < of.desde || of.hasta < dia(0) ? "Pon hasta qué día va la oferta. No puede ser antes de hoy ni antes del inicio." : "";
  if (of.error) { dibujar(true); $(!p ? "ofProd" : !(precio > 0 && precio < p.precio) ? "ofPrecio" : !of.desde ? "ofDesde" : "ofHasta").focus(); return; }
  estado.ofertas[p.cod] = { precio, desde: of.desde, hasta: of.hasta }; guardar();
  Object.assign(of, { cod: "", precio: "", desde: dia(0), hasta: "" });
  dibujar(true); avisar("Oferta creada. Ya se ve en la tienda: " + p.n + " a " + plata(precio) + ".");
}

const ESTADOS = { alistar: "Por alistar", listo: "Listo para recoger", entregado: "Entregado", vencido: "Vencido sin recoger" };
const FILTROS_PED = [["todos", "Todos"], ["alistar", "Por alistar"], ["listo", "Listos para recoger"], ["linea", "Pagados en línea"], ["entregado", "Entregados"], ["vencido", "Vencidos"]];
const sello = p => `<span class="est ${p.estado}">${ESTADOS[p.estado]}</span>`;
const pago = p => p.pago === "linea" ? "Pagado en línea" : p.estado === "entregado" ? "Pagó en el local" : "Paga en el local";
const celWhatsApp = p => { const n = p.cel.replace(/\D/g, ""); return n.length >= 7 ? "https://wa.me/" + (n.length === 10 ? "57" : "") + n : ""; };
function vistaPanelPedidos(r) {
  const lista = estado.pedidos.filter(p => filtroPed === "todos" || (filtroPed === "linea" ? p.pago === "linea" : p.estado === filtroPed));
  const pedido = r.partes[2] ? buscarPedido(r.partes[2]) : lista[0], unidades = p => p.items.reduce((s, i) => s + i.cant, 0);
  const detalle = !pedido ? `<section id="detalle" class="caja" tabindex="-1"><p role="alert">${r.partes[2] ? "No hay un pedido con el código " + h(r.partes[2].toUpperCase()) + "." : "No hay pedidos con ese filtro."}</p></section>`
    : `<section id="detalle" class="caja" tabindex="-1">
<div class="fila-titulo" style="align-items:baseline"><h2 class="t" style="font-size:26px">Pedido ${pedido.cod}</h2><p style="font-size:15px">${sello(pedido)} ${pago(pedido)}</p></div>
<div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start">
<div style="flex:1.3 1 320px;min-width:0;display:flex;flex-direction:column">
${pedido.items.map(i => `<p class="linea raya"><span>${i.cod} · ${i.cant} × ${h(i.nombre)}${i.oferta ? " (oferta " + plata(i.precio) + ")" : ""}</span><span>${plata(i.precio * i.cant)}</span></p>`).join("")}
<p class="total" style="font-size:20px;padding-top:10px"><span>Total</span><span>${plata(pedido.total)}</span></p>
<p class="suave" style="font-size:15px;padding-top:10px;line-height:1.5">Cliente: ${h(pedido.nombre)} · Celular: ${h(pedido.cel)}<br>Hecho: ${cuando(pedido.fecha)}. ${pedido.pago === "linea" ? "Referencia de la pasarela: " + h(pedido.ref || "[REFERENCIA]") + "." : "Válido hasta el " + valeHasta(pedido) + " (plazo de ejemplo)."}${pedido.estado === "entregado" && pedido.factura ? "<br>Factura en Loggro: " + h(pedido.factura) : ""}</p></div>
<div style="flex:1 1 280px;min-width:0;display:flex;flex-direction:column;gap:10px">
${pedido.estado === "alistar" ? `<button type="button" class="btn" data-acc="alistado" data-id="${pedido.cod}">Marcar como alistado</button>` : ""}
${pedido.estado === "alistar" || pedido.estado === "listo" ? `<label class="rotulo">Número de la factura en Loggro<input id="factura" class="campo" type="text" autocomplete="off" value="${h(pedido.factura)}" data-ped="${pedido.cod}"></label>
<button type="button" class="btn borde" data-acc="entregado" data-id="${pedido.cod}">Marcar como entregado</button>` : ""}
<p class="suave" style="font-size:14px;line-height:1.45">La venta se factura en Loggro como siempre, con el precio de oferta que aparece aquí. El panel solo guarda el pedido y su estado.</p>
${celWhatsApp(pedido) ? `<a style="font-weight:600;min-height:44px;display:flex;align-items:center" href="${celWhatsApp(pedido)}" target="_blank" rel="noopener">Escribirle al cliente por WhatsApp</a>` : ""}
</div></div></section>`;
  return {
    t: "Pedidos y compras", html: `<div class="pag">${cabPanel()}<div class="panel">${menuPanel(true)}
<div class="contenido">
<section class="caja"><h1 class="t" style="font-size:26px">Pedidos y compras</h1>
<p class="suave" style="font-size:15px">Aquí llega todo lo que los clientes piden en la tienda: lo que vienen a pagar al local y lo que ya pagaron en línea.</p>
<div role="group" aria-label="Filtrar pedidos" style="display:flex;flex-wrap:wrap;gap:8px">${FILTROS_PED.map(f => `<button type="button" class="chip" style="font-size:14px" data-acc="filtroPed" data-v="${f[0]}" aria-pressed="${filtroPed === f[0]}">${f[1]}</button>`).join("")}</div>
<div class="desliza"><table class="ped"><thead><tr><th scope="col">Código</th><th scope="col">Fecha</th><th scope="col">Cliente</th><th scope="col">Productos</th><th scope="col">Total</th><th scope="col">Pago</th><th scope="col">Estado</th></tr></thead>
<tbody>${lista.map(p => `<tr${p === pedido ? ' class="actual"' : ""}><th scope="row"><a href="#/panel/pedidos/${p.cod}">${p.cod}</a></th><td>${cuando(p.fecha)}</td><td>${h(p.nombre)}</td><td>${p.items.length} (${plural(unidades(p), "unidad", "unidades")})</td><td>${plata(p.total)}</td><td>${pago(p)}</td><td>${sello(p)}</td></tr>`).join("") || '<tr><td colspan="7">No hay pedidos con ese filtro.</td></tr>'}</tbody></table></div>
</section>
${detalle}
<p class="suave" style="font-size:14px">Prototipo con datos de ejemplo. Una compra pagada en línea mostrará además la referencia de la pasarela de pagos.</p>
</div></div></div>`,
    listo() { if (r.partes[2]) { const d = $("detalle"); d.scrollIntoView(); d.focus({ preventScroll: true }); } }
  };
}

/* ───────── Rutas y pintado ───────── */
const RUTAS = { "": vistaInicio, buscar: vistaBuscar, producto: vistaProducto, tablero: vistaTablero, carrito: vistaCarrito, pago: vistaPago, pedido: vistaPedido, "mis-pedidos": vistaMisPedidos, panel: vistaPanel };
function ruta() {
  const [camino, consulta] = location.hash.replace(/^#\/?/, "").split("?");
  return { partes: camino.split("/").filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } }), q: new URLSearchParams(consulta || "") };
}
/* Selector del elemento con el foco, para devolvérselo después de volver a pintar. */
function claveFoco() {
  const el = document.activeElement; if (!el || el === document.body) return null;
  if (el.id) return "#" + CSS.escape(el.id);
  if (!el.dataset.acc) return null;
  return ["acc", "id", "k", "v"].filter(k => el.dataset[k] !== undefined).map(k => `[data-${k}="${CSS.escape(el.dataset[k])}"]`).join("");
}
function dibujar(conservar) {
  const foco = conservar ? claveFoco() : null, y = window.scrollY;
  cerrar3D();
  const r = ruta(), v = (RUTAS[r.partes[0] || ""] || (() => noEsta("Esa página no existe en el prototipo.")))(r);
  $("vista").innerHTML = v.html;
  document.title = v.t + " · Prototipo de la tienda";
  if (conservar) { window.scrollTo(0, y); const el = foco && document.querySelector(foco); if (el) el.focus({ preventScroll: true }); } else window.scrollTo(0, 0);
  if (v.listo) v.listo();
}

/* ───────── Acciones ───────── */
function cambiarCantidad(id, paso) {
  const a = articulo(id), n = Math.max(1, Math.min(a.ex, (estado.carrito[id] || 0) + paso));
  estado.carrito[id] = n; guardar(); dibujar(true);
}
const ACCIONES = {
  pronto: b => avisar(b.dataset.msg),
  reiniciar() {
    try { localStorage.removeItem(CLAVE); } catch (e) { /* nada que borrar */ }
    semilla(); guardar(); Object.assign(form, { nom: "", cel: "", ok: false }); errores = {};
    if (ruta().partes.length) location.hash = "#/"; else dibujar(false);
    avisar("Prototipo reiniciado: carrito vacío y pedidos y ofertas de ejemplo.");
  },
  agregar(b) {
    if (!poner(b.dataset.id, 1)) return;
    const n = lineas().length;
    document.querySelectorAll('.cab a[href="#/carrito"]').forEach(a => {
      if (a.classList.contains("carro")) { a.querySelector("span").textContent = n; a.setAttribute("aria-label", "Ver carrito, " + plural(n, "producto", "productos")); }
      else a.textContent = "Carrito (" + n + ")";
    });
    avisar("Agregado al carrito: " + articulo(b.dataset.id).nombre);
  },
  masProd() { cantProd++; dibujar(true); },
  menosProd() { cantProd--; dibujar(true); },
  alCarrito(b) { if (poner(b.dataset.id, b.dataset.id[0] === "T" ? 1 : cantProd)) location.hash = "#/carrito"; },
  cat(b) { fq.cat = b.dataset.v; cambioBusqueda(true); },
  alternar(b) { fq[b.dataset.v] = !fq[b.dataset.v]; cambioBusqueda(true); },
  op(b) {
    const k = b.dataset.k, v = b.dataset.v; sel[k] = k === "esp" ? +v : v;
    const foco = claveFoco(); $("tabPanel").innerHTML = panelTablero(enFicha);
    const el = foco && document.querySelector(foco); if (el) el.focus({ preventScroll: true });
    mostrarVista();
  },
  medio(b) { medio = b.dataset.v; dibujar(true); },
  pagoAprobado() { pagoRechazado = false; pagar(); },
  pagoRechazado() { pagoRechazado = true; dibujar(true); window.scrollTo(0, 0); },
  atras(b, e) { if (history.state && history.state.n > 0) { e.preventDefault(); history.back(); } },
  sube: b => cambiarCantidad(b.dataset.id, 1),
  baja: b => cambiarCantidad(b.dataset.id, -1),
  quitar(b) { delete estado.carrito[b.dataset.id]; guardar(); dibujar(true); avisar("Producto quitado del carrito."); },
  publicarCat() {
    const cods = PRODUCTOS.filter(p => panelCat === "todas" || p.cat === panelCat).map(p => p.cod);
    estado.ocultos = estado.ocultos.filter(c => !cods.includes(c)); guardar(); dibujar(true); avisar("Publicados los " + cods.length + " productos.");
  },
  terminar(b) { delete estado.ofertas[b.dataset.id]; guardar(); dibujar(true); avisar("Oferta terminada. El producto volvió al precio de Loggro."); },
  filtroPed(b) { filtroPed = b.dataset.v; if (ruta().partes[2]) { history.replaceState(history.state, "", "#/panel/pedidos"); } dibujar(true); },
  alistado(b) { buscarPedido(b.dataset.id).estado = "listo"; guardar(); dibujar(true); avisar("Pedido " + b.dataset.id + " listo para recoger."); },
  entregado(b) { const p = buscarPedido(b.dataset.id); p.estado = "entregado"; guardar(); dibujar(true); avisar("Pedido " + p.cod + " entregado."); },
  ir(b, e) { if (ruta().partes.length === 1) { e.preventDefault(); $(b.dataset.v).scrollIntoView({ behavior: "smooth" }); } }
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-acc]"); if (!b) return;
  if (b.tagName === "A" && b.dataset.acc === "pronto") e.preventDefault();
  ACCIONES[b.dataset.acc](b, e);
});
const FORMAS = {
  nada() { },
  buscarInicio() { const q = $("q").value.trim(); location.hash = "#/buscar" + (q ? "?q=" + encodeURIComponent(q) : ""); },
  codigo() { const c = $("cod").value.trim().toUpperCase(); if (c) location.hash = "#/panel/pedidos/" + encodeURIComponent(/^\d+$/.test(c) ? "CC-" + c : c); },
  miCodigo() {
    const c = $("miCod").value.trim().toUpperCase(), cod = /^\d+$/.test(c) ? "CC-" + c : c;
    if (buscarPedido(cod)) { errorCodigo = ""; location.hash = "#/pedido/" + cod; return; }
    errorCodigo = c ? "No encontramos el pedido " + cod + ". Revisa el código o pregúntanos por WhatsApp." : "Escribe el código del pedido. Ejemplo: CC-4827.";
    dibujar(true); $("miCod").value = c; $("miCod").focus();
  },
  pedido: generarPedido,
  oferta: crearOferta
};
document.addEventListener("submit", e => { const f = e.target.dataset.form; if (f) { e.preventDefault(); FORMAS[f](); } });
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "q") sugerir();
  else if (t.id === "q2") { fq.q = t.value; cambioBusqueda(false); }
  else if (t.id === "nom") form.nom = t.value;
  else if (t.id === "cel") form.cel = t.value;
  else if (t.id === "ofPrecio") of.precio = t.value;
  else if (t.id === "factura") { buscarPedido(t.dataset.ped).factura = t.value; guardar(); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "orden") { fq.orden = t.value; cambioBusqueda(false); }
  else if (t.id === "acepto") form.ok = t.checked;
  else if (t.id === "panelCat") { panelCat = t.value; dibujar(true); }
  else if (t.id === "ofProd") { of.cod = t.value; const p = PRODUCTOS.find(x => x.cod === of.cod); $("ofLoggro").value = p ? plata(p.precio) : ""; }
  else if (t.id === "ofDesde") of.desde = t.value;
  else if (t.id === "ofHasta") of.hasta = t.value;
  else if (t.dataset.pub) {
    const c = t.dataset.pub; estado.ocultos = estado.ocultos.filter(x => x !== c); if (!t.checked) estado.ocultos.push(c);
    guardar(); dibujar(true); avisar(t.checked ? "Publicado: ya se ve en la tienda." : "Oculto: ya no se ve en la tienda.");
  }
});
window.addEventListener("hashchange", () => {
  if (!history.state) history.replaceState({ n: profundidad + 1 }, "");
  profundidad = history.state.n;
  cantProd = 1; errores = {}; of.error = ""; pagoRechazado = false; errorCodigo = ""; dibujar(false); });

let profundidad = 0;
if (!history.state) history.replaceState({ n: 0 }, "");
profundidad = history.state.n;
cargar();
dibujar(false);

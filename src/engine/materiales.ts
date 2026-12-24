import { CanvasTexture, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace } from 'three';

/** Pseudoazar estable para que las texturas y el arbolado no cambien entre partidas. */
export function azar(semilla: number): () => number {
  let a = semilla;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function textura(lado: number, metros: number, pintar: (c: CanvasRenderingContext2D, r: () => number) => void) {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = lado;
  pintar(lienzo.getContext('2d')!, azar(lado + metros));
  const t = new CanvasTexture(lienzo);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / metros, 1 / metros); // las UV de las formas van en metros
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function motas(c: CanvasRenderingContext2D, r: () => number, base: string, tonos: string[], n: number, max: number) {
  const L = c.canvas.width;
  c.fillStyle = base;
  c.fillRect(0, 0, L, L);
  for (let i = 0; i < n; i++) {
    c.fillStyle = tonos[Math.floor(r() * tonos.length)];
    const s = 0.6 + r() * max;
    c.fillRect(r() * L, r() * L, s, s);
  }
}

const asfalto = () =>
  textura(1024, 24, (c, r) => {
    motas(c, r, '#6b6a68', ['#5f5e5c', '#787673', '#65635f', '#84817c'], 26000, 2.4);
    for (let i = 0; i < 16; i++) {
      const [x0, y0, s] = [r() * 1024, r() * 1024, 50 + r() * 110];
      // Se repite en los bordes para que la textura no muestre costuras.
      for (const x of [x0 - 1024, x0, x0 + 1024]) for (const y of [y0 - 1024, y0, y0 + 1024]) {
        const g = c.createRadialGradient(x, y, 0, x, y, s);
        g.addColorStop(0, 'rgba(48,47,46,.18)');
        g.addColorStop(1, 'rgba(48,47,46,0)');
        c.fillStyle = g;
        c.fillRect(x - s, y - s, s * 2, s * 2);
      }
    }
    c.strokeStyle = 'rgba(40,39,38,.55)';
    for (let i = 0; i < 9; i++) {
      let [x, y, a] = [r() * 1024, r() * 1024, r() * 6.28];
      c.lineWidth = 0.8 + r();
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 14; k++) {
        a += (r() - 0.5) * 1.3;
        x += Math.cos(a) * 11;
        y += Math.sin(a) * 11;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  });

const pasto = () =>
  textura(512, 9, (c, r) => motas(c, r, '#5f8a35', ['#52792c', '#6f9a3f', '#48702a', '#83aa4b'], 16000, 4));

const banqueta = () =>
  textura(256, 3, (c, r) => {
    motas(c, r, '#d6d0c4', ['#cbc5b8', '#e0dacf', '#c6bfb1'], 2600, 3);
    c.strokeStyle = 'rgba(120,112,98,.55)';
    c.lineWidth = 3;
    c.strokeRect(0, 0, 128, 256);
    c.strokeRect(128, 0, 128, 256);
  });

const mate = (map: CanvasTexture) => new MeshStandardMaterial({ map, roughness: 0.95 });
const lisos = new Map<string, MeshStandardMaterial>();
/** Material de un color. Se comparte entre piezas para poder unirlas: no modificar el resultado. */
export function liso(color: string, roughness = 0.8, metalness = 0): MeshStandardMaterial {
  const k = `${color}|${roughness}|${metalness}`;
  let m = lisos.get(k);
  if (!m) lisos.set(k, (m = new MeshStandardMaterial({ color, roughness, metalness })));
  return m;
}

export const crearMateriales = () => ({
  asfalto: mate(asfalto()),
  pasto: mate(pasto()),
  banqueta: mate(banqueta()),
  pintura: liso('#f3f1ea', 0.7),
  amarillo: liso('#f2b91d', 0.7),
});
export type Materiales = ReturnType<typeof crearMateriales>;

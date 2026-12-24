import { CatmullRomCurve3, Vector3 } from 'three';

export type P = [x: number, z: number];

/** Curva sobre el suelo, medida en metros. */
export class Trayecto {
  readonly curva: CatmullRomCurve3;
  readonly largo: number;

  constructor(readonly puntos: P[]) {
    this.curva = new CatmullRomCurve3(puntos.map(([x, z]) => new Vector3(x, 0, z)), false, 'centripetal');
    this.curva.arcLengthDivisions = 400;
    this.largo = this.curva.getLength();
  }

  en(s: number, destino = new Vector3()): Vector3 {
    return this.curva.getPointAt(Math.min(1, Math.max(0, s / this.largo)), destino);
  }

  /** Distancia recorrida en el punto de la curva más cercano a `p`. */
  cerca([x, z]: P): number {
    const v = new Vector3();
    let mejor = 0;
    let min = Infinity;
    for (let i = 0; i <= 600; i++) {
      const s = (i / 600) * this.largo;
      this.en(s, v);
      const d = (v.x - x) ** 2 + (v.z - z) ** 2;
      if (d < min) [min, mejor] = [d, s];
    }
    return mejor;
  }
}

/** Interpolación monótona (Fritsch-Carlson): nunca retrocede entre dos claves. */
export function interpolar(ts: number[], ss: number[], t: number): number {
  const n = ts.length;
  if (n === 1 || t <= ts[0]) return ss[0];
  if (t >= ts[n - 1]) return ss[n - 1];
  let k = 0;
  while (t > ts[k + 1]) k++;
  const pend = (i: number) => (ss[i + 1] - ss[i]) / (ts[i + 1] - ts[i]);
  const tan = (i: number) => {
    if (i === 0) return pend(0);
    // Una pausa posterior o el final del recorrido implican llegar frenando.
    if (i === n - 1) return 0;
    const [a, b] = [pend(i - 1), pend(i)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const h = ts[k + 1] - ts[k];
  const u = (t - ts[k]) / h;
  const m = 3 * Math.abs(pend(k));
  const m0 = Math.min(tan(k), m);
  const m1 = Math.min(tan(k + 1), m);
  return (
    (2 * u ** 3 - 3 * u ** 2 + 1) * ss[k] +
    (u ** 3 - 2 * u ** 2 + u) * h * m0 +
    (-2 * u ** 3 + 3 * u ** 2) * ss[k + 1] +
    (u ** 3 - u ** 2) * h * m1
  );
}

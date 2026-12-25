import type { Guion, Variante } from '../patrulla/tipos';
import { barajar } from './reglas';

/** Valores del juego, no del reglamento: se ajustan al probar el prototipo. */
export const INICIO = 5;
export const META = 15;

/** Decide qué hechos del tramo infringen: hasta 2, nunca del mismo momento, evitando los recientes. */
export function elegirVariantes(guion: Guion, recientes: readonly string[] = [], azar: () => number = Math.random): Variante[] {
  const al = <T>(l: T[]) => l[Math.floor(azar() * l.length)];
  const infringen = new Set<number>();
  for (const m of new Set(guion.ranuras.map((r) => r.momento))) {
    if (azar() > 0.72 || infringen.size === 2) continue;
    const posibles = guion.ranuras.flatMap((r, i) => (r.momento === m ? [i] : []));
    const nuevas = posibles.filter((i) => guion.ranuras[i].faltas.some((v) => !recientes.includes(faltaDe(v)!)));
    infringen.add(al(nuevas.length ? nuevas : posibles));
  }
  return guion.ranuras.map((r, i) => {
    if (!infringen.has(i)) return al(r.bien);
    const nuevas = r.faltas.filter((v) => !recientes.includes(faltaDe(v)!));
    return al(nuevas.length ? nuevas : r.faltas);
  });
}

export const faltaDe = (v: Variante) => v.papeles.find((p) => p.falta)?.falta;

/** Cuatro infracciones creíbles; siempre está la que se comete o la que se parece. */
export function opcionesPara(principal: string | undefined, creibles: readonly string[], azar: () => number = Math.random): string[] {
  const resto = barajar(creibles.filter((c) => c !== principal), azar);
  return barajar([...(principal ? [principal] : []), ...resto].slice(0, 4), azar);
}

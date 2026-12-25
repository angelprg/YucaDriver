import type { Nivel } from '../content/types';
import type { Guion, Variante } from '../patrulla/tipos';
import { barajar, NIVELES } from './reglas';

/** Valores del juego, no del reglamento. */
export const INICIO = 5;
export const META = 15;

/** Infracciones que se estrenan en cada turno, por la complejidad de la regla. */
export const POR_TURNO: Record<Nivel, string[]> = {
  facil: ['236-III', '308-I', '241', '197-I', '204-I', '242-I', '176-III', '265-VII', '205-VI', '216', '234-Bis', '249', '261-I', '270', '287', '251-I'],
  medio: ['231-I-III', '231-III', '242-III', '219', '306-I', '324-I', '218-II', '243', '223', '191', '196-III', '215', '226', '229', '232', '253', '312-II', '244', '246', '174'],
  dificil: ['29', '274-I', '257-XIII', '265-I', '308-III', '221', '247-IV', '227', '251-espera', '193-Quater', '222', '252', '281', '298-II', '322-I', '286', '220', '190'],
};
const TURNO_DE = new Map(NIVELES.flatMap((n, i) => POR_TURNO[n].map((f) => [f, i] as const)));
/** Un turno incluye sus infracciones y las de los turnos anteriores. */
export const vale = (falta: string, turno: Nivel) => (TURNO_DE.get(falta) ?? 9) <= NIVELES.indexOf(turno);
/** Un guion entra en un turno si puede mostrar algo que se estrena en él. */
export const entra = (g: Guion, turno: Nivel) => g.ranuras.some((r) => !r.comun && r.faltas.some((v) => POR_TURNO[turno].includes(faltaDe(v)!)));

/**
 * Infracciones que también podrían sostenerse en la misma maniobra. No aparecen juntas
 * entre las opciones, porque habría dos respuestas defendibles.
 */
const CERCANAS = [
  ['241', '176-III', '174', '191', '190'], ['308-I', '308-III', '306-I', '322-I'], ['308-III', '242-I'], ['308-I', '251-I', '251-espera'],
  ['308-I', '241'], ['251-I', '249', '253'], ['251-espera', '249', '226'], ['312-II', '247-IV', '242-I', '242-III', '196-III', '244'], ['243', '242-III'],
  ['196-III', '226', '244', '246'], ['246', '221'], ['226', '249'], ['249', '231-III', '231-I-III'], ['324-I', '229', '257-XIII', '227'], ['252', '324-I', '232', '229'],
  ['229', '232'], ['222', '220', '232', '226', '249'], ['253', '249', '226'], ['298-II', '322-I'], ['287', '286'],
  ['265-I', '265-VII', '261-I', '270'], ['234-Bis', '193-Quater', '218-II', '216'], ['193-Quater', '249'], ['257-XIII', '176-III'],
];
const chocan = (a: string, b: string) => a !== b && CERCANAS.some((g) => g.includes(a) && g.includes(b));

/** Decide qué hechos del tramo infringen: hasta 2, nunca del mismo momento, evitando los recientes. */
export function elegirVariantes(guion: Guion, recientes: readonly string[] = [], azar: () => number = Math.random, sirve: (falta: string) => boolean = () => true): Variante[] {
  const al = <T>(l: T[]) => l[Math.floor(azar() * l.length)];
  const ranuras = guion.ranuras.map((r) => ({ ...r, faltas: r.faltas.filter((v) => sirve(faltaDe(v)!)) }));
  const infringen = new Set<number>();
  for (const m of new Set(ranuras.map((r) => r.momento))) {
    if (azar() > 0.76 || infringen.size === 2) continue;
    const posibles = ranuras.flatMap((r, i) => (r.momento === m && r.faltas.length ? [i] : []));
    if (!posibles.length) continue;
    const nuevas = posibles.filter((i) => ranuras[i].faltas.some((v) => !recientes.includes(faltaDe(v)!)));
    infringen.add(al(nuevas.length ? nuevas : posibles));
  }
  return ranuras.map((r, i) => {
    if (!infringen.has(i)) return al(r.bien);
    const nuevas = r.faltas.filter((v) => !recientes.includes(faltaDe(v)!));
    return al(nuevas.length ? nuevas : r.faltas);
  });
}

export const faltaDe = (v: Variante) => v.papeles.find((p) => p.falta)?.falta;

/** Se distinguen siempre a simple vista, así que completan las opciones de cualquier calle. */
const COMUNES = ['197-I', '204-I', '215', '232'];

/** Cuatro infracciones creíbles; siempre está la que se comete o la que se parece. */
export function opcionesPara(principal: string | undefined, creibles: readonly string[], azar: () => number = Math.random): string[] {
  const libres = (l: readonly string[]) => barajar(l.filter((c) => c !== principal && !(principal && chocan(principal, c))), azar);
  const resto = [...new Set([...libres(creibles), ...libres(COMUNES)])];
  return barajar([...(principal ? [principal] : []), ...resto].slice(0, 4), azar);
}

import { INFRACCIONES } from './infracciones';
import type { Cita, Etiqueta, Nivel, Situacion } from './types';

type Op = [id: string, texto: string, infraccion: string | null, explicacion: string, tambienValida?: true];
interface Ficha {
  tipo?: Situacion['tipo'];
  titulo: string;
  pregunta: string;
  opciones: Op[];
  /** Por omisión, las citas de la infracción que evalúa la pregunta. */
  fundamento?: Cita[];
  aviso?: string;
}

const NIVEL: Record<string, Nivel> = { F: 'facil', M: 'medio', D: 'dificil' };

/** La escena se llama igual que la situación. */
export function ficha(id: string, etiqueta: Etiqueta, f: Ficha): Situacion {
  const falta = f.opciones.find((o) => o[2])![2]!;
  return {
    id,
    nivel: NIVEL[id[0]],
    etiqueta,
    tipo: f.tipo ?? 'decision',
    titulo: f.titulo,
    pregunta: f.pregunta,
    escena: id,
    opciones: f.opciones.map(([i, texto, infraccion, explicacion, tambienValida]) => ({ id: i, texto, infraccion, explicacion, ...(tambienValida && { tambienValida }) })),
    fundamento: f.fundamento ?? INFRACCIONES[falta].citas,
    ...(f.aviso ? { aviso: f.aviso } : {}),
  };
}

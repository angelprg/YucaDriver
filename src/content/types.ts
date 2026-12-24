export type Gravedad = 'leve' | 'grave' | 'muy-grave';
export type Etiqueta = 'C' | 'G' | 'A';
export type Criterio = 'estricto' | 'fijo' | 'completo';
export type Nivel = 'facil' | 'medio' | 'dificil';

export interface Cita {
  ref: string;
  texto: string;
  /** Página del PDF del reglamento. */
  pagina: number;
}

export interface Infraccion {
  articulo: string;
  conducta: string;
  gravedad: Gravedad;
  /** Rango en UMA del Anexo I; null si no hay fila específica en el catálogo. */
  multa: string | null;
  citas: Cita[];
}

export interface Opcion {
  id: string;
  texto: string;
  /** Infracción que comete esta opción; null = opción válida. */
  infraccion: string | null;
  /** Alternativa que el reglamento también permite, además de la respuesta principal. */
  tambienValida?: true;
  explicacion: string;
}

/** Cada situación evalúa una sola regla: todas sus opciones incorrectas infringen el mismo artículo. */
export interface Situacion {
  id: string;
  nivel: Nivel;
  etiqueta: Etiqueta;
  tipo: 'decision' | 'carril' | 'lugar';
  titulo: string;
  pregunta: string;
  escena: string;
  opciones: Opcion[];
  /** Fundamento de la conducta correcta. */
  fundamento: Cita[];
  /** Aviso de discrepancia para etiquetas G y A. */
  aviso?: string;
}

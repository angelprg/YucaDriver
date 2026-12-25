import type { Group } from 'three';
import type { Pista } from '../engine/escenario';
import type { Auto, Persona } from '../engine/piezas';

/** Un vehículo o persona dentro de un tramo, con lo que hace y por qué cumple o no. */
export interface Papel {
  actor: string;
  pista: Pista;
  /** Infracción que comete, y desde qué segundo del tramo ya es visible. */
  falta?: string;
  desde?: number;
  /** Lo que se explica si el jugador señala a alguien que no infringe. Sin esto, no se puede señalar. */
  porque?: string;
  /** Infracción que parece cometer; siempre sale entre las opciones. */
  tienta?: string;
  burbuja?: 'telefono' | 'cinturon' | number;
  /** Estacionado y apagado: sin luces ni humo. */
  apagado?: boolean;
}

export interface Variante { papeles: Papel[]; animar?(t: number): void }

/** Un hecho del tramo que puede ocurrir con infracción o sin ella. */
export interface Ranura {
  /** Dos hechos con el mismo momento nunca infringen a la vez. */
  momento: number;
  /** Aparece en calles de cualquier turno, así que no decide en cuál entra el guion. */
  comun?: boolean;
  faltas: Variante[];
  bien: Variante[];
}

export interface Guion {
  id: string;
  dura: number;
  /** Recorrido de la patrulla: entra en z = largo / 2 en el segundo 0 y sale en -largo / 2 al terminar. */
  patrulla: Pista;
  fijos: Papel[];
  ranuras: Ranura[];
  animar?(t: number): void;
  /** Segundos en que se mide la velocidad con el radar. */
  radar?: [de: number, a: number, limite: number];
  /** Solo ocurre con este ambiente. */
  solo?: Ambiente;
}

export type Ambiente = 'noche' | 'lluvia';

export interface Tramo {
  id: string;
  /** Algo empieza antes de que la patrulla entre, así que no puede abrir el recorrido. */
  noPrimero?: boolean;
  /** Calles que no pueden ir justo antes: su tráfico alcanzaría a los autos que aquí esperan. */
  noTras?: string[];
  largo: number;
  /** Centro horizontal de la cámara. */
  cx: number;
  grupo: Group;
  actores: Record<string, Auto | Persona>;
  /** Infracciones creíbles en esta calle, para completar las opciones. */
  creibles: string[];
  guiones: Guion[];
}

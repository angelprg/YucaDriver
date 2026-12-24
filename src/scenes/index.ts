import type { Mundo } from '../engine/escenario';
import * as D from './dificil';
import * as F from './facil';
import { glorieta, glorietaFrente, glorietaIzquierda } from './glorieta';
import * as N from './medio';
import { semaforo } from './semaforo';
import { vuelta, vueltaOcupada } from './vuelta';

const ESCENAS: Record<string, () => Mundo> = {
  semaforo,
  glorieta,
  'glorieta-frente': glorietaFrente,
  'glorieta-izquierda': glorietaIzquierda,
  vuelta,
  'vuelta-ocupada': vueltaOcupada,
  F02: F.peaton,
  F03: F.celular,
  F04: F.cinturones,
  F05: F.escolares,
  F06: F.zonaEscolar,
  F07: F.senalDeAlto,
  F08: F.alcoholimetro,
  F09: F.guarniciones,
  F10: F.ambulanciaDetras,
  F11: F.carrilContinua,
  F12: F.trasElChoque,
  M03: N.sinSenales,
  M04: N.sinEspacio,
  M05: N.agenteDeEspaldas,
  M06: N.rayaContinua,
  M07: N.distanciaCiclista,
  M08: N.izquierdaDobleSentido,
  M09: N.ferrocarril,
  M10: N.ciclovia,
  M11: N.avenida,
  M12: N.izquierdaUnSentido,
  D01: D.periferico,
  D02: D.transporteEscolar,
  D03: D.cercaDeEsquina,
  D05: D.averia,
  D06: D.rojoIntermitente,
  D07: D.salidaPasada,
  D08: D.luzAlta,
  D09: D.trasLaFiesta,
  D10: D.lluviaFuerte,
  D11: D.callesEnT,
  D12: D.obstaculo,
};
const hechas = new Map<string, Mundo>();

export function mundo(id: string): Mundo {
  let m = hechas.get(id);
  if (!m) {
    // Solo se guardan las últimas escenas, para no llenar la memoria del celular.
    if (hechas.size >= 3) hechas.delete(hechas.keys().next().value!);
    hechas.set(id, (m = ESCENAS[id]()));
  }
  return m;
}

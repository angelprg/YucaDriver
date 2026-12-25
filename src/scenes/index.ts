import type { Mundo } from '../engine/escenario';
import * as D from './dificil';
import * as F from './facil';
import { glorieta, glorietaFrente, glorietaIzquierda } from './glorieta';
import * as N from './medio';
import * as MM from './mas-medio';
import * as MD from './mas-dificil';
import * as MF from './mas-facil';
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
  F13: MF.conNina,
  F14: MF.licencia,
  F15: MF.basura,
  F16: MF.abrirPuerta,
  F17: MF.gasolina,
  F18: MF.ciclovia,
  F19: MF.radar,
  F20: MF.direccional,
  F21: MF.comoEstacionarse,
  F22: MF.cajonExclusivo,
  F23: MF.cajas,
  F24: MF.faroApagado,
  F25: MF.pedirTaxi,
  F26: MF.sueno,
  F27: MF.aunCruza,
  F28: MF.apartarLugar,
  F29: MF.golpeEstacionado,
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
  M14: MM.bastonBlanco,
  M15: MM.incorporarse,
  M16: MM.llanta,
  M17: MM.salidaControlada,
  M18: MM.auxiliar,
  M19: MM.dosCarriles,
  M20: MM.contrarios,
  M21: MM.camellonBajo,
  M22: MM.bomberos,
  M23: MM.cochera,
  M24: MM.reversaCajon,
  M25: MM.frenarDeGolpe,
  M26: MM.flechasDeCarril,
  M27: MM.teAdelantan,
  M28: MM.lugarCiclovia,
  M29: MM.sinIntermitentes,
  M30: MM.cedaElPaso,
  D14: MD.permisoAprender,
  D15: MD.atravesarCiclovia,
  D16: MD.isletaPintada,
  D17: MD.tresCarriles,
  D18: MD.pendiente,
  D19: MD.vueltaEnCurva,
  D20: MD.antesDelCruce,
  D21: MD.senalEnCiudad,
  D22: MD.orientacion,
  D23: MD.tablones,
  D24: MD.desvio,
  D25: MD.senalBanderero,
  D26: MD.medicamento,
  D27: MD.retirarAuto,
  D28: MD.licenciaSuspendida,
  D29: MD.trasAmbulancia,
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

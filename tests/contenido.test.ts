import { describe, expect, it } from 'vitest';
import paginas from './fixtures/reglamento-paginas.json';
import { INFRACCIONES } from '../src/content/infracciones';
import { SITUACIONES } from '../src/content/situaciones';
import type { Cita } from '../src/content/types';

const verificar = (c: Cita) => {
  // Una cita puede continuar en la página siguiente.
  const texto = `${paginas[c.pagina - 1]} ${paginas[c.pagina] ?? ''}`;
  expect(texto, c.ref).toContain(c.texto);
  expect(paginas[c.pagina - 1], `${c.ref}: página ${c.pagina}`).toContain(c.texto.slice(0, 25));
};

describe('citas textuales', () => {
  for (const [id, i] of Object.entries(INFRACCIONES)) it(id, () => i.citas.forEach(verificar));
  for (const s of SITUACIONES) it(`fundamento ${s.id}`, () => s.fundamento.forEach(verificar));
});

describe('situaciones', () => {
  for (const s of SITUACIONES)
    it(s.id, () => {
      expect(s.opciones.filter((o) => o.infracciones.length === 0)).toHaveLength(1);
      for (const o of s.opciones) for (const i of o.infracciones) expect(INFRACCIONES[i], i).toBeDefined();
      if (s.tipo === 'decision') expect(s.opciones).toHaveLength(4);
      if (s.etiqueta !== 'C') expect(s.aviso).toBeTruthy();
    });
});

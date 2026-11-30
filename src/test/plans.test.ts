import { describe, expect, it } from 'vitest';
import { plans, priceFor } from '@/lib/plans';
describe('MENTE VIVA billing rules', () => {
  it('charges exactly 99, 199 and 349 EUR monthly', () => expect(plans.map(p => priceFor(p, false))).toEqual([99,199,349]));
  it('charges exactly 990, 1990 and 3490 EUR annually', () => expect(plans.map(p => priceFor(p, true))).toEqual([990,1990,3490]));
  it('includes two free months with annual billing', () => plans.forEach(p => expect(p.annual).toBe(p.monthly * 10)));
  it('limits plans to 40, 120 and 250 residents', () => expect(plans.map(p => p.residents)).toEqual([40,120,250]));
  it('limits employees to 5, 20 and unlimited respectively', () => expect(plans.map(p => p.employees)).toEqual([5,20,Infinity]));
  it('includes all ten identical features without plan restrictions', () => {
    const expected = ['Juegos de estimulación cognitiva', 'Lectura y biblioteca de libros', 'Ejercicios físicos guiados', 'Música y radio', 'Perfiles individuales de residentes', 'Acceso para familiares', 'Seguimiento de actividad y métricas', 'Panel de gestión para residencias', 'Gestión de empleados', 'Estadísticas e informes'];
    plans.forEach(p => expect(p.features).toEqual(expected));
  });
});
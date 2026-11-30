import { describe, expect, it } from 'vitest';
import { plans, priceFor } from '@/lib/plans';

describe('MENTE VIVA pricing rules', () => {
  it('keeps the four plans in the requested order', () => {
    expect(plans.map(plan => plan.name)).toEqual(['Básico', 'Esencial', 'Bienestar', 'Premium']);
  });

  it('charges the correct monthly prices', () => {
    expect(plans.map(plan => priceFor(plan, false))).toEqual([49, 99, 199, 349]);
  });

  it('charges the correct annual prices with two free months', () => {
    expect(plans.map(plan => priceFor(plan, true))).toEqual([490, 990, 1990, 3490]);
    plans.forEach(plan => expect(plan.annual).toBe(plan.monthly * 10));
  });

  it('applies the correct resident limits', () => {
    expect(plans.map(plan => plan.residents)).toEqual([20, 40, 120, 250]);
  });

  it('applies the correct employee limits', () => {
    expect(plans.map(plan => plan.employees)).toEqual([5, 10, 20, Infinity]);
  });

  it('includes the same ten existing features in every plan', () => {
    const expected = [
      'Juegos de estimulación cognitiva',
      'Lectura y biblioteca de libros',
      'Ejercicios físicos guiados',
      'Música y radio',
      'Perfiles individuales de residentes',
      'Acceso para familiares',
      'Seguimiento de actividad y métricas',
      'Panel de gestión para residencias',
      'Gestión de empleados',
      'Estadísticas e informes',
    ];
    plans.forEach(plan => expect(plan.features).toEqual(expected));
  });
});

export const planFeatures = [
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
] as const;
export const plans = [
  { name: 'Starter', monthly: 149, annual: 1490, residents: 40, employees: 5, features: planFeatures },
  { name: 'Professional', monthly: 299, annual: 2990, residents: 120, employees: 20, features: planFeatures },
  { name: 'Enterprise', monthly: 499, annual: 4990, residents: 250, employees: Infinity, features: planFeatures },
] as const;
export const priceFor = (plan: typeof plans[number], annual: boolean) => annual ? plan.annual : plan.monthly;
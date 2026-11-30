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
  { name: 'Básico', monthly: 49, annual: 490, residents: 20, employees: 5, features: planFeatures },
  { name: 'Esencial', monthly: 99, annual: 990, residents: 40, employees: 10, features: planFeatures },
  { name: 'Bienestar', monthly: 199, annual: 1990, residents: 120, employees: 20, features: planFeatures },
  { name: 'Premium', monthly: 349, annual: 3490, residents: 250, employees: Infinity, features: planFeatures },
] as const;

export const priceFor = (plan: typeof plans[number], annual: boolean) => annual ? plan.annual : plan.monthly;

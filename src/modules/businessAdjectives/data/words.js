// Adjetivos de negocios y comercio (tienda, servicio, empresa), con su
// traducción al español y una definición corta en inglés (usada por el examen
// "solo en inglés": palabra <-> definición).
//
// Es una lista cerrada de 13 palabras, así que no hace falta heurística
// (`looksLikeExtra`). `forms` es la lista de formas que el modo Identificar
// reconoce; REEMPLAZA a `[en]`, por eso incluye siempre la forma base en
// minúsculas, y no se repite entre palabras del módulo.
import { slugify } from '../../../utils/slugify';

const RAW_BUSINESS_ADJECTIVES = [
  [
    'Convenient',
    'Conveniente, práctico',
    'Easy to use or reach, saving customers time and effort, like a shop close to home.',
    ['convenient'],
  ],
  [
    'Accessible',
    'Accesible',
    'Easy for everyone to reach, enter or use, including people with disabilities.',
    ['accessible'],
  ],
  [
    'Reliable',
    'Confiable, fiable',
    'Able to be trusted to do what it promises, like a service that is always on time.',
    ['reliable'],
  ],
  [
    'Efficient',
    'Eficiente',
    'Working well without wasting time, money or effort.',
    ['efficient'],
  ],
  [
    'Welcoming',
    'Acogedor, hospitalario',
    'Friendly and making customers feel comfortable when they arrive.',
    ['welcoming'],
  ],
  [
    'Fresh',
    'Fresco',
    'Recently made or picked, not old or stored for long, like the products in a food shop.',
    ['fresh'],
  ],
  [
    'Affordable',
    'Asequible, accesible de precio',
    'Cheap enough that most people can pay for it.',
    ['affordable'],
  ],
  [
    'Stocked',
    'Abastecido, con existencias',
    'Having a supply of goods available for sale, like a well-stocked shelf.',
    ['stocked'],
  ],
  [
    'Diverse',
    'Diverso, variado',
    'Including many different types of products, people or ideas.',
    ['diverse'],
  ],
  [
    'Organized',
    'Organizado',
    'Arranged in a clear, tidy way so that things are easy to find or manage.',
    ['organized', 'organised'],
  ],
  [
    'Strategic',
    'Estratégico',
    'Planned carefully to help a company reach its long-term goals.',
    ['strategic'],
  ],
  [
    'Dynamic',
    'Dinámico',
    'Full of energy and new ideas, and quick to change and grow.',
    ['dynamic'],
  ],
  [
    'Profitable',
    'Rentable',
    'Making more money than it costs, so the business earns a profit.',
    ['profitable'],
  ],
];

export const words = RAW_BUSINESS_ADJECTIVES.map(([en, es, enDef, forms]) => ({
  id: slugify(en),
  en,
  es,
  enDef,
  forms,
}));

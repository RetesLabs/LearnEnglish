import { words } from './data/words';
import { SAMPLE_TEXTS } from './data/sampleTexts';

export const businessAdjectivesModule = {
  id: 'businessAdjectives',
  navLabel: '💼 Business Adjectives',
  title: '💼 Business Adjectives en inglés',
  subtitle: 'Aprende adjetivos para hablar de tiendas, servicios y empresas con flashcards.',
  storageKey: 'business-adjectives-progress-v1',
  words,
  labels: {
    front: 'Word',
    back: 'Definition',
    chooseBack: 'Choose the correct definition',
    matchBack: 'Which word matches this definition?',
  },
  identify: {
    title: 'Identificar business adjectives',
    instructions:
      'Pega un texto en inglés y haz clic en cada palabra que creas que es uno de los adjetivos de negocios (como "reliable" o "profitable").',
    shortInstructions: 'Haz clic en los business adjectives.',
    nounSingular: 'business adjective',
    nounPlural: 'business adjectives',
    // Lista cerrada (13 palabras): se omite `looksLikeExtra`.
    sampleTexts: SAMPLE_TEXTS,
  },
};

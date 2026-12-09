import { words } from './data/words';
import ReflexiveTheory from './components/ReflexiveTheory';
import ReflexivePractice from './components/ReflexivePractice';
import StudyMode from '../../components/StudyMode';
import ProgressBoard from '../../components/ProgressBoard';

export const reflexivePronounsModule = {
  id: 'reflexivePronouns',
  navLabel: '🪞 Reflexive Pronouns',
  title: '🪞 Reflexive Pronouns en inglés',
  subtitle: 'Aprende los pronombres reflexivos y recíprocos: teoría, flashcards y práctica.',
  storageKey: 'reflexive-pronouns-progress-v1',
  words,
  // `labels` lo usa el `StudyMode` genérico (frente/reverso de la tarjeta).
  labels: {
    front: 'Pronoun',
    back: 'Significado',
    chooseBack: 'Choose the correct meaning',
    matchBack: 'Which pronoun matches this meaning?',
  },
  tabs: [
    { key: 'theory', label: '📚 Teoría', Component: ReflexiveTheory },
    { key: 'study', label: '📖 Estudio', Component: StudyMode },
    { key: 'practice', label: '✍️ Práctica', Component: ReflexivePractice },
    { key: 'progress', label: '📊 Progreso', Component: ProgressBoard },
  ],
};

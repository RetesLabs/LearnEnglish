import { words } from './data/words';
import PronounsTable from './components/PronounsTable';
import PronounsExam from './components/PronounsExam';
import PronounsMatch from './components/PronounsMatch';
import StudyMode from '../../components/StudyMode';
import ProgressBoard from '../../components/ProgressBoard';

export const pronounsModule = {
  id: 'pronouns',
  navLabel: '🧩 Pronouns',
  title: '🧩 Possessive, Reflexive & Object Pronouns',
  subtitle: 'Domina los adjetivos y pronombres posesivos, reflexivos y de objeto con una tabla, flashcards, examen y match.',
  storageKey: 'pronouns-progress-v1',
  words,
  // `labels` lo usa el `StudyMode` genérico (frente/reverso de la tarjeta).
  labels: {
    front: 'Pronoun',
    back: 'Tipo y traducción',
    chooseBack: 'Choose the correct type',
    matchBack: 'Which pronoun matches this description?',
  },
  tabs: [
    { key: 'table', label: '📋 Tabla', Component: PronounsTable },
    { key: 'study', label: '📖 Estudio', Component: StudyMode },
    { key: 'exam', label: '📝 Examen', Component: PronounsExam },
    { key: 'match', label: '🔗 Match', Component: PronounsMatch },
    { key: 'progress', label: '📊 Progreso', Component: ProgressBoard },
  ],
};

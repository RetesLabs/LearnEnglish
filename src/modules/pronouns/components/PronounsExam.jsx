import { useMemo, useState } from 'react';
import { shuffle } from '../../../utils/shuffle';
import { PRONOUN_TABLE, PRONOUN_TYPES } from '../data/table';

const QUESTION_COUNT = 15;

// Una pregunta por celda existente de la tabla (27: It no tiene possessive
// pronoun). Las opciones salen de la misma fila del sujeto, sin repetir
// textos (ej. He: "His" aparece en dos tipos pero se ofrece una sola vez).
const ALL_QUESTIONS = PRONOUN_TABLE.flatMap((row) =>
  PRONOUN_TYPES.filter((type) => row[type.key] != null).map((type) => {
    const unique = [];
    PRONOUN_TYPES.forEach((t) => {
      const value = row[t.key];
      if (value != null && !unique.some((u) => u.toLowerCase() === value.toLowerCase())) {
        unique.push(value);
      }
    });
    return {
      id: `${row.subject.toLowerCase()}-${type.key}`,
      subject: row.subject,
      typeLabel: type.label,
      answer: row[type.key],
      choices: unique,
    };
  })
);

const sameText = (a, b) => a.toLowerCase() === b.toLowerCase();

export default function PronounsExam({ getEntry, registerAnswer }) {
  const buildQuestions = (pool) =>
    shuffle(pool)
      .slice(0, Math.min(QUESTION_COUNT, pool.length))
      .map((item) => ({ ...item, options: shuffle(item.choices) }));

  const getPool = (onlyPending) => {
    if (!onlyPending) return { pool: ALL_QUESTIONS, usedFallback: false };
    const pending = ALL_QUESTIONS.filter((q) => getEntry(q.id).status !== 'mastered');
    return pending.length > 0
      ? { pool: pending, usedFallback: false }
      : { pool: ALL_QUESTIONS, usedFallback: true };
  };

  const [onlyPending, setOnlyPending] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const [questions, setQuestions] = useState(() => buildQuestions(ALL_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restartWith = (pending = onlyPending) => {
    const { pool, usedFallback: fellBack } = getPool(pending);
    setOnlyPending(pending);
    setUsedFallback(fellBack);
    setQuestions(buildQuestions(pool));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const current = questions[index];
  const isLast = index === questions.length - 1;

  const handleSelect = (option) => {
    if (selected) return;
    const isCorrect = sameText(option, current.answer);
    setSelected(option);
    setScore((s) => s + (isCorrect ? 1 : 0));
    registerAnswer(current.id, isCorrect);
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const percentage = useMemo(
    () => (questions.length > 0 ? Math.round((score / questions.length) * 100) : 0),
    [score, questions.length]
  );

  const pendingToggle = (
    <div className="mode-controls">
      <label className="toggle">
        <input
          type="checkbox"
          checked={onlyPending}
          onChange={(e) => restartWith(e.target.checked)}
        />
        Repasar solo preguntas no dominadas
      </label>
    </div>
  );

  if (finished) {
    return (
      <section className="mode-panel">
        <header className="mode-header">
          <h2>Examen: Pronouns</h2>
        </header>

        {pendingToggle}

        <div className="exam-summary">
          <p className="exam-score">{percentage}%</p>
          <p>
            Respondiste correctamente {score} de {questions.length} preguntas.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => restartWith(onlyPending)}>
            🔁 Intentar de nuevo
          </button>
        </div>
      </section>
    );
  }

  const isAnswered = Boolean(selected);
  const wasCorrect = isAnswered && sameText(selected, current.answer);

  return (
    <section className="mode-panel">
      <header className="mode-header">
        <h2>Examen: Pronouns</h2>
        <p>Elige el pronombre que corresponde al sujeto y al tipo indicados.</p>
      </header>

      {pendingToggle}

      {onlyPending && usedFallback && (
        <p className="progress-indicator">
          🎉 ¡Ya dominas todas las preguntas! Te mostramos un repaso general.
        </p>
      )}

      <p className="progress-indicator">
        Pregunta {index + 1} de {questions.length} · Aciertos: {score}
      </p>

      <div className="exam-question">
        <span className="flashcard-label">Sujeto + tipo → ?</span>
        <p className="exam-prompt">
          {current.subject} · {current.typeLabel}
        </p>
      </div>

      <div className="options-grid">
        {current.options.map((option) => {
          let stateClass = '';
          if (isAnswered) {
            if (sameText(option, current.answer)) stateClass = 'option-correct';
            else if (option === selected) stateClass = 'option-incorrect';
          }
          return (
            <div key={`${index}-${option}`} className={`option-row ${stateClass}`}>
              <button
                type="button"
                className="option-btn"
                onClick={() => handleSelect(option)}
                disabled={isAnswered}
              >
                {option}
              </button>
            </div>
          );
        })}
      </div>

      {isAnswered && (
        <p className="progress-indicator">
          {wasCorrect
            ? '✅ ¡Correcto!'
            : `❌ Incorrecto. La respuesta es "${current.answer}" (${current.subject} · ${current.typeLabel}).`}
        </p>
      )}

      {isAnswered && (
        <div className="action-row">
          <button type="button" className="btn btn-primary" onClick={handleNext}>
            {isLast ? 'Ver resultados' : 'Siguiente pregunta ➡️'}
          </button>
        </div>
      )}
    </section>
  );
}

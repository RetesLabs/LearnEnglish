import { useState } from 'react';
import { MATCH_SETS } from '../data/matchSets';
import { PRONOUN_TYPES } from '../data/table';

const typeLabel = (key) => PRONOUN_TYPES.find((t) => t.key === key)?.label ?? key;

// Ejercicio Match: se muestra una oración con la palabra destacada resaltada
// y se elige su tipo de pronombre. El acierto/error se registra sobre el id
// de celda (`cellId`) de la oración.
export default function PronounsMatch({ registerAnswer }) {
  const [setId, setSetId] = useState(MATCH_SETS[0].id);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const set = MATCH_SETS.find((s) => s.id === setId);
  const current = set.sentences[index];
  const isLast = index === set.sentences.length - 1;

  const changeSet = (id) => {
    setSetId(id);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (type) => {
    if (selected) return;
    const isCorrect = type === current.type;
    setSelected(type);
    setScore((s) => s + (isCorrect ? 1 : 0));
    registerAnswer(current.cellId, isCorrect);
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  return (
    <section className="mode-panel">
      <header className="mode-header">
        <h2>Match: tipo de pronombre</h2>
        <p>Elige el tipo de pronombre de la palabra resaltada en la oración.</p>
      </header>

      <div className="mode-controls">
        <label className="toggle">
          Set:{' '}
          <select value={setId} onChange={(e) => changeSet(e.target.value)}>
            {MATCH_SETS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.subject} — {s.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {finished ? (
        <div className="exam-summary">
          <p className="exam-score">
            {score} / {set.sentences.length}
          </p>
          <p>Respondiste correctamente {score} de {set.sentences.length} oraciones.</p>
          <button type="button" className="btn btn-primary" onClick={() => changeSet(setId)}>
            🔁 Intentar de nuevo
          </button>
        </div>
      ) : (
        <>
          <p className="progress-indicator">
            Oración {index + 1} de {set.sentences.length} · Aciertos: {score}
          </p>

          <div className="exam-question">
            <span className="flashcard-label">¿Qué tipo de pronombre es?</span>
            <p className="exam-prompt exam-prompt-long">
              {current.segments.map((seg, i) =>
                seg.highlight ? (
                  <mark key={i} className="word-marked">{seg.text}</mark>
                ) : (
                  <span key={i}>{seg.text}</span>
                )
              )}
            </p>
          </div>

          <div className="options-grid">
            {set.types.map((type) => {
              let stateClass = '';
              if (selected) {
                if (type === current.type) stateClass = 'option-correct';
                else if (type === selected) stateClass = 'option-incorrect';
              }
              return (
                <div key={type} className={`option-row ${stateClass}`}>
                  <button
                    type="button"
                    className="option-btn"
                    onClick={() => handleSelect(type)}
                    disabled={Boolean(selected)}
                  >
                    {typeLabel(type)}
                  </button>
                </div>
              );
            })}
          </div>

          {selected && (
            <>
              <p className="progress-indicator">
                {selected === current.type
                  ? '✅ ¡Correcto!'
                  : `❌ Incorrecto. "${current.target}" es un ${typeLabel(current.type)}.`}
              </p>
              <div className="action-row">
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  {isLast ? 'Ver resultados' : 'Siguiente oración ➡️'}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}

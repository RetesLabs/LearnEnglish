import { useMemo, useState } from 'react'
import { shuffle } from '../../../utils/shuffle'
import { practiceSentences, RULE_LABELS } from '../data/practiceSentences'

// Práctica de reflexive pronouns: completar la oración con opción múltiple.
// Recorre todo el banco (en orden aleatorio) y registra cada respuesta sobre
// el id del pronombre correcto (`answer`).
export default function ReflexivePractice({ module, registerAnswer }) {
  const textOf = useMemo(() => {
    const map = new Map(module.words.map((w) => [w.id, w.en]))
    return (id) => map.get(id) ?? id
  }, [module.words])

  const buildQuestions = () =>
    shuffle(practiceSentences).map((item) => ({ ...item, options: shuffle(item.options) }))

  const [questions, setQuestions] = useState(buildQuestions)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = questions[index]
  const isLast = index === questions.length - 1

  const restart = () => {
    setQuestions(buildQuestions())
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  const handleSelect = (option) => {
    if (selected) return
    const isCorrect = option === current.answer
    setSelected(option)
    setScore((s) => s + (isCorrect ? 1 : 0))
    registerAnswer(current.answer, isCorrect)
  }

  const handleNext = () => {
    if (isLast) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <section className="mode-panel">
        <header className="mode-header">
          <h2>Práctica: Reflexive Pronouns</h2>
        </header>
        <div className="exam-summary">
          <p className="exam-score">{percentage}%</p>
          <p>
            Respondiste correctamente {score} de {questions.length} oraciones.
          </p>
          <button type="button" className="btn btn-primary" onClick={restart}>
            🔁 Intentar de nuevo
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mode-panel">
      <header className="mode-header">
        <h2>Práctica: Reflexive Pronouns</h2>
        <p>Elige el pronombre correcto para completar la oración.</p>
      </header>

      <p className="progress-indicator">
        Oración {index + 1} de {questions.length} · Aciertos: {score}
      </p>

      <div className="exam-question">
        <span className="flashcard-label">Regla: {RULE_LABELS[current.rule]}</span>
        <p className="exam-prompt exam-prompt-long">{current.sentence}</p>
      </div>

      <div className="options-grid">
        {current.options.map((option) => {
          let stateClass = ''
          if (selected) {
            if (option === current.answer) stateClass = 'option-correct'
            else if (option === selected) stateClass = 'option-incorrect'
          }
          return (
            <div key={`${index}-${option}`} className={`option-row ${stateClass}`}>
              <button
                type="button"
                className="option-btn"
                onClick={() => handleSelect(option)}
                disabled={Boolean(selected)}
              >
                {textOf(option)}
              </button>
            </div>
          )
        })}
      </div>

      {selected && (
        <>
          <p className="progress-indicator">
            {selected === current.answer ? '✅ ¡Correcto! ' : `❌ La respuesta era "${textOf(current.answer)}". `}
            {current.feedback}
          </p>
          <div className="action-row">
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              {isLast ? 'Ver resultados' : 'Siguiente oración ➡️'}
            </button>
          </div>
        </>
      )}
    </section>
  )
}

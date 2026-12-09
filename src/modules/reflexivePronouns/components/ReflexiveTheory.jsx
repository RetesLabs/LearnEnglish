import { intro, theory } from '../data/theory';

const styles = {
  wrap: { width: '100%', display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' },
  card: {
    background: 'var(--bg)',
    border: '2px solid var(--border)',
    borderRadius: 14,
    padding: '14px 16px',
  },
  title: { margin: '0 0 8px', color: 'var(--text)', fontSize: '1.05rem' },
  text: { margin: '0 0 8px', color: 'var(--text)', lineHeight: 1.5 },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 6, margin: 0 },
  chip: {
    background: 'var(--bg-panel)',
    border: '1px solid var(--border)',
    borderRadius: 999,
    padding: '2px 10px',
    fontWeight: 700,
    color: 'var(--accent)',
  },
  list: { margin: '0 0 12px', paddingLeft: 20, color: 'var(--text)' },
  mark: {
    background: 'transparent',
    color: 'var(--accent)',
    fontWeight: 800,
    textDecoration: 'underline',
  },
};

// Resalta `highlight` dentro de `text` (primera aparición).
function Example({ text, highlight }) {
  const idx = highlight ? text.indexOf(highlight) : -1;
  if (idx === -1) return <li>{text}</li>;
  return (
    <li>
      {text.slice(0, idx)}
      <mark style={styles.mark}>{highlight}</mark>
      {text.slice(idx + highlight.length)}
    </li>
  );
}

export default function ReflexiveTheory() {
  return (
    <div style={styles.wrap}>
      <section style={styles.card}>
        <p style={styles.text}>{intro.text}</p>
        <p style={styles.chips}>
          {intro.pronouns.map((p) => (
            <span key={p} style={styles.chip}>
              {p}
            </span>
          ))}
        </p>
      </section>
      {theory.map((section, i) => (
        <section key={section.id} style={styles.card}>
          <h3 style={styles.title}>
            {i + 1}. {section.title}
          </h3>
          {section.points.map((point, j) => (
            <div key={j}>
              <p style={styles.text}>{point.explanation}</p>
              <ul style={styles.list}>
                {point.examples.map((ex) => (
                  <Example key={ex.text} text={ex.text} highlight={ex.highlight} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

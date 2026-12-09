import { PRONOUN_TABLE, PRONOUN_TYPES } from '../data/table';

// Tabla de referencia de solo lectura: 7 sujetos x 4 tipos de pronombre.
// No usa useProgress. Una celda `null` (It / possessive pronoun) se muestra "—".
export default function PronounsTable() {
  return (
    <section className="mode-panel">
      <header className="mode-header">
        <h2>📋 Tabla de pronombres</h2>
        <p>Consulta cada sujeto con sus formas posesivas, reflexiva y de objeto.</p>
      </header>

      <div className="pronouns-table-wrapper">
        <table className="pronouns-table">
          <thead>
            <tr>
              <th scope="col">Sujeto</th>
              {PRONOUN_TYPES.map((type) => (
                <th key={type.key} scope="col">
                  {type.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PRONOUN_TABLE.map((row) => (
              <tr key={row.subject}>
                <th scope="row">{row.subject}</th>
                {PRONOUN_TYPES.map((type) => {
                  const value = row[type.key];
                  return (
                    <td key={type.key} className={value ? '' : 'is-empty'}>
                      {value ?? '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

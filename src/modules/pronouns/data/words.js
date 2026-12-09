// 27 items: una tarjeta por celda de la tabla (7 x 4 menos It / possessive
// pronoun). El id es `<sujeto>-<tipo>` para que sea único aunque `en` se repita
// (his, her, you, it).

import { PRONOUN_TABLE, PRONOUN_TYPES } from './table'

const TYPE_ES = {
  'possessive-adjective': 'Possessive adjective',
  'possessive-pronoun': 'Possessive pronoun',
  'reflexive-pronoun': 'Reflexive pronoun',
  'object-pronoun': 'Object pronoun',
}

const TRANSLATION = {
  'possessive-adjective': {
    I: 'mi', You: 'tu', He: 'su (de él)', She: 'su (de ella)', It: 'su (de ello)', We: 'nuestro/a', They: 'su (de ellos)',
  },
  'possessive-pronoun': {
    I: 'mío/mía', You: 'tuyo/tuya', He: 'suyo (de él)', She: 'suyo/suya (de ella)', We: 'nuestro/nuestra', They: 'suyo/suya (de ellos)',
  },
  'reflexive-pronoun': {
    I: 'yo mismo', You: 'tú mismo', He: 'él mismo', She: 'ella misma', It: 'sí mismo', We: 'nosotros mismos', They: 'ellos mismos',
  },
  'object-pronoun': {
    I: 'me/mí', You: 'te/ti/lo/la', He: 'lo/le/él', She: 'la/le/ella', It: 'lo/la/ello', We: 'nos/nosotros', They: 'los/las/les/ellos',
  },
}

export const words = PRONOUN_TABLE.flatMap((row) =>
  PRONOUN_TYPES.filter((t) => row[t.key] != null).map((t) => ({
    id: `${row.subject.toLowerCase()}-${t.key}`,
    en: row[t.key].toLowerCase(),
    es: `${TYPE_ES[t.key]} de ${row.subject} (${TRANSLATION[t.key][row.subject]})`,
    subject: row.subject,
    type: t.key,
  })),
)

export default words

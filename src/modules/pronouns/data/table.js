// Tabla resumen de pronombres: 7 sujetos x 4 tipos.
// `It` no tiene possessive pronoun: se representa con `null` (la UI muestra "—")
// y no se inventa ningún valor.

export const PRONOUN_TYPES = [
  { key: 'possessive-adjective', label: 'Possessive adjective' },
  { key: 'possessive-pronoun', label: 'Possessive pronoun' },
  { key: 'reflexive-pronoun', label: 'Reflexive pronoun' },
  { key: 'object-pronoun', label: 'Object pronoun' },
]

export const PRONOUN_TABLE = [
  { subject: 'I', 'possessive-adjective': 'My', 'possessive-pronoun': 'Mine', 'reflexive-pronoun': 'Myself', 'object-pronoun': 'Me' },
  { subject: 'You', 'possessive-adjective': 'Your', 'possessive-pronoun': 'Yours', 'reflexive-pronoun': 'Yourself', 'object-pronoun': 'You' },
  { subject: 'He', 'possessive-adjective': 'His', 'possessive-pronoun': 'His', 'reflexive-pronoun': 'Himself', 'object-pronoun': 'Him' },
  { subject: 'She', 'possessive-adjective': 'Her', 'possessive-pronoun': 'Hers', 'reflexive-pronoun': 'Herself', 'object-pronoun': 'Her' },
  { subject: 'It', 'possessive-adjective': 'Its', 'possessive-pronoun': null, 'reflexive-pronoun': 'Itself', 'object-pronoun': 'It' },
  { subject: 'We', 'possessive-adjective': 'Our', 'possessive-pronoun': 'Ours', 'reflexive-pronoun': 'Ourselves', 'object-pronoun': 'Us' },
  { subject: 'They', 'possessive-adjective': 'Their', 'possessive-pronoun': 'Theirs', 'reflexive-pronoun': 'Themselves', 'object-pronoun': 'Them' },
]

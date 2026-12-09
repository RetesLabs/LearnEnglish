// Pronombres reflexivos (8) y recíprocos (2) del módulo Reflexive Pronouns.
// Cada item es `{ id, en, es }`, que es lo que necesitan `StudyMode` y
// `useProgress`. El `id` es el que usa la Práctica como respuesta correcta.

const RAW = [
  ['myself', 'myself', 'yo mismo/a, me'],
  ['yourself', 'yourself', 'tú mismo/a, te (singular)'],
  ['himself', 'himself', 'él mismo, se'],
  ['herself', 'herself', 'ella misma, se'],
  ['itself', 'itself', 'ello mismo, se (cosa o animal)'],
  ['ourselves', 'ourselves', 'nosotros mismos, nos'],
  ['yourselves', 'yourselves', 'ustedes mismos, se/os (plural)'],
  ['themselves', 'themselves', 'ellos/as mismos/as, se'],
  ['each-other', 'each other', 'el uno al otro, entre sí (pronombre recíproco)'],
  ['one-another', 'one another', 'unos a otros, entre sí (pronombre recíproco)'],
]

export const words = RAW.map(([id, en, es]) => ({ id, en, es }))

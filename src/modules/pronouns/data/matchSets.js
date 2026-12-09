// Sets del ejercicio Match: se muestra la oración con la palabra destacada
// resaltada y se elige su tipo de pronombre. Cada oración usa `**palabra**`
// para marcar la destacada; `cellId` es el id de la celda de la tabla
// (`<sujeto>-<tipo>`), sobre el cual se registra la respuesta.
// Las dos "his" destacadas de la oración 4 del set "I" son del mismo tipo.

const TYPE_KEYS = ['possessive-adjective', 'possessive-pronoun', 'reflexive-pronoun', 'object-pronoun']

// Convierte "a **b** c" en segmentos [{ text, highlight }].
function toSegments(text) {
  return text
    .split('**')
    .map((part, i) => ({ text: part, highlight: i % 2 === 1 }))
    .filter((s) => s.text !== '')
}

function sentence(subject, type, text) {
  const target = (text.match(/\*\*(.+?)\*\*/) ?? [])[1]
  return {
    id: `${subject.toLowerCase()}-${type}-${target.toLowerCase().replace(/\s+/g, '-')}`,
    text,
    segments: toSegments(text),
    target,
    type,
    cellId: `${subject.toLowerCase()}-${type}`,
  }
}

const PA = 'possessive-adjective'
const PP = 'possessive-pronoun'
const RP = 'reflexive-pronoun'
const OP = 'object-pronoun'

export const MATCH_SETS = [
  {
    id: 'i',
    title: 'My, mine, myself, me',
    subject: 'I',
    types: TYPE_KEYS,
    sentences: [
      sentence('I', PP, 'The blue backpack on the chair is **mine** because I bought it last week for my trip.'),
      sentence('I', RP, 'I decided to teach **myself** how to cook Italian food because I wanted to prepare delicious meals for my family.'),
      sentence('I', OP, 'My English teacher gave **me** some useful advice because she wanted me to feel more confident when speaking in class.'),
      // Oración original con dos "his" (ambas possessive adjective de He).
      {
        ...sentence('He', PA, 'My older brother always takes **his** laptop to the library because he needs it to finish **his** university projects.'),
        id: 'he-possessive-adjective-his',
      },
    ],
  },
  {
    id: 'you',
    title: 'Your, yours, yourself, you',
    subject: 'You',
    types: TYPE_KEYS,
    sentences: [
      sentence('You', PA, 'Please remember to bring **your** passport to the airport tomorrow morning.'),
      sentence('You', PP, 'I think this green umbrella is **yours** because I saw you carrying it yesterday.'),
      sentence('You', RP, 'You should be proud of **yourself** because you worked really hard on this project.'),
      sentence('You', OP, 'I will call **you** after the meeting to tell you what the manager said.'),
    ],
  },
  {
    id: 'he',
    title: 'His, his, himself, him',
    subject: 'He',
    types: TYPE_KEYS,
    sentences: [
      sentence('He', PA, 'My cousin lost **his** keys on the bus, so he could not open the door.'),
      sentence('He', PP, 'That red bicycle is not mine; it is **his**, and he rides it to work every day.'),
      sentence('He', RP, 'Tom hurt **himself** while he was playing football with his friends.'),
      sentence('He', OP, 'I met Daniel at the party, and I gave **him** my phone number.'),
    ],
  },
  {
    id: 'she',
    title: 'Her, hers, herself, her',
    subject: 'She',
    types: TYPE_KEYS,
    sentences: [
      sentence('She', PA, 'Maria is showing **her** photos to the whole class because she just came back from Spain.'),
      sentence('She', PP, 'This coat looks like **hers** because it has the same blue buttons.'),
      sentence('She', RP, 'My sister made the cake by **herself** and everybody loved it.'),
      sentence('She', OP, 'I asked **her** to help me with the homework because she is very good at math.'),
    ],
  },
  {
    id: 'it',
    title: 'Its, itself, it (sin possessive pronoun)',
    subject: 'It',
    types: TYPE_KEYS.filter((t) => t !== PP),
    sentences: [
      sentence('It', PA, 'The dog wagged **its** tail when it saw the children in the park.'),
      sentence('It', RP, 'The heating system turns **itself** off when the room is warm enough.'),
      sentence('It', OP, 'I found a small kitten on the street and I brought **it** home.'),
    ],
  },
  {
    id: 'we',
    title: 'Our, ours, ourselves, us',
    subject: 'We',
    types: TYPE_KEYS,
    sentences: [
      sentence('We', PA, 'We are painting **our** living room this weekend because we want a new color.'),
      sentence('We', PP, 'The house at the end of the street is **ours**, and the one next to it is my aunt\'s.'),
      sentence('We', RP, 'We taught **ourselves** how to play the guitar by watching videos online.'),
      sentence('We', OP, 'The teacher invited **us** to the school festival because she liked our presentation.'),
    ],
  },
  {
    id: 'they',
    title: 'Their, theirs, themselves, them',
    subject: 'They',
    types: TYPE_KEYS,
    sentences: [
      sentence('They', PA, 'The students left **their** books on the table before the break.'),
      sentence('They', PP, 'We forgot our tickets, but the tickets on the counter are **theirs**.'),
      sentence('They', RP, 'The children dressed **themselves** this morning without any help.'),
      sentence('They', OP, 'My parents are arriving tonight, so I am going to pick **them** up at the station.'),
    ],
  },
]

export default MATCH_SETS

// Teoría de reflexive pronouns: 4 secciones. Las explicaciones van en español
// y los ejemplos en inglés. `highlight` es el fragmento a resaltar en el
// ejemplo (opcional).

export const intro = {
  text: 'Los reflexive pronouns son myself, yourself, himself, herself, itself, ourselves, yourselves y themselves. Se refieren de vuelta a una persona o cosa.',
  pronouns: [
    'myself',
    'yourself',
    'himself',
    'herself',
    'itself',
    'ourselves',
    'yourselves',
    'themselves',
  ],
}

export const theory = [
  {
    id: 'same-subject-object',
    title: 'Mismo sujeto y objeto',
    points: [
      {
        explanation:
          'Usamos un reflexive pronoun cuando el sujeto y el objeto del verbo son la misma persona o cosa.',
        examples: [
          { text: 'I cut myself when I was making dinner last night.', highlight: 'myself' },
          { text: 'I hope you enjoy yourselves at the party tonight!', highlight: 'yourselves' },
          {
            text: "My phone isn't working properly. It turns itself off for no reason.",
            highlight: 'itself',
          },
          { text: 'We need to believe in ourselves more.', highlight: 'ourselves' },
        ],
      },
    ],
  },
  {
    id: 'emphasis',
    title: 'Para dar énfasis',
    points: [
      {
        explanation:
          'Podemos agregar un reflexive pronoun para enfatizar algo que es inusual o diferente.',
        examples: [
          {
            text: "She broke her arm, so she couldn't wash herself very easily.",
            highlight: 'herself',
          },
        ],
      },
      {
        explanation:
          'También sirve para enfatizar que alguien lo hace personalmente, y no otra persona.',
        examples: [
          { text: 'Are you redecorating your flat yourselves?', highlight: 'yourselves' },
        ],
      },
      {
        explanation:
          'Se puede usar junto al sustantivo al que se refiere, para enfatizarlo.',
        examples: [
          {
            text: 'We talked to the manager herself, and she agreed to give us our money back.',
            highlight: 'herself',
          },
          {
            text: "Parents themselves need to take more responsibility for their children's learning.",
            highlight: 'themselves',
          },
        ],
      },
    ],
  },
  {
    id: 'by-reflexive',
    title: 'By + reflexive pronoun',
    points: [
      {
        explanation: 'By + reflexive pronoun significa "solo/a" (sin compañía ni ayuda).',
        examples: [
          { text: 'He usually goes on holiday by himself.', highlight: 'by himself' },
          { text: 'Do you enjoy being by yourself?', highlight: 'by yourself' },
        ],
      },
    ],
  },
  {
    id: 'reciprocal',
    title: 'Reciprocal pronouns (each other, one another)',
    points: [
      {
        explanation:
          'No confundir los reflexive pronouns plurales con los reciprocal pronouns (each other, one another). Con un reflexivo, la acción vuelve sobre los mismos sujetos.',
        examples: [
          { text: "They're buying themselves a new television.", highlight: 'themselves' },
          { text: 'We looked at ourselves in the mirror.', highlight: 'ourselves' },
        ],
      },
      {
        explanation:
          'Con un reciprocal pronoun, cada persona hace la acción a la otra (u otras), pero no a sí misma.',
        examples: [
          { text: "They're buying each other small gifts.", highlight: 'each other' },
          { text: 'We looked at each other in surprise.', highlight: 'each other' },
        ],
      },
    ],
  },
]

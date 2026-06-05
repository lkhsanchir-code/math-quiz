export interface Question {
  id: string
  question: string
  choices: string[]
  correctIndex: number
  level: 'middle' | 'high'
}

export const defaultQuestions: Question[] = [
  // Middle School Questions (6-9)
  {
    id: '1',
    question: '\\frac{2}{3} + \\frac{1}{4} = ?',
    choices: ['\\frac{11}{12}', '\\frac{3}{7}', '\\frac{5}{7}', '\\frac{8}{12}'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '2',
    question: 'x^2 = 49 бол x = ?',
    choices: ['\\pm 7', '7', '49', '\\pm 49'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '3',
    question: '\\sqrt{144} = ?',
    choices: ['12', '14', '11', '13'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '4',
    question: '3x + 7 = 22 бол x = ?',
    choices: ['5', '7', '6', '4'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '5',
    question: '(-5) \\times (-4) = ?',
    choices: ['20', '-20', '-9', '9'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '6',
    question: '\\frac{15}{25} хялбар хэлбэрт = ?',
    choices: ['\\frac{3}{5}', '\\frac{5}{3}', '\\frac{1}{2}', '\\frac{2}{5}'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '7',
    question: '2^5 = ?',
    choices: ['32', '25', '16', '64'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '8',
    question: 'Гурвалжны өнцгүүдийн нийлбэр = ?',
    choices: ['180°', '360°', '90°', '270°'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '9',
    question: '|{-15}| = ?',
    choices: ['15', '-15', '0', '1'],
    correctIndex: 0,
    level: 'middle',
  },
  {
    id: '10',
    question: '25\\% \\text{ нь } 80\\text{-ийн} = ?',
    choices: ['20', '25', '15', '30'],
    correctIndex: 0,
    level: 'middle',
  },
  // High School Questions (10-12)
  {
    id: '11',
    question: '\\sin(30°) = ?',
    choices: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{2}}{2}', '1'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '12',
    question: '\\log_2(8) = ?',
    choices: ['3', '2', '4', '8'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '13',
    question: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = ?',
    choices: ['1', '0', '\\infty', '-1'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '14',
    question: '\\frac{d}{dx}(x^3) = ?',
    choices: ['3x^2', 'x^2', '3x^3', 'x^4'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '15',
    question: '\\int x \\, dx = ?',
    choices: ['\\frac{x^2}{2} + C', 'x^2 + C', '2x + C', 'x + C'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '16',
    question: 'x^2 - 5x + 6 = 0 бол x = ?',
    choices: ['2, 3', '1, 6', '-2, -3', '2, -3'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '17',
    question: '\\cos(60°) = ?',
    choices: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{2}}{2}', '0'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '18',
    question: '\\sum_{i=1}^{5} i = ?',
    choices: ['15', '10', '20', '25'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '19',
    question: 'e^{\\ln(5)} = ?',
    choices: ['5', 'e^5', '\\ln(5)', '1'],
    correctIndex: 0,
    level: 'high',
  },
  {
    id: '20',
    question: '\\tan(45°) = ?',
    choices: ['1', '0', '\\sqrt{2}', '\\frac{1}{\\sqrt{2}}'],
    correctIndex: 0,
    level: 'high',
  },
]

export function getStoredQuestions(): Question[] {
  if (typeof window === 'undefined') return defaultQuestions
  const stored = localStorage.getItem('mathQuizQuestions')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return defaultQuestions
    }
  }
  return defaultQuestions
}

export function saveQuestions(questions: Question[]) {
  localStorage.setItem('mathQuizQuestions', JSON.stringify(questions))
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

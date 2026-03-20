import type { KeyboardTheme, KeyboardButton } from '../types';

function makeLetterBtn(label: string, color?: string): KeyboardButton {
  return {
    id: `letter-${label}`,
    type: 'letter',
    label,
    value: label,
    backgroundColor: color,
  };
}

function makeWordBtn(label: string, color?: string): KeyboardButton {
  return {
    id: `word-${label}`,
    type: 'word',
    label,
    value: label,
    backgroundColor: color,
  };
}

export const colorfulTheme: KeyboardTheme = {
  id: 'colorful',
  name: 'Colorful',
  description: 'A vibrant, expressive keyboard with rainbow keys and emoji-friendly layout.',
  backgroundColor: '#1a1a2e',
  keyBackground: '#16213e',
  keyText: '#e0e0ff',
  accentColor: '#e94560',
  borderRadius: 10,
  hasPhotos: true,
  hasAudio: true,
  letters: [
    makeLetterBtn('A', '#e94560'),
    makeLetterBtn('B', '#0f3460'),
    makeLetterBtn('C', '#533483'),
    makeLetterBtn('D', '#e94560'),
    makeLetterBtn('E', '#16213e'),
    makeLetterBtn('F', '#0f3460'),
    makeLetterBtn('G', '#533483'),
    makeLetterBtn('H', '#e94560'),
    makeLetterBtn('I', '#16213e'),
    makeLetterBtn('J', '#0f3460'),
  ],
  words: [
    makeWordBtn('Hello! 👋', '#e94560'),
    makeWordBtn('Love ❤️', '#533483'),
    makeWordBtn('Yes! ✅', '#16213e'),
    makeWordBtn('Nope 🚫', '#0f3460'),
    makeWordBtn('LOL 😂', '#e94560'),
    makeWordBtn('OMFG 🤯', '#533483'),
  ],
  rows: [
    [
      makeLetterBtn('Q', '#e94560'),
      makeLetterBtn('W', '#533483'),
      makeLetterBtn('E', '#0f3460'),
      makeLetterBtn('R', '#e94560'),
      makeLetterBtn('T', '#533483'),
      makeLetterBtn('Y', '#0f3460'),
      makeLetterBtn('U', '#e94560'),
      makeLetterBtn('I', '#533483'),
      makeLetterBtn('O', '#0f3460'),
      makeLetterBtn('P', '#e94560'),
    ],
    [
      makeLetterBtn('A', '#533483'),
      makeLetterBtn('S', '#0f3460'),
      makeLetterBtn('D', '#e94560'),
      makeLetterBtn('F', '#533483'),
      makeLetterBtn('G', '#0f3460'),
      makeLetterBtn('H', '#e94560'),
      makeLetterBtn('J', '#533483'),
      makeLetterBtn('K', '#0f3460'),
      makeLetterBtn('L', '#e94560'),
    ],
    [
      makeLetterBtn('Z', '#0f3460'),
      makeLetterBtn('X', '#e94560'),
      makeLetterBtn('C', '#533483'),
      makeLetterBtn('V', '#0f3460'),
      makeLetterBtn('B', '#e94560'),
      makeLetterBtn('N', '#533483'),
      makeLetterBtn('M', '#0f3460'),
    ],
  ],
};

export const minimalistTheme: KeyboardTheme = {
  id: 'minimalist',
  name: 'Minimalist',
  description: 'Clean, distraction-free design with crisp lines and a monochrome palette.',
  backgroundColor: '#f5f5f5',
  keyBackground: '#ffffff',
  keyText: '#1a1a1a',
  accentColor: '#2563eb',
  borderRadius: 6,
  hasPhotos: true,
  hasAudio: true,
  letters: [
    makeLetterBtn('A'),
    makeLetterBtn('B'),
    makeLetterBtn('C'),
    makeLetterBtn('D'),
    makeLetterBtn('E'),
    makeLetterBtn('F'),
    makeLetterBtn('G'),
    makeLetterBtn('H'),
    makeLetterBtn('I'),
    makeLetterBtn('J'),
  ],
  words: [
    makeWordBtn('Hello'),
    makeWordBtn('Thanks'),
    makeWordBtn('Sure'),
    makeWordBtn('OK'),
    makeWordBtn('On my way'),
    makeWordBtn('Sounds good'),
  ],
  rows: [
    [
      makeLetterBtn('Q'), makeLetterBtn('W'), makeLetterBtn('E'), makeLetterBtn('R'),
      makeLetterBtn('T'), makeLetterBtn('Y'), makeLetterBtn('U'), makeLetterBtn('I'),
      makeLetterBtn('O'), makeLetterBtn('P'),
    ],
    [
      makeLetterBtn('A'), makeLetterBtn('S'), makeLetterBtn('D'), makeLetterBtn('F'),
      makeLetterBtn('G'), makeLetterBtn('H'), makeLetterBtn('J'), makeLetterBtn('K'),
      makeLetterBtn('L'),
    ],
    [
      makeLetterBtn('Z'), makeLetterBtn('X'), makeLetterBtn('C'), makeLetterBtn('V'),
      makeLetterBtn('B'), makeLetterBtn('N'), makeLetterBtn('M'),
    ],
  ],
};

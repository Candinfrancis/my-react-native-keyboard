import type { KeyboardTheme } from '../types';

export const colorfulTheme: KeyboardTheme = {
  id: 'colorful',
  name: 'Colorful',
  description: 'A vibrant, expressive keyboard with rainbow-colored keys.',
  backgroundColor: '#1a1a2e',
  keyBackground: '#16213e',
  keyText: '#e0e0ff',
  accentColor: '#e94560',
  borderRadius: 10,
  hasPhotos: true,
  hasAudio: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  letterRows: [
    {
      buttons: ['Q','W','E','R','T','Y','U','I','O','P'].map((l, i) => ({
        id: `colorful-row0-${l}`,
        type: 'letter',
        label: l,
        value: l,
        backgroundColor: ['#e94560','#533483','#0f3460','#e94560','#533483','#0f3460','#e94560','#533483','#0f3460','#e94560'][i],
      })),
    },
    {
      buttons: ['A','S','D','F','G','H','J','K','L'].map((l, i) => ({
        id: `colorful-row1-${l}`,
        type: 'letter',
        label: l,
        value: l,
        backgroundColor: ['#533483','#0f3460','#e94560','#533483','#0f3460','#e94560','#533483','#0f3460','#e94560'][i],
      })),
    },
    {
      buttons: [
        { id: 'colorful-shift', type: 'letter', label: '⇧', value: '', backgroundColor: '#0f3460' },
        ...['Z','X','C','V','B','N','M'].map((l, i) => ({
          id: `colorful-row2-${l}`,
          type: 'letter' as const,
          label: l,
          value: l,
          backgroundColor: ['#e94560','#533483','#0f3460','#e94560','#533483','#0f3460','#e94560'][i],
        })),
        { id: 'colorful-backspace', type: 'backspace' as const, label: '⌫', backgroundColor: '#0f3460' },
      ],
    },
    {
      buttons: [
        { id: 'colorful-emoji', type: 'letter', label: '😊', value: '😊', backgroundColor: '#533483' },
        { id: 'colorful-space', type: 'space', label: 'space', backgroundColor: '#16213e' },
        { id: 'colorful-return', type: 'return', label: 'return', backgroundColor: '#e94560' },
      ],
    },
  ],
  words: [
    { id: 'w-hello', type: 'word', label: 'Hello! 👋', value: 'Hello! 👋', backgroundColor: '#e94560' },
    { id: 'w-love', type: 'word', label: 'Love ❤️', value: 'Love ❤️', backgroundColor: '#533483' },
    { id: 'w-yes', type: 'word', label: 'Yes! ✅', value: 'Yes! ✅', backgroundColor: '#0f3460' },
    { id: 'w-nope', type: 'word', label: 'Nope 🚫', value: 'Nope 🚫', backgroundColor: '#e94560' },
    { id: 'w-lol', type: 'word', label: 'LOL 😂', value: 'LOL 😂', backgroundColor: '#533483' },
    { id: 'w-omg', type: 'word', label: 'OMG 🤯', value: 'OMG 🤯', backgroundColor: '#0f3460' },
  ],
};

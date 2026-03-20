import type { KeyboardTheme } from '../types';

export const minimalistTheme: KeyboardTheme = {
  id: 'minimalist',
  name: 'Minimalist',
  description: 'Clean, distraction-free design with a monochrome palette.',
  backgroundColor: '#f5f5f5',
  keyBackground: '#ffffff',
  keyText: '#1a1a1a',
  accentColor: '#2563eb',
  borderRadius: 6,
  hasPhotos: true,
  hasAudio: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  letterRows: [
    {
      buttons: ['Q','W','E','R','T','Y','U','I','O','P'].map(l => ({
        id: `mini-row0-${l}`,
        type: 'letter' as const,
        label: l,
        value: l,
      })),
    },
    {
      buttons: ['A','S','D','F','G','H','J','K','L'].map(l => ({
        id: `mini-row1-${l}`,
        type: 'letter' as const,
        label: l,
        value: l,
      })),
    },
    {
      buttons: [
        { id: 'mini-shift', type: 'letter' as const, label: '⇧', value: '' },
        ...['Z','X','C','V','B','N','M'].map(l => ({
          id: `mini-row2-${l}`,
          type: 'letter' as const,
          label: l,
          value: l,
        })),
        { id: 'mini-backspace', type: 'backspace' as const, label: '⌫' },
      ],
    },
    {
      buttons: [
        { id: 'mini-nums', type: 'letter' as const, label: '123', value: '' },
        { id: 'mini-space', type: 'space' as const, label: 'space' },
        { id: 'mini-return', type: 'return' as const, label: 'return' },
      ],
    },
  ],
  words: [
    { id: 'w-hello', type: 'word', label: 'Hello', value: 'Hello' },
    { id: 'w-thanks', type: 'word', label: 'Thanks', value: 'Thanks' },
    { id: 'w-sure', type: 'word', label: 'Sure', value: 'Sure' },
    { id: 'w-ok', type: 'word', label: 'OK', value: 'OK' },
    { id: 'w-omw', type: 'word', label: 'On my way', value: 'On my way' },
    { id: 'w-sounds', type: 'word', label: 'Sounds good', value: 'Sounds good' },
  ],
};

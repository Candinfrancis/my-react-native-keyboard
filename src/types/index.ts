export interface KeyboardButton {
  id: string;
  type: 'letter' | 'word' | 'photo' | 'audio';
  label: string;
  value?: string;
  emoji?: string;
  backgroundColor?: string;
  textColor?: string;
}

export interface KeyboardTheme {
  id: string;
  name: string;
  description: string;
  backgroundColor: string;
  keyBackground: string;
  keyText: string;
  accentColor: string;
  borderRadius: number;
  letters: KeyboardButton[];
  words: KeyboardButton[];
  hasPhotos: boolean;
  hasAudio: boolean;
  rows: KeyboardButton[][];
}

export interface AppState {
  themes: KeyboardTheme[];
  activeThemeId: string | null;
}

export type ButtonType = 'letter' | 'word' | 'photo' | 'audio' | 'backspace' | 'space' | 'return';

export interface KeyboardButton {
  id: string;
  type: ButtonType;
  label: string;
  value?: string;
  backgroundColor?: string;
  textColor?: string;
}

export interface KeyboardRow {
  buttons: KeyboardButton[];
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
  letterRows: KeyboardRow[];
  words: KeyboardButton[];
  hasPhotos: boolean;
  hasAudio: boolean;
  createdAt: number;
  updatedAt: number;
}

export type RootStackParamList = {
  Home: undefined;
  KeyboardList: undefined;
  KeyboardEditor: { themeId?: string };
  KeyboardPreview: { themeId: string };
};

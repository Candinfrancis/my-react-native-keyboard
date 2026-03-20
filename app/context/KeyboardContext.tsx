import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { KeyboardTheme } from '../types';
import { colorfulTheme } from '../themes/colorful';
import { minimalistTheme } from '../themes/minimalist';
import SharedStorage from '../modules/SharedStorage';

interface KeyboardContextValue {
  themes: KeyboardTheme[];
  activeThemeId: string | null;
  addTheme: (theme: KeyboardTheme) => void;
  updateTheme: (theme: KeyboardTheme) => void;
  deleteTheme: (id: string) => void;
  setActiveTheme: (id: string) => void;
  getThemeById: (id: string) => KeyboardTheme | undefined;
}

const KeyboardContext = createContext<KeyboardContextValue | null>(null);

const DEFAULT_THEMES: KeyboardTheme[] = [colorfulTheme, minimalistTheme];
const STORAGE_KEY = 'customkeyboard_themes';
const ACTIVE_KEY = 'customkeyboard_active_theme';

export function KeyboardProvider({ children }: { children: React.ReactNode }) {
  const [themes, setThemes] = useState<KeyboardTheme[]>(DEFAULT_THEMES);
  const [activeThemeId, setActiveThemeId] = useState<string | null>('colorful');

  useEffect(() => {
    (async () => {
      try {
        const stored = await SharedStorage.load(STORAGE_KEY);
        if (stored) {
          const parsed: KeyboardTheme[] = JSON.parse(stored);
          if (parsed.length > 0) setThemes(parsed);
        }
        const active = await SharedStorage.load(ACTIVE_KEY);
        if (active) setActiveThemeId(active);
      } catch (_) {}
    })();
  }, []);

  const persist = useCallback(async (updated: KeyboardTheme[], activeId: string | null) => {
    try {
      await SharedStorage.save(STORAGE_KEY, JSON.stringify(updated));
      if (activeId) await SharedStorage.save(ACTIVE_KEY, activeId);
    } catch (_) {}
  }, []);

  const addTheme = useCallback((theme: KeyboardTheme) => {
    setThemes(prev => {
      const next = [...prev, theme];
      persist(next, activeThemeId);
      return next;
    });
  }, [activeThemeId, persist]);

  const updateTheme = useCallback((theme: KeyboardTheme) => {
    setThemes(prev => {
      const next = prev.map(t => t.id === theme.id ? theme : t);
      persist(next, activeThemeId);
      return next;
    });
  }, [activeThemeId, persist]);

  const deleteTheme = useCallback((id: string) => {
    setThemes(prev => {
      const next = prev.filter(t => t.id !== id);
      persist(next, activeThemeId);
      return next;
    });
  }, [activeThemeId, persist]);

  const setActiveTheme = useCallback((id: string) => {
    setActiveThemeId(id);
    persist(themes, id);
  }, [themes, persist]);

  const getThemeById = useCallback((id: string) => themes.find(t => t.id === id), [themes]);

  return (
    <KeyboardContext.Provider value={{ themes, activeThemeId, addTheme, updateTheme, deleteTheme, setActiveTheme, getThemeById }}>
      {children}
    </KeyboardContext.Provider>
  );
}

export function useKeyboard() {
  const ctx = useContext(KeyboardContext);
  if (!ctx) throw new Error('useKeyboard must be used inside KeyboardProvider');
  return ctx;
}

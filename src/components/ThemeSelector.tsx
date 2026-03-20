import type { KeyboardTheme } from '../types';
import './ThemeSelector.css';

interface Props {
  themes: KeyboardTheme[];
  activeTheme: KeyboardTheme;
  onSelect: (theme: KeyboardTheme) => void;
}

export default function ThemeSelector({ themes, activeTheme, onSelect }: Props) {
  return (
    <div className="theme-selector">
      {themes.map(theme => (
        <button
          key={theme.id}
          className={`theme-card ${theme.id === activeTheme.id ? 'active' : ''}`}
          onClick={() => onSelect(theme)}
          style={{
            borderColor: theme.id === activeTheme.id ? theme.accentColor : '#e5e7eb',
          }}
        >
          <div
            className="theme-swatch"
            style={{ backgroundColor: theme.backgroundColor }}
          >
            <div className="swatch-keys">
              {theme.rows[0].slice(0, 5).map((btn, i) => (
                <div
                  key={i}
                  className="swatch-key"
                  style={{
                    backgroundColor: btn.backgroundColor ?? theme.keyBackground,
                    borderRadius: theme.borderRadius / 2,
                    color: theme.keyText,
                  }}
                >
                  {btn.label}
                </div>
              ))}
            </div>
          </div>
          <div className="theme-name">{theme.name}</div>
        </button>
      ))}
    </div>
  );
}

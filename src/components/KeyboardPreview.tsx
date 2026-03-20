import { useState } from 'react';
import type { KeyboardTheme, KeyboardButton } from '../types';
import './KeyboardPreview.css';

interface Props {
  theme: KeyboardTheme;
}

export default function KeyboardPreview({ theme }: Props) {
  const [activeSection, setActiveSection] = useState<'letters' | 'words' | 'media'>('letters');
  const [lastPressed, setLastPressed] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2000);
  };

  const handleLetter = (btn: KeyboardButton) => {
    setLastPressed(btn.label);
    setTimeout(() => setLastPressed(null), 300);
  };

  const handleWord = (btn: KeyboardButton) => {
    setLastPressed(btn.label);
    setTimeout(() => setLastPressed(null), 500);
  };

  const handleMedia = (type: 'photo' | 'audio') => {
    showNotification(
      type === 'photo'
        ? '🖼 Media copied! Paste here.'
        : '🎙 Audio copied! Paste here.'
    );
  };

  return (
    <div
      className="keyboard-preview"
      style={{ backgroundColor: theme.backgroundColor }}
    >
      {notification && (
        <div className="keyboard-notification">{notification}</div>
      )}

      <div className="keyboard-section-tabs" style={{ borderBottomColor: theme.accentColor + '44' }}>
        {(['letters', 'words', 'media'] as const).map(s => (
          <button
            key={s}
            className={`keyboard-tab ${activeSection === s ? 'active' : ''}`}
            style={
              activeSection === s
                ? { color: theme.accentColor, borderBottomColor: theme.accentColor }
                : { color: theme.keyText + '88' }
            }
            onClick={() => setActiveSection(s)}
          >
            {s === 'letters' ? '🔤 Letters' : s === 'words' ? '📝 Words' : '📎 Media'}
          </button>
        ))}
      </div>

      {activeSection === 'letters' && (
        <div className="keyboard-rows">
          {theme.rows.map((row, ri) => (
            <div key={ri} className="keyboard-row">
              {row.map(btn => (
                <button
                  key={btn.id}
                  className={`key-btn ${lastPressed === btn.label ? 'pressed' : ''}`}
                  style={{
                    backgroundColor: btn.backgroundColor ?? theme.keyBackground,
                    color: btn.textColor ?? theme.keyText,
                    borderRadius: theme.borderRadius,
                    border: `1px solid ${theme.accentColor}22`,
                  }}
                  onClick={() => handleLetter(btn)}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          ))}
          <div className="keyboard-row space-row">
            <button
              className="key-btn backspace"
              style={{ backgroundColor: theme.keyBackground, color: theme.keyText, borderRadius: theme.borderRadius }}
            >
              ⌫
            </button>
            <button
              className="key-btn space"
              style={{ backgroundColor: theme.keyBackground, color: theme.keyText, borderRadius: theme.borderRadius }}
            >
              space
            </button>
            <button
              className="key-btn return"
              style={{ backgroundColor: theme.accentColor, color: '#fff', borderRadius: theme.borderRadius }}
            >
              return
            </button>
          </div>
        </div>
      )}

      {activeSection === 'words' && (
        <div className="word-grid">
          {theme.words.map(btn => (
            <button
              key={btn.id}
              className={`word-btn ${lastPressed === btn.label ? 'pressed' : ''}`}
              style={{
                backgroundColor: btn.backgroundColor ?? theme.keyBackground,
                color: btn.textColor ?? theme.keyText,
                borderRadius: theme.borderRadius,
                border: `1px solid ${theme.accentColor}33`,
              }}
              onClick={() => handleWord(btn)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}

      {activeSection === 'media' && (
        <div className="media-grid">
          {theme.hasPhotos && (
            <button
              className="media-btn photo-btn"
              style={{ borderRadius: theme.borderRadius, borderColor: theme.accentColor }}
              onClick={() => handleMedia('photo')}
            >
              <span className="media-icon">🖼</span>
              <span className="media-label">Send Photo</span>
              <span className="media-sub">From camera or library</span>
            </button>
          )}
          {theme.hasAudio && (
            <button
              className="media-btn audio-btn"
              style={{ borderRadius: theme.borderRadius, borderColor: theme.accentColor }}
              onClick={() => handleMedia('audio')}
            >
              <span className="media-icon">🎙</span>
              <span className="media-label">Record Audio</span>
              <span className="media-sub">Tap & hold to record</span>
            </button>
          )}
          <div
            className="media-note"
            style={{ color: theme.keyText + 'aa', borderColor: theme.accentColor + '44' }}
          >
            Media is copied to clipboard — paste into any app (e.g. WhatsApp)
          </div>
        </div>
      )}
    </div>
  );
}

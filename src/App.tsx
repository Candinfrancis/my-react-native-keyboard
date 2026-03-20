import { useState } from 'react';
import './App.css';
import KeyboardPreview from './components/KeyboardPreview';
import ThemeSelector from './components/ThemeSelector';
import ProjectInfo from './components/ProjectInfo';
import { colorfulTheme, minimalistTheme } from './themes/sampleThemes';
import type { KeyboardTheme } from './types';

const themes: KeyboardTheme[] = [colorfulTheme, minimalistTheme];

export default function App() {
  const [activeTheme, setActiveTheme] = useState<KeyboardTheme>(colorfulTheme);
  const [activeTab, setActiveTab] = useState<'preview' | 'setup'>('preview');

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">⌨️</div>
          <div>
            <h1>CustomKeyboard RN</h1>
            <p className="subtitle">Multi-theme Custom Keyboard — React Native CLI</p>
          </div>
        </div>
        <div className="header-badges">
          <span className="badge ios">iOS Swift</span>
          <span className="badge android">Android Kotlin</span>
          <span className="badge rn">React Native CLI</span>
        </div>
      </header>

      <nav className="tabs">
        <button
          className={activeTab === 'preview' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('preview')}
        >
          🎨 Keyboard Preview
        </button>
        <button
          className={activeTab === 'setup' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('setup')}
        >
          📁 Project Structure &amp; Setup
        </button>
      </nav>

      {activeTab === 'preview' && (
        <main className="preview-layout">
          <aside className="sidebar">
            <h2>Keyboard Themes</h2>
            <ThemeSelector
              themes={themes}
              activeTheme={activeTheme}
              onSelect={setActiveTheme}
            />
            <div className="theme-info-box">
              <h3>{activeTheme.name}</h3>
              <p>{activeTheme.description}</p>
              <div className="meta-chips">
                <span className="chip">🔤 {activeTheme.letters.length} letters</span>
                <span className="chip">📝 {activeTheme.words.length} phrases</span>
                {activeTheme.hasPhotos && <span className="chip">🖼 Photos</span>}
                {activeTheme.hasAudio && <span className="chip">🎙 Audio</span>}
              </div>
            </div>
          </aside>

          <section className="preview-area">
            <div className="device-frame">
              <div className="device-notch" />
              <div className="device-screen">
                <div className="chat-area">
                  <div className="message received">Hey! 👋</div>
                  <div className="message received">Try the custom keyboard below</div>
                  <div className="message sent">This keyboard is awesome!</div>
                </div>
                <div className="text-input-bar">
                  <div className="text-field">Type a message...</div>
                  <button className="send-btn">➤</button>
                </div>
                <KeyboardPreview theme={activeTheme} />
              </div>
            </div>
            <p className="preview-note">
              ↑ Interactive preview — tap keys, words, and media buttons
            </p>
          </section>
        </main>
      )}

      {activeTab === 'setup' && <ProjectInfo />}
    </div>
  );
}

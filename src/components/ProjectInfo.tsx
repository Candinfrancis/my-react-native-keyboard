import './ProjectInfo.css';

const fileTree = [
  { path: 'index.js', desc: 'React Native entry point', tag: 'RN' },
  { path: 'App.tsx', desc: 'Root RN component with navigation', tag: 'RN' },
  { path: 'babel.config.js', desc: 'Babel config for React Native', tag: 'Config' },
  { path: 'metro.config.js', desc: 'Metro bundler configuration', tag: 'Config' },
  { path: 'react-native.config.js', desc: 'RN native module config', tag: 'Config' },
  { path: 'app/types/index.ts', desc: 'TypeScript type definitions', tag: 'TS' },
  { path: 'app/themes/colorful.ts', desc: 'Colorful keyboard theme', tag: 'Theme' },
  { path: 'app/themes/minimalist.ts', desc: 'Minimalist keyboard theme', tag: 'Theme' },
  { path: 'app/context/KeyboardContext.tsx', desc: 'Global theme/preferences state', tag: 'RN' },
  { path: 'app/utils/storage.ts', desc: 'iOS App Groups + Android SharedPreferences bridge', tag: 'RN' },
  { path: 'app/utils/permissions.ts', desc: 'Camera, mic, photo library permissions', tag: 'RN' },
  { path: 'app/navigation/AppNavigator.tsx', desc: 'Stack navigator setup', tag: 'RN' },
  { path: 'app/screens/HomeScreen.tsx', desc: 'Main screen with theme list', tag: 'RN' },
  { path: 'app/screens/KeyboardListScreen.tsx', desc: 'Manage all keyboards', tag: 'RN' },
  { path: 'app/screens/KeyboardEditorScreen.tsx', desc: 'Add/edit keyboard themes', tag: 'RN' },
  { path: 'app/screens/KeyboardPreviewScreen.tsx', desc: 'Live keyboard preview', tag: 'RN' },
  { path: 'app/components/KeyboardThemeCard.tsx', desc: 'Theme list card component', tag: 'RN' },
  { path: 'app/components/KeyboardButton.tsx', desc: 'Individual keyboard key', tag: 'RN' },
  { path: 'app/components/MediaButton.tsx', desc: 'Photo/audio action button', tag: 'RN' },
  { path: 'app/modules/SharedStorage.ts', desc: 'Native module JS bridge', tag: 'Bridge' },
  { path: 'ios/CustomKeyboardExtension/KeyboardViewController.swift', desc: 'Main iOS keyboard extension controller', tag: 'iOS' },
  { path: 'ios/CustomKeyboardExtension/KeyboardView.swift', desc: 'SwiftUI keyboard view', tag: 'iOS' },
  { path: 'ios/CustomKeyboardExtension/KeyboardThemeLoader.swift', desc: 'Loads theme from App Groups UserDefaults', tag: 'iOS' },
  { path: 'ios/CustomKeyboardExtension/Info.plist', desc: 'Extension bundle & permissions config', tag: 'iOS' },
  { path: 'ios/CustomKeyboardApp/AppDelegate.swift', desc: 'App delegate with App Groups setup', tag: 'iOS' },
  { path: 'ios/CustomKeyboardApp/SharedStorageModule.swift', desc: 'RN native module for UserDefaults sharing', tag: 'iOS' },
  { path: 'ios/Podfile', desc: 'CocoaPods dependency config', tag: 'iOS' },
  { path: 'android/app/src/main/java/.../CustomKeyboardIME.kt', desc: 'Main Android IME service', tag: 'Android' },
  { path: 'android/app/src/main/java/.../KeyboardView.kt', desc: 'Custom keyboard rendering view', tag: 'Android' },
  { path: 'android/app/src/main/java/.../KeyboardThemeLoader.kt', desc: 'Loads themes from SharedPreferences', tag: 'Android' },
  { path: 'android/app/src/main/AndroidManifest.xml', desc: 'IME service & permissions declaration', tag: 'Android' },
  { path: 'android/app/build.gradle', desc: 'Android build config', tag: 'Android' },
];

const tagColors: Record<string, { bg: string; text: string }> = {
  'RN': { bg: '#dbeafe', text: '#1e40af' },
  'iOS': { bg: '#ede9fe', text: '#5b21b6' },
  'Android': { bg: '#dcfce7', text: '#166534' },
  'Config': { bg: '#fef3c7', text: '#92400e' },
  'Theme': { bg: '#fce7f3', text: '#9d174d' },
  'TS': { bg: '#e0f2fe', text: '#075985' },
  'Bridge': { bg: '#ffedd5', text: '#9a3412' },
};

const steps = [
  { n: 1, title: 'Clone / open in Xcode & Android Studio', body: 'Open ios/CustomKeyboardApp.xcworkspace and android/ in respective IDEs.' },
  { n: 2, title: 'Configure App Groups (iOS)', body: 'Enable App Groups capability for both the main target and CustomKeyboardExtension. Use the same group: group.com.customkeyboardapp.' },
  { n: 3, title: 'Enable keyboard extension (iOS)', body: 'Go to Settings → General → Keyboard → Keyboards → Add New Keyboard → select CustomKeyboard.' },
  { n: 4, title: 'Enable IME (Android)', body: 'Go to Settings → System → Language → Manage keyboards → enable CustomKeyboard.' },
  { n: 5, title: 'Install pods (iOS)', body: 'Run: cd ios && pod install' },
  { n: 6, title: 'Run the app', body: 'yarn ios  or  yarn android' },
];

export default function ProjectInfo() {
  return (
    <div className="project-info">
      <section className="info-section">
        <h2>📁 Project File Structure</h2>
        <div className="file-tree">
          {fileTree.map((f, i) => {
            const tag = tagColors[f.tag] ?? { bg: '#f3f4f6', text: '#374151' };
            return (
              <div key={i} className="file-row">
                <span className="file-path">{f.path}</span>
                <span className="file-desc">{f.desc}</span>
                <span className="file-tag" style={{ background: tag.bg, color: tag.text }}>
                  {f.tag}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="info-section">
        <h2>🚀 Setup & Installation</h2>
        <div className="steps">
          {steps.map(s => (
            <div key={s.n} className="step">
              <div className="step-num">{s.n}</div>
              <div className="step-body">
                <div className="step-title">{s.title}</div>
                <div className="step-detail">{s.body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h2>🔑 Key Architecture</h2>
        <div className="arch-grid">
          <div className="arch-card">
            <h3>📱 React Native Companion App</h3>
            <ul>
              <li>Manage &amp; configure multiple keyboard themes</li>
              <li>Add/edit buttons (letters, words, photos, audio)</li>
              <li>Persist config via native bridge → App Groups / SharedPreferences</li>
              <li>React Navigation stack with full CRUD UI</li>
            </ul>
          </div>
          <div className="arch-card">
            <h3>🍎 iOS Keyboard Extension (Swift)</h3>
            <ul>
              <li>UIInputViewController subclass</li>
              <li>Reads theme from App Groups UserDefaults</li>
              <li>Inserts text via textDocumentProxy</li>
              <li>Copies media to UIPasteboard</li>
            </ul>
          </div>
          <div className="arch-card">
            <h3>🤖 Android IME (Kotlin)</h3>
            <ul>
              <li>InputMethodService subclass</li>
              <li>Reads theme from SharedPreferences</li>
              <li>Sends text via currentInputConnection</li>
              <li>Copies media to ClipboardManager</li>
            </ul>
          </div>
          <div className="arch-card">
            <h3>🔗 Native Bridge</h3>
            <ul>
              <li>iOS: RCTBridgeModule in Swift</li>
              <li>Android: ReactContextBaseJavaModule in Kotlin</li>
              <li>JS API: SharedStorage.save() / SharedStorage.load()</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

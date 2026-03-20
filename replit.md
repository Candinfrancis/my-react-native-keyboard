# CustomKeyboard RN

A full React Native CLI app implementing multiple custom keyboard themes for iOS and Android.

## Architecture

- **Web Companion (Vite/React)** — runs in Replit preview on port 5000. Shows interactive keyboard theme previews and project structure documentation.
- **React Native App** — companion app for managing keyboards. Entry: `index.js` → `App.tsx`.
- **iOS Keyboard Extension (Swift)** — full UIInputViewController subclass in `ios/CustomKeyboardExtension/`.
- **Android IME (Kotlin)** — InputMethodService in `android/app/src/main/java/com/customkeyboardapp/keyboard/`.

## Key Files

| File | Purpose |
|------|---------|
| `App.tsx` | React Native root component |
| `app/context/KeyboardContext.tsx` | Global state + SharedPreferences/AppGroups bridge |
| `app/modules/SharedStorage.ts` | JS bridge to native storage modules |
| `app/themes/colorful.ts` | Colorful keyboard theme |
| `app/themes/minimalist.ts` | Minimalist keyboard theme |
| `app/screens/HomeScreen.tsx` | Main screen with theme list |
| `app/screens/KeyboardEditorScreen.tsx` | Add/edit keyboard themes |
| `app/screens/KeyboardPreviewScreen.tsx` | Live keyboard preview |
| `ios/CustomKeyboardExtension/KeyboardViewController.swift` | iOS keyboard extension main controller |
| `ios/CustomKeyboardExtension/KeyboardThemeLoader.swift` | Loads theme from App Groups UserDefaults |
| `ios/CustomKeyboardExtension/KeyboardView.swift` | UIKit keyboard layout |
| `ios/CustomKeyboardApp/SharedStorageModule.swift` | RCTBridgeModule for App Groups sharing |
| `android/app/.../CustomKeyboardIME.kt` | Android InputMethodService |
| `android/app/.../KeyboardThemeLoader.kt` | SharedPreferences theme loader |
| `android/app/.../KeyboardView.kt` | Android keyboard view |
| `android/app/.../SharedStorageModule.kt` | ReactContextBaseJavaModule bridge |

## Storage Strategy

- **iOS**: App Groups (`group.com.customkeyboardapp`) + UserDefaults — shared between main app and keyboard extension.
- **Android**: SharedPreferences (`CustomKeyboardPrefs`, MODE_PRIVATE) — readable by both the app and IME service.
- **Fallback**: AsyncStorage (JS) used when native bridge unavailable.

## Native Bridge API

```ts
SharedStorage.save(key: string, value: string): Promise<void>
SharedStorage.load(key: string): Promise<string | null>
```

## Permissions

- Camera: `NSCameraUsageDescription` (iOS) / `CAMERA` (Android)
- Microphone: `NSMicrophoneUsageDescription` (iOS) / `RECORD_AUDIO` (Android)
- Photo Library: `NSPhotoLibraryUsageDescription` (iOS) / `READ_MEDIA_IMAGES` (Android 13+)

## Setup for Local Build

### iOS
1. Install pods: `cd ios && pod install`
2. Open `ios/CustomKeyboardApp.xcworkspace` in Xcode
3. Enable App Groups capability for both targets with group `group.com.customkeyboardapp`
4. Run: `yarn ios`
5. Enable keyboard: Settings → General → Keyboard → Keyboards → Add New Keyboard

### Android
1. Open `android/` in Android Studio
2. Run: `yarn android`
3. Enable IME: Settings → System → Language → Manage keyboards → enable CustomKeyboard

## Web Preview (Replit)

The Vite app in `src/` provides an interactive keyboard preview:
- Shows Colorful and Minimalist themes
- Tap keys, word shortcuts, and media buttons interactively
- Project structure documentation tab

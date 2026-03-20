import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './app/navigation/AppNavigator';
import { KeyboardProvider } from './app/context/KeyboardContext';

export default function App() {
  return (
    <KeyboardProvider>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </KeyboardProvider>
  );
}

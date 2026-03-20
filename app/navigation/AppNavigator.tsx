import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import KeyboardListScreen from '../screens/KeyboardListScreen';
import KeyboardEditorScreen from '../screens/KeyboardEditorScreen';
import KeyboardPreviewScreen from '../screens/KeyboardPreviewScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#111',
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '⌨️ Custom Keyboards' }}
        />
        <Stack.Screen
          name="KeyboardList"
          component={KeyboardListScreen}
          options={{ title: 'My Keyboards' }}
        />
        <Stack.Screen
          name="KeyboardEditor"
          component={KeyboardEditorScreen}
          options={({ route }) => ({
            title: route.params?.themeId ? 'Edit Keyboard' : 'New Keyboard',
          })}
        />
        <Stack.Screen
          name="KeyboardPreview"
          component={KeyboardPreviewScreen}
          options={{ title: 'Preview' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

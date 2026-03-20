import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules, Platform } from 'react-native';

const { SharedStorageModule } = NativeModules;

const APP_GROUP = 'group.com.customkeyboardapp';

export async function saveThemes(data: string): Promise<void> {
  const key = 'customkeyboard_themes';

  if (Platform.OS === 'ios' && SharedStorageModule) {
    await SharedStorageModule.saveToAppGroup(APP_GROUP, key, data);
  } else if (Platform.OS === 'android' && SharedStorageModule) {
    await SharedStorageModule.saveToSharedPreferences(key, data);
  }
  await AsyncStorage.setItem(key, data);
}

export async function loadThemes(): Promise<string | null> {
  const key = 'customkeyboard_themes';
  try {
    if (Platform.OS === 'ios' && SharedStorageModule) {
      return await SharedStorageModule.loadFromAppGroup(APP_GROUP, key);
    }
    if (Platform.OS === 'android' && SharedStorageModule) {
      return await SharedStorageModule.loadFromSharedPreferences(key);
    }
  } catch (_) {}
  return AsyncStorage.getItem(key);
}

export async function saveActiveThemeId(id: string): Promise<void> {
  const key = 'customkeyboard_active_theme';
  if (Platform.OS === 'ios' && SharedStorageModule) {
    await SharedStorageModule.saveToAppGroup(APP_GROUP, key, id).catch(() => {});
  } else if (Platform.OS === 'android' && SharedStorageModule) {
    await SharedStorageModule.saveToSharedPreferences(key, id).catch(() => {});
  }
  await AsyncStorage.setItem(key, id);
}

export async function loadActiveThemeId(): Promise<string | null> {
  const key = 'customkeyboard_active_theme';
  try {
    if (Platform.OS === 'ios' && SharedStorageModule) {
      return await SharedStorageModule.loadFromAppGroup(APP_GROUP, key);
    }
    if (Platform.OS === 'android' && SharedStorageModule) {
      return await SharedStorageModule.loadFromSharedPreferences(key);
    }
  } catch (_) {}
  return AsyncStorage.getItem(key);
}

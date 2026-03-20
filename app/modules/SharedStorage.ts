import { NativeModules, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { SharedStorageModule } = NativeModules;

const SharedStorage = {
  async save(key: string, value: string): Promise<void> {
    try {
      if (SharedStorageModule) {
        await SharedStorageModule.save(key, value);
      }
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      await AsyncStorage.setItem(key, value);
    }
  },

  async load(key: string): Promise<string | null> {
    try {
      if (SharedStorageModule) {
        const val = await SharedStorageModule.load(key);
        if (val !== null && val !== undefined) return val;
      }
    } catch (_) {}
    return AsyncStorage.getItem(key);
  },

  platform: Platform.OS,
};

export default SharedStorage;

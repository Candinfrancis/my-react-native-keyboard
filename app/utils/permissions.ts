import { Platform, Alert } from 'react-native';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

export async function requestCameraPermission(): Promise<boolean> {
  const perm = Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
  const result = await request(perm);
  return result === RESULTS.GRANTED;
}

export async function requestPhotoLibraryPermission(): Promise<boolean> {
  const perm =
    Platform.OS === 'ios'
      ? PERMISSIONS.IOS.PHOTO_LIBRARY
      : Platform.Version >= 33
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
  const result = await request(perm);
  return result === RESULTS.GRANTED;
}

export async function requestMicrophonePermission(): Promise<boolean> {
  const perm =
    Platform.OS === 'ios'
      ? PERMISSIONS.IOS.MICROPHONE
      : PERMISSIONS.ANDROID.RECORD_AUDIO;
  const result = await request(perm);
  if (result === RESULTS.BLOCKED) {
    Alert.alert(
      'Microphone Access Required',
      'Please enable microphone access in Settings to record audio.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: openSettings },
      ]
    );
    return false;
  }
  return result === RESULTS.GRANTED;
}

export async function checkCameraPermission(): Promise<boolean> {
  const perm = Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
  const result = await check(perm);
  return result === RESULTS.GRANTED;
}

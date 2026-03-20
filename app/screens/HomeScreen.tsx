import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { useKeyboard } from '../context/KeyboardContext';
import KeyboardThemeCard from '../components/KeyboardThemeCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { themes, activeThemeId, setActiveTheme } = useKeyboard();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <FlatList
        data={themes}
        keyExtractor={t => t.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>Your Keyboards</Text>
            <Text style={styles.sub}>
              Tap a keyboard to activate it, or manage and create custom ones below.
            </Text>
            {Platform.OS === 'ios' && (
              <View style={styles.setupBanner}>
                <Text style={styles.bannerText}>
                  📲 To enable: Settings → General → Keyboard → Keyboards → Add New Keyboard
                </Text>
              </View>
            )}
            {Platform.OS === 'android' && (
              <View style={styles.setupBanner}>
                <Text style={styles.bannerText}>
                  📲 To enable: Settings → System → Language → Manage keyboards
                </Text>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <KeyboardThemeCard
            theme={item}
            isActive={item.id === activeThemeId}
            onActivate={() => setActiveTheme(item.id)}
            onEdit={() => navigation.navigate('KeyboardEditor', { themeId: item.id })}
            onPreview={() => navigation.navigate('KeyboardPreview', { themeId: item.id })}
          />
        )}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate('KeyboardEditor', {})}
          >
            <Text style={styles.addBtnText}>+ Add New Keyboard</Text>
          </TouchableOpacity>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  list: { padding: 16, gap: 12 },
  header: { marginBottom: 8 },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  sub: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  setupBanner: {
    backgroundColor: '#eff6ff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    marginBottom: 8,
  },
  bannerText: {
    fontSize: 13,
    color: '#1e40af',
    lineHeight: 18,
  },
  addBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

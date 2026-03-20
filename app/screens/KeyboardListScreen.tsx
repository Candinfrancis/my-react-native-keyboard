import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { useKeyboard } from '../context/KeyboardContext';

type Props = NativeStackScreenProps<RootStackParamList, 'KeyboardList'>;

export default function KeyboardListScreen({ navigation }: Props) {
  const { themes, activeThemeId, setActiveTheme, deleteTheme } = useKeyboard();

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      `Delete "${name}"?`,
      'This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTheme(id),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <FlatList
        data={themes}
        keyExtractor={t => t.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={[styles.swatch, { backgroundColor: item.backgroundColor }]}>
              <Text style={{ color: item.keyText, fontSize: 18 }}>⌨️</Text>
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowName}>{item.name}</Text>
              <Text style={styles.rowDesc} numberOfLines={1}>{item.description}</Text>
            </View>
            <View style={styles.rowActions}>
              {item.id !== activeThemeId ? (
                <TouchableOpacity
                  style={[styles.actionBtn, styles.activateBtn]}
                  onPress={() => setActiveTheme(item.id)}
                >
                  <Text style={styles.activateBtnText}>Set Active</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>✓ Active</Text>
                </View>
              )}
              <TouchableOpacity
                style={[styles.actionBtn, styles.editBtn]}
                onPress={() => navigation.navigate('KeyboardEditor', { themeId: item.id })}
              >
                <Text style={styles.editBtnText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.deleteBtn]}
                onPress={() => handleDelete(item.id, item.name)}
              >
                <Text style={styles.deleteBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  list: { padding: 16, gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  swatch: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: { flex: 1 },
  rowName: { fontSize: 15, fontWeight: '600', color: '#111' },
  rowDesc: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  rowActions: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  actionBtn: {
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  activateBtn: { backgroundColor: '#eff6ff' },
  activateBtnText: { fontSize: 12, color: '#2563eb', fontWeight: '600' },
  activeIndicator: {
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  activeText: { fontSize: 12, color: '#166534', fontWeight: '600' },
  editBtn: { backgroundColor: '#f3f4f6' },
  editBtnText: { fontSize: 12, color: '#374151', fontWeight: '500' },
  deleteBtn: { backgroundColor: '#fef2f2' },
  deleteBtnText: { fontSize: 12, color: '#dc2626', fontWeight: '600' },
  addBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

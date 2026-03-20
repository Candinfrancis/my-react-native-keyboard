import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { KeyboardTheme } from '../types';

interface Props {
  theme: KeyboardTheme;
  isActive: boolean;
  onActivate: () => void;
  onEdit: () => void;
  onPreview: () => void;
}

export default function KeyboardThemeCard({ theme, isActive, onActivate, onEdit, onPreview }: Props) {
  return (
    <View style={[styles.card, isActive && styles.cardActive]}>
      <View style={[styles.preview, { backgroundColor: theme.backgroundColor }]}>
        {theme.letterRows[0]?.buttons.slice(0, 6).map((btn, i) => (
          <View
            key={i}
            style={[
              styles.miniKey,
              {
                backgroundColor: btn.backgroundColor ?? theme.keyBackground,
                borderRadius: theme.borderRadius / 2,
              },
            ]}
          >
            <Text style={[styles.miniKeyText, { color: theme.keyText }]}>{btn.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{theme.name}</Text>
          {isActive && (
            <View style={styles.activePill}>
              <Text style={styles.activePillText}>Active</Text>
            </View>
          )}
        </View>
        <Text style={styles.desc} numberOfLines={2}>{theme.description}</Text>
        <View style={styles.chips}>
          <Text style={styles.chip}>{theme.letterRows[0].buttons.length} letters</Text>
          <Text style={styles.chip}>{theme.words.length} words</Text>
          {theme.hasPhotos && <Text style={styles.chip}>🖼 Photos</Text>}
          {theme.hasAudio && <Text style={styles.chip}>🎙 Audio</Text>}
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.previewBtn} onPress={onPreview}>
          <Text style={styles.previewBtnText}>Preview</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
        {!isActive && (
          <TouchableOpacity style={styles.activateBtn} onPress={onActivate}>
            <Text style={styles.activateBtnText}>Set Active</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardActive: {
    borderColor: '#2563eb',
    borderWidth: 2,
  },
  preview: {
    flexDirection: 'row',
    padding: 12,
    gap: 4,
    flexWrap: 'wrap',
    minHeight: 56,
  },
  miniKey: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniKeyText: { fontSize: 12, fontWeight: '700' },
  info: { padding: 14 },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  name: { fontSize: 17, fontWeight: '700', color: '#111' },
  activePill: {
    backgroundColor: '#eff6ff',
    borderRadius: 10,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  activePillText: { fontSize: 11, color: '#2563eb', fontWeight: '600' },
  desc: { fontSize: 13, color: '#6b7280', lineHeight: 18, marginBottom: 8 },
  chips: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  chip: {
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 8,
    fontSize: 11,
    color: '#374151',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  previewBtn: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  previewBtnText: { fontSize: 13, color: '#374151', fontWeight: '600' },
  editBtn: {
    flex: 1,
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  editBtnText: { fontSize: 13, color: '#2563eb', fontWeight: '600' },
  activateBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  activateBtnText: { fontSize: 13, color: '#fff', fontWeight: '600' },
});

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, KeyboardTheme, KeyboardButton } from '../types';
import { useKeyboard } from '../context/KeyboardContext';
import { colorfulTheme } from '../themes/colorful';

type Props = NativeStackScreenProps<RootStackParamList, 'KeyboardEditor'>;

function uid() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export default function KeyboardEditorScreen({ route, navigation }: Props) {
  const { themeId } = route.params ?? {};
  const { getThemeById, addTheme, updateTheme } = useKeyboard();

  const existing = themeId ? getThemeById(themeId) : undefined;

  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [bgColor, setBgColor] = useState(existing?.backgroundColor ?? '#1a1a2e');
  const [keyBg, setKeyBg] = useState(existing?.keyBackground ?? '#16213e');
  const [keyText, setKeyText] = useState(existing?.keyText ?? '#ffffff');
  const [accentColor, setAccentColor] = useState(existing?.accentColor ?? '#2563eb');
  const [borderRadius, setBorderRadius] = useState(String(existing?.borderRadius ?? '8'));
  const [hasPhotos, setHasPhotos] = useState(existing?.hasPhotos ?? true);
  const [hasAudio, setHasAudio] = useState(existing?.hasAudio ?? true);
  const [words, setWords] = useState<KeyboardButton[]>(
    existing?.words ?? colorfulTheme.words
  );
  const [newWord, setNewWord] = useState('');

  const addWord = useCallback(() => {
    if (!newWord.trim()) return;
    setWords(prev => [
      ...prev,
      { id: uid(), type: 'word', label: newWord.trim(), value: newWord.trim() },
    ]);
    setNewWord('');
  }, [newWord]);

  const removeWord = useCallback((id: string) => {
    setWords(prev => prev.filter(w => w.id !== id));
  }, []);

  const save = useCallback(() => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a keyboard name.');
      return;
    }
    const theme: KeyboardTheme = {
      id: existing?.id ?? uid(),
      name: name.trim(),
      description: description.trim(),
      backgroundColor: bgColor,
      keyBackground: keyBg,
      keyText,
      accentColor,
      borderRadius: parseInt(borderRadius, 10) || 8,
      hasPhotos,
      hasAudio,
      letterRows: existing?.letterRows ?? colorfulTheme.letterRows,
      words,
      createdAt: existing?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
    };
    if (existing) {
      updateTheme(theme);
    } else {
      addTheme(theme);
    }
    navigation.goBack();
  }, [name, description, bgColor, keyBg, keyText, accentColor, borderRadius, hasPhotos, hasAudio, words, existing, addTheme, updateTheme, navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.form}>
        <Section title="Basic Info">
          <Label>Keyboard Name</Label>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Colorful, Minimal, Party..."
            placeholderTextColor="#9ca3af"
          />
          <Label>Description</Label>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder="Short description of this keyboard style..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={2}
          />
        </Section>

        <Section title="Colors">
          <ColorField label="Background Color" value={bgColor} onChange={setBgColor} />
          <ColorField label="Key Background" value={keyBg} onChange={setKeyBg} />
          <ColorField label="Key Text Color" value={keyText} onChange={setKeyText} />
          <ColorField label="Accent Color" value={accentColor} onChange={setAccentColor} />
          <Label>Border Radius (px)</Label>
          <TextInput
            style={styles.input}
            value={borderRadius}
            onChangeText={setBorderRadius}
            keyboardType="number-pad"
            placeholder="8"
            placeholderTextColor="#9ca3af"
          />
        </Section>

        <Section title="Word Shortcuts">
          <View style={styles.wordRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              value={newWord}
              onChangeText={setNewWord}
              placeholder="Add a word or phrase..."
              placeholderTextColor="#9ca3af"
              onSubmitEditing={addWord}
              returnKeyType="done"
            />
            <TouchableOpacity style={styles.addWordBtn} onPress={addWord}>
              <Text style={styles.addWordBtnText}>Add</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.wordChips}>
            {words.map(w => (
              <TouchableOpacity
                key={w.id}
                style={styles.wordChip}
                onPress={() => removeWord(w.id)}
              >
                <Text style={styles.wordChipText}>{w.label}</Text>
                <Text style={styles.wordChipX}> ✕</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        <Section title="Media Buttons">
          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>📷 Photo Button</Text>
              <Text style={styles.toggleSub}>Sends photos from camera or library</Text>
            </View>
            <Switch
              value={hasPhotos}
              onValueChange={setHasPhotos}
              trackColor={{ true: '#2563eb' }}
            />
          </View>
          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>🎙 Audio Button</Text>
              <Text style={styles.toggleSub}>Records and sends audio clips</Text>
            </View>
            <Switch
              value={hasAudio}
              onValueChange={setHasAudio}
              trackColor={{ true: '#2563eb' }}
            />
          </View>
        </Section>

        <TouchableOpacity style={styles.saveBtn} onPress={save}>
          <Text style={styles.saveBtnText}>{existing ? 'Save Changes' : 'Create Keyboard'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={sStyles.section}>
      <Text style={sStyles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <Text style={sStyles.label}>{children}</Text>;
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Label>{label}</Label>
      <View style={sStyles.colorRow}>
        <View style={[sStyles.colorSwatch, { backgroundColor: value }]} />
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          value={value}
          onChangeText={onChange}
          placeholder="#rrggbb"
          placeholderTextColor="#9ca3af"
          autoCapitalize="none"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  form: { padding: 16, gap: 0 },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#111',
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  multiline: { minHeight: 72, textAlignVertical: 'top' },
  wordRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  addWordBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addWordBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  wordChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  wordChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  wordChipText: { fontSize: 13, color: '#1e40af', fontWeight: '500' },
  wordChipX: { fontSize: 12, color: '#93c5fd' },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  toggleLabel: { fontSize: 15, fontWeight: '500', color: '#111' },
  toggleSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  saveBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

const sStyles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 14,
  },
  label: { fontSize: 13, color: '#6b7280', marginBottom: 5, fontWeight: '500' },
  colorRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
});

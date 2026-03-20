import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Clipboard,
  ToastAndroid,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, KeyboardButton } from '../types';
import { useKeyboard } from '../context/KeyboardContext';

type Props = NativeStackScreenProps<RootStackParamList, 'KeyboardPreview'>;

type Section = 'letters' | 'words' | 'media';

function showToast(msg: string) {
  if (Platform.OS === 'android') {
    ToastAndroid.show(msg, ToastAndroid.SHORT);
  } else {
    Alert.alert('', msg, [{ text: 'OK' }], { cancelable: true });
  }
}

export default function KeyboardPreviewScreen({ route }: Props) {
  const { themeId } = route.params;
  const { getThemeById } = useKeyboard();
  const theme = getThemeById(themeId);
  const [activeSection, setActiveSection] = useState<Section>('letters');
  const [typed, setTyped] = useState('');

  if (!theme) {
    return (
      <View style={styles.center}>
        <Text>Keyboard not found.</Text>
      </View>
    );
  }

  const insertText = (val: string) => {
    setTyped(prev => prev + val);
  };

  const backspace = () => {
    setTyped(prev => prev.slice(0, -1));
  };

  const copyMedia = (type: 'photo' | 'audio') => {
    const msg = type === 'photo'
      ? '🖼 Media copied! Paste here.'
      : '🎙 Audio copied! Paste here.';
    Clipboard.setString(`[${type.toUpperCase()}]`);
    showToast(msg);
  };

  const sections: { key: Section; label: string }[] = [
    { key: 'letters', label: '🔤 Letters' },
    { key: 'words', label: '📝 Words' },
    { key: 'media', label: '📎 Media' },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.backgroundColor }]} edges={['bottom']}>
      <View style={styles.typedArea}>
        <Text style={[styles.typedText, { color: theme.keyText }]}>
          {typed || 'Tap keys to type...'}
        </Text>
        <TouchableOpacity onPress={() => setTyped('')} style={styles.clearBtn}>
          <Text style={{ color: theme.accentColor, fontWeight: '600', fontSize: 13 }}>Clear</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionTabs}>
        {sections.map(s => (
          <TouchableOpacity
            key={s.key}
            style={[
              styles.tab,
              activeSection === s.key && { borderBottomColor: theme.accentColor, borderBottomWidth: 2 },
            ]}
            onPress={() => setActiveSection(s.key)}
          >
            <Text style={[
              styles.tabText,
              { color: activeSection === s.key ? theme.accentColor : theme.keyText + '88' },
            ]}>
              {s.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeSection === 'letters' && (
        <View style={styles.letterSection}>
          {theme.letterRows.map((row, ri) => (
            <View key={ri} style={styles.keyRow}>
              {row.buttons.map(btn => {
                if (btn.type === 'backspace') {
                  return (
                    <TouchableOpacity
                      key={btn.id}
                      style={[styles.key, styles.specialKey, { backgroundColor: btn.backgroundColor ?? theme.keyBackground, borderRadius: theme.borderRadius }]}
                      onPress={backspace}
                    >
                      <Text style={[styles.keyLabel, { color: btn.textColor ?? theme.keyText }]}>⌫</Text>
                    </TouchableOpacity>
                  );
                }
                if (btn.type === 'space') {
                  return (
                    <TouchableOpacity
                      key={btn.id}
                      style={[styles.key, styles.spaceKey, { backgroundColor: btn.backgroundColor ?? theme.keyBackground, borderRadius: theme.borderRadius }]}
                      onPress={() => insertText(' ')}
                    >
                      <Text style={[styles.keyLabel, { color: btn.textColor ?? theme.keyText, fontSize: 12 }]}>space</Text>
                    </TouchableOpacity>
                  );
                }
                if (btn.type === 'return') {
                  return (
                    <TouchableOpacity
                      key={btn.id}
                      style={[styles.key, styles.specialKey, { backgroundColor: theme.accentColor, borderRadius: theme.borderRadius }]}
                      onPress={() => insertText('\n')}
                    >
                      <Text style={[styles.keyLabel, { color: '#fff', fontSize: 11 }]}>return</Text>
                    </TouchableOpacity>
                  );
                }
                return (
                  <TouchableOpacity
                    key={btn.id}
                    style={[styles.key, { backgroundColor: btn.backgroundColor ?? theme.keyBackground, borderRadius: theme.borderRadius }]}
                    onPress={() => insertText(btn.value ?? btn.label)}
                  >
                    <Text style={[styles.keyLabel, { color: btn.textColor ?? theme.keyText }]}>{btn.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      )}

      {activeSection === 'words' && (
        <ScrollView contentContainerStyle={styles.wordGrid}>
          {theme.words.map(btn => (
            <TouchableOpacity
              key={btn.id}
              style={[styles.wordBtn, { backgroundColor: btn.backgroundColor ?? theme.keyBackground, borderRadius: theme.borderRadius }]}
              onPress={() => insertText(btn.value ?? btn.label)}
            >
              <Text style={[styles.wordLabel, { color: btn.textColor ?? theme.keyText }]}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {activeSection === 'media' && (
        <View style={styles.mediaSection}>
          {theme.hasPhotos && (
            <TouchableOpacity
              style={[styles.mediaBtn, { borderColor: theme.accentColor, borderRadius: theme.borderRadius }]}
              onPress={() => copyMedia('photo')}
            >
              <Text style={styles.mediaIcon}>🖼</Text>
              <View>
                <Text style={[styles.mediaLabel, { color: theme.keyText }]}>Send Photo</Text>
                <Text style={[styles.mediaSub, { color: theme.keyText + '88' }]}>From camera or library</Text>
              </View>
            </TouchableOpacity>
          )}
          {theme.hasAudio && (
            <TouchableOpacity
              style={[styles.mediaBtn, { borderColor: theme.accentColor, borderRadius: theme.borderRadius }]}
              onPress={() => copyMedia('audio')}
            >
              <Text style={styles.mediaIcon}>🎙</Text>
              <View>
                <Text style={[styles.mediaLabel, { color: theme.keyText }]}>Record Audio</Text>
                <Text style={[styles.mediaSub, { color: theme.keyText + '88' }]}>Tap & hold to record</Text>
              </View>
            </TouchableOpacity>
          )}
          <View style={[styles.mediaNote, { borderColor: theme.accentColor + '44' }]}>
            <Text style={[styles.mediaNoteText, { color: theme.keyText + 'aa' }]}>
              Media is copied to clipboard — paste into any app (e.g. WhatsApp)
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  typedArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    minHeight: 56,
  },
  typedText: { flex: 1, fontSize: 15, lineHeight: 22 },
  clearBtn: { padding: 6 },
  sectionTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  tab: { flex: 1, padding: 10, alignItems: 'center' },
  tabText: { fontSize: 12, fontWeight: '600' },
  letterSection: { padding: 6, gap: 5 },
  keyRow: { flexDirection: 'row', justifyContent: 'center', gap: 4 },
  key: {
    flex: 1,
    maxWidth: 40,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  specialKey: { maxWidth: 60, flex: 0, width: 60 },
  spaceKey: { flex: 1, maxWidth: 999 },
  keyLabel: { fontSize: 14, fontWeight: '600' },
  wordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  wordBtn: {
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  wordLabel: { fontSize: 14, fontWeight: '500' },
  mediaSection: { padding: 16, gap: 12 },
  mediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderWidth: 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  mediaIcon: { fontSize: 28 },
  mediaLabel: { fontSize: 15, fontWeight: '600' },
  mediaSub: { fontSize: 12, marginTop: 2 },
  mediaNote: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 12,
  },
  mediaNoteText: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
});

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface Props {
  type: 'photo' | 'audio';
  accentColor: string;
  textColor: string;
  onPress: () => void;
}

export default function MediaButton({ type, accentColor, textColor, onPress }: Props) {
  const isPhoto = type === 'photo';
  return (
    <TouchableOpacity
      style={[styles.btn, { borderColor: accentColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{isPhoto ? '🖼' : '🎙'}</Text>
      <View>
        <Text style={[styles.label, { color: textColor }]}>
          {isPhoto ? 'Send Photo' : 'Record Audio'}
        </Text>
        <Text style={[styles.sub, { color: textColor + '88' }]}>
          {isPhoto ? 'Camera or library' : 'Tap & hold to record'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderWidth: 2,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  icon: { fontSize: 28 },
  label: { fontSize: 15, fontWeight: '600' },
  sub: { fontSize: 12, marginTop: 2 },
});

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import type { KeyboardButton as KBtn, KeyboardTheme } from '../types';

interface Props {
  button: KBtn;
  theme: KeyboardTheme;
  onPress: (btn: KBtn) => void;
  size?: 'sm' | 'md';
}

export default function KeyboardButton({ button, theme, onPress, size = 'md' }: Props) {
  const isAccent = button.type === 'return';
  return (
    <TouchableOpacity
      style={[
        styles.key,
        size === 'sm' && styles.keySm,
        {
          backgroundColor: isAccent ? theme.accentColor : (button.backgroundColor ?? theme.keyBackground),
          borderRadius: theme.borderRadius,
        },
      ]}
      onPress={() => onPress(button)}
      activeOpacity={0.65}
    >
      <Text
        style={[
          styles.label,
          size === 'sm' && styles.labelSm,
          { color: isAccent ? '#fff' : (button.textColor ?? theme.keyText) },
        ]}
      >
        {button.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  key: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  keySm: { height: 34 },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  labelSm: { fontSize: 12 },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export default function StatusBadge({ completed }) {
  return (
    <View style={[styles.badge, completed ? styles.completed : styles.pending]}>
      <Text style={[styles.text, completed ? styles.completedText : styles.pendingText]}>
        {completed ? 'Completed' : 'Not completed'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  completed: { backgroundColor: colors.successBg },
  pending: { backgroundColor: colors.border },
  text: { fontSize: 12, fontWeight: '600' },
  completedText: { color: colors.success },
  pendingText: { color: colors.textMuted },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/theme';

interface StatusBadgeProps {
  completed: boolean;
}

/** Small pill that shows whether a task is completed or active. */
export function StatusBadge({ completed }: StatusBadgeProps) {
  const tint = completed ? colors.success : colors.primary;
  const background = completed ? colors.successLight : colors.primaryLight;

  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <View style={[styles.dot, { backgroundColor: tint }]} />
      <Text style={[styles.text, { color: tint }]}>
        {completed ? 'Completed' : 'Active'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  text: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
});

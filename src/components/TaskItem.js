import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme/colors';
import { formatDate } from '../utils/date';

export default function TaskItem({ task, onPress, onToggle, onDelete }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {/* Tapping the circle toggles completion without opening the details screen. */}
      <Pressable onPress={onToggle} hitSlop={8} style={styles.checkbox}>
        <Ionicons
          name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={26}
          color={task.completed ? colors.success : colors.textMuted}
        />
      </Pressable>

      <View style={styles.content}>
        <Text numberOfLines={1} style={[styles.title, task.completed && styles.completedTitle]}>
          {task.title}
        </Text>
        <Text style={styles.date}>{formatDate(task.createdAt)}</Text>
      </View>

      <Pressable onPress={onDelete} hitSlop={8} style={styles.delete}>
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.9 },
  checkbox: { marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  completedTitle: { textDecorationLine: 'line-through', color: colors.textMuted },
  date: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  delete: { marginLeft: 12 },
});

import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useTasks } from '../context/TaskContext';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { formatDateTime } from '../utils/date';
import { colors } from '../theme/colors';

export default function TaskDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { getTaskById, toggleTask, deleteTask } = useTasks();

  const task = getTaskById(route.params.taskId);

  // The task may have been deleted from another screen.
  if (!task) {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Task not found"
        message="This task may have been deleted."
      >
        <Button label="Go back" onPress={() => navigation.goBack()} />
      </EmptyState>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <StatusBadge completed={task.completed} />
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={[styles.description, !task.description && styles.muted]}>
          {task.description || 'No description provided.'}
        </Text>

        <Text style={styles.sectionLabel}>Created</Text>
        <Text style={styles.value}>{formatDateTime(task.createdAt)}</Text>
      </View>

      <View style={styles.actions}>
        <Button
          label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
          variant={task.completed ? 'secondary' : 'primary'}
          onPress={() => toggleTask(task.id)}
        />
        <Button label="Delete task" variant="danger" onPress={handleDelete} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginTop: 12 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: { fontSize: 16, color: colors.text, marginTop: 6, lineHeight: 22 },
  value: { fontSize: 16, color: colors.text, marginTop: 6 },
  muted: { color: colors.textMuted, fontStyle: 'italic' },
  actions: { marginTop: 24, gap: 12 },
});

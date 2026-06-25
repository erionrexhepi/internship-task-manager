import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useTasks } from '../context/TaskContext';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { formatDateTime } from '../utils/date';
import { colors, spacing, fontSize, radius } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export function TaskDetailsScreen({ route, navigation }: Props) {
  const { taskId } = route.params;
  const { getTaskById, toggleTask, deleteTask } = useTasks();
  const task = getTaskById(taskId);

  // The task can be missing if it was deleted while this screen was open.
  if (!task) {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Task not found"
        message="This task may have been deleted."
        actionLabel="Back to list"
        onAction={() => navigation.goBack()}
      />
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete task',
      'Are you sure you want to delete this task? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteTask(task.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <StatusBadge completed={task.completed} />
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={styles.description}>
          {task.description ? task.description : 'No description provided.'}
        </Text>

        <Text style={styles.sectionLabel}>Created</Text>
        <Text style={styles.meta}>{formatDateTime(task.createdAt)}</Text>
      </View>

      <Button
        label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
        variant={task.completed ? 'secondary' : 'primary'}
        onPress={() => toggleTask(task.id)}
      />
      <Button
        label="Delete task"
        variant="danger"
        onPress={handleDelete}
        style={styles.delete}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  meta: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  delete: {
    marginTop: spacing.md,
  },
});

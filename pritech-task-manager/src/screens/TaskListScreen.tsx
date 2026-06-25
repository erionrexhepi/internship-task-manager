import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useTasks } from '../context/TaskContext';
import { TaskItem } from '../components/TaskItem';
import { SearchBar } from '../components/SearchBar';
import { FilterTabs } from '../components/FilterTabs';
import { EmptyState } from '../components/EmptyState';
import { StatusFilter, Task } from '../types/task';
import { colors, spacing, fontSize } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskList'>;

export function TaskListScreen({ navigation }: Props) {
  const { tasks, loading, error, toggleTask, loadSampleTasks } = useTasks();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );

  // Apply search (by title) and status filter together.
  const filteredTasks = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesQuery =
        normalisedQuery.length === 0 ||
        task.title.toLowerCase().includes(normalisedQuery);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !task.completed) ||
        (filter === 'completed' && task.completed);

      return matchesQuery && matchesFilter;
    });
  }, [tasks, query, filter]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading your tasks...</Text>
      </View>
    );
  }

  const hasTasks = tasks.length > 0;

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
      onToggle={() => toggleTask(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          hasTasks ? (
            <View style={styles.header}>
              <Text style={styles.summary}>
                {completedCount} of {tasks.length} tasks completed
              </Text>
              <SearchBar value={query} onChangeText={setQuery} />
              <View style={styles.filterSpacing}>
                <FilterTabs value={filter} onChange={setFilter} />
              </View>
            </View>
          ) : null
        }
        ListEmptyComponent={
          hasTasks ? (
            <EmptyState
              icon="search-outline"
              title="No matching tasks"
              message="Try a different search term or switch the status filter."
            />
          ) : (
            <EmptyState
              icon="clipboard-outline"
              title="No tasks yet"
              message="Add your first task, or load a few examples from the public API to get started."
              actionLabel="Load sample tasks"
              onAction={loadSampleTasks}
            />
          )
        }
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + spacing.xl }]}
        onPress={() => navigation.navigate('AddTask')}
        activeOpacity={0.85}
        accessibilityLabel="Add task"
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: spacing.md,
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 120,
    flexGrow: 1,
  },
  header: {
    marginBottom: spacing.md,
  },
  summary: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
    marginBottom: spacing.md,
  },
  filterSpacing: {
    marginTop: spacing.md,
  },
  error: {
    color: colors.danger,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    fontSize: fontSize.sm,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});

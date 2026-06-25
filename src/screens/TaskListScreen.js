import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { useTasks } from '../context/TaskContext';
import { fetchSampleTasks } from '../api/tasksApi';

import TaskItem from '../components/TaskItem';
import SearchBar from '../components/SearchBar';
import FilterTabs from '../components/FilterTabs';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function TaskListScreen() {
  const navigation = useNavigation();
  const { tasks, isLoading, toggleTask, deleteTask, importTasks } = useTasks();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [importing, setImporting] = useState(false);

  // Apply the search text and status filter together.
  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(query);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !task.completed) ||
        (filter === 'completed' && task.completed);
      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  const confirmDelete = (task) => {
    Alert.alert('Delete task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTask(task.id) },
    ]);
  };

  const handleImport = async () => {
    try {
      setImporting(true);
      const sample = await fetchSampleTasks(8);
      importTasks(sample);
    } catch (error) {
      Alert.alert('Could not load tasks', 'Please check your connection and try again.');
    } finally {
      setImporting(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const hasTasks = tasks.length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        {hasTasks && (
          <Text style={styles.subtitle}>
            {completedCount} of {tasks.length} completed
          </Text>
        )}
      </View>

      {hasTasks && (
        <View style={styles.controls}>
          <SearchBar value={search} onChangeText={setSearch} />
          <FilterTabs value={filter} onChange={setFilter} />
        </View>
      )}

      <FlatList
        data={visibleTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={visibleTasks.length === 0 ? styles.emptyList : styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
            onToggle={() => toggleTask(item.id)}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          hasTasks ? (
            <EmptyState
              icon="search"
              title="No matching tasks"
              message="Try changing your search or filter."
            />
          ) : (
            <EmptyState
              icon="clipboard-outline"
              title="No tasks yet"
              message="Create your first task, or import a few samples to get started."
            >
              <Button label="Add a task" onPress={() => navigation.navigate('AddTask')} />
              <Button
                label="Import sample tasks"
                variant="secondary"
                loading={importing}
                onPress={handleImport}
              />
            </EmptyState>
          )
        }
      />

      {hasTasks && (
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('AddTask')}
          accessibilityLabel="Add a new task"
        >
          <Ionicons name="add" size={32} color={colors.white} />
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  controls: { paddingHorizontal: 16, paddingBottom: 8 },
  list: { padding: 16, paddingBottom: 100 },
  emptyList: { flexGrow: 1 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
});

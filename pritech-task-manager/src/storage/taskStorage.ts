import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/task';

const STORAGE_KEY = '@pritech_tasks';

/**
 * Loads tasks from device storage.
 * Returns `null` when nothing has ever been saved (first launch),
 * which lets the caller decide whether to seed from the API.
 * Returns `[]` when the user has saved an empty list on purpose.
 */
export async function loadTasks(): Promise<Task[] | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    return JSON.parse(raw) as Task[];
  } catch (error) {
    console.warn('Failed to load tasks from storage', error);
    return null;
  }
}

/** Persists the full task list to device storage. */
export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Failed to save tasks to storage', error);
  }
}

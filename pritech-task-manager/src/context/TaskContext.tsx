import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { Task } from '../types/task';
import { createId } from '../utils/id';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { fetchSampleTasks } from '../api/taskApi';

interface NewTaskInput {
  title: string;
  description: string;
}

interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (input: NewTaskInput) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
  loadSampleTasks: () => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

/**
 * Holds the single source of truth for tasks and keeps it in sync
 * with device storage. On first launch (nothing stored yet) it seeds
 * the list from a public API so the app isn't empty.
 */
export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load once on mount: from storage if present, otherwise seed from the API.
  useEffect(() => {
    let isMounted = true;

    async function initialise() {
      setLoading(true);
      setError(null);
      try {
        const stored = await loadTasks();
        if (stored !== null) {
          if (isMounted) setTasks(stored);
        } else {
          const sample = await fetchSampleTasks();
          if (isMounted) {
            setTasks(sample);
            await saveTasks(sample);
          }
        }
      } catch {
        if (isMounted) {
          setError('Could not load sample tasks. You can still add your own.');
          setTasks([]);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    initialise();
    return () => {
      isMounted = false;
    };
  }, []);

  // Persist on every change once the initial load has finished.
  useEffect(() => {
    if (!loading) {
      saveTasks(tasks);
    }
  }, [tasks, loading]);

  const addTask = useCallback(({ title, description }: NewTaskInput) => {
    const newTask: Task = {
      id: createId(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const getTaskById = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks],
  );

  // Used from the empty state to pull a few example tasks from the API.
  const loadSampleTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const sample = await fetchSampleTasks();
      setTasks((prev) => [...sample, ...prev]);
    } catch {
      setError('Could not load sample tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const value: TaskContextValue = {
    tasks,
    loading,
    error,
    addTask,
    deleteTask,
    toggleTask,
    getTaskById,
    loadSampleTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

/** Hook for consuming the task context with a helpful error if misused. */
export function useTasks(): TaskContextValue {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@pritech_tasks';

// All the ways the task list can change, kept in one place via a reducer.
function tasksReducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return action.payload;
    case 'ADD_TASK':
      return [action.payload, ...state];
    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );
    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);
    case 'IMPORT_TASKS': {
      // Skip any imported tasks we already have (matched by id).
      const existingIds = new Set(state.map((task) => task.id));
      const newOnes = action.payload.filter((task) => !existingIds.has(task.id));
      return [...newOnes, ...state];
    }
    default:
      return state;
  }
}

const TaskContext = createContext(undefined);

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  const [isLoading, setIsLoading] = useState(true);

  // Load any previously saved tasks from the device on first render.
  useEffect(() => {
    async function loadTasks() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          dispatch({ type: 'SET_TASKS', payload: JSON.parse(stored) });
        }
      } catch (error) {
        console.warn('Failed to load tasks from storage', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadTasks();
  }, []);

  // Persist tasks to the device whenever they change (after the first load).
  useEffect(() => {
    if (isLoading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch((error) =>
      console.warn('Failed to save tasks to storage', error)
    );
  }, [tasks, isLoading]);

  const addTask = useCallback(({ title, description }) => {
    const newTask = {
      id: `${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const importTasks = useCallback((imported) => {
    dispatch({ type: 'IMPORT_TASKS', payload: imported });
  }, []);

  const getTaskById = useCallback(
    (id) => tasks.find((task) => task.id === id),
    [tasks]
  );

  const value = {
    tasks,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    importTasks,
    getTaskById,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// Convenience hook so screens don't deal with the context directly.
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}

import { Task } from '../types/task';
import { createId } from '../utils/id';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

/** Shape of a todo returned by the JSONPlaceholder API. */
interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

/**
 * Fetches a small set of sample tasks from a free public API
 * (JSONPlaceholder) and maps them into the app's Task shape.
 *
 * Used to seed the list on first launch and from the empty state,
 * so the user always has something to interact with.
 */
export async function fetchSampleTasks(limit = 8): Promise<Task[]> {
  const response = await fetch(`${API_URL}?_limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = (await response.json()) as ApiTodo[];

  return data.map((todo) => ({
    id: createId(),
    title: capitalize(todo.title),
    description: 'Sample task loaded from a public API.',
    completed: todo.completed,
    createdAt: new Date().toISOString(),
  }));
}

function capitalize(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

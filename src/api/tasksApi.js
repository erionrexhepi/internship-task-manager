// Public API used to seed the app with sample data (no key required).
// JSONPlaceholder returns "todo" items shaped as { userId, id, title, completed }.
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

/**
 * Fetches a small set of todos from the public API and maps them into the
 * app's task shape. The API doesn't include a description, so we add a short
 * placeholder. Throws if the request fails so the caller can show an error.
 */
export async function fetchSampleTasks(limit = 8) {
  const response = await fetch(`${API_URL}?_limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();

  return data.map((todo) => ({
    id: `api-${todo.id}`,
    title: capitalize(todo.title),
    description: 'Imported from the sample tasks API.',
    completed: todo.completed,
    createdAt: new Date().toISOString(),
  }));
}

function capitalize(text) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

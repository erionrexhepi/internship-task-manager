/**
 * A single personal task managed by the user.
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  /** ISO 8601 timestamp of when the task was created. */
  createdAt: string;
}

/** Status filter applied on the task list screen. */
export type StatusFilter = 'all' | 'active' | 'completed';

/**
 * Generates a reasonably unique id for a locally created task.
 * Good enough for an on-device list (no backend ids involved).
 */
export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

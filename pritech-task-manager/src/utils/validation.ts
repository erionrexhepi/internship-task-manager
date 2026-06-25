export interface TaskFormValues {
  title: string;
  description: string;
}

export interface TaskFormErrors {
  title?: string;
  description?: string;
}

const TITLE_MIN = 3;
const TITLE_MAX = 100;
const DESCRIPTION_MAX = 500;

/**
 * Validates the add-task form.
 * Returns an object that only contains keys for fields that have an error,
 * so an empty result means the form is valid.
 */
export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (title.length === 0) {
    errors.title = 'Title is required.';
  } else if (title.length < TITLE_MIN) {
    errors.title = `Title must be at least ${TITLE_MIN} characters.`;
  } else if (title.length > TITLE_MAX) {
    errors.title = `Title must be under ${TITLE_MAX} characters.`;
  }

  if (description.length > DESCRIPTION_MAX) {
    errors.description = `Description must be under ${DESCRIPTION_MAX} characters.`;
  }

  return errors;
}

export function hasErrors(errors: TaskFormErrors): boolean {
  return Object.values(errors).some((value) => value !== undefined);
}

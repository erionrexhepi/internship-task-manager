/**
 * Route names and their params for the app's navigation stack.
 * Kept in its own file so screens and the navigator can share the
 * type without creating an import cycle.
 */
export type RootStackParamList = {
  TaskList: undefined;
  AddTask: undefined;
  TaskDetails: { taskId: string };
};

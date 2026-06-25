# Pritech Task Manager

A simple React Native app for managing a small list of personal tasks. Built with **Expo** in plain **JavaScript** as a technical task.

You can add tasks, mark them complete, view details, search and filter, and import sample tasks from a public API. Tasks are saved on the device so they survive app restarts.

---

## Tech stack

- **React Native** (Expo SDK 56) in **JavaScript**
- **React Navigation** (native stack) for screen navigation
- **AsyncStorage** for local persistence
- **JSONPlaceholder** as the public API for sample data
- Functional components and hooks throughout (`useState`, `useEffect`, `useReducer`, `useContext`, `useMemo`, `useCallback`)

> A commented `tsconfig.json` is included only for editor IntelliSense (autocomplete / go-to-definition). It is optional — the app is built by Babel/Metro and ignores it.

---

## Features

**Core requirements**

- Task list screen
- Add a new task (title + description)
- Mark a task as completed / not completed
- Delete a task (with a confirmation prompt)
- Task details screen
- Basic input validation (title is required, minimum length, character limits)
- Clean, simple UI
- Fetches data from a public API and uses it in the app

**Bonus (all implemented)**

- Search tasks by title
- Filter tasks by status (All / Active / Completed)
- Tasks stored locally on the device (AsyncStorage)
- Navigation between three screens

**Also handled**

- Empty states: no tasks yet, no search/filter matches, task not found
- Loading state while reading from storage and while importing from the API
- API error handling (network failure shows a friendly alert)

---

## Task data

Each task has the following fields:

| Field         | Description                                   |
| ------------- | --------------------------------------------- |
| `title`       | Task title entered by the user                |
| `description` | Short task description entered by the user    |
| `completed`   | Status — completed or not completed (boolean) |
| `createdAt`   | Date the task was created (ISO string)        |

---

## Public API

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a free public API that needs no key.

On the empty state, **Import sample tasks** calls `GET /todos?_limit=8`, maps each todo into the app's task shape, and adds them to the list. This demonstrates fetching, mapping, loading, and error handling. See `src/api/tasksApi.js`.

---

## Project structure

```
pritech-task-manager/
├── App.js                      # Root: providers + navigator
├── index.js                    # Expo entry point
├── src/
│   ├── api/
│   │   └── tasksApi.js         # Public API client (JSONPlaceholder)
│   ├── components/             # Reusable UI components
│   │   ├── Button.js
│   │   ├── EmptyState.js
│   │   ├── FilterTabs.js
│   │   ├── SearchBar.js
│   │   ├── StatusBadge.js
│   │   └── TaskItem.js
│   ├── context/
│   │   └── TaskContext.js      # State (useReducer) + AsyncStorage + useTasks hook
│   ├── navigation/
│   │   └── AppNavigator.js     # Native stack navigator
│   ├── screens/
│   │   ├── TaskListScreen.js
│   │   ├── AddTaskScreen.js
│   │   └── TaskDetailsScreen.js
│   ├── theme/
│   │   └── colors.js           # Color tokens
│   └── utils/
│       └── date.js             # Date formatting helpers
```

---

## Setup and run

### Prerequisites

- **Node.js 20.19.4 or newer**
- The **Expo Go** app on your phone, **or** an Android emulator / iOS simulator

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Align native dependency versions with the installed Expo SDK
#    (safe to run; fixes any version mismatch warnings)
npx expo install --fix

# 3. Start the dev server
npx expo start
```

Then:

- **Phone:** scan the QR code with Expo Go (Android) or the Camera app (iOS).
- **Android emulator:** press `a` in the terminal.
- **iOS simulator (macOS):** press `i` in the terminal.

> Tip: running on an Android emulator/device or an iOS simulator is the most reliable. If you see a dependency version warning, run `npx expo install --fix` again.

---

## How it works (short explanation)

- **State lives in one place.** `TaskContext` holds the task list and exposes `addTask`, `toggleTask`, `deleteTask`, `importTasks`, and `getTaskById`. All updates go through a `useReducer`, which keeps the list-mutation logic in a single, easy-to-follow place. Screens consume it through a small `useTasks()` hook.
- **Persistence is automatic.** The provider loads saved tasks on launch and writes back to AsyncStorage whenever the list changes, so nothing is lost between sessions.
- **The list screen** combines search and status filter with `useMemo` so filtering only recomputes when its inputs change.
- **Validation** happens on save in the add screen: the title is trimmed, required, and length-limited, with inline error messages.
- **Components are reusable** (`Button`, `TaskItem`, `EmptyState`, `SearchBar`, `FilterTabs`, `StatusBadge`) and styling is centralized in `theme/colors.js`.

---

## Screenshots

> _Add screenshots or a short screen recording here._
> Suggested shots: empty state, task list with search/filter, add task (with a validation error), and the task details screen.

```
docs/
├── 01-empty-state.png
├── 02-task-list.png
├── 03-add-task.png
└── 04-task-details.png
```

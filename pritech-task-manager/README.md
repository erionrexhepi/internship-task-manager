# Pritech Task Manager

A small React Native app for managing personal tasks, built with **Expo** and
**TypeScript** as a technical task for a Junior / Junior-Mid Developer position.

Create tasks, mark them complete, view details and delete them. The list can be
searched and filtered, everything is stored on the device, and the app seeds
itself with a few example tasks from a public API on first launch.

---

## Features

### Core
- **Task list** screen with a per-task status, title, short description and date.
- **Add task** with title and optional description.
- **Mark complete / not completed** from the list or the details screen.
- **Delete task** with a confirmation prompt.
- **Task details** view showing the full description and created date/time.
- **Input validation** on the add-task form (required title, minimum length, length limits).
- **Empty states** for both an empty list and "no search results".
- **Public API** integration: sample tasks are fetched from JSONPlaceholder.

### Bonus (all implemented)
- **Search** tasks by title.
- **Filter** tasks by status (All / Active / Completed).
- **Local storage** with AsyncStorage, so tasks persist between launches.
- **Navigation** between three screens using React Navigation.

---

## Tech stack

| Area        | Choice                                   |
| ----------- | ---------------------------------------- |
| Framework   | React Native (Expo SDK 51)               |
| Language    | TypeScript                               |
| Navigation  | React Navigation (native stack)          |
| Storage     | @react-native-async-storage/async-storage|
| Icons       | @expo/vector-icons (Ionicons)            |
| Components  | Functional components + hooks only       |

---

## Public API

Sample tasks are loaded from the free **JSONPlaceholder** API:

```
GET https://jsonplaceholder.typicode.com/todos?_limit=8
```

Each returned todo (`{ id, title, completed }`) is mapped into the app's `Task`
shape in `src/api/taskApi.ts`. The API is used to seed the list on first launch
and from the "Load sample tasks" button in the empty state. After that, all
changes are kept locally on the device.

---

## Getting started

### Prerequisites
- Node.js 18 or newer
- npm (bundled with Node)
- One way to view the app:
  - the **Expo Go** app on an iOS/Android phone, **or**
  - an Android emulator / iOS simulator

### Install
```bash
npm install
```

### Run
```bash
npx expo start
```
Then:
- press `a` to open the Android emulator,
- press `i` to open the iOS simulator (macOS), or
- scan the QR code with **Expo Go** on your phone.

> If you see an Expo SDK version mismatch with your Expo Go app, run
> `npx expo install --fix` to align the dependency versions, then start again.

---

## Project structure

```
pritech-task-manager/
├── App.tsx                      # App entry: providers + navigation
├── src/
│   ├── api/
│   │   └── taskApi.ts           # Fetch + map sample tasks from the public API
│   ├── components/              # Reusable UI building blocks
│   │   ├── Button.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FilterTabs.tsx
│   │   ├── Input.tsx
│   │   ├── SearchBar.tsx
│   │   ├── StatusBadge.tsx
│   │   └── TaskItem.tsx
│   ├── context/
│   │   └── TaskContext.tsx      # Global task state + persistence
│   ├── navigation/
│   │   ├── AppNavigator.tsx     # Stack navigator
│   │   └── types.ts             # Route param types
│   ├── screens/
│   │   ├── TaskListScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   └── TaskDetailsScreen.tsx
│   ├── storage/
│   │   └── taskStorage.ts       # AsyncStorage read/write
│   ├── theme/
│   │   └── theme.ts             # Colors, spacing, radius, type tokens
│   ├── types/
│   │   └── task.ts              # Task model + status filter type
│   └── utils/
│       ├── date.ts              # Date formatting
│       ├── id.ts                # Local id generation
│       └── validation.ts        # Add-task form validation
└── screenshots/                 # Add screenshots / recording here
```

---

## What was implemented (and why)

- **State management with Context + hooks.** `TaskContext` is the single source
  of truth. It exposes `addTask`, `deleteTask`, `toggleTask`, `getTaskById` and
  `loadSampleTasks`. This keeps the screens thin and avoids prop-drilling without
  pulling in a heavier state library the task doesn't need.

- **API + local storage working together.** On first launch the app has nothing
  stored, so it fetches a few tasks from the API and saves them. On later launches
  it loads straight from storage. Storage returning `null` (never saved) is treated
  differently from `[]` (user cleared the list), so the app doesn't re-seed over an
  intentionally empty list. Tasks are persisted on every change.

- **Reusable components.** `Button`, `Input`, `TaskItem`, `SearchBar`,
  `FilterTabs`, `StatusBadge` and `EmptyState` are small and composable, and the
  visual style is driven entirely by the tokens in `theme.ts`.

- **Validation.** The add-task form trims input and checks that the title is
  present and at least 3 characters, with sensible length caps. Errors appear
  inline under the field and clear as the user types.

- **Empty + error states.** The list shows a helpful empty state (with an action
  to load samples) when there are no tasks, and a separate "no matching tasks"
  state when a search or filter hides everything. API failures surface a short,
  non-blocking message so the user can still add tasks manually.

- **Search + filter** are derived from state with `useMemo` and combine, so you
  can search within a status filter.

### Validation rules
| Field       | Rule                                            |
| ----------- | ----------------------------------------------- |
| Title       | Required, 3–100 characters (trimmed)            |
| Description | Optional, up to 500 characters                  |

---

## Possible improvements

Kept out to avoid unnecessary complexity, but natural next steps:
- Editing an existing task.
- Sorting (by date or status) and a "clear completed" action.
- Due dates and reminders.
- Unit tests for the reducer-style context logic and validation.
- App icon and splash artwork.

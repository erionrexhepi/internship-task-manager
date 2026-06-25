import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { TaskProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

// App root: wires up the safe-area and task providers, sets the status bar
// style, and renders the navigator that holds every screen.
export default function App() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </TaskProvider>
    </SafeAreaProvider>
  );
}

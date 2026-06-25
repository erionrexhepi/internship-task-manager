import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { useTasks } from '../context/TaskContext';
import Button from '../components/Button';
import { colors } from '../theme/colors';

const TITLE_MIN = 3;
const TITLE_MAX = 80;
const DESCRIPTION_MAX = 300;

export default function AddTaskScreen() {
  const navigation = useNavigation();
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

  const handleSave = () => {
    const trimmed = title.trim();

    // Basic input validation: title is required and must be a few characters.
    if (trimmed.length === 0) {
      setError('Please enter a task title.');
      return;
    }
    if (trimmed.length < TITLE_MIN) {
      setError(`Title must be at least ${TITLE_MIN} characters.`);
      return;
    }

    addTask({ title: trimmed, description });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError(null);
          }}
          placeholder="e.g. Buy groceries"
          placeholderTextColor={colors.textMuted}
          maxLength={TITLE_MAX}
          autoFocus
        />
        <View style={styles.metaRow}>
          <Text style={styles.error}>{error ?? ''}</Text>
          <Text style={styles.counter}>
            {title.length}/{TITLE_MAX}
          </Text>
        </View>

        <Text style={[styles.label, styles.labelSpacing]}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Add more details (optional)"
          placeholderTextColor={colors.textMuted}
          multiline
          maxLength={DESCRIPTION_MAX}
          textAlignVertical="top"
        />
        <Text style={[styles.counter, styles.counterRight]}>
          {description.length}/{DESCRIPTION_MAX}
        </Text>

        <Button label="Save task" onPress={handleSave} style={styles.saveButton} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  labelSpacing: { marginTop: 8 },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  inputError: { borderColor: colors.danger },
  textArea: { height: 120 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  error: { color: colors.danger, fontSize: 13, flex: 1 },
  counter: { color: colors.textMuted, fontSize: 12 },
  counterRight: { textAlign: 'right', marginTop: 6 },
  saveButton: { marginTop: 24 },
});

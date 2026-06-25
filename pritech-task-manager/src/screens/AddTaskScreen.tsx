import React, { useState } from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { useTasks } from '../context/TaskContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { validateTaskForm, hasErrors, TaskFormErrors } from '../utils/validation';
import { colors, spacing, fontSize } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;

export function AddTaskScreen({ navigation }: Props) {
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<TaskFormErrors>({});

  const handleSubmit = () => {
    const validationErrors = validateTaskForm({ title, description });
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    addTask({ title, description });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.intro}>
          Add a new task to your list. A clear title makes it easier to find later.
        </Text>

        <Input
          label="Title"
          placeholder="e.g. Prepare project presentation"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
          }}
          error={errors.title}
          maxLength={100}
          returnKeyType="next"
        />

        <Input
          label="Description (optional)"
          placeholder="Add more detail about this task"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            if (errors.description) {
              setErrors((prev) => ({ ...prev, description: undefined }));
            }
          }}
          error={errors.description}
          style={styles.multiline}
          multiline
          numberOfLines={4}
          maxLength={500}
        />

        <Button label="Add task" onPress={handleSubmit} />
        <Button
          label="Cancel"
          variant="secondary"
          onPress={() => navigation.goBack()}
          style={styles.cancel}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  intro: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 20,
  },
  multiline: {
    minHeight: 110,
    paddingTop: spacing.md,
    textAlignVertical: 'top',
  },
  cancel: {
    marginTop: spacing.md,
  },
});

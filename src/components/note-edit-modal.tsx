import { getThemeColors } from '@/constants/cherry-blossom-theme';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useColorScheme,
    View,
} from 'react-native';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  timestamp: string;
}

interface NoteEditModalProps {
  visible: boolean;
  note: Note | null;
  onSave: (updatedNote: Note) => void;
  onDelete: (noteId: string) => void;
  onCancel: () => void;
}

export default function NoteEditModal({
  visible,
  note,
  onSave,
  onDelete,
  onCancel,
}: NoteEditModalProps) {
  const colorScheme = useColorScheme();
  const colors = getThemeColors(colorScheme);
  const isDarkMode = colorScheme === 'dark';

  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    if (note) {
      setEditTitle(note.title);
      setEditContent(note.content);
    }
  }, [note]);

  const handleSave = () => {
    if (note && (editTitle.trim() || editContent.trim())) {
      onSave({
        ...note,
        title: editTitle.trim() || 'Untitled',
        content: editContent,
      });
    }
  };

  const handleDelete = () => {
    if (note) {
      onDelete(note.id);
    }
  };

  const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.cardBackground,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingBottom: 20,
      maxHeight: '95%',
      flex: 1,
      display: 'flex',
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.primary,
    },
    closeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
    },
    closeButtonText: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.primary,
    },
    scrollContent: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      flex: 1,
      flexGrow: 1,
    },
    inputLabel: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.textTertiary,
      marginBottom: 6,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    titleInput: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 16,
      borderWidth: 1.5,
      borderColor: colors.primaryLight,
    },
    contentInput: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 14,
      color: colors.text,
      marginBottom: 20,
      minHeight: 120,
      borderWidth: 1.5,
      borderColor: colors.primaryLight,
      textAlignVertical: 'top',
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 10,
      marginBottom: 12,
    },
    button: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 44,
    },
    saveButton: {
      backgroundColor: colors.primary,
    },
    saveButtonDark: {
      backgroundColor: colors.accent,
    },
    cancelButton: {
      backgroundColor: colors.textTertiary,
    },
    deleteButton: {
      backgroundColor: colors.error,
      marginTop: 8,
      paddingVertical: 8,
      minHeight: 36,
      flex: 0,
      alignSelf: 'stretch',
    },
    buttonText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#FFFFFF',
      textAlign: 'center',
    },
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>✏️ Edit Note</Text>
            <Pressable style={styles.closeButton} onPress={onCancel}>
              <Text style={styles.closeButtonText}>✕</Text>
            </Pressable>
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1, display: 'flex' }}>
            <ScrollView
              style={styles.scrollContent}
              contentContainerStyle={{ flexGrow: 1 }}
              showsVerticalScrollIndicator={true}
              keyboardShouldPersistTaps="handled">
              <Text style={styles.inputLabel}>Title</Text>
              <TextInput
                style={styles.titleInput}
                placeholder="Note title..."
                placeholderTextColor={colors.textTertiary}
                value={editTitle}
                onChangeText={setEditTitle}
                maxLength={100}
              />

              <Text style={styles.inputLabel}>Content</Text>
              <TextInput
                style={styles.contentInput}
                placeholder="Note content..."
                placeholderTextColor={colors.textTertiary}
                value={editContent}
                onChangeText={setEditContent}
                multiline
                scrollEnabled={false}
              />

              <View style={styles.buttonRow}>
                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    isDarkMode ? styles.saveButtonDark : styles.saveButton,
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={handleSave}>
                  <Text style={styles.buttonText}>💾 Save</Text>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    styles.cancelButton,
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={onCancel}>
                  <Text style={styles.buttonText}>Cancel</Text>
                </Pressable>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  styles.deleteButton,
                  pressed && { opacity: 0.8 },
                ]}
                onPress={handleDelete}>
                <Text style={styles.buttonText}>🗑️ Delete</Text>
              </Pressable>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </View>
    </Modal>
  );
}

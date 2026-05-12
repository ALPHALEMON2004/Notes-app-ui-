import { getThemeColors } from '@/constants/cherry-blossom-theme';
import React, { useState } from 'react';
import {
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useColorScheme,
    useWindowDimensions,
    View,
} from 'react-native';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  timestamp: string;
}

interface NoteEditorScreenProps {
  initialNote?: {
    title: string;
    content: string;
  };
  editingNote?: Note | null;
  onSave?: (note: { title: string; content: string }) => void;
  onSaveEdit?: (note: Note) => void;
  onBack?: () => void;
}

export default function NoteEditorScreen({
  initialNote = { title: '', content: '' },
  editingNote,
  onSave,
  onSaveEdit,
  onBack,
}: NoteEditorScreenProps) {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const colors = getThemeColors(colorScheme);
  const { width, height } = useWindowDimensions();
  const isEditing = !!editingNote;
  const [title, setTitle] = useState(editingNote?.title ?? initialNote.title);
  const [content, setContent] = useState(editingNote?.content ?? initialNote.content);

  const isSmallScreen = width < 600;

  // Create base styles
  const baseStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: 16,
    },
    keyboardAvoidingView: {
      flex: 1,
    },
    headerBackground: {
      paddingVertical: 20,
      paddingHorizontal: 16,
      borderBottomWidth: 2,
      borderBottomColor: colors.primaryLight,
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: isDarkMode ? colors.accent : colors.primary,
      flex: 1,
    },
    buttonGroup: {
      flexDirection: 'row',
      gap: 10,
    },
    button: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 40,
    },
    backButton: {
      backgroundColor: colors.textTertiary,
    },
    saveButton: {
      backgroundColor: colors.primary,
    },
    saveButtonDark: {
      backgroundColor: colors.accent,
    },
    buttonText: {
      fontSize: 14,
      fontWeight: '700',
      color: isDarkMode ? colors.text : '#FFFFFF',
    },
    editorContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 20,
    },
    titleInput: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 20,
      paddingHorizontal: 0,
      paddingVertical: 8,
    },
    contentInput: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
      lineHeight: 24,
      paddingHorizontal: 0,
      paddingVertical: 8,
      textAlignVertical: 'top',
    },
  });

  // Use StyleSheet.compose to combine header styles
  const composedHeaderStyle = StyleSheet.compose(baseStyles.headerBackground, {
    backgroundColor: colors.cardBackground,
  });

  // Create composed button styles
  const composedSaveButtonStyle = StyleSheet.compose(
    baseStyles.button,
    isDarkMode ? baseStyles.saveButtonDark : baseStyles.saveButton
  );

  // Create a gradient-like effect using flattened styles
  const flattenedTitleInputStyle = StyleSheet.flatten([
    baseStyles.titleInput,
    {
      borderBottomWidth: 2,
      borderBottomColor: colors.primaryLight,
      paddingBottom: 12,
    },
  ]);

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      if (isEditing && editingNote) {
        onSaveEdit?.({
          ...editingNote,
          title: title.trim() || 'Untitled',
          content,
        });
      } else {
        onSave?.({ title: title.trim() || 'Untitled', content });
      }
    }
  };

  return (
    <SafeAreaView style={baseStyles.container}>
      <KeyboardAvoidingView
        style={baseStyles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}>
        {/* Cherry Blossom Header with ImageBackground */}
        <ImageBackground
          source={{
            uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImJsdXJyeUJhY2siIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjcwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I0ZGQjdDNTtzdG9wLW9wYWNpdHk6MC41IiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I0ZGOTVCMDtzdG9wLW9wYWNpdHk6MCIgLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0idXJsKCNibHVycnlCYWNrKSIvPjwvc3ZnPg==',
          }}
          style={composedHeaderStyle}
          imageStyle={{ opacity: 0.3 }}>
          <View style={baseStyles.headerContent}>
            <Text style={baseStyles.headerTitle}>
              {isEditing ? '✏️ Edit Note' : '✏️ Create Note'}
            </Text>
            <View style={baseStyles.buttonGroup}>
              <Pressable
                style={({ pressed }) => [
                  baseStyles.button,
                  baseStyles.backButton,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={onBack}>
                <Text style={baseStyles.buttonText}>← Back</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  composedSaveButtonStyle,
                  pressed && { opacity: 0.8 },
                ]}
                onPress={handleSave}>
                <Text style={baseStyles.buttonText}>💾 Save</Text>
              </Pressable>
            </View>
          </View>
        </ImageBackground>

        {/* Editor Content */}
        <ScrollView
          style={baseStyles.editorContainer}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled">
          <TextInput
            style={flattenedTitleInputStyle}
            placeholder="Title"
            placeholderTextColor={colors.textTertiary}
            value={title}
            onChangeText={setTitle}
            editable
            maxLength={100}
          />
          <TextInput
            style={baseStyles.contentInput}
            placeholder="Start writing your note..."
            placeholderTextColor={colors.textTertiary}
            value={content}
            onChangeText={setContent}
            multiline
            editable
            scrollEnabled={false}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

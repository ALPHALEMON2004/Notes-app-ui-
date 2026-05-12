import { getThemeColors } from '@/constants/cherry-blossom-theme';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    useColorScheme,
    useWindowDimensions,
    View,
} from 'react-native';
import NoteEditModal from './note-edit-modal';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  timestamp: string;
}

interface NotesListingScreenProps {
  isDarkMode?: boolean;
  onToggleDarkMode?: (isDark: boolean) => void;
  notes: Note[];
  onUpdateNote: (note: Note) => void;
  onDeleteNote: (noteId: string) => void;
  onAddNewNote: () => void;
  onEditNote?: (note: Note) => void;
}

export default function NotesListingScreen({
  isDarkMode: externalDarkMode,
  onToggleDarkMode,
  notes,
  onUpdateNote,
  onDeleteNote,
  onAddNewNote,
  onEditNote,
}: NotesListingScreenProps) {
  const systemColorScheme = useColorScheme();
  const isDarkMode = externalDarkMode ?? systemColorScheme === 'dark';
  const colors = getThemeColors(isDarkMode ? 'dark' : 'light');
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Filter notes based on search query
  const filteredNotes = useMemo(() => {
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  // Responsive layout - columns based on screen width
  const isTablet = width > 600;
  const numColumns = isTablet ? 2 : 1;

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: 16,
    },
    header: {
      backgroundColor: colors.cardBackground,
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.primary,
    },
    newNoteButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    newNoteButtonDark: {
      backgroundColor: colors.accent,
    },
    newNoteButtonText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    themeToggleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    themeToggleLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    searchContainer: {
      paddingHorizontal: 8,
      paddingBottom: 16,
      paddingTop: 12,
    },
    searchInput: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: 16,
      color: colors.text,
      borderWidth: 1.5,
      borderColor: colors.primaryLight,
      marginBottom: 8,
    },
    helperText: {
      fontSize: 11,
      color: colors.textTertiary,
      fontStyle: 'italic',
      paddingHorizontal: 4,
    },
    listContainer: {
      paddingHorizontal: 12,
      paddingVertical: 12,
    },
    noteCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      marginHorizontal: 4,
      borderWidth: 1.5,
      borderColor: colors.primaryLight,
      flex: 1,
    },
    noteCardPressed: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    noteTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 8,
      letterSpacing: 0.3,
    },
    notePreview: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 20,
      marginBottom: 12,
    },
    noteFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    noteDate: {
      fontSize: 12,
      color: colors.textTertiary,
      fontWeight: '500',
    },
    noteTime: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: '600',
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyStateText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });

  // Use StyleSheet.compose to combine button styles for dark mode
  const composedNewNoteButtonStyle = StyleSheet.compose(
    dynamicStyles.newNoteButton,
    isDarkMode && dynamicStyles.newNoteButtonDark
  );

  const renderNoteCard = ({ item }: { item: Note }) => {
    return (
      <Pressable
        onPress={() => setEditingNote(item)}
        onLongPress={() => onEditNote?.(item)}
        style={({ pressed }) => [
          dynamicStyles.noteCard,
          pressed && dynamicStyles.noteCardPressed,
        ]}>
        <Text style={dynamicStyles.noteTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={dynamicStyles.notePreview} numberOfLines={3}>
          {item.content}
        </Text>
        <View style={dynamicStyles.noteFooter}>
          <Text style={dynamicStyles.noteDate}>{item.date}</Text>
          <Text style={dynamicStyles.noteTime}>{item.timestamp}</Text>
        </View>
      </Pressable>
    );
  };

  const baseStyles = StyleSheet.create({
    separator: {
      height: 4,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <View style={dynamicStyles.headerTitleRow}>
          <Text style={dynamicStyles.headerTitle}>📝 Notes</Text>
          <Pressable
            style={({ pressed }) => [
              composedNewNoteButtonStyle,
              pressed && { opacity: 0.8 },
            ]}
            onPress={onAddNewNote}>
            <Text style={dynamicStyles.newNoteButtonText}>+ New</Text>
          </Pressable>
        </View>
        <View style={dynamicStyles.themeToggleContainer}>
          <Text style={dynamicStyles.themeToggleLabel}>
            {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </Text>
          <Switch
            value={isDarkMode}
            onValueChange={(value) => onToggleDarkMode?.(value)}
            trackColor={{ false: colors.primaryLight, true: colors.primaryDark }}
            thumbColor={isDarkMode ? colors.accent : colors.primary}
          />
        </View>
      </View>

      <View style={dynamicStyles.searchContainer}>
        <TextInput
          style={dynamicStyles.searchInput}
          placeholder="🔍 Search notes..."
          placeholderTextColor={colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Text style={dynamicStyles.helperText}>
          💡 Tap to quick edit • Long press to edit in full screen
        </Text>
      </View>

      {filteredNotes.length > 0 ? (
        <FlatList
          data={filteredNotes}
          renderItem={renderNoteCard}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          key={numColumns}
          contentContainerStyle={dynamicStyles.listContainer}
          ItemSeparatorComponent={() => <View style={baseStyles.separator} />}
          scrollIndicatorInsets={{ right: 1 }}
        />
      ) : (
        <View style={dynamicStyles.emptyState}>
          <Text style={dynamicStyles.emptyStateText}>
            {searchQuery ? 'No notes found matching your search.' : 'No notes yet. Create your first note!'}
          </Text>
        </View>
      )}

      <NoteEditModal
        visible={editingNote !== null}
        note={editingNote}
        onSave={(updatedNote) => {
          onUpdateNote(updatedNote);
          setEditingNote(null);
        }}
        onDelete={(noteId) => {
          onDeleteNote(noteId);
          setEditingNote(null);
        }}
        onCancel={() => setEditingNote(null)}
      />
    </SafeAreaView>
  );
}

import { getThemeColors } from '@/constants/cherry-blossom-theme';
import React, { useState } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import NoteEditorScreen from './note-editor-screen';
import NotesListingScreen from './notes-listing-screen';

type ScreenMode = 'listing' | 'editor' | 'editingNote';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  timestamp: string;
}

// Initial mock data for notes
const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Morning Thoughts',
    content: 'Today is a beautiful day with cherry blossoms falling...',
    date: '2024-05-12',
    timestamp: '09:30 AM',
  },
  {
    id: '2',
    title: 'Project Ideas',
    content: 'Create a new app with cherry blossom theme, implement dark mode...',
    date: '2024-05-11',
    timestamp: '02:15 PM',
  },
  {
    id: '3',
    title: 'Shopping List',
    content: 'Milk, eggs, bread, pink tea, cherry blossom tea...',
    date: '2024-05-10',
    timestamp: '11:45 AM',
  },
  {
    id: '4',
    title: 'Meeting Notes',
    content: 'Discussed Q2 plans, team presentation, timeline review...',
    date: '2024-05-09',
    timestamp: '03:00 PM',
  },
  {
    id: '5',
    title: 'Personal Reflection',
    content: 'Growth is a journey, not a destination. Embrace the process...',
    date: '2024-05-08',
    timestamp: '08:20 PM',
  },
];

export default function NotesAppDemo() {
  const colorScheme = useColorScheme();
  const colors = getThemeColors(colorScheme);
  const [currentScreen, setCurrentScreen] = useState<ScreenMode>('listing');
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleUpdateNote = (updatedNote: Note) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) => (note.id === updatedNote.id ? updatedNote : note))
    );
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  };

  const handleAddNote = (newNote: Omit<Note, 'id' | 'date' | 'timestamp'>) => {
    const note: Note = {
      ...newNote,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setNotes((prevNotes) => [note, ...prevNotes]);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setCurrentScreen('editingNote');
  };

  const handleSaveEditedNote = (updatedNote: Note) => {
    handleUpdateNote(updatedNote);
    setEditingNote(null);
    setCurrentScreen('listing');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
  });

  return (
    <View style={styles.container}>
      {currentScreen === 'listing' ? (
        <NotesListingScreen
          isDarkMode={isDarkMode}
          onToggleDarkMode={setIsDarkMode}
          notes={notes}
          onUpdateNote={handleUpdateNote}
          onDeleteNote={handleDeleteNote}
          onAddNewNote={() => setCurrentScreen('editor')}
          onEditNote={handleEditNote}
        />
      ) : currentScreen === 'editor' ? (
        <NoteEditorScreen
          onBack={() => setCurrentScreen('listing')}
          onSave={(note) => {
            handleAddNote(note);
            setCurrentScreen('listing');
          }}
        />
      ) : (
        <NoteEditorScreen
          editingNote={editingNote}
          onBack={() => {
            setEditingNote(null);
            setCurrentScreen('listing');
          }}
          onSaveEdit={handleSaveEditedNote}
        />
      )}
    </View>
  );
}

# 📝 Notes App UI 

A beautiful and fully functional Notes Application built with **React Native** and **Expo**, featuring a stunning Japanese cherry blossom aesthetic with complete dark/light theme support, responsive design, and polished user experience.

---

## 🎯 Project Overview

This is a comprehensive Notes App UI assignment demonstrating professional mobile development practices. The app features two complete screens with intuitive note management, responsive layouts, and a carefully crafted cherry blossom color palette.

### Key Features:
- ✨ **Beautiful Cherry Blossom Theme** - Soft pinks, deep roses, and sophisticated dark mode
- 📱 **Fully Responsive** - Adapts seamlessly from phones to tablets
- 🌙 **Dark/Light Mode** - Full theme support with system detection
- ✏️ **Dual Edit Modes** - Quick inline editing and full-screen editor
- 🔍 **Real-time Search** - Filter notes instantly
- ⌨️ **Keyboard Friendly** - Proper keyboard handling on all platforms

---

## 📸 Screenshotsv

### Notes Listing Screen
![Notes Listing - Light Mode](./screenshots/listing-light.png)
![Notes Listing - Dark Mode](./screenshots/listing-dark.png)

### Note Editor & Quick Edit Modal
![Note Editor](./screenshots/editor.png)
![Edit Modal](./screenshots/modal.png)

*[Add your mobile screenshots here]*

---

## 🎬 Demo Video

📹 **Project Demo**: [YouTube Link - Add your demo video here](https://youtube.com)

*Watch the complete walkthrough of all features in action*

---

## 🛠️ Tech Stack

### Core Technologies
- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **React Hooks** - State and side-effect management

### Design & Styling
- **StyleSheet API** - Performance-optimized styles
- **useColorScheme Hook** - System theme detection
- **useWindowDimensions Hook** - Responsive breakpoints

---

## 📋 Project Structure

```
src/
├── app/
│   └── index.tsx                 # App entry point
├── components/
│   ├── notes-listing-screen.tsx  # Main notes list view
│   ├── note-editor-screen.tsx    # Full-screen editor
│   ├── note-edit-modal.tsx       # Quick edit modal
│   └── notes-app-demo.tsx        # State management container
├── constants/
│   └── cherry-blossom-theme.ts   # Theme colors & utilities
└── hooks/
    └── [existing hooks]
```

---

## 🎨 Components Used

### React Native Core Components
✅ **FlatList** - Efficient list rendering with multi-column support
✅ **TextInput** - Single-line and multiline text inputs with proper handling
✅ **Pressable** - Interactive note cards and buttons with visual feedback
✅ **Switch** - Dark/Light mode toggle with smooth animations
✅ **KeyboardAvoidingView** - Prevents keyboard overlap on iOS
✅ **ImageBackground** - Cherry blossom gradient header
✅ **SafeAreaView** - Safe rendering in notch areas
✅ **ScrollView** - Content scrolling with keyboard persistence
✅ **Modal** - Bottom slide-up edit modal
✅ **View** - Container and layout management

### Custom Components
- **NotesListingScreen** - Displays notes with search and filtering
- **NoteEditorScreen** - Create and edit notes with full keyboard support
- **NoteEditModal** - Quick inline editing modal
- **NotesAppDemo** - Main app state and navigation logic

---

## 🪝 Hooks Used

### React Native Hooks
```typescript
useColorScheme()           // Automatic light/dark theme detection
useWindowDimensions()      // Responsive layout detection
useState()                 // Component state management
useEffect()                // Side effects and initialization
useMemo()                  // Optimized note filtering
```

### Custom Implementation
- State management for notes (CRUD operations)
- Dual screen editing modes
- Theme toggling capability
- Search/filter optimization

---

## 🎯 Expectations & Requirements Met

### ✅ React Native Best Practices
- All styles created with **StyleSheet.create()**
- **StyleSheet.compose()** used for combining styles
- **StyleSheet.flatten()** used for complex style arrays
- Proper component composition and reusability
- Clean, readable code structure
- Avoided unnecessary inline styles

### ✅ Component Implementation
| Component | Status | Features |
|-----------|--------|----------|
| FlatList | ✅ | Multi-column, responsive, optimized rendering |
| TextInput | ✅ | Single/multiline, placeholder, max length |
| Pressable | ✅ | Visual feedback, long press support |
| Switch | ✅ | Smooth theme toggle |
| KeyboardAvoidingView | ✅ | iOS padding, height adjustment |
| ImageBackground | ✅ | Gradient header with opacity |

### ✅ Layout & Responsiveness
- Phone layout: Single column, full-width cards
- Tablet layout: Two-column grid, optimized spacing
- Breakpoint: 600px width
- Consistent padding and margins throughout
- Proper touch targets (minimum 44px)

### ✅ Dark/Light Theme
- System theme detection with **useColorScheme()**
- Manual toggle with **Switch** component
- Complete color palette for both themes
- Proper contrast ratios
- Smooth theme transitions

### ✅ UI/UX Quality
- Polished cherry blossom color palette
- Consistent typography hierarchy
- Smooth animations and transitions
- Visual feedback on interactions
- Professional spacing and alignment
- Clear visual hierarchy
- Intuitive user interactions

---

## 🚀 Features

### Screen 1: Notes Listing
- **Display Notes** using FlatList with responsive columns
- **Search/Filter** with real-time query matching
- **Dark/Light Toggle** with Switch component
- **Quick Edit** - Tap note to open edit modal
- **Full Screen Edit** - Long press for comprehensive editing
- **Delete Notes** from inline modal
- **Create New** - Button to start new note
- **Empty State** - Helpful messaging when no notes exist

### Screen 2: Note Editor
- **Title Input** - Single-line with character limit
- **Content Input** - Multiline with full keyboard support
- **Keyboard Handling** - KeyboardAvoidingView prevents overlap
- **ImageBackground Header** - Cherry blossom gradient
- **Save Button** - Creates or updates notes
- **Back Button** - Returns to listing
- **Responsive** - Adapts to all screen sizes

### Additional Features
- **Dual Edit Modes** - Modal for quick edits, full screen for detailed editing
- **Note Metadata** - Auto-generated timestamps and dates
- **Session Persistence** - Notes maintained during app session
- **Real-time Updates** - Instant list updates on save/delete

---

## 📥 Installation & Setup

### Prerequisites
```bash
Node.js (v14+)
npm or yarn
Expo CLI
```

### Installation
```bash
# Clone repository
git clone [your-repo-link]

# Navigate to project
cd expoinit

# Install dependencies
npm install

# Start development server
npm start

# Run on device
npm run android     # Android
npm run ios        # iOS
npm run web        # Web browser
```

---


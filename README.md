# 📝 Notes App UI 

A beautiful and fully functional Notes Application built with **React Native** and **Expo**, featuring a stunning Japanese cherry blossom aesthetic with complete dark/light theme support, responsive design, and polished user experience.

---

## 🎯 Project Overview

This is a comprehensive Notes App UI assignment demonstrating professional mobile development practices. The app features two complete screens with intuitive note management, responsive layouts, and a carefully crafted cherry blossom color palette.


## 📸 Screenshots

### Notes Listing Screen
<div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
  <img src="./note_color.jpeg" alt="Notes Listing - Light Mode" width="375" style="border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" />
  <img src="./note.jpeg" alt="Notes Listing - Dark Mode" width="375" style="border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" />
</div>

### Note Editor & Quick Edit Modal
<div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
  <img src="./note_edit.jpeg" alt="Note Editor" width="375" style="border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" />
</div>




---

## 🎬 Demo Video

📹 **Project Demo**: [YouTube Link - https://youtube.com/shorts/ZcInyK6QRtA ]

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
git clone https://github.com/ALPHALEMON2004/Notes-app-ui-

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


# LexiTech Dictionary App

A cross-platform mobile dictionary application built with **React Native (Expo)** for LexiTech Solutions Ltd, Kigali, Rwanda.

---

## Features

- **Word Search & API Integration** — Search English words via the Free Dictionary API
- **Word Details Display** — View definitions, parts of speech, phonetic spellings, and example sentences
- **Audio Pronunciation** — Tap the speaker icon to hear word pronunciation
- **Drawer Navigation** — Side drawer with full search history
- **Search History** — Persistent in-session history with duplicate prevention
- **Error Handling** — Graceful handling of 404 (word not found), network errors, and validation

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native (Expo) | Cross-platform mobile framework |
| Expo AV | Audio playback |
| Axios | HTTP API requests |
| React Navigation | Drawer + Stack navigation |
| Context API | Global state management |
| @expo/vector-icons | MaterialIcons UI icons |

---

## API

**Base URL:** `https://api.dictionaryapi.dev/api/v2/entries/en`

**Endpoint:** `GET /{word}`

**Example:** `GET /hello`

---

## Project Structure

```
DictionaryApp/
├── App.js                          # Entry point
├── app.json                        # Expo configuration
├── babel.config.js                 # Babel config
├── package.json                    # Dependencies
├── assets/                         # Images, icons
└── src/
    ├── constants/
    │   └── theme.js                # Colors, fonts, spacing
    ├── context/
    │   └── DictionaryContext.js    # Global state (search, history)
    ├── services/
    │   └── dictionaryService.js    # Axios API calls + parsing
    ├── utils/
    │   └── useAudioPlayer.js       # Audio playback hook
    ├── components/
    │   ├── AppHeader.js            # Custom header with drawer toggle
    │   ├── AudioButton.js          # Speaker/play button
    │   ├── DrawerContent.js        # Drawer with search history
    │   ├── ErrorView.js            # Error display card
    │   ├── LoadingSpinner.js       # Animated loading indicator
    │   ├── MeaningCard.js          # Collapsible meaning card
    │   └── SearchBar.js            # Search input + button
    ├── screens/
    │   ├── HomeScreen.js           # Search screen
    │   └── WordDetailScreen.js     # Word definitions screen
    └── navigation/
        └── AppNavigator.js         # Drawer + Stack navigation
```

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS or Android)

### Installation

```bash
# 1. Extract the project
unzip DictionaryApp.zip
cd DictionaryApp

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start

# 4. Scan the QR code with Expo Go (Android) or Camera (iOS)
```

### Running on Emulators

```bash
# Android emulator
npx expo start --android

# iOS simulator (macOS only)
npx expo start --ios
```

---

## Activities Completed

| Activity | Status |
|---|---|
| Activity 1: Word Search & API Integration | ✅ Complete |
| Activity 2: Display Word Details | ✅ Complete |
| Activity 3: Audio Pronunciation Feature | ✅ Complete |
| Activity 4: Drawer Navigation & Search History | ✅ Complete |
| Activity 5: Error Handling & User Feedback | ✅ Complete |

---

## Design Architecture

### Data Flow

```
User Input → SearchBar → DictionaryContext.searchWord()
                              ↓
                    dictionaryService.fetchWordDefinition() [Axios GET]
                              ↓
                    dictionaryService.parseWordData()
                              ↓
                    DictionaryContext (currentWord state)
                              ↓
                    WordDetailScreen (renders MeaningCards)
                              ↓
                    SearchHistory (stored in Context state)
```

### State Management

All global state is managed via `DictionaryContext`:
- `currentWord` — Parsed word data object
- `loading` — Boolean loading indicator
- `error` — Error info object `{ title, message, type }`
- `searchHistory` — Array of previously searched words
- `searchQuery` — Last searched query string

---

## Developed by
**LexiTech Solutions Ltd**  
Kigali City, Rwanda

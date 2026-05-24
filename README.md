# Todo App 📋

A modern, feature-rich mobile todo application built with **React Native** and **Expo**. Manage your tasks efficiently with an intuitive interface, beautiful UI, and support for light and dark themes.

## ✨ Features

- ✅ **Add Todos** - Create new tasks instantly
- ✏️ **Edit Todos** - Update task text inline
- 🗑️ **Delete Todos** - Remove individual tasks with confirmation
- ✔️ **Toggle Completion** - Mark tasks as done/incomplete
- 🌓 **Theme Support** - Switch between light and dark modes
- 📊 **Progress Tracking** - View completion statistics and progress
- 🎨 **Beautiful UI** - Gradient backgrounds and smooth animations
- 💾 **Real-time Sync** - Data persists across sessions using Convex
- 📱 **Cross-Platform** - Runs on iOS, Android, and Web

## 🏗️ Tech Stack

### Frontend

- **React Native** - Mobile UI framework
- **Expo** - Development platform and distribution
- **Expo Router** - File-based routing for React Native
- **React Navigation** - Navigation library with bottom tabs
- **TypeScript** - Static type checking for JavaScript

### Styling & UI

- **Expo Linear Gradient** - Beautiful gradient backgrounds
- **React Native Reanimated** - Smooth animations
- **Expo Vector Icons** - Icon library (Ionicons)
- **StyleSheet** - React Native styling

### State Management & Backend

- **Convex** - Backend-as-a-service for real-time sync
- **Convex React** - React bindings for Convex
- **AsyncStorage** - Persistent local storage

### Development Tools

- **ESLint** - Code linting
- **TypeScript** - Type safety
- **Expo CLI** - Development and build tools

## 📁 Project Structure

```
todo/
├── app/                          # App routing with Expo Router
│   ├── _layout.tsx              # Root layout with Convex & Theme providers
│   └── (tabs)/                  # Tab-based navigation
│       ├── _layout.tsx          # Tabs layout configuration
│       ├── index.tsx            # Todos screen (main)
│       └── settings.tsx         # Settings & theme toggle
│
├── components/                   # Reusable UI components
│   ├── DangerZone.tsx           # Reset app functionality
│   ├── EmptyState.tsx           # Empty state UI
│   ├── Header.tsx               # Header with progress
│   ├── ProgressStats.tsx        # Statistics display
│   ├── Spinner.tsx              # Loading spinner
│   └── TodoInput.tsx            # Input field for new todos
│
├── assets/
│   ├── images/                  # App icons and images
│   └── styles/
│       ├── home.style.ts        # Styles for home screen
│       └── settings.style.ts    # Styles for settings screen
│
├── hooks/
│   └── useTheme.ts              # Theme context & dark mode logic
│
├── convex/                       # Backend logic
│   ├── schema.ts                # Database schema
│   ├── todos.ts                 # Query and mutation handlers
│   ├── tsconfig.json            # TypeScript config for Convex
│   └── _generated/              # Auto-generated Convex types
│
├── app.json                      # Expo configuration
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
└── eslint.config.js             # ESLint rules
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Expo CLI** (optional, runs via npm scripts)
- **Convex Account** - Free tier available at [convex.dev](https://convex.dev)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd todo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Convex**

   ```bash
   npx convex init
   ```

   Follow the prompts to authenticate with Convex and set up your project.

4. **Configure environment variables**
   Create a `.env.local` file in the root directory:

   ```
   EXPO_PUBLIC_CONVEX_URL=<your-convex-url>
   ```

5. **Deploy Convex backend**
   ```bash
   npx convex deploy
   ```

### Running the App

**Start development server**

```bash
npm start
```

**Run on iOS**

```bash
npm run ios
```

**Run on Android**

```bash
npm run android
```

**Run on Web**

```bash
npm run web
```

## 🎯 Features in Detail

### Todo Management

- **Add Todos**: Type in the input field and tap the add button to create a new task
- **Edit Todos**: Tap the edit icon on any todo to modify its text
- **Delete Todos**: Tap the trash icon with confirmation to remove a task
- **Toggle Completion**: Tap the checkbox to mark tasks as complete/incomplete
- **Bulk Delete**: Use the "Reset App" button in settings to clear all todos at once

### Settings Screen

- **Theme Toggle**: Switch between light and dark modes with a smooth UI update
- **Progress Statistics**: View total, completed, and active tasks
- **Danger Zone**: Reset the entire app data (with confirmation)

### Visual Features

- **Progress Bar**: See completion percentage in the header
- **Gradient UI**: Beautiful linear gradients throughout the app
- **Status Indicators**: Completed tasks show a strikethrough style
- **Responsive Design**: Optimized for all device sizes
- **Safe Area Handling**: Proper layout for notched devices

## 🏗️ Architecture

### Component Hierarchy

```
RootLayout
├── ConvexProvider
└── ThemeProvider
    └── Stack
        └── TabsLayout
            ├── Index (Todos Screen)
            │   ├── Header
            │   ├── TodoInput
            │   └── FlatList of Todos
            └── Settings
                ├── ProgressStats
                ├── Theme Toggle
                └── DangerZone
```

### State Management

- **Convex Queries**: Real-time data from backend
- **Convex Mutations**: Create, update, delete operations
- **Theme Context**: Global theme state with AsyncStorage persistence
- **Local State**: Component-level state for form inputs and editing

## 📡 Convex Backend

### Database Schema

```typescript
todos: {
  text: string; // The todo task text
  isCompleted: boolean; // Completion status
}
```

### Available Mutations

- `addTodo(text)` - Create a new todo
- `toggleTodo(id)` - Toggle completion status
- `deleteTodo(id)` - Delete a specific todo
- `updateTodo(id, text)` - Update todo text
- `clearTodos()` - Delete all todos

### Available Queries

- `getTodos()` - Fetch all todos

## 🎨 Theme System

The app includes a robust theme system with light and dark modes:

### Light Mode

- Clean white surfaces
- Dark text for readability
- Subtle shadows and borders

### Dark Mode

- Dark blue-gray backgrounds
- Light text for contrast
- Subtle bright accents

### Custom Colors

Colors are centrally managed in `useTheme.ts`:

- **Primary**: #3b82f6 (light) / #60a5fa (dark)
- **Success**: #10b981 (light) / #34d399 (dark)
- **Warning**: #f59e0b (light) / #fbbf24 (dark)
- **Danger**: #ef4444 (light) / #f87171 (dark)

## 📦 Dependencies

### Core Packages

- `expo` - Development platform and native module expo
- `expo-router` - File-based routing
- `react-native` - Mobile UI framework
- `react` - JavaScript library for building UI

### Navigation

- `@react-navigation/native` - Core navigation library
- `@react-navigation/bottom-tabs` - Tab navigation
- `react-native-screens` - Native navigation components
- `react-native-safe-area-context` - Safe area handling

### Backend & Data

- `convex` - Backend-as-a-service client
- `@react-native-async-storage/async-storage` - Local storage

### UI & Styling

- `expo-linear-gradient` - Gradient components
- `@expo/vector-icons` - Icon library
- `expo-status-bar` - Status bar management

### Performance & Animation

- `react-native-reanimated` - Animation library
- `react-native-gesture-handler` - Gesture detection

## 🛠️ Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Lint code
npm run lint

# Reset project to initial state
npm run reset-project
```

## 🔄 Data Flow

1. **User Action** → Component event handler
2. **Mutation Call** → Convex mutation function
3. **Database Update** → Convex server updates todo in database
4. **Real-time Sync** → React re-renders with updated data from query
5. **UI Update** → Component re-renders with new state

## 🔐 Convex Authentication

This app uses a public Convex setup (no authentication). For production apps, consider implementing Convex authentication with:

- Email/password
- OAuth providers
- Custom JWT

## 📱 Supported Platforms

- ✅ iOS (v13+)
- ✅ Android (API level 21+)
- ✅ Web (Chrome, Safari, Firefox)

## 🐛 Troubleshooting

### Convex Connection Issues

- Verify `EXPO_PUBLIC_CONVEX_URL` in environment variables
- Run `npx convex deploy` to ensure backend is deployed
- Check Convex dashboard for any errors

### Theme Not Persisting

- Clear app cache: `npm run reset-project`
- Check AsyncStorage permissions in app.json

### TodoInput Not Working

- Ensure text is not empty before adding
- Check Convex connection in dev console
- Verify mutations are deployed

## 🎓 Learning Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Convex Documentation](https://docs.convex.dev)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [React Navigation Docs](https://reactnavigation.org)

## 📝 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

Potential features for future versions:

- Todo categories/tags
- Due dates and notifications
- Todo priorities
- Cloud backup and sync across devices
- Voice input for todos
- Analytics dashboard
- Sharing todos with others
- Recurring tasks

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ using React Native and Expo**

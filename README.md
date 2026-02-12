# Ecolab Lite

Ecolab Lite is a premium mobile companion application designed for teachers to efficiently manage their classrooms. Built with React Native and Expo, it offers a seamless experience for tracking students, attendance, and payments, all with a modern, glassmorphism-inspired design.

## 🚀 Features

- **Student Management:** Easily add, view, and manage student profiles.
- **Attendance Tracking:** Mark and monitor student attendance with an intuitive interface.
- **Payment Monitoring:** Keep track of student payments and payment status.
- **Offline-First:** All data is stored locally using SQLite, ensuring functionality without an internet connection.
- **Multi-language Support:** Fully localized in English, French, and Arabic (with RTL support).
- **Premium Design:** Features a stunning glassmorphism aesthetic with support for both Light and Dark modes.

## 🛠 Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/)
- **Database:** [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- **Localization:** [i18next](https://www.i18next.com/)
- **Icons:** [Lucide React Native](https://lucide.dev/guide/packages/lucide-react-native)

## 📦 Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/ecolab-lite.git
    cd ecolab-lite
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

## 📱 Running the App

To start the development server:

```bash
npx expo start
```

-   **Android:** Press `a` in the terminal or run `npm run android`.
-   **iOS:** Press `i` in the terminal or run `npm run ios` (requires macOS).
-   **Web:** Press `w` in the terminal or run `npm run web`.

## 📂 Project Structure

```
ecolab_lite/
├── assets/             # Images, fonts, and icons
├── src/
│   ├── components/     # Reusable UI components
│   ├── constants/      # App constants and theme colors
│   ├── i18n/           # Localization configuration and translation files
│   ├── screens/        # Screen components (Dashboard, Students, etc.)
│   ├── store/          # Zustand state stores
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Helper functions and database logic
├── App.tsx             # Main application entry point
├── app.json            # Expo configuration
├── babel.config.js     # Babel configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## 🌍 Localization

The app supports the following languages:

-   English (en)
-   French (fr)
-   Arabic (ar)

Translations are managed in `src/i18n/`.

## 🎨 Design

The application uses a **Glassmorphism** design system. The color palette is defined in `tailwind.config.js` and `src/constants/colors.ts`.

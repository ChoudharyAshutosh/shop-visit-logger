# Field Visits

An offline-first React Native app for field agents to record shop visits throughout the day. Visits are saved on the phone first, so an unreliable connection does not block the agent.

## App overview

- **Today’s visits:** shows each visit’s shop, outcome, note, time, and whether it has been sent.
- **Log a visit:** records a shop name, visit outcome, and optional note.
- **Offline storage:** saves visits in SQLite on the device. They remain available after the app closes or the phone loses signal.
- **Sending and retry:** keeps unsent visits in a local queue, retries when a connection returns or the app resumes, and lets the agent retry a failed visit manually. Repeated taps on Save are guarded against creating duplicate visits.
- **Navigation and screen data:** React Navigation native stack moves between the two screens; TanStack Query handles loading and save state.

The send operation is currently a local stub in `src/sync/syncEndpoint.ts`. It checks connectivity and simulates a request. Replace it with the real API client when an endpoint is available.

## App demo

[Watch the app screen recording](assets/app-video.mp4).

## First-time setup

Run these commands from the project root.

### 1. Install the development tools

- Node.js 22.11 or newer and npm.
- For iOS: macOS, Xcode, and an iOS simulator or connected device.
- For Android: JDK 17, Android Studio with the Android SDK, and an Android emulator or connected device. Configure `ANDROID_HOME` for your SDK location.

See the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment) for platform-specific installation steps.

### 2. Install JavaScript dependencies

```sh
npm install
```

The `postinstall` step applies the committed `patch-package` fix for `react-native-sqlite-storage`. It adds the Swift Package Manager manifest needed by this project’s iOS setup and fixes the library’s Android repository configuration.

### 3. Prepare iOS packages

This project uses Swift Package Manager for iOS. After installing dependencies, generate/update the native package links:

```sh
npx react-native spm update
```

Do not run `pod install` for this project; the iOS project is configured for Swift Package Manager.

## Run the app

### 1. Start Metro

In a terminal at the project root:

```sh
npm start
```

Leave Metro running while using the app.

### 2. Build and launch on a device or simulator

Open a second terminal at the project root and run one of:

```sh
npm run ios
```

```sh
npm run android
```

Start the selected simulator/emulator first, or connect a device with developer mode enabled. iOS builds require Xcode on macOS; Android builds require Android Studio, the SDK, and a configured JDK.

## Code layout

- `src/screens/` — today’s visits and the visit form.
- `src/components/` — reusable screen components; styles are kept in separate `.styles.ts` files.
- `src/data/` — SQLite initialization, visit repository, and TanStack Query hooks.
- `src/sync/` — connectivity monitoring, queued sending, retry timing, and the endpoint stub.
- `src/navigation/` — typed native-stack navigation.

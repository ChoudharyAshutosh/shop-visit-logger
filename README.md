# Field Visits

A bare React Native app for field agents to record shop visits, including when they have no internet connection.

## What it does

- Shows today’s visits and whether each one has been sent.
- Saves each visit to SQLite on the phone before attempting to send it.
- Keeps unsent visits in a durable queue across app restarts.
- Retries after the connection returns, when the app is reopened, and with increasing delays after repeated failures. A visit can also be retried manually.
- Prevents repeated taps on **Save visit** from creating duplicate entries.

The send service is currently a local stub. It checks the device’s network state and simulates a short request; replace `src/sync/syncEndpoint.ts` with the real API client when an endpoint is available. The visit ID should be sent as an idempotency key so server retries cannot create duplicate visits.

## Run the app

Install dependencies, then start Metro:

```sh
npm install
npm start
```

In a second terminal, launch an iOS simulator or Android emulator:

```sh
npm run ios
# or
npm run android
```

Native development tools are required for the selected platform (Xcode for iOS, Android Studio and an emulator/device for Android).

## Project structure

- `src/data/` — SQLite setup, visit repository, and TanStack Query hooks.
- `src/screens/` — the today list and visit form.
- `src/components/` — reusable screen components. Each component has a separate `.styles.ts` file.
- `src/sync/` — network-aware sync queue, retry timing, and replaceable endpoint stub.
- `src/navigation/` — typed React Navigation native stack.

# STOCKMACHINE Mobile

[![AI Ready](https://img.shields.io/badge/AI--Ready-yes-brightgreen?style=flat)](https://github.com/johnpapa/ai-ready)

Expo (SDK 57) and React Native app for STOCKMACHINE. Android APKs are published
as GitHub Releases of this repository; iOS has a build workflow but no published
release yet.

The full feature matrix (web, desktop, mobile), plan limits and MVP status are
in [`../MVP.md`](../MVP.md) in the StockMachine workspace folder.

## Features

- Sign up, sign in, password reset and change, and email confirmation (a
  dashboard banner asks for the emailed code until it is entered).
- Organizations, locations and member invitations.
- Products (with camera barcode scanning), categories, shelves, racks and
  suppliers.
- Stock entry and withdrawal, history and dashboard.
- Offline queue: changes made without a connection are sent when it returns.
- Plan upgrade through Stripe checkout.
- Five languages (en, es, fr, ja, ru) and light and dark themes.

Not on mobile by design: spreadsheet import and export, catalog backups and
Google Drive sync (use web or desktop). See `MVP.md`.

## Setup

Use the [Expo SDK 57 documentation](https://docs.expo.dev/versions/v57.0.0/) for
version-specific behavior.

```bash
cp .env.example .env   # EXPO_PUBLIC_API_URL
npm ci
npm start
```

Local Android release build (generates the native project first):

```bash
npm run prebuild
npm run build-android
```

## Validation

```bash
npm test
npx tsc --noEmit
```

## Releases

Pushing a `v*` tag runs `.github/workflows/release-mobile.yml`: it sets the app
version from the tag, builds the Android APKs and publishes a GitHub Release.
Merge to `master` first, then tag (for example `v1.1.3`). iOS builds run from
`release-ios.yml` by hand.

## Contributing

Create a focused branch and use Expo SDK 57-compatible APIs. Keep API work in
feature modules, tokens in SecureStore, navigation keys centralized, and visible
text in all five locale files. Run the validation commands above before opening
a pull request and describe native or cross-client impact.

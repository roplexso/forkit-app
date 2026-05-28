# ForkIt 🍴

A recipe browsing app built with React Native and Expo.

## Features

- Browse 6 curated recipes with full details
- Search across title, category and description
- Filter by cuisine category
- Save favourites (persisted across sessions)
- Custom typography with Playfair Display + Inter

## Tech Stack

- React Native + Expo SDK 54
- Expo Router (file-based navigation)
- AsyncStorage (persistent storage)
- React Context API (global state)
- TypeScript
- @expo-google-fonts

## Screens

| Screen     | Description                             |
| ---------- | --------------------------------------- |
| Home       | Browse all recipes with search + filter |
| Detail     | Full recipe with ingredients and steps  |
| Favourites | Saved recipes, persisted on device      |

## What I learned

- Difference between FlatList and ScrollView
- File-based routing with Expo Router
- React Context + AsyncStorage for persistent state
- Custom fonts with expo-font
- Cross-platform styling (iOS + Android shadows)

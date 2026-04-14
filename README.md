# Mama Dearizt

A one-shot MVP for a bar management, training, and social app, themed after
the "Mama Dearest" dive bar in Austin, TX: 70s wood paneling, neon accents,
dark mode by default.

Built with **Expo (React Native)**, **NativeWind v4** (Tailwind for RN),
**React Navigation**, and **TypeScript**.

No real backend — all state is mock data in React Context.

## Getting started

```bash
npm install
npx expo start
```

Press `i` for iOS simulator, `a` for Android emulator, or scan the QR in Expo Go.

## Demo roles

On the login screen pick one of four demo roles — each has a different
slice of the app:

| Role    | Schedule         | Drinks   | Add Drinks | Social | Calendar Sync |
| ------- | ---------------- | -------- | ---------- | ------ | ------------- |
| Admin   | full             | yes      | yes        | yes    | yes           |
| Manager | full             | yes      | yes        | yes    | yes           |
| Staff   | full             | view     | no         | no     | yes           |
| Band    | **own gigs only** | hidden  | no         | no     | yes           |

## Features (MVP scope)

1. **Unified Schedule** — shifts, special events, and live bands merged
   into one chronological feed with a prominent "Sync to Calendar" toast.
2. **Drink Bible** — searchable freeform recipe list + inline Add-Drink form
   (four big text inputs: name / ingredients / structure / garnish).
3. **Social Engine** — pick a highlight (band or drink), tap Generate Post,
   get a mock vintage image card + laid-back dive-bar caption.
4. **Role-based tabs** — tabs appear/disappear based on the active role.

## Project layout

```
src/
  components/   reusable UI (Button, EventCard, DrinkCard, Toast, …)
  context/      Auth, Drinks, Schedule providers (all mock state)
  data/         seed mock data (users, drinks, events)
  navigation/   React Navigation stack + bottom tabs
  screens/      Login, Schedule, Drinks, Social, Profile
  theme/        (Tailwind config holds the palette)
  types/        shared TypeScript interfaces
  utils/        permissions helpers (one source of truth)
App.tsx         provider stack + navigator root
tailwind.config.js  mahogany / whiskey / neon palette + oversized type
```

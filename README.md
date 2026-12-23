# Telegram UI Clone — React Native & Expo

A **local, educational UI prototype** recreating 20 Telegram-inspired screens for the *Course Project: Recreate 20 Telegram Screens Using React Native and AI*.

> **Disclaimer:** This is not the official Telegram app. It does not connect to Telegram servers, send real SMS messages, or use a backend. Names, contacts, conversations, channels, groups, and media are fictional/sample content.

## Technology

- React Native + TypeScript
- Expo SDK 58 and Expo Router (file-based navigation)
- React Context for shared app state
- `@react-native-async-storage/async-storage` for on-device persistence
- `@expo/vector-icons` for icons

## Getting started

**Prerequisites:** Node.js, npm, and Expo Go on an Android device (or a compatible emulator).

```bash
npm install
npx expo start
```

Open the QR code with Expo Go. Keep the computer and phone on a network that can connect to the development server.

### Demo sign-in

1. Tap **Start Messaging**.
2. Select a sample country/dialing code and enter a sample phone number.
3. Tap **Continue**.
4. Enter the **fixed demo verification code: `12345`**.
5. The app opens the chat list. **No SMS is sent.**

## All 20 screens

| # | Screen | Main interaction |
|---|---|---|
| 1 | Welcome | Start Messaging |
| 2 | Phone Number | Country/dialing code and Continue |
| 3 | Verification Code | Demo code `12345`, edit number |
| 4 | Chat List | Chats, groups, channels, unread/muted/pinned, navigation |
| 5 | Global Search | Filter sample chats and messages |
| 6 | Contacts | Alphabetical list; open private chats |
| 7 | New Message | New Group, New Channel, contacts |
| 8 | Private Chat | Send local messages; open profile |
| 9 | Contact Profile | Details, notifications, shared media |
| 10 | Shared Media | Media, Files, Links tabs |
| 11 | Media Viewer | Full-size sample image; move between images |
| 12 | Group Chat | Participants, date separators, local messages |
| 13 | Group Information | Group details, admin, members, sample shared photos |
| 14 | New Group — Select Members | Search/select contacts and Next |
| 15 | New Group — Group Details | Name, members, Create |
| 16 | Channel Feed | Sample posts, views, reactions |
| 17 | Channel Information | Description, public-link sample, notifications |
| 18 | New Channel | Create a local demo channel |
| 19 | Settings | Demo account information and appearance link |
| 20 | Chat Appearance | Light/dark, accent colors, text-size live preview |

## How the prototype stores data

The app uses separate React Context providers for private chats, groups, channels, and appearance settings. Each provider saves its local demo state through AsyncStorage. Messages and groups are **not synchronized with Telegram or any cloud service**.

### Important media note

Some sample media images load from `picsum.photos` and require internet access. Chat, group, channel, and appearance data are stored on the device, but the Expo Go development build still requires connectivity to the running development server. **Before final submission, add and commit suitable local sample images in `assets/`** if the assignment requires sample assets or the demo must work without remote image downloads.

## Project layout

```text
src/
  app/                  Expo Router screens and route folders
  data/                 Fictional chats and sample media definitions
  state/                ChatContext, GroupContext, ChannelContext,
                        AppearanceContext
assets/                 Expo/project static assets
```

## Validation

From the project root, run:

```bash
npx tsc --noEmit
npx expo-doctor
npx expo start -c
```

Then perform a device walkthrough of all 20 screens and verify navigation, local message sending, creation of groups/channels, and saved appearance preferences.

## AI-assisted development

ChatGPT was used during implementation, code troubleshooting, and UI refinement. See [`AI_USAGE.md`](./AI_USAGE.md) for a documented example of an actual prompt, the AI-generated changes, and how they were tested.

## Course demonstration and submission

- Record **one narrated screen-capture video in the student's own voice** demonstrating all 20 screens on a phone or emulator.
- Show source code for a reusable interface component and explain how it produces the UI.
- Show one real AI prompt, its output, and any modifications/adaptations.
- Submit **two links**: the GitHub repository and a YouTube video (Unlisted is allowed).
- Verify both links open without requiring special access.

## Notes

- Created for coursework and educational demonstration only.
- Placeholder avatars and emoji are UI assets, not real user profile photographs.
- Replace remote sample images with local sample assets if the demonstration must work entirely offline.

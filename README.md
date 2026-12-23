# Homin · Гомін

**Stay close. Stay clear. / Говори по-людськи.**

Interactive, mobile-first browser concept for a calm Ukrainian messenger with a multilingual interface. The application is designed to run directly on GitHub Pages without build steps or dependencies.

## Launch

- Open the repository's GitHub Pages URL.
- iPhone: open the site in Safari → Share → Add to Home Screen.
- On Android or desktop, use the browser's Install app shortcut if available.
- Locally, run `python3 -m http.server 8080` from the project folder, then visit `http://localhost:8080/`.

The first visit requires Internet access. On supported browsers, the service worker caches the static app shell for subsequent offline use.

## Explore the prototype

- **Chats:** editable messages, replies, reactions, pinned/muted conversations, unread filters, custom spaces, polls, context threads, reply-later flags, file attachments and simulated replies. Voice messages can be demonstrated using example audio or local device recording when available.
- **Circles:** private community mockups with discussion, local files, shared events, attendance, tasks, polls and photo albums.
- **Updates:** channel discovery, stories, feed reactions, saved posts, comments, fictional places and local creator drafts.
- **Calls:** simulated audio and video call screens, ringtone, keypad, in-call controls and call history.
- **Me:** profile, soft status, Quiet Mode, notification/privacy controls, light/dark/system theme, a local note/file Vault preview and export/reset controls.
- **Language:** Українська / English / Polski / Deutsch / Français / Español. The interface and demo content change language; user-authored content remains as entered.

Avatars and illustrative city/travel imagery are AI-generated for this prototype; they are not verified photos of real people or documentary photographs.

## What this is (and isn't)

This is an interactive prototype. Example contacts, calls, conversations, communities and replies are fictional. No server, account authentication, real peer-to-peer messaging, real call connection, or end-to-end encryption is implemented. Any AI-like tools are demonstration logic, not a live AI service. The interface previews privacy controls and Vault features, but it is not a secure vault and should not be used for sensitive data. Interactions are saved locally on the current browser; deleting site data resets the demo.

## Deploy

Upload these files to the root of a dedicated GitHub repository. Under **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`. Relative paths support GitHub's project Pages URLs.

For a new release, update the service worker cache version in `sw.js`. Keep private data, API keys and credentials out of the public repository.

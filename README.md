# Homin 3.0 · Гомін

**Stay close. Stay clear. / Говори по-людськи.**

Interactive, mobile-first browser concept for a calm Ukrainian messenger with a multilingual interface. The application is designed to run directly on GitHub Pages without build steps or dependencies.

## Launch

- Open the repository's GitHub Pages URL.
- iPhone: open the site in Safari → Share → Add to Home Screen.
- On Android or desktop, use the browser's Install app shortcut if available.
- Locally, run `python3 -m http.server 8080` from the project folder, then visit `http://localhost:8080/`.

The first visit requires Internet access. On supported browsers, the service worker caches the static app shell for subsequent offline use.

## What's new in 3.0

- Completely refreshed app design, refined mobile and desktop messaging interfaces.
- Context-aware simulated replies that use local conversation content instead of repeating one generic response; the contact is fictional and the reply engine is not a live AI service.
- Actual **local camera self-preview** in the simulated video call. Tap the camera control to explicitly request permission; a secure context (HTTPS or localhost), a supported browser, and device camera permission are required. On iPhone, use Safari and allow camera access if you choose. Turning the preview off, ending the call, or hiding the app stops the local camera. Other participants and the call itself remain entirely simulated.

No camera video is transmitted to other people, recorded, or stored by Homin. Microphone controls remain visual simulation. This feature is optional and can be used without enabling the camera.

## What's new in 2.0

- Redesigned visual identity and a more expressive interface, including eight colour themes, individual accent colours, compact and comfortable density, and reduced-motion controls.
- An interactive **Homin Intelligence** panel with a step-by-step processing preview, local unread digest, rule-based rewriting, six-language phrase-dictionary translation, date/time extraction and event creation, and summaries of example transcripts. It never sends content to an AI service; unsupported phrases are explicitly marked and not fabricated.
- Stories you can create, view, react to, and delete locally, with a 24-hour lifetime. Simulated voice rooms inside Circles, with participant roles and room history.
- Incoming and group call demonstrations, participant tiles, reactions, and richer local call history.
- Profile photo and cover customisation, plus a shared media gallery.
- Scheduled local messages with cancellation and delivery while the app is open or the next time it opens; advanced message search by conversation, sender, type and date; stickers and animated stickers; one-to-one/shared media views; swipe-to-reply and long-press message actions.

Existing 1.0 and 2.0 local browser state is retained on update. The local data format is extended without requiring an account or server.

## Explore the prototype

- **Chats:** editable messages, replies, reactions, pinned/muted conversations, unread filters, custom spaces, polls, context threads, reply-later flags, file attachments and simulated replies. Voice messages can be demonstrated using example audio or local device recording when explicitly requested and available.
- **Circles:** private community mockups with discussion, local files, shared events, attendance, tasks, polls and photo albums.
- **Updates:** channel discovery, stories, feed reactions, saved posts, comments, fictional places and local creator drafts.
- **Calls:** simulated audio and video call screens with optional real local camera preview, ringtone, keypad, in-call controls and call history.
- **Me:** profile, soft status, Quiet Mode, notification/privacy controls, light/dark/system theme, a local note/file Vault preview and export/reset controls.
- **Language:** Українська / English / Polski / Deutsch / Français / Español. The interface and demo content change language; user-authored content remains as entered.

Avatars and illustrative city/travel imagery are AI-generated for this prototype; they are not verified photos of real people or documentary photographs.

## What this is (and isn't)

This is an interactive prototype. Example contacts, calls, conversations, communities and replies are fictional. No server, account authentication, real peer-to-peer messaging, real call connection, or end-to-end encryption is implemented. Any AI-like tools are demonstration logic, not a live AI service. Dictionary translation does not translate arbitrary text; event extraction and text revision are simple local rules that require review. The interface previews privacy controls and Vault features, but it is not a secure vault and should not be used for sensitive data. Interactions are saved locally on the current browser; deleting site data resets the demo.

## Production roadmap

The current GitHub Pages release is deliberately browser-local. A production messenger would require separate, carefully designed services and an audited security model:

1. Real account registration, authenticated sessions, recovery, consent, account deletion, contact controls and abuse protection.
2. A message store and authenticated delivery service with reliable queues, acknowledgements, notifications and multi-device synchronization.
3. WebRTC calls with authenticated signaling, STUN/TURN infrastructure and permission handling.
4. Encrypted local storage, independent review of an established end-to-end encryption protocol, proper key distribution and verification, device revocation, secure backups, and security audits.
5. Accessibility, load and penetration testing, retention/privacy controls, moderation, deployment monitoring and operational incident response.

Those services are **not implemented** in this demo. Do not use Homin 3.0 for confidential communication or send sensitive documents to its local Vault preview.

## Deploy

Upload these files to the root of a dedicated GitHub repository. Under **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`. Relative paths support GitHub's project Pages URLs.

For a new release, update the service worker cache version in `sw.js`. Keep private data, API keys and credentials out of the public repository.

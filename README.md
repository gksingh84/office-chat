# Office-ChatBox 🏢🔒 — Secret Ephemeral Web Messenger

**Office-ChatBox** is a privacy-focused, passkey-protected instant messaging web application designed for office colleagues and friends. It runs in any web browser and allows team members to chat securely over the internet or local office network.

---

## ⚡ Key Features

1. **🔐 Secret Passkey Access**:
   - Only users who possess the master secret passkey can enter and use the app.
   - Access passkey is verified before any chat data or socket stream is unlocked.

2. **🛡️ End-to-End Encryption (E2EE)**:
   - **Zero Plaintext on Server**: Powered by native browser Web Crypto API (`SubtleCrypto`). All message texts, attachments, and voice notes are encrypted in the user's browser before transmission over WebSockets.
   - **Room Encryption**: Uses **AES-256-GCM** with **PBKDF2** key derivation (100,000 iterations + SHA-256).
   - **1-on-1 Direct Messaging**: Uses **ECDH (Elliptic-Curve Diffie-Hellman P-256)** key exchange to derive shared AES-256 keys.
   - **Visual Verification**: Displays a green `🔒 E2EE Encrypted` badge in the header and lock tags on encrypted messages.

3. **🙈 Complete Privacy ("No user should see other users' chats")**:
   - **Private Lounges**: Create custom rooms with optional extra PIN passkeys. Users in Room A cannot view or sniff messages from Room B.
   - **1-on-1 Direct Messaging**: Click any online colleague's alias to initiate a private, isolated 1-on-1 session.

3. **🔥 100% In-Memory Ephemeral Storage**:
   - Zero database logs, zero disk persistence.
   - All messages live strictly in temporary server RAM.
   - **Auto-Delete**: When the application or browser tab is closed, or a room empties, history vanishes forever.
   - **"Burn History" Button**: Immediately purges the room message buffer for all participants.

4. **🪟 Desktop Pop-out Floating Mini Window Mode**:
   - Launch as a compact floating widget window (`430px × 720px`) outside your regular browser tabs.
   - PWA Installable directly to your Windows/Mac Desktop.

5. **✨ Modern Light Theme Aesthetics**:
   - Clean, light slate canvas with ambient soft pastel Orbs and royal indigo & violet accents designed for high office legibility.
   - Supports text, emojis, quick reactions, **ephemeral image attachments**, and **in-browser voice note audio recording**.

---

## 🚀 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Application
```bash
npm start
```

### 3. Open in Browser
Open your browser and navigate to:
```
http://localhost:3000
```
- **Default Secret Passkey**: `passkey4321`

---

## 🌐 How to Share over the Internet with Colleagues

### Option A: Free 24/7 Web Hosting (Render / Glitch)
1. Push this folder to your GitHub repository.
2. Deploy on [Render.com](https://render.com) (Free Web Service) or [Glitch.com](https://glitch.com).
3. Set Environment Variable `PASSKEY` = `your_office_secret_passkey`.
4. Render provides a live HTTPS link (e.g. `https://office-chatbox.onrender.com`). Send it to your colleagues!

### Option B: Instant Local Tunnel
While `npm start` is running, open a second terminal and run:
```bash
npx localtunnel --port 3000
```
Share the generated link (e.g., `https://xxxx.loca.lt`) with your friends!

---

## 🛡️ User Guide & Data Safety

- **Locked before it leaves your screen (Double Protection)**: Every message, voice note, and file you send on `https://office-chat-bot.duckdns.org` is scrambled inside your browser *before* it leaves your device, and sent over a secure `https://` connection—so only the people in your chat can unlock and read it.
- **Never read or saved on the server**: Neither AWS nor anyone on the network can see your messages or open your shared documents. The server only passes along scrambled data, and **no messages or files are ever saved to a hard drive or database**.
- **Any file up to 10 MB**: Share any file type up to 10 MB per file in temporary memory.

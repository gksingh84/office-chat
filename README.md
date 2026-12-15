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

- **Double encryption on `https://`**: With `https://office-chat-bot.duckdns.org`, messages and documents are encrypted in the browser before leaving the device using **E2EE** (**AES-256-GCM** via Web Crypto API in `public/js/e2ee.js`, plus **ECDH P-256** for 1-on-1 DMs) and wrapped in **HTTPS/WSS TLS**.
- **Zero plaintext on AWS**: Neither AWS nor anyone intercepting traffic sees the readable text or documents—only encrypted payloads—and no chat files are written to AWS disk or any database.
- **Strict local office option**: If your company policy forbids data from leaving your office network at all, then instead of AWS, run `npm start` on a PC inside your office Wi-Fi/LAN so traffic stays strictly local.

# Remote Typer

> Type on your phone, see it on your computer instantly.

Turn your phone into a wireless keyboard for your computer. Perfect for presentations, coding from a distance, or when your keyboard is out of reach.

## Features

- 📱 **Mobile-First**: Clean, responsive web interface
- ⚡ **Real-time**: Instant synchronization with smart diff algorithm
- 🔄 **Anti-Duplicate**: Prevents text repetition with debouncing
- 🎯 **Always On Top**: Desktop window stays visible
- 🚫 **No Installation**: Works with any phone browser

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
npm start
```

### 3. Expose to Internet

```bash
cloudflared tunnel --url http://localhost:3000
```

### 4. Connect Your Phone

Open the tunnel URL on your phone and start typing.

## How It Works

```
Phone Browser → WebSocket → Electron App → System Keyboard
```

The app compares text differences and simulates the exact keystrokes needed to transform the current text into the new text.

## Usage

- Type in your phone's browser
- Text appears on your computer after 300ms delay
- Press `Ctrl+R` in the desktop app to reset state
- Desktop window stays always on top

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS
- **Backend**: Node.js + Socket.IO + Express
- **Desktop**: Electron + node-key-sender
- **Tunnel**: Cloudflare Tunnel

## License

MIT

---

_Made for those moments when your keyboard is just too far away._

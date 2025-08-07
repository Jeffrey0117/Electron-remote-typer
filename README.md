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

### 1. Prerequisites

**Java Runtime Environment (JRE) is required** - `node-key-sender` uses Java internally to simulate keyboard input.

```bash
java -version  # Verify Java is installed
```

If Java is not installed, download it from [Oracle](https://www.oracle.com/java/technologies/javase-jre8-downloads.html) or [OpenJDK](https://openjdk.org/).

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

### 4. Expose to Internet

```bash
cloudflared tunnel --url http://localhost:3000
```

### 5. Connect Your Phone

Open the tunnel URL on your phone and start typing.

## How It Works

```
Phone Browser → WebSocket → Electron App → node-key-sender → Java JAR → System Keyboard
```

The app compares text differences and simulates the exact keystrokes needed to transform the current text into the new text. Keyboard simulation is handled by a Java process internally.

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

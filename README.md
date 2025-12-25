# StreamDock Zoom Plugin

> **Quick access to Zoom meeting controls from your stream deck**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## Features

One-tap access to all essential Zoom controls:

| Action | Shortcut (Mac) | Shortcut (Win) |
|--------|----------------|----------------|
| Mute/Unmute | ⌘⇧A | Alt+A |
| Start/Stop Video | ⌘⇧V | Alt+V |
| Screen Share | ⌘⇧S | Alt+S |
| Start Recording | ⌘⇧R | Alt+R |
| Pause Recording | ⌘⇧P | Alt+P |
| Participants | ⌘U | Alt+U |
| Chat | ⌘⇧H | Alt+H |
| Raise Hand | ⌥Y | Alt+Y |
| Full Screen | ⌘⇧F | Alt+F |
| Toggle View | ⌘⇧W | Alt+W |
| Leave Meeting | ⌘W | Alt+Q |
| Invite | ⌘I | Alt+I |

---

## Supported Devices

Works with any device using StreamDock software:

- **Fifine AmpliGame D6**
- **Ajazz AKP153**
- **Mirabox StreamDock**
- **VSDinside devices**
- And similar StreamDock-compatible devices

Also works with **Elgato Stream Deck** (same plugin format).

---

## Installation

### StreamDock (Fifine/Ajazz/Mirabox)

1. Download the latest release
2. Copy `com.smereddy.zoom.sdPlugin` folder to:
   - **Windows**: `%appdata%\HotSpot\StreamDock\plugins\`
   - **macOS**: `~/Library/Application Support/HotSpot/StreamDock/plugins/`
3. Restart StreamDock software
4. Find "Zoom Controls" in the action list

### Elgato Stream Deck

1. Download the latest release
2. Double-click the `.streamDeckPlugin` file to install
3. Find "Zoom Controls" in the action list

---

## Requirements

- **macOS**: 10.15+ (Catalina or later)
- **Windows**: 10 or later
- **Zoom**: Desktop app installed
- **Accessibility**: macOS requires Accessibility permission for keystroke injection

### macOS Accessibility Setup

1. Open **System Settings** → **Privacy & Security** → **Accessibility**
2. Add your StreamDock software to the allowed list
3. Restart the StreamDock software

---

## How It Works

The plugin sends keyboard shortcuts to Zoom when you press a button:

```
Button Press → Plugin receives keyDown event → AppleScript/PowerShell sends keystroke → Zoom responds
```

No Zoom API integration needed - just keyboard shortcuts that work with any Zoom version.

---

## Building from Source

```bash
# Clone the repo
git clone https://github.com/smereddy/streamdock-zoom-plugin.git
cd streamdock-zoom-plugin

# Install dependencies
cd com.smereddy.zoom.sdPlugin/plugin
npm install

# Copy to plugins folder (macOS)
cp -r ../com.smereddy.zoom.sdPlugin ~/Library/Application\ Support/HotSpot/StreamDock/plugins/
```

---

## Related Projects

| Project | Description |
|---------|-------------|
| [StreamDeck to AmpliGame Port](https://github.com/smereddy/streamdeck-ampligame-port-macos) | Migrate Stream Deck plugins to AmpliGame |
| [StreamDeck Bitwarden](https://github.com/smereddy/streamdeck-bitwarden-macos) | One-tap password/TOTP entry |

---

## Contributing

PRs welcome! Ideas for improvement:
- Add more Zoom actions
- Improve icons
- Add action states (muted/unmuted indicator)
- Add settings UI

## License

MIT

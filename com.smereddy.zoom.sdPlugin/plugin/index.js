/**
 * Zoom Controls Plugin for StreamDock/Stream Deck
 * Sends keyboard shortcuts to control Zoom meetings
 */

const { exec } = require('child_process');
const WebSocket = require('ws');

// Zoom keyboard shortcuts for macOS
const ZOOM_SHORTCUTS = {
  'com.smereddy.zoom.mute': { mac: 'command+shift+a', win: 'alt+a' },
  'com.smereddy.zoom.video': { mac: 'command+shift+v', win: 'alt+v' },
  'com.smereddy.zoom.screenshare': { mac: 'command+shift+s', win: 'alt+s' },
  'com.smereddy.zoom.record': { mac: 'command+shift+r', win: 'alt+r' },
  'com.smereddy.zoom.pauserecord': { mac: 'command+shift+p', win: 'alt+p' },
  'com.smereddy.zoom.participants': { mac: 'command+u', win: 'alt+u' },
  'com.smereddy.zoom.chat': { mac: 'command+shift+h', win: 'alt+h' },
  'com.smereddy.zoom.raisehand': { mac: 'option+y', win: 'alt+y' },
  'com.smereddy.zoom.fullscreen': { mac: 'command+shift+f', win: 'alt+f' },
  'com.smereddy.zoom.view': { mac: 'command+shift+w', win: 'alt+w' },
  'com.smereddy.zoom.leave': { mac: 'command+w', win: 'alt+q' },
  'com.smereddy.zoom.invite': { mac: 'command+i', win: 'alt+i' }
};

const isMac = process.platform === 'darwin';

/**
 * Send keyboard shortcut using AppleScript (macOS) or PowerShell (Windows)
 */
function sendKeystroke(actionId) {
  const shortcut = ZOOM_SHORTCUTS[actionId];
  if (!shortcut) {
    console.error(`Unknown action: ${actionId}`);
    return;
  }

  if (isMac) {
    sendMacKeystroke(shortcut.mac);
  } else {
    sendWindowsKeystroke(shortcut.win);
  }
}

/**
 * Send keystroke on macOS using AppleScript
 */
function sendMacKeystroke(shortcut) {
  // Parse the shortcut string
  const parts = shortcut.toLowerCase().split('+');
  const key = parts.pop();
  const modifiers = parts;

  // Build AppleScript modifiers
  const asModifiers = modifiers.map(mod => {
    switch (mod) {
      case 'command': return 'command down';
      case 'shift': return 'shift down';
      case 'option': return 'option down';
      case 'control': return 'control down';
      default: return '';
    }
  }).filter(Boolean).join(', ');

  const script = asModifiers
    ? `tell application "System Events" to keystroke "${key}" using {${asModifiers}}`
    : `tell application "System Events" to keystroke "${key}"`;

  exec(`osascript -e '${script}'`, (error) => {
    if (error) {
      console.error(`Failed to send keystroke: ${error.message}`);
    }
  });
}

/**
 * Send keystroke on Windows using PowerShell
 */
function sendWindowsKeystroke(shortcut) {
  // Parse the shortcut string
  const parts = shortcut.toLowerCase().split('+');
  const key = parts.pop();
  const modifiers = parts;

  // Build SendKeys string
  let sendKeys = '';
  if (modifiers.includes('alt')) sendKeys += '%';
  if (modifiers.includes('control') || modifiers.includes('ctrl')) sendKeys += '^';
  if (modifiers.includes('shift')) sendKeys += '+';
  sendKeys += key.toUpperCase();

  const psCommand = `powershell -Command "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('${sendKeys}')"`;

  exec(psCommand, (error) => {
    if (error) {
      console.error(`Failed to send keystroke: ${error.message}`);
    }
  });
}

// StreamDock WebSocket connection
class ZoomPlugin {
  constructor() {
    this.ws = null;
    this.port = null;
    this.uuid = null;
    this.registerEvent = null;
    this.info = null;
  }

  connect() {
    // Parse command line arguments
    const args = process.argv.slice(2);
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-port') this.port = args[i + 1];
      if (args[i] === '-pluginUUID') this.uuid = args[i + 1];
      if (args[i] === '-registerEvent') this.registerEvent = args[i + 1];
      if (args[i] === '-info') this.info = JSON.parse(args[i + 1]);
    }

    if (!this.port) {
      console.error('No port specified');
      return;
    }

    this.ws = new WebSocket(`ws://127.0.0.1:${this.port}`);

    this.ws.on('open', () => {
      console.log('Connected to StreamDock');
      this.register();
    });

    this.ws.on('message', (data) => {
      const message = JSON.parse(data);
      this.handleMessage(message);
    });

    this.ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    this.ws.on('close', () => {
      console.log('Disconnected from StreamDock');
    });
  }

  register() {
    const registerMessage = {
      event: this.registerEvent,
      uuid: this.uuid
    };
    this.ws.send(JSON.stringify(registerMessage));
  }

  handleMessage(message) {
    const { event, action, context, payload } = message;

    switch (event) {
      case 'keyDown':
        console.log(`Key pressed: ${action}`);
        sendKeystroke(action);
        break;

      case 'willAppear':
        console.log(`Action appeared: ${action}`);
        break;

      case 'willDisappear':
        console.log(`Action disappeared: ${action}`);
        break;

      default:
        console.log(`Unhandled event: ${event}`);
    }
  }

  send(event, context, payload = {}) {
    const message = { event, context, payload };
    this.ws.send(JSON.stringify(message));
  }
}

// Start the plugin
const plugin = new ZoomPlugin();
plugin.connect();

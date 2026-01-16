# Chrome Encoder

A Chrome extension that encodes web pages as base64 data URLs, replicating an iOS Shortcuts workflow.

## Features

- **One-click encoding**: Click the extension icon or use keyboard shortcut to encode the current page
- **Context menu integration**: Right-click on any page or link to encode it
- **Keyboard shortcut**: Press `Ctrl+Shift+E` (Windows/Linux) or `Cmd+Shift+E` (Mac) to encode the current page
- **Opens in new tab**: Encoded page opens as a `data:text/html;base64,...` URL

## How It Works

1. Receives a URL (from current tab, context menu, or link)
2. Fetches the HTML content of that URL
3. Encodes the content using base64
4. Opens a new tab with the encoded data URL: `data:text/html;base64,[encoded content]`

This mirrors the iOS Shortcuts workflow:
- Receive URLs → Get contents → Encode with base64 → Open URL

## Installation

### Load Unpacked Extension (Development)

1. Clone this repository or download the files
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the `Chrome-Encoder` directory
6. The extension is now installed and ready to use!

### Usage

#### Method 1: Extension Icon
- Click the Chrome Encoder icon in your toolbar
- Current page will be encoded and opened in a new tab

#### Method 2: Keyboard Shortcut
- Press `Ctrl+Shift+E` (Windows/Linux) or `Cmd+Shift+E` (Mac)
- Current page will be encoded and opened in a new tab

#### Method 3: Context Menu
- Right-click on any page and select "Encode this page"
- Or right-click on any link and select "Encode linked page"

## Technical Details

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Permissions**:
  - `activeTab`: Access current tab
  - `contextMenus`: Add right-click menu options
  - `scripting`: Required for certain operations
  - `<all_urls>`: Fetch content from any URL

## Project Structure

```
Chrome-Encoder/
├── manifest.json          # Extension configuration
├── background.js          # Core logic (service worker)
├── icons/                 # Extension icons (16x16, 48x48, 128x128)
├── README.md             # This file
└── CLAUDE.md             # Development guide for Claude Code
```

## Development

See [CLAUDE.md](CLAUDE.md) for detailed development guidance.

### Testing Changes

After making changes to the extension:

1. Go to `chrome://extensions/`
2. Click the reload icon (circular arrow) for Chrome Encoder
3. Test the updated functionality

### Debugging

- **View logs**: Right-click the extension icon → "Inspect popup" or go to `chrome://extensions/` → "Inspect views: service worker"
- **Console errors**: Check the Developer Tools console in the service worker inspector

## Known Limitations

- Some websites may block fetching due to CORS policies
- Very large pages may take time to encode
- Data URLs have size limits (varies by browser, typically 2MB for Chrome)

## License

MIT License

## Credits

Inspired by an iOS Shortcuts workflow for encoding web pages as base64 data URLs.

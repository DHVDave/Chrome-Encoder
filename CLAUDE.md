# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Chrome-Encoder is a Chrome extension that replicates an iOS Shortcuts workflow. The extension:

1. Receives a URL (via context menu, browser action, or keyboard shortcut)
2. Fetches the contents of that URL
3. Base64-encodes the HTML content
4. Opens a new tab with a data:text/html;base64,[encoded] URL

This allows viewing web pages through base64-encoded data URLs.

## Architecture

Chrome extensions consist of several key components:

### manifest.json
The extension manifest defines:
- Extension metadata (name, version, description)
- Required permissions (activeTab, contextMenus, tabs, etc.)
- Background scripts for handling events
- Browser action or page action UI
- Keyboard shortcuts (commands API)

### Background Script
Handles the core logic:
- Creates context menu items
- Listens for browser action clicks or keyboard shortcuts
- Fetches URL contents
- Performs base64 encoding
- Opens new tabs with encoded data URLs

### Key APIs Used
- `chrome.contextMenus`: Right-click menu integration
- `chrome.tabs`: Tab management and URL access
- `chrome.commands`: Keyboard shortcut registration
- `fetch()`: Retrieve web page content

## Development Commands

### Load Extension in Chrome
1. Navigate to `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the project directory

### Testing Changes
Chrome extensions require reloading after changes:
1. Go to `chrome://extensions/`
2. Click the reload icon for Chrome-Encoder
OR
3. Use Ctrl+R while focused on `chrome://extensions/`

### Debugging
- Background script: Right-click extension icon → "Inspect popup" or check `chrome://extensions/` → "Inspect views: background page"
- Console errors: Check Developer Tools console in the background page inspector

## Key Implementation Notes

### CORS Handling
Fetching external URLs may encounter CORS restrictions. The extension needs appropriate permissions in manifest.json:
```json
"permissions": ["activeTab", "tabs", "<all_urls>"]
```

Or use host_permissions in Manifest V3:
```json
"host_permissions": ["<all_urls>"]
```

### Base64 Encoding
Use browser APIs or libraries:
```javascript
// Modern approach
btoa(string)  // For ASCII strings
// For binary/UTF-8, may need TextEncoder
```

### Manifest Version
Prefer Manifest V3 (current standard) over V2 which is deprecated.

## Project Structure

```
/
├── manifest.json          # Extension configuration
├── background.js          # Background service worker (V3) or script
├── icons/                 # Extension icons (16x16, 48x48, 128x128)
└── CLAUDE.md             # This file
```

## Keyboard Shortcut Configuration

The extension should register a keyboard command in manifest.json under the `commands` field to allow quick triggering without clicking the extension icon.

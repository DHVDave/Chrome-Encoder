// Chrome Encoder - Background Service Worker

// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'encodeCurrentPage',
    title: 'Encode this page',
    contexts: ['page']
  });

  chrome.contextMenus.create({
    id: 'encodeLink',
    title: 'Encode linked page',
    contexts: ['link']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'encodeCurrentPage') {
    encodeAndOpenURL(tab.url);
  } else if (info.menuItemId === 'encodeLink') {
    encodeAndOpenURL(info.linkUrl);
  }
});

// Handle extension icon click (browser action)
chrome.action.onClicked.addListener((tab) => {
  encodeAndOpenURL(tab.url);
});

/**
 * Fetches URL content, encodes it as base64, and opens in a new tab
 * @param {string} url - The URL to fetch and encode
 */
async function encodeAndOpenURL(url) {
  try {
    console.log('Fetching URL:', url);

    // Fetch the URL content
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Get the HTML content as text
    const html = await response.text();

    // Encode to base64
    const base64HTML = btoa(unescape(encodeURIComponent(html)));

    // Create data URL
    const dataURL = `data:text/html;base64,${base64HTML}`;

    // Open in new tab
    chrome.tabs.create({ url: dataURL });

    console.log('Successfully encoded and opened URL');
  } catch (error) {
    console.error('Error encoding URL:', error);

    // Show error notification to user
    chrome.notifications?.create({
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'Chrome Encoder Error',
      message: `Failed to encode URL: ${error.message}`
    });
  }
}

// Listen for keyboard shortcut (Ctrl+Shift+E / Cmd+Shift+E)
chrome.commands.onCommand.addListener((command) => {
  if (command === '_execute_action') {
    // Get current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        encodeAndOpenURL(tabs[0].url);
      }
    });
  }
});

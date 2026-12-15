// Background Service Worker for Office-ChatBox Extension

chrome.runtime.onInstalled.addListener(() => {
  console.log('Office-ChatBox Extension Installed Successfully');
  if (chrome.sidePanel && typeof chrome.sidePanel.setPanelBehavior === 'function') {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: false }).catch(() => {});
  }
});

// Listen for popup messages to create right-hand floating window
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'OPEN_FLOATING_WINDOW') {
    const targetUrl = request.url || 'http://localhost:3000';
    
    // Calculate right-hand side screen placement
    chrome.windows.getCurrent((currentWindow) => {
      const screenWidth = currentWindow.width || 1280;
      const screenHeight = currentWindow.height || 800;
      const width = Math.min(1080, Math.max(820, Math.floor(screenWidth * 0.78)));
      const height = Math.min(760, Math.max(620, Math.floor(screenHeight * 0.84)));
      const left = Math.max(20, Math.floor((screenWidth - width) / 2));
      const top = Math.max(20, Math.floor((screenHeight - height) / 2));

      chrome.windows.create({
        url: targetUrl,
        type: 'popup',
        width: width,
        height: height,
        left: left,
        top: top,
        focused: true
      }, (win) => {
        sendResponse({ success: true, windowId: win ? win.id : null });
      });
    });
    return true; // Async response
  }
});

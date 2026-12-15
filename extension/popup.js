document.addEventListener('DOMContentLoaded', () => {
  const chatFrame = document.getElementById('chat-frame');
  const frameLoader = document.getElementById('frame-loader');
  const btnPopoutRight = document.getElementById('btn-popout-right');
  const btnToggleSettings = document.getElementById('btn-toggle-settings');
  const settingsPanel = document.getElementById('settings-panel');
  const serverUrlInput = document.getElementById('server-url-input');
  const btnSaveServer = document.getElementById('btn-save-server');
  const statusLabel = document.getElementById('server-status-label');
  const presetChips = document.querySelectorAll('.preset-chip');

  const DEFAULT_URL = 'http://localhost:3000';

  // Load saved Server URL
  chrome.storage.local.get(['serverUrl'], (result) => {
    const currentUrl = result.serverUrl || DEFAULT_URL;
    serverUrlInput.value = currentUrl;
    updateFrameSource(currentUrl);
  });

  function updateFrameSource(url) {
    let cleanUrl = url.trim().replace(/\/+$/, '');
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'http://' + cleanUrl;
    }

    try {
      const u = new URL(cleanUrl);
      statusLabel.innerHTML = `<span class="status-dot online"></span> ${u.hostname}${u.port ? ':' + u.port : ''}`;
    } catch(e) {
      statusLabel.innerHTML = `<span class="status-dot"></span> Invalid Host`;
    }

    chatFrame.src = cleanUrl;
  }

  // Toggle Settings Panel
  btnToggleSettings.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
  });

  // Save Server URL
  btnSaveServer.addEventListener('click', () => {
    const newUrl = serverUrlInput.value.trim() || DEFAULT_URL;
    chrome.storage.local.set({ serverUrl: newUrl }, () => {
      updateFrameSource(newUrl);
      settingsPanel.classList.add('hidden');
    });
  });

  // Handle Preset Chips
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      presetChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const url = chip.dataset.url;
      serverUrlInput.value = url;
      chrome.storage.local.set({ serverUrl: url }, () => {
        updateFrameSource(url);
        settingsPanel.classList.add('hidden');
      });
    });
  });

  // 🚀 LAUNCH FLOATING WINDOW ON RIGHT-HAND CORNER OF SCREEN
  btnPopoutRight.addEventListener('click', () => {
    const targetUrl = serverUrlInput.value.trim() || DEFAULT_URL;

    if (chrome.runtime && chrome.runtime.sendMessage) {
      chrome.runtime.sendMessage({ type: 'OPEN_FLOATING_WINDOW', url: targetUrl }, (res) => {
        window.close(); // Close extension popup after launching floating window
      });
    } else {
      const screenW = window.screen.availWidth || window.screen.width || 1280;
      const screenH = window.screen.availHeight || window.screen.height || 800;
      const width = Math.min(1080, Math.max(820, Math.floor(screenW * 0.78)));
      const height = Math.min(760, Math.max(620, Math.floor(screenH * 0.84)));
      const left = Math.max(20, Math.floor((screenW - width) / 2));
      const top = Math.max(20, Math.floor((screenH - height) / 2));
      window.open(
        targetUrl,
        'OfficeChatBoxDesktopWindow',
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no`
      );
      window.close();
    }
  });

  // Hide loader once iframe connects
  chatFrame.addEventListener('load', () => {
    frameLoader.classList.add('hidden');
  });
});

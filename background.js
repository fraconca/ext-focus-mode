chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SET_FOCUS_MODE") {
    const { enabled, mode, screen } = message.payload;
    const tabId = message.payload.tabId || (sender.tab ? sender.tab.id : null);

    if (!tabId) return;

    if (enabled) {
      chrome.tabs.get(tabId, (tab) => {
        if (chrome.runtime.lastError || !tab) return;

        const currentWindowId = tab.windowId;
        const currentIndex = tab.index;

        if (mode === "simple") {
          // No window manipulation for simple mode
          return;
        }

        if (mode === "isolate") {
          chrome.windows.get(currentWindowId, (currentWin) => {
            if (currentWin.type === "popup") return;

            const sessionKey = `session_${tabId}`;
            chrome.storage.local.set({
              [sessionKey]: { windowId: currentWindowId, index: currentIndex }
            }, () => {
              const screenData = screen || { width: 1280, height: 800 };
              const width = Math.round(screenData.width * 1.0);
              const height = Math.round(screenData.height * 1.0);
              const left = Math.round((screenData.width - width) / 2);
              const top = Math.round((screenData.height - height) / 2);

              chrome.windows.create({
                tabId: tabId,
                type: "popup",
                width: width,
                height: height,
                left: left,
                top: top,
                focused: true
              }, (newWin) => {
                if (chrome.runtime.lastError) {
                  chrome.windows.create({ type: "popup", width, height, left, top }, (fallbackWin) => {
                    chrome.tabs.move(tabId, { windowId: fallbackWin.id, index: 0 }, () => {
                      chrome.tabs.query({ windowId: fallbackWin.id }, (tabs) => {
                        tabs.forEach(t => { if (t.id !== tabId) chrome.tabs.remove(t.id); });
                        chrome.tabs.update(tabId, { active: true });
                      });
                    });
                  });
                }
              });
            });
          });
        } else if (mode === "fullscreen") {
          chrome.windows.update(currentWindowId, { state: "fullscreen" });
        }
      });
    } else {
      // DESATIVAR
      if (mode === "simple") return;

      const sessionKey = `session_${tabId}`;
      chrome.storage.local.get([sessionKey], (data) => {
        const session = data[sessionKey];
        if (session) {
          chrome.tabs.move(tabId, {
            windowId: session.windowId,
            index: session.index
          }, () => {
            if (!chrome.runtime.lastError) {
              chrome.tabs.update(tabId, { active: true });
              chrome.windows.update(session.windowId, { focused: true, state: "normal" });
            }
            chrome.storage.local.remove(sessionKey);
          });
        } else {
          chrome.windows.getCurrent((win) => {
            chrome.windows.update(win.id, { state: "normal" });
          });
        }
      });
    }
  }
});

// Limpa sessões órfãs caso a aba seja fechada diretamente
chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.storage.local.remove(`session_${tabId}`);
});

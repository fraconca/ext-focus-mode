(function () {
  let isEnabled = false;
  let currentConfig = null;
  let floatingBtn = null;
  let highlighterEnabled = false;
  let highlighterColor = "#fdff32";
  let selectionIcon = null;
  let darkModeEnabled = false;

  function setHtmlClass(on) {
    if (on) {
      document.documentElement.classList.add("focus-mode-active");
    } else {
      document.documentElement.classList.remove("focus-mode-active");
    }
  }

  function createOrUpdateStyle(config) {
    let styleEl = document.getElementById("ext-focus-mode-style");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "ext-focus-mode-style";
      document.head.appendChild(styleEl);
    }

    let css = "";
    if (config.selectorsToHide && config.selectorsToHide.length > 0) {
      css += `${config.selectorsToHide.join(", ")} { display: none !important; }\n`;
    }
    // Ocultar divs que contenham vídeo ou sejam banners (sem ocultar containers que contenham <p> ou <main>)
    css += `div:has(video):not(:has(p, main)), div[class*="banner" i]:not(:has(p, article, main)), div[id*="banner" i]:not(:has(p, article, main)) { display: none !important; }\n`;
    if (config.customCSS) {
      css += config.customCSS;
    }
    styleEl.textContent = css;
  }

  function removeStyle() {
    const styleEl = document.getElementById("ext-focus-mode-style");
    if (styleEl) styleEl.remove();
  }

  function updateFloatingButtonUI() {
    if (!floatingBtn) return;
    const label = floatingBtn.querySelector(".label-text");

    floatingBtn.setAttribute("aria-checked", isEnabled ? "true" : "false");
    if (isEnabled) {
      floatingBtn.classList.add("focus-on");
      if (label) label.textContent = "Focus ON";
    } else {
      floatingBtn.classList.remove("focus-on");
      if (label) label.textContent = "Focus OFF";
    }
  }

  function createFloatingButton() {
    if (document.getElementById("focus-mode-floating-toggle")) return;

    const btn = document.createElement("div");
    btn.id = "focus-mode-floating-toggle";
    btn.setAttribute("role", "switch");
    btn.setAttribute("tabindex", "0");
    btn.setAttribute("aria-checked", isEnabled ? "true" : "false");
    btn.setAttribute("aria-label", "Alternar Focus Mode");
    btn.title = "Alternar Focus Mode";
    // Estado inicial baseado no carregamento do storage
    btn.className = isEnabled ? "focus-on" : "";
    btn.innerHTML = `
      <div class="knob"></div>
      <span class="label-text">${isEnabled ? "Focus ON" : "Focus OFF"}</span>
    `;

    btn.addEventListener("click", () => {
      toggleFocus(!isEnabled, true);
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFocus(!isEnabled, true);
      }
    });

    floatingBtn = btn;
    document.documentElement.appendChild(btn);
  }

  function toggleFocus(on, fromFloatingButton) {
    isEnabled = on;

    if (isEnabled) {
      if (currentConfig) createOrUpdateStyle(currentConfig);
      setHtmlClass(true);
    } else {
      removeStyle();
      setHtmlClass(false);
    }

    updateFloatingButtonUI();

    chrome.storage.sync.get(["focusMode"], (data) => {
      const mode = data.focusMode || "isolate";

      chrome.runtime.sendMessage({
        type: "SET_FOCUS_MODE",
        payload: {
          enabled: isEnabled,
          mode: mode,
          screen: {
            width: window.screen.availWidth,
            height: window.screen.availHeight
          }
        }
      }).catch(() => { });
    });

    if (fromFloatingButton) {
      const host = location.hostname;
      chrome.storage.sync.set({ [host]: isEnabled });
    }
  }

  // --- HIGHLIGHTER LOGIC ---

  function initHighlighter() {
    chrome.storage.sync.get(["highlighterEnabled", "highlighterColor", "darkModeEnabled"], (data) => {
      highlighterEnabled = data.highlighterEnabled || false;
      highlighterColor = data.highlighterColor || "#fdff32";
      if (data.darkModeEnabled) {
        toggleDarkMode(true);
      }
    });

    document.addEventListener("mouseup", handleMouseUp);
    
    document.addEventListener("mousedown", (e) => {
      if (selectionIcon && !selectionIcon.contains(e.target)) {
        hideSelectionIcon();
      }
    });
  }

  function handleMouseUp(e) {
    if (!highlighterEnabled) return;
    
    // Pequeno delay para garantir que a seleção foi processada pelo navegador
    setTimeout(() => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) {
        // Se clicar em um destaque existente sem selecionar texto, mostra ícone de remover
        if (e.target.classList && e.target.classList.contains("focus-mode-highlight")) {
          showRemoveIcon(e.target);
        }
        return;
      }

      const text = selection.toString().trim();
      if (text.length > 0) {
        showSelectionIcon(selection);
      }
    }, 50);
  }

  // Ícone de caneta (Phosphor Icon U+EC76 style)
  const HIGHLIGHTER_SVG = `
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M227.31,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108,148,64l24-24,44,44Zm-56,56L92,120l32-32,44,44ZM48,208V163.31L92.69,208H48Zm163.31-124L176,120l-12-12L192,80Z" opacity="0.2"></path>
      <path d="M227.31,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM160,40l44,44L180,108,136,64Zm-67.31,168H48V163.31L124,87.31,168.69,132ZM216,84.69,191.31,109.37,146.63,64.69,171.31,40Z"></path>
    </svg>
  `;

  function showSelectionIcon(selection) {
    hideSelectionIcon();

    const range = selection.getRangeAt(0);
    const rects = range.getClientRects();
    if (rects.length === 0) return;
    
    // Pega o último retângulo da seleção para posicionar o ícone no final
    const lastRect = rects[rects.length - 1];

    selectionIcon = document.createElement("div");
    selectionIcon.id = "focus-mode-highlighter-icon";
    selectionIcon.setAttribute("role", "button");
    selectionIcon.setAttribute("aria-label", "Destacar texto selecionado");
    selectionIcon.title = "Destacar texto";
    selectionIcon.innerHTML = `${HIGHLIGHTER_SVG}<span>Destacar</span>`;
    
    // Posiciona dentro dos limites da viewport
    const top = Math.max(8, window.scrollY + lastRect.bottom + 10);
    const left = Math.min(Math.max(8, window.scrollX + lastRect.right - 20), window.scrollX + window.innerWidth - 130);
    selectionIcon.style.top = `${top}px`;
    selectionIcon.style.left = `${left}px`;

    // Evita que o clique no ícone limpe a seleção do texto
    selectionIcon.addEventListener("mousedown", (evt) => {
      evt.preventDefault();
      evt.stopPropagation();
    });

    selectionIcon.addEventListener("click", (evt) => {
      evt.stopPropagation();
      evt.preventDefault();
      
      const currentSelection = window.getSelection();
      if (!currentSelection.isCollapsed) {
        applyHighlight(currentSelection);
      }
      hideSelectionIcon();
    });

    document.documentElement.appendChild(selectionIcon);
  }

  function showRemoveIcon(highlightEl) {
    if (selectionIcon) selectionIcon.remove();

    const rect = highlightEl.getBoundingClientRect();

    selectionIcon = document.createElement("div");
    selectionIcon.id = "focus-mode-highlighter-icon";
    selectionIcon.classList.add("remove-mode");
    selectionIcon.setAttribute("role", "button");
    selectionIcon.setAttribute("aria-label", "Desmarcar texto destacado");
    selectionIcon.title = "Desmarcar";
    selectionIcon.innerHTML = `<span aria-hidden="true">✕</span><span>Desmarcar</span>`;
    
    const top = Math.max(8, window.scrollY + rect.bottom + 5);
    const left = Math.min(Math.max(8, window.scrollX + rect.right - 10), window.scrollX + window.innerWidth - 130);
    selectionIcon.style.top = `${top}px`;
    selectionIcon.style.left = `${left}px`;

    // Evita que o clique limpe qualquer estado
    selectionIcon.addEventListener("mousedown", (evt) => {
      evt.preventDefault();
      evt.stopPropagation();
    });

    selectionIcon.addEventListener("click", (evt) => {
      evt.stopPropagation();
      evt.preventDefault();
      removeHighlight(highlightEl);
      hideSelectionIcon();
    });

    document.documentElement.appendChild(selectionIcon);
  }

  function hideSelectionIcon() {
    if (selectionIcon) {
      selectionIcon.remove();
      selectionIcon = null;
    }
  }

  function createHighlightSpan() {
    const span = document.createElement("span");
    span.className = "focus-mode-highlight";
    span.style.setProperty("background-color", highlighterColor, "important");
    span.style.setProperty("color", "#0f172a", "important");
    span.style.display = "inline";
    return span;
  }

  function applyHighlight(selection) {
    if (!selection || selection.isCollapsed) return;

    const range = selection.getRangeAt(0);

    try {
      const span = createHighlightSpan();
      range.surroundContents(span);
    } catch (e) {
      // Fallback seguro: envolve apenas nós de texto que intersectam a seleção, sem quebrar <p> ou layout
      const root = range.commonAncestorContainer.nodeType === Node.TEXT_NODE
        ? range.commonAncestorContainer.parentNode
        : range.commonAncestorContainer;

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue.trim().length > 0 && range.intersectsNode(node)) {
          textNodes.push(node);
        }
      }

      textNodes.forEach((textNode) => {
        const subRange = document.createRange();
        const start = textNode === range.startContainer ? range.startOffset : 0;
        const end = textNode === range.endContainer ? range.endOffset : textNode.length;
        if (start >= end) return;

        subRange.setStart(textNode, start);
        subRange.setEnd(textNode, end);
        const span = createHighlightSpan();
        subRange.surroundContents(span);
      });
    }

    selection.removeAllRanges();
  }

  function removeHighlight(el) {
    const parent = el.parentNode;
    while (el.firstChild) {
      parent.insertBefore(el.firstChild, el);
    }
    parent.removeChild(el);
    parent.normalize();
  }

  function toggleDarkMode(on) {
    darkModeEnabled = on;
    if (on) {
      document.documentElement.classList.add("focus-mode-dark");
    } else {
      document.documentElement.classList.remove("focus-mode-dark");
    }
  }

  function init() {
    const host = location.hostname;
    currentConfig = getConfigForHost(host);

    // Inicializa Highlighter e Dark Mode (sempre habilitados em qualquer site)
    initHighlighter();

    // Se tiver configuração, inicializa as funções de Focus Mode específicas do site
    if (currentConfig) {
      chrome.storage.sync.get([host], (data) => {
        isEnabled = data[host] === true;
        createFloatingButton();
        
        if (isEnabled) {
          createOrUpdateStyle(currentConfig);
          setHtmlClass(true);
        }
      });
    }

    // Listener para mensagens vindas do popup ou background
    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === "FOCUS_TOGGLE") {
        toggleFocus(message.payload.enabled, false);
      } else if (message.type === "HIGHLIGHTER_STATE") {
        highlighterEnabled = message.payload.enabled;
        highlighterColor = message.payload.color;
        if (!highlighterEnabled) hideSelectionIcon();
      } else if (message.type === "DARK_MODE_STATE") {
        toggleDarkMode(message.payload.enabled);
      }
    });
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(init, 100);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();

const useState = React.useState;
const useEffect = React.useEffect;

function App() {
  const [mode, setMode] = useState("isolate"); // 'fullscreen', 'isolate', 'simple'
  const [highlighterEnabled, setHighlighterEnabled] = useState(false);
  const [highlighterColor, setHighlighterColor] = useState("#fdff32");
  const [darkMode, setDarkMode] = useState(false);
  const [hostname, setHostname] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  const colors = ["#8cff32", "#d4ff32", "#fdff32", "#00c5ff", "#ff9a00", "#ff00a7", "#b000ff"];

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url) {
        try {
          const url = new URL(tabs[0].url);
          const host = url.hostname;
          setHostname(host);

          // Verifica se o site é suportado pelo Focus Mode
          const config = typeof getConfigForHost === "function" ? getConfigForHost(host) : null;
          setIsSupported(!!config);

          chrome.storage.sync.get(["focusMode", "highlighterEnabled", "highlighterColor", "darkModeEnabled"], (data) => {
            if (data.focusMode) setMode(data.focusMode);
            if (data.highlighterEnabled !== undefined) setHighlighterEnabled(data.highlighterEnabled);
            if (data.highlighterColor) setHighlighterColor(data.highlighterColor);
            if (data.darkModeEnabled !== undefined) setDarkMode(data.darkModeEnabled);
          });
        } catch (e) {
          console.error("Invalid URL", e);
        }
      }
    });
  }, []);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    chrome.storage.sync.set({ focusMode: newMode });
  };

  const toggleHighlighter = () => {
    const newState = !highlighterEnabled;
    setHighlighterEnabled(newState);
    chrome.storage.sync.set({ highlighterEnabled: newState });
    
    // Notifica abas
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { 
          type: "HIGHLIGHTER_STATE", 
          payload: { enabled: newState, color: highlighterColor } 
        }).catch(() => {});
      }
    });
  };

  const handleColorChange = (color) => {
    setHighlighterColor(color);
    chrome.storage.sync.set({ highlighterColor: color });
    
    // Notifica abas
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { 
          type: "HIGHLIGHTER_STATE", 
          payload: { enabled: highlighterEnabled, color: color } 
        }).catch(() => {});
      }
    });
  };

  const toggleDarkMode = () => {
    const newState = !darkMode;
    setDarkMode(newState);
    
    chrome.storage.sync.set({ darkModeEnabled: newState });
    
    // Notifica abas
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { 
          type: "DARK_MODE_STATE", 
          payload: { enabled: newState } 
        }).catch(() => {});
      }
    });
  };

  return React.createElement(
    "div",
    { className: "focus-card", style: { minWidth: "240px", padding: "15px" } },
    
    // Seção Focus Mode - Condicional
    isSupported ? [
      React.createElement("div", { className: "section-header", style: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "15px" } }, 
        React.createElement("span", { style: { fontSize: "20px" } }, "🎯"),
        React.createElement("h2", { style: { fontSize: "16px", margin: 0 } }, "Focus Mode")
      ),

      React.createElement(
        "section",
        { style: { textAlign: "left", marginBottom: "20px" } },
        [
          { value: "simple", label: "Simple Focus (Current Tab)" },
          { value: "fullscreen", label: "Fullscreen Mode" },
          { value: "isolate", label: "Open in New Window (Isolate)" }
        ].map((opt) =>
          React.createElement(
            "label",
            { key: opt.value, style: { display: "flex", alignItems: "center", marginBottom: "10px", cursor: "pointer", fontSize: "13px" } },
            React.createElement("input", {
              type: "radio",
              name: "focusMode",
              value: opt.value,
              checked: mode === opt.value,
              onChange: () => handleModeChange(opt.value),
              style: { marginRight: "10px", width: "16px", height: "16px" }
            }),
            opt.label
          )
        )
      ),

      React.createElement("hr", { style: { margin: "15px 0", opacity: 0.2 } }),
    ] : null,

    // Seção Highlighter - Sempre visível
    React.createElement("div", { className: "section-header", style: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" } }, 
      React.createElement("span", { className: "ph-bold ph-highlighter-circle", style: { fontSize: "20px" } }, "🖍️"),
      React.createElement("h2", { style: { fontSize: "16px", margin: 0 } }, "Highlighter")
    ),

    React.createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: "10px" } },
      
      React.createElement(
        "label",
        { style: { display: "flex", alignItems: "center", cursor: "pointer", fontSize: "13px" } },
        React.createElement("input", {
          type: "checkbox",
          role: "switch",
          checked: highlighterEnabled,
          onChange: toggleHighlighter,
          style: { marginRight: "10px" }
        }),
        "Habilitar Highlighter"
      ),

      React.createElement(
        "div",
        { style: { display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "5px" } },
        colors.map((c) => 
          React.createElement("div", {
            key: c,
            onClick: () => handleColorChange(c),
            style: {
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              backgroundColor: c,
              border: highlighterColor === c ? "2px solid #111" : "1px solid rgba(0,0,0,0.1)",
              cursor: "pointer",
              boxShadow: highlighterColor === c ? "0 0 4px rgba(0,0,0,0.3)" : "none"
            }
          })
        )
      )
    ),

    React.createElement("hr", { style: { margin: "15px 0", opacity: 0.2 } }),

    // Seção Dark Mode - Sempre visível
    React.createElement("div", { className: "section-header", style: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" } }, 
      React.createElement("span", { style: { fontSize: "20px" } }, "🌙"),
      React.createElement("h2", { style: { fontSize: "16px", margin: 0 } }, "Dark Mode")
    ),

    React.createElement(
      "label",
      { style: { display: "flex", alignItems: "center", cursor: "pointer", fontSize: "13px" } },
      React.createElement("input", {
        type: "checkbox",
        checked: darkMode,
        onChange: toggleDarkMode,
        style: { marginRight: "10px" }
      }),
      "Ativar Dark Mode"
    ),

    React.createElement(
      "p",
      { className: "footer-text", style: { marginTop: "20px", fontSize: "11px", opacity: 0.7, textAlign: "center" } },
      isSupported ? "Use o botão flutuante no site para controle mestre." : "Focus Mode não disponível para este site."
    )
  );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(App));

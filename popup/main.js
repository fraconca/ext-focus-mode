const useState = React.useState;
const useEffect = React.useEffect;

function App() {
  const [mode, setMode] = useState("isolate");
  const [highlighterEnabled, setHighlighterEnabled] = useState(false);
  const [highlighterColor, setHighlighterColor] = useState("#fdff32");
  const [darkMode, setDarkMode] = useState(false);
  const [hostname, setHostname] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  const colors = [
    { hex: "#8cff32", name: "Lime" },
    { hex: "#d4ff32", name: "Yellow-Green" },
    { hex: "#fdff32", name: "Yellow" },
    { hex: "#00c5ff", name: "Sky Blue" },
    { hex: "#ff9a00", name: "Orange" },
    { hex: "#ff00a7", name: "Magenta" },
    { hex: "#b000ff", name: "Purple" }
  ];

  const modeOptions = [
    {
      value: "simple",
      label: "Simple Focus",
      desc: "Hide distractions in the current tab"
    },
    {
      value: "fullscreen",
      label: "Fullscreen Mode",
      desc: "Expand reading view to fullscreen"
    },
    {
      value: "isolate",
      label: "Isolated Window",
      desc: "Open in a clean window without tabs"
    }
  ];

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url) {
        try {
          const url = new URL(tabs[0].url);
          const host = url.hostname;
          setHostname(host);

          const config = typeof getConfigForHost === "function" ? getConfigForHost(host) : null;
          setIsSupported(!!config);

          chrome.storage.sync.get(
            ["focusMode", "highlighterEnabled", "highlighterColor", "darkModeEnabled"],
            (data) => {
              if (data.focusMode) setMode(data.focusMode);
              if (data.highlighterEnabled !== undefined) setHighlighterEnabled(data.highlighterEnabled);
              if (data.highlighterColor) setHighlighterColor(data.highlighterColor);
              if (data.darkModeEnabled !== undefined) setDarkMode(data.darkModeEnabled);
            }
          );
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
    { className: "popup-shell" },

    // Header
    React.createElement(
      "header",
      { className: "popup-header" },
      React.createElement(
        "div",
        { className: "popup-title-group" },
        React.createElement(
          "svg",
          {
            width: 18,
            height: 18,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            style: { color: "var(--accent)", flexShrink: 0 }
          },
          React.createElement("circle", { cx: 12, cy: 12, r: 9 }),
          React.createElement("circle", { cx: 12, cy: 12, r: 4 }),
          React.createElement("circle", { cx: 12, cy: 12, r: 1, fill: "currentColor" })
        ),
        React.createElement("h1", { className: "popup-title" }, "Focus Mode")
      ),
      React.createElement(
        "span",
        {
          role: "status",
          "aria-live": "polite",
          className: `status-pill ${isSupported ? "supported" : "unsupported"}`,
          title: hostname || "No active site"
        },
        isSupported ? hostname : "Unsupported site"
      )
    ),

    // Reading Mode Section
    isSupported
      ? React.createElement(
          "fieldset",
          { className: "panel" },
          React.createElement("legend", { className: "panel-legend" }, "Reading Mode"),
          React.createElement(
            "div",
            { className: "mode-list" },
            modeOptions.map((opt) =>
              React.createElement(
                "label",
                {
                  key: opt.value,
                  className: `mode-option ${mode === opt.value ? "selected" : ""}`
                },
                React.createElement("input", {
                  type: "radio",
                  name: "focusMode",
                  value: opt.value,
                  checked: mode === opt.value,
                  onChange: () => handleModeChange(opt.value)
                }),
                React.createElement(
                  "div",
                  { className: "mode-text" },
                  React.createElement("span", { className: "mode-name" }, opt.label),
                  React.createElement("span", { className: "mode-desc" }, opt.desc)
                )
              )
            )
          )
        )
      : React.createElement(
          "div",
          { className: "unsupported-banner", role: "note" },
          "Focus Mode rules are not configured for this site, but you can still use Dark Mode and Highlighter below."
        ),

    // Reading Comfort Section (Dark Mode + Highlighter)
    React.createElement(
      "section",
      { className: "panel", "aria-label": "Reading Comfort" },
      React.createElement("h2", { className: "panel-legend" }, "Reading Comfort"),

      // Dark Mode Switch
      React.createElement(
        "label",
        { className: "switch-row" },
        React.createElement(
          "div",
          { className: "switch-info" },
          React.createElement("span", { className: "switch-label" }, "Dark Mode"),
          React.createElement("span", { className: "switch-desc" }, "Soft dark theme for eye comfort")
        ),
        React.createElement("input", {
          type: "checkbox",
          role: "switch",
          className: "switch-input",
          "aria-checked": darkMode,
          checked: darkMode,
          onChange: toggleDarkMode
        })
      ),

      // Highlighter Switch
      React.createElement(
        "label",
        { className: "switch-row" },
        React.createElement(
          "div",
          { className: "switch-info" },
          React.createElement("span", { className: "switch-label" }, "Text Highlighter"),
          React.createElement("span", { className: "switch-desc" }, "Select text on the page to highlight")
        ),
        React.createElement("input", {
          type: "checkbox",
          role: "switch",
          className: "switch-input",
          "aria-checked": highlighterEnabled,
          checked: highlighterEnabled,
          onChange: toggleHighlighter
        })
      ),

      // Highlighter Color Palette
      highlighterEnabled
        ? React.createElement(
            "div",
            { className: "color-section" },
            React.createElement("span", { className: "color-label", id: "hl-color-label" }, "Highlight Color"),
            React.createElement(
              "div",
              {
                className: "color-grid",
                role: "radiogroup",
                "aria-labelledby": "hl-color-label"
              },
              colors.map((c) =>
                React.createElement("button", {
                  key: c.hex,
                  type: "button",
                  role: "radio",
                  "aria-checked": highlighterColor === c.hex,
                  "aria-label": c.name,
                  title: c.name,
                  className: `color-swatch ${highlighterColor === c.hex ? "selected" : ""}`,
                  style: { backgroundColor: c.hex },
                  onClick: () => handleColorChange(c.hex)
                })
              )
            )
          )
        : null
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));

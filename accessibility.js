
/* ==========================================
   RAIYANA | ACCESSIBILITY FUNCTIONS
========================================== */

const ACCESSIBILITY_KEY = "raiyanaAccessibilitySettings";

const toggleButton = document.getElementById("accessibilityToggle");
const accessibilityPanel = document.getElementById("accessibilityPanel");

const defaultSettings = {
    highContrast: false,
    readableFont: false,
    textLevel: 0
};

/* LOAD SAVED SETTINGS */

function loadSettings() {

    try {
        const saved = localStorage.getItem(ACCESSIBILITY_KEY);

        if (saved) {
            return {
                ...defaultSettings,
                ...JSON.parse(saved)
            };
        }

    } catch (error) {
        console.warn("Could not load accessibility settings.");
    }

    return { ...defaultSettings };
}

let settings = loadSettings();

/* SAVE SETTINGS */

function saveSettings() {

    try {
        localStorage.setItem(
            ACCESSIBILITY_KEY,
            JSON.stringify(settings)
        );

    } catch (error) {
        console.warn("Could not save accessibility settings.");
    }
}

/* APPLY SETTINGS */

function applySettings() {

    document.body.classList.toggle(
        "accessibility-high-contrast",
        settings.highContrast
    );

    document.body.classList.toggle(
        "accessibility-readable-font",
        settings.readableFont
    );

    document.body.classList.toggle(
        "a11y-text-level-1",
        settings.textLevel === 1
    );

    document.body.classList.toggle(
        "a11y-text-level-2",
        settings.textLevel === 2
    );
}

/* OPEN AND CLOSE PANEL */

toggleButton.addEventListener("click", function () {

    const isOpening = accessibilityPanel.hidden;

    accessibilityPanel.hidden = !isOpening;

    toggleButton.setAttribute(
        "aria-expanded",
        String(isOpening)
    );

});

/* INCREASE TEXT */

const increaseTextButton = document.getElementById("increaseText");

if (increaseTextButton) {
    increaseTextButton.addEventListener("click", function () {

        settings.textLevel = Math.min(2, settings.textLevel + 1);

        applySettings();
        saveSettings();

    });
}

/* DECREASE TEXT */

document.getElementById("decreaseText").addEventListener("click", function () {

    settings.textLevel = Math.max(0, settings.textLevel - 1);

    applySettings();
    saveSettings();

});

/* HIGH CONTRAST */

document.getElementById("contrastToggle").addEventListener("click", function () {

    settings.highContrast = !settings.highContrast;

    applySettings();
    saveSettings();

});

/* READABLE FONT */

document.getElementById("fontToggle").addEventListener("click", function () {

    settings.readableFont = !settings.readableFont;

    applySettings();
    saveSettings();

});

/* TEXT-TO-SPEECH FUNCTION */

function speakText(text) {

    if (!("speechSynthesis" in window)) {
        alert("Text-to-Speech is not supported by this browser.");
        return;
    }

    if (!text.trim()) {
        alert("There is no text available to read.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = document.documentElement.lang || "en-US";
    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

/* READ ENTIRE PAGE */

document.getElementById("readPage").addEventListener("click", function () {

    const pageCopy = document.body.cloneNode(true);

    pageCopy.querySelectorAll(
    ".accessibility-widget, script, style, [hidden]"
).forEach(element => element.remove());

    const pageText = pageCopy.innerText || pageCopy.textContent;

    speakText(pageText);

});

/* READ SELECTED TEXT */

document.getElementById("readSelected").addEventListener("mousedown", function (event) {

    // Keep the user's highlighted text selected.
    event.preventDefault();

});

document.getElementById("readSelected").addEventListener("click", function () {

    const selectedText = window.getSelection().toString().trim();

    if (!selectedText) {
        alert("Please highlight some text first.");
        return;
    }

    speakText(selectedText);

});

/* STOP READING */

document.getElementById("stopReading").addEventListener("click", function () {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

});

/* RESET ALL */

document.getElementById("resetAccessibility").addEventListener("click", function () {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    settings = { ...defaultSettings };
if (accessibilityPanel) {
    accessibilityPanel.hidden = true;
}

if (toggleButton) {
    toggleButton.setAttribute("aria-expanded", "false");
}
    applySettings();
    saveSettings();

});

/* APPLY SETTINGS WHEN PAGE LOADS */

applySettings();

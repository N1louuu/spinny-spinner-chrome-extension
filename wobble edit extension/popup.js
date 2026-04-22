const toggle = document.getElementById("toggle");

// Load saved state
chrome.storage.local.get(["enabled"], (result) => {
  toggle.checked = result.enabled ?? true; // default ON
});

// Save when changed
toggle.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggle.checked });
});
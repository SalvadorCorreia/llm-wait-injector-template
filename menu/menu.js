const extAPI = typeof browser !== "undefined" ? browser : chrome;

document.addEventListener("DOMContentLoaded", () => {
  const timeDisplay = document.getElementById("time-display");
  const globalToggle = document.getElementById("global-toggle");
  const providerList = document.getElementById("provider-list");
  const resetBtn = document.getElementById("reset-time-btn");

  // Promise-based: Firefox's browser.* namespace does not accept callbacks.
  extAPI.storage.local
    .get({ globalEnabled: true, totalWaitTimeMs: 0 })
    .then((data) => {
      const totalSeconds = Math.floor(data.totalWaitTimeMs / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      timeDisplay.textContent = `${minutes}m ${seconds}s`;

      globalToggle.checked = data.globalEnabled;
    });

  window.LLMProviderList.render(providerList).catch((e) =>
    console.error("Rendering the provider list failed:", e),
  );

  globalToggle.addEventListener("change", (e) => {
    extAPI.storage.local.set({ globalEnabled: e.target.checked });
  });

  resetBtn.addEventListener("click", () => {
    extAPI.storage.local.set({ totalWaitTimeMs: 0 }).then(() => {
      timeDisplay.textContent = "0m 0s";
    });
  });
});

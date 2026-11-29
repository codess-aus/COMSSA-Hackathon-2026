(() => {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = "system";
  let storageAvailable = true;

  try {
    const saved = localStorage.getItem("comssa-appearance");
    if (["light", "dark", "system"].includes(saved)) preference = saved;
  } catch (error) {
    storageAvailable = false;
    console.warn("Appearance preferences cannot be read on this browser.", error);
  }

  function applyTheme() {
    if (preference === "system") root.removeAttribute("data-theme");
    else root.dataset.theme = preference;
    const dark = preference === "dark" || (preference === "system" && system.matches);
    document.querySelector('meta[name="theme-color"]').content = dark ? "#111a19" : "#f6f5ef";
  }

  applyTheme();
  system.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.getElementById("theme");
    control.value = preference;
    document.querySelector(".appearance").hidden = false;
    control.addEventListener("change", () => {
      preference = control.value;
      applyTheme();
      try {
        localStorage.setItem("comssa-appearance", preference);
      } catch (error) {
        storageAvailable = false;
        console.warn("Appearance preferences cannot be saved on this browser.", error);
      }
      document.getElementById("theme-status").textContent = storageAvailable
        ? `Appearance set to ${preference}.`
        : `Appearance set to ${preference} for this visit. Your browser does not allow saving this preference.`;
    });
  });
})();

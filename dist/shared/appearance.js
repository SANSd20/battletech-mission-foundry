(() => {
  const key = "bt-mission-foundry.appearance";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const choices = new Set(["system", "light", "dark"]);
  let preference = "system";
  let syncAppearanceControls = () => {};

  try {
    const saved = window.localStorage.getItem(key);
    if (choices.has(saved)) preference = saved;
  } catch {
    // Appearance still works for the current document.
  }

  function apply() {
    document.documentElement.dataset.appearance =
      preference === "system" ? (system.matches ? "dark" : "light") : preference;
    syncAppearanceControls();
  }

  function set(next) {
    if (!choices.has(next)) return false;
    preference = next;
    apply();
    try {
      window.localStorage.setItem(key, next);
    } catch {
      // Keep the user's choice in memory for this document.
    }
    return true;
  }

  apply();
  system.addEventListener("change", () => {
    if (preference === "system") apply();
  });
  window.missionFoundryAppearance = Object.freeze({
    get preference() { return preference; },
    set
  });

  function initializeShell() {
    const header = document.querySelector("[data-foundry-header]");
    if (!header) return;

    const compact = window.matchMedia("(max-width: 768px)");
    const menu = header.querySelector(".foundry-menu-trigger");
    const appearance = header.querySelector(".foundry-appearance-trigger");
    const options = [...header.querySelectorAll('input[name="foundry-appearance"]')];
    const trigger = () => compact.matches ? menu : appearance;
    const close = () => {
      header.dataset.open = "false";
      menu.setAttribute("aria-expanded", "false");
      appearance.setAttribute("aria-expanded", "false");
    };
    syncAppearanceControls = () => {
      options.forEach(option => { option.checked = option.value === preference; });
    };

    header.dataset.ready = "true";
    close();
    syncAppearanceControls();
    for (const button of [menu, appearance]) {
      button.addEventListener("click", () => {
        if (header.dataset.open === "true") close();
        else {
          header.dataset.open = "true";
          button.setAttribute("aria-expanded", "true");
        }
      });
    }
    options.forEach(option => option.addEventListener("change", () => {
      if (option.checked) set(option.value);
    }));
    header.addEventListener("keydown", event => {
      if (event.key !== "Escape" || header.dataset.open !== "true") return;
      event.preventDefault();
      close();
      trigger().focus();
    });
    document.addEventListener("click", event => {
      if (header.dataset.open === "true" && !header.contains(event.target)) close();
    });
    header.addEventListener("focusout", event => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) close();
    });
    compact.addEventListener("change", () => {
      const active = document.activeElement;
      const returnFocus = header.dataset.open === "true" && header.contains(active)
        || active === menu || active === appearance;
      close();
      if (returnFocus) trigger().focus();
    });
  }
  document.addEventListener("DOMContentLoaded", initializeShell, { once: true });
})();

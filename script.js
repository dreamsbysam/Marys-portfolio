const themeButton = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');
const colorSchemePreference = window.matchMedia("(prefers-color-scheme: dark)");
let themeOverride = null;

try {
  const savedThemeChoice = localStorage.getItem("chiamaka-theme-choice");
  if (savedThemeChoice === "dark" || savedThemeChoice === "light") {
    themeOverride = savedThemeChoice;
  }
} catch {
  // The system appearance remains available without browser storage.
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.querySelector(".toggle-icon").textContent = isDark ? "☀︎" : "☾";
  themeButton.querySelector(".toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
  themeColor.setAttribute("content", isDark ? "#171916" : "#f5f2eb");
}

setTheme(themeOverride ?? (colorSchemePreference.matches ? "dark" : "light"));

themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  themeOverride = nextTheme;
  setTheme(nextTheme);
  try {
    localStorage.setItem("chiamaka-theme-choice", nextTheme);
  } catch {
    // The theme switch still applies for the current visit.
  }
});

const syncSystemTheme = (event) => {
  if (themeOverride === null) setTheme(event.matches ? "dark" : "light");
};
if (colorSchemePreference.addEventListener) {
  colorSchemePreference.addEventListener("change", syncSystemTheme);
} else {
  colorSchemePreference.addListener(syncSystemTheme);
}

const menuButton = document.querySelector("[data-menu-toggle]");
const primaryNav = document.querySelector("#primary-navigation");

function closeMobileNav() {
  primaryNav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileNav();
});

window.matchMedia("(min-width: 651px)").addEventListener("change", (event) => {
  if (event.matches) closeMobileNav();
});

const themeButton = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.querySelector(".toggle-icon").textContent = isDark ? "☀︎" : "☾";
  themeButton.querySelector(".toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
  themeColor.setAttribute("content", isDark ? "#171916" : "#f5f2eb");
  try {
    localStorage.setItem("chiamaka-theme", theme);
  } catch {
    // Theme switching still works when browser storage is unavailable.
  }
}

const savedTheme = document.documentElement.dataset.theme;
setTheme(savedTheme === "dark" ? "dark" : "light");

themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

const themeStorageKey = "bilim-color-theme";
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  if (themeToggle) {
    const label = isDark ? "Kunduzgi rejimni yoqish" : "Tungi rejimni yoqish";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }
}

let savedTheme = "dark";
try {
  const storedTheme = localStorage.getItem(themeStorageKey);
  if (storedTheme === "light" || storedTheme === "dark") savedTheme = storedTheme;
} catch (error) {
  console.error("Rang rejimini o‘qib bo‘lmadi:", error);
}
applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem(themeStorageKey, nextTheme);
  } catch (error) {
    console.error("Rang rejimini saqlab bo‘lmadi:", error);
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === themeStorageKey && (event.newValue === "light" || event.newValue === "dark")) {
    applyTheme(event.newValue);
  }
});

const STORAGE_KEY = "cse122-ex22-theme";

const themeToggle = document.getElementById("theme-toggle");
const themeStatus = document.getElementById("theme-status");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeStatus.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light") return false;
    if (saved === "dark") return true;
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
  return document.body.classList.contains("dark");
}

function saveTheme(isDark) {
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function handleToggleClick() {
  const nextIsDark = !document.body.classList.contains("dark");
  applyTheme(nextIsDark);
  saveTheme(nextIsDark);
}

applyTheme(loadSavedTheme());
themeToggle.addEventListener("click", handleToggleClick);
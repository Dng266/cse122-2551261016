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
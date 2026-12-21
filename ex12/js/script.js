const displayYear = document.getElementById("display-year");
const displayMonth = document.getElementById("display-month");
const displayDay = document.getElementById("display-day");
const displayWeekday = document.getElementById("display-weekday");
const greetingMessage = document.getElementById("greeting-message");
const errorMessage = document.getElementById("error-message");

const calendarForm = document.getElementById("calendar-form");
const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
});

function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function updateGreeting() {
  const currentHour = new Date().getHours();
  greetingMessage.textContent = getGreetingByHour(currentHour);
}

function formatWeekday(date) {
  const raw = weekdayFormatter.format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function renderCalendar(day, month, year) {
  const date = new Date(year, month - 1, day);

  displayYear.textContent = String(year);
  displayMonth.textContent = `Tháng ${month}`;
  displayDay.textContent = String(day);
  displayWeekday.textContent = formatWeekday(date);
}

function isValidDate(day, month, year) {
  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year)
  ) {
    return false;
  }
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1) {
    return false;
  }

  const candidate = new Date(year, month - 1, day);
  return (
    candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day
  );
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

function handleFormSubmit(event) {
  event.preventDefault();

  const day = Number(inputDay.value.trim());
  const month = Number(inputMonth.value.trim());
  const year = Number(inputYear.value.trim());

  if (!isValidDate(day, month, year)) {
    showError("Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  clearError();
  renderCalendar(day, month, year);
}

function initCalendarApp() {
  const today = new Date();
  const day = today.getDate();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  inputDay.value = day;
  inputMonth.value = month;
  inputYear.value = year;

  renderCalendar(day, month, year);
  updateGreeting();

  calendarForm.addEventListener("submit", handleFormSubmit);
}

initCalendarApp();
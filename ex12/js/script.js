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
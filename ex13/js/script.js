const hourTens = document.getElementById("hour-tens");
const hourOnes = document.getElementById("hour-ones");
const minTens = document.getElementById("min-tens");
const minOnes = document.getElementById("min-ones");
const secTens = document.getElementById("sec-tens");
const secOnes = document.getElementById("sec-ones");

const colon1 = document.getElementById("colon-1");
const colon2 = document.getElementById("colon-2");
const greetingMessage = document.getElementById("greeting-message");
const clockSrText = document.getElementById("clock-sr-text");

function getDigitImagePath(digit) {
  return `images/0${digit}.gif`;
}

function setDigitImage(element, digit) {
  element.src = getDigitImagePath(digit);
  element.alt = String(digit);
}

function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function padTwoDigits(number) {
  return String(number).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setDigitImage(hourTens, Math.floor(hours / 10));
  setDigitImage(hourOnes, hours % 10);

  setDigitImage(minTens, Math.floor(minutes / 10));
  setDigitImage(minOnes, minutes % 10);

  setDigitImage(secTens, Math.floor(seconds / 10));
  setDigitImage(secOnes, seconds % 10);

  const isOddSecond = seconds % 2 === 1;
  colon1.classList.toggle("is-dim", isOddSecond);
  colon2.classList.toggle("is-dim", isOddSecond);

  greetingMessage.textContent = getGreetingByHour(hours);
  clockSrText.textContent = `Bây giờ là ${padTwoDigits(hours)} giờ ${padTwoDigits(minutes)} phút ${padTwoDigits(seconds)} giây`;
}

updateClock();
setInterval(updateClock, 1000);
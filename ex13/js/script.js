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
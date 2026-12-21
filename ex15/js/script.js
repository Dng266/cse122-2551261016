const expressionDisplay = document.getElementById("expression-display");
const resultDisplay = document.getElementById("result-display");
const keypad = document.getElementById("keypad");

let currentExpression = "";
let justEvaluated = false;

const OPERATORS = new Set(["+", "-", "*", "/", "%"]);
const PRECEDENCE = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "%": 2,
};

function normalizeForCalc(expr) {
  return expr
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replace(/\s+/g, "");
}
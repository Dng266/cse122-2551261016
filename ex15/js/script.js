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

function tokenize(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\d|\./.test(ch)) {
      let numStr = "";
      let dotCount = 0;

      while (i < expr.length && /\d|\./.test(expr[i])) {
        if (expr[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Invalid number");
          }
        }
        numStr += expr[i];
        i += 1;
      }

      keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "clear") {
    clearAll();
  } else if (action === "equals") {
    calculateResult();
  } else if (value !== undefined) {
    appendValue(value);
  }
});
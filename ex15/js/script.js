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

      if (numStr === ".") {
        throw new Error("Invalid number");
      }

      tokens.push({ type: "number", value: parseFloat(numStr) });
      continue;
    }

    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i += 1;
      continue;
    }

    if (OPERATORS.has(ch)) {
      const prev = tokens[tokens.length - 1];
      const isUnaryMinus =
        ch === "-" && (!prev || prev.type === "operator" || prev.value === "(");

      if (isUnaryMinus) {
        tokens.push({ type: "number", value: 0 });
      }

      tokens.push({ type: "operator", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Invalid character");
  }

  return tokens;
}

function toRPN(tokens) {
  const output = [];
  const stack = [];

  for (const token of tokens) {
    if (token.type === "number") {
      output.push(token);
    } else if (token.type === "operator") {
      while (
        stack.length > 0 &&
        stack[stack.length - 1].type === "operator" &&
        PRECEDENCE[stack[stack.length - 1].value] >= PRECEDENCE[token.value]
      ) {
        output.push(stack.pop());
      }
      stack.push(token);
    } else if (token.value === "(") {
      stack.push(token);
    } else if (token.value === ")") {
      while (stack.length > 0 && stack[stack.length - 1].value !== "(") {
        output.push(stack.pop());
      }
      if (stack.length === 0) {
        throw new Error("Mismatched parentheses");
      }
      stack.pop();
    }
  }

  while (stack.length > 0) {
    const top = stack.pop();
    if (top.value === "(" || top.value === ")") {
      throw new Error("Mismatched parentheses");
    }
    output.push(top);
  }

  return output;
}

function evaluateRPN(rpn) {
  const stack = [];

  for (const token of rpn) {
    if (token.type === "number") {
      stack.push(token.value);
      continue;
    }

    if (stack.length < 2) {
      throw new Error("Invalid expression");
    }

    const b = stack.pop();
    const a = stack.pop();

    switch (token.value) {
      case "+":
        stack.push(a + b);
        break;
      case "-":
        stack.push(a - b);
        break;
      case "*":
        stack.push(a * b);
        break;
      case "/":
        if (b === 0) {
          throw new Error("Divide by zero");
        }
        stack.push(a / b);
        break;
      case "%":
        if (b === 0) {
          throw new Error("Divide by zero");
        }
        stack.push(a % b);
        break;
      default:
        throw new Error("Unknown operator");
    }
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) {
    throw new Error("Invalid result");
  }

  return Number(stack[0].toFixed(10));
}

function safeEvaluate(rawExpression) {
  const normalized = normalizeForCalc(rawExpression);
  if (!normalized) {
    return 0;
  }
  const tokens = tokenize(normalized);
  const rpn = toRPN(tokens);
  return evaluateRPN(rpn);
}

function updateDisplay(resultText) {
  expressionDisplay.textContent = currentExpression;
  if (resultText !== undefined) {
    resultDisplay.textContent = String(resultText);
  }
}

function clearAll() {
  currentExpression = "";
  justEvaluated = false;
  updateDisplay("0");
}

function appendValue(val) {
  const isOperator = ["+", "−", "×", "÷", "%"].includes(val);

  if (justEvaluated && !isOperator && val !== ")") {
    currentExpression = "";
  }
  justEvaluated = false;

  currentExpression += val;
  updateDisplay();
}

function calculateResult() {
  if (!currentExpression.trim()) {
    return;
  }

  try {
    const value = safeEvaluate(currentExpression);
    updateDisplay(value);
    justEvaluated = true;
  } catch (error) {
    resultDisplay.textContent =
      error.message === "Divide by zero" ? "Lỗi chia 0" : "Lỗi cú pháp";
    justEvaluated = true;
  }
}

function deleteLastChar() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  currentExpression = currentExpression.slice(0, -1);
  updateDisplay(currentExpression ? resultDisplay.textContent : "0");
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

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^\d$/.test(key) || key === "." || key === "(" || key === ")" || key === "%") {
    appendValue(key);
  } else if (key === "+") {
    appendValue("+");
  } else if (key === "-") {
    appendValue("−");
  } else if (key === "*") {
    appendValue("×");
  } else if (key === "/") {
    event.preventDefault();
    appendValue("÷");
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Backspace") {
    deleteLastChar();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  }
});
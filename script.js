const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function calculateExpression(expr) {
  // Allow only digits, spaces, decimal points, and basic math operators
  const cleaned = expr.replace(/\s+/g, "");
  if (!cleaned) return "";

  if (!/^[0-9+\-*/.]+$/.test(cleaned)) {
    throw new Error("Invalid input");
  }

  // Split numbers and operators while supporting leading negative sign
  const tokens = cleaned.match(/(-?\d+(?:\.\d+)?|[+\-*/])/g);
  if (!tokens) throw new Error("Invalid expression");

  // First pass: handle * and /
  const highPriority = [];
  let i = 0;
  while (i < tokens.length) {
    const token = tokens[i];
    if (token === "*" || token === "/") {
      const prev = parseFloat(highPriority.pop());
      const next = parseFloat(tokens[i + 1]);
      if (Number.isNaN(prev) || Number.isNaN(next)) {
        throw new Error("Invalid operation");
      }
      if (token === "/" && next === 0) {
        throw new Error("Cannot divide by zero");
      }
      const res = token === "*" ? prev * next : prev / next;
      highPriority.push(String(res));
      i += 2;
    } else {
      highPriority.push(token);
      i += 1;
    }
  }

  // Second pass: handle + and -
  let total = parseFloat(highPriority[0]);
  if (Number.isNaN(total)) throw new Error("Invalid number");

  let j = 1;
  while (j < highPriority.length) {
    const op = highPriority[j];
    const num = parseFloat(highPriority[j + 1]);
    if (Number.isNaN(num)) throw new Error("Invalid number");

    if (op === "+") total += num;
    else if (op === "-") total -= num;
    else throw new Error("Unsupported operator");

    j += 2;
  }

  return Number.isInteger(total) ? String(total) : String(Number(total.toFixed(8)));
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value === "C") {
      currentInput = "";
      display.value = "";
      return;
    }

    if (value === "=") {
      if (!currentInput) return;
      try {
        const result = calculateExpression(currentInput);
        display.value = result;
        currentInput = result;
      } catch (err) {
        display.value = "Error";
        currentInput = "";
      }
      return;
    }

    currentInput += value;
    display.value = currentInput;
  });
});
// Simple Calculator — TypeScript
// A type-safe calculator with basic and advanced operations

type Operation = "add" | "subtract" | "multiply" | "divide" | "power" | "modulo";

interface CalculationResult {
  operation: Operation;
  a: number;
  b: number;
  result: number;
  expression: string;
}

class Calculator {
  private history: CalculationResult[] = [];

  calculate(a: number, b: number, operation: Operation): CalculationResult {
    let result: number;
    let expression: string;

    switch (operation) {
      case "add":
        result = a + b;
        expression = `${a} + ${b} = ${a + b}`;
        break;
      case "subtract":
        result = a - b;
        expression = `${a} - ${b} = ${a - b}`;
        break;
      case "multiply":
        result = a * b;
        expression = `${a} × ${b} = ${a * b}`;
        break;
      case "divide":
        if (b === 0) throw new Error("Division by zero is not allowed.");
        result = a / b;
        expression = `${a} ÷ ${b} = ${a / b}`;
        break;
      case "power":
        result = Math.pow(a, b);
        expression = `${a} ^ ${b} = ${Math.pow(a, b)}`;
        break;
      case "modulo":
        if (b === 0) throw new Error("Modulo by zero is not allowed.");
        result = a % b;
        expression = `${a} % ${b} = ${a % b}`;
        break;
    }

    const entry: CalculationResult = { operation, a, b, result, expression };
    this.history.push(entry);
    return entry;
  }

  getHistory(): CalculationResult[] {
    return this.history;
  }

  clearHistory(): void {
    this.history = [];
    console.log("History cleared.");
  }

  printHistory(): void {
    if (this.history.length === 0) {
      console.log("No calculations yet.");
      return;
    }
    console.log("\n📋 Calculation History:");
    this.history.forEach((entry, i) => {
      console.log(`  ${i + 1}. ${entry.expression}`);
    });
  }
}

// --- Run Examples ---
const calc = new Calculator();

console.log("🧮 TypeScript Calculator\n");

const results = [
  calc.calculate(10, 5, "add"),
  calc.calculate(20, 8, "subtract"),
  calc.calculate(6, 7, "multiply"),
  calc.calculate(100, 4, "divide"),
  calc.calculate(2, 10, "power"),
  calc.calculate(17, 5, "modulo"),
];

results.forEach((r) => console.log(`✅ ${r.expression}`));

calc.printHistory();

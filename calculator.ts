export function divide(a: number, b: number): number {
  return a / b;
}

export function calculateAverage(numbers: number[]): number {
  let total = 0;

  for (const number of numbers) {
    total += number;
  }

  return total / numbers.length;
}

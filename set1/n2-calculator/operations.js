function requireNumbers(values) {
  if (values.length < 2 || values.some((value) => !Number.isFinite(value))) {
    throw new Error('Provide at least two valid numbers.');
  }
}

function add(values) {
  requireNumbers(values);
  return values.reduce((total, value) => total + value, 0);
}

function subtract(values) {
  requireNumbers(values);
  return values.slice(1).reduce((result, value) => result - value, values[0]);
}

function multiply(values) {
  requireNumbers(values);
  return values.reduce((result, value) => result * value, 1);
}

function divide(values) {
  requireNumbers(values);
  if (values.slice(1).some((value) => value === 0)) {
    throw new Error('Cannot divide by zero.');
  }
  return values.slice(1).reduce((result, value) => result / value, values[0]);
}

function average(values) {
  requireNumbers(values);
  return values.reduce((total, value) => total + value, 0) / values.length;
}

module.exports = { add, subtract, multiply, divide, average };
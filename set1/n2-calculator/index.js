const os = require('node:os');
const operations = require('./operations');
const formatResult = require('./formatter');

const [operation, ...rawValues] = process.argv.slice(2);
const supportedOperations = Object.keys(operations);

if (!supportedOperations.includes(operation)) {
  console.error(`Unknown operation. Choose: ${supportedOperations.join(', ')}.`);
  process.exitCode = 1;
} else {
  const values = rawValues.map(Number);
  try {
    const result = operations[operation](values);
    console.log(formatResult(operation, values, result));
    console.log(`Platform: ${os.platform()}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}
function formatResult(operation, values, result) {
  const symbols = { add: '+', subtract: '-', multiply: '*', divide: '/', average: 'avg' };
  const expression = operation === 'average'
    ? `average(${values.join(', ')})`
    : values.join(` ${symbols[operation]} `);
  return `${expression} = ${result}`;
}

module.exports = formatResult;
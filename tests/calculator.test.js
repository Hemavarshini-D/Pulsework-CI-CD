const add = require('../src/calculator');

test('Check addition of two numbers', () => {
    expect(add(10, 20)).toBe(30);
});
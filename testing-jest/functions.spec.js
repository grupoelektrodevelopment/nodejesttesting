import { sumar, multiplicar, divide } from "../src/functionsapp.js";


test('add two numbers', () => {
    expect(sumar(2,3)).toBe(5);
})

it('multiply two numbers', () => { //se puede utilizar test o it
    expect(multiplicar(2,3)).toBe(6);
})
test('divide returns correct result', () => {
  expect(divide(6, 2)).toBe(3);
});
test('divide throws error when dividing by zero', () => {
  expect(() => divide(6, 0)).toThrow("Cannot divide by zero");
});
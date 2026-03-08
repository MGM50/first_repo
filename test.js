import { subtract, add, multiply, factorial, divide } from ".";

// const { test, expect } = global;
const test = (description, fn) => {
  try {
    fn();
  } catch (error) {
    console.error(`Test failed: ${description}`);
    throw error;
  }
};

const expect = (received) => ({
  toBe(expected) {
    if (received !== expected) {
      throw new Error(`Expected ${expected}, but received ${received}`);
    }
  },
});

test("adds 1 + 2 to equal 3", () => {
  expect(add(1, 2)).toBe(3);
});

test("subtracts 5 - 2 to equal 3", () => {
  expect(subtract(5, 2)).toBe(3);
});

test("multiplies 3 * 4 to equal 12", () => {
  expect(multiply(3, 4)).toBe(12);
});

test("divides 10 / 2 to equal 5", () => {
  expect(divide(10, 2)).toBe(5);
});

test("calculates factorial of 5 to equal 120", () => {
  expect(factorial(5)).toBe(120);
});

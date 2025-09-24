// here I am going to write some tests for utils.js
const {
  convertToNumberArray,
  findMean,
  findMedian,
  findMode,
} = require("./utils");

// Tests for utility functions
describe("convertToNumberArray", () => {
  test("converts array of numeric strings to array of numbers", () => {
    expect(convertToNumberArray(["1", "2", "3"])).toEqual([1, 2, 3]);
  });

  test("returns an error for non-numeric strings", () => {
    expect(() => convertToNumberArray(["1", "two", "3"])).toThrow(Error);
    expect(() => convertToNumberArray(["1", "two", "3"])).toThrow(
      "Invalid number at index 1: 'two'"
    );
  });
});

// Tests for statistical functions
describe("findMean", () => {
  test("calculates the mean of an array of numbers", () => {
    expect(findMean([1, 2, 3, 4, 5])).toBe(3);
  });
});

describe("findMedian", () => {
  test("calculates the median of an odd-length array", () => {
    expect(findMedian([1, 3, 2])).toBe(2);
  });

  test("calculates the median of an even-length array", () => {
    expect(findMedian([1, 4, 2, 3])).toBe(2.5);
  });
});

// Tests for mode function
describe("findMode", () => {
  test("calculates the mode of an array of numbers", () => {
    expect(findMode([1, 2, 2, 3, 4])).toBe(2);
  });
});

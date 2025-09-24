// Buiding a Frequency counter to count the occurrence of each element in an array
//This will be important for finding the mode - the most frequently occurring element in a dataset
function frequencyCounter(arr) {
  return arr.reduce(function (acc, next) {
    acc[next] = (acc[next] || 0) + 1;
    return acc;
  }, {});
}

// Function to find the mode of an array using the frequency counter
function findMode(arr) {
  const frequency = frequencyCounter(arr);

  let count = 0;
  let mostCommon;

  for (let key in frequency) {
    if (frequency[key] > count) {
      mostCommon = key;
      count = frequency[key];
    }
  }

  return +mostCommon;
}

// Function to convert an array of strings to an array of numbers
function convertToNumberArray(numStrings) {
  let result = [];
  for (let i = 0; i < numStrings.length; i++) {
    let num = Number(numStrings[i]);
    if (Number.isNaN(num)) {
      throw new Error(`Invalid number at index ${i}: '${numStrings[i]}'`);
    }
    result.push(num);
  }
  return result;
}

// Function to find the mean of an array
function findMean(nums) {
  if (nums.length === 0) return 0;
  return (
    nums.reduce(function (acc, cur) {
      return acc + cur;
    }, 0) / nums.length
  );
}

// Function to find the median of an array
function findMedian(nums) {
  nums.sort((a, b) => a - b);
  const mid = Math.floor(nums.length / 2);
  let median;
  if (nums.length % 2 === 0) {
    median = (nums[mid] + nums[mid - 1]) / 2;
  } else {
    median = nums[mid];
  }
  return median;
}

module.exports = {
  findMean,
  findMedian,
  findMode,
  convertToNumberArray,
  frequencyCounter,
};

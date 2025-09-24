const express = require("express");
const app = express();
const ExpressErrror = require("./utils/ExpressError");

const {
  convertToNumberArray,
  findMean,
  findMedian,
  findMode,
} = require("./utils");

// Mean route
app.get("/mean", function (req, res, next) {
  if (!req.query.nums) {
    return next(new ExpressErrror("Nums are required", 400));
  }
  let numStrings = req.query.nums.split(",");
  let nums = convertToNumberArray(numStrings);
  if (nums instanceof Error) {
    throw new ExpressErrror(nums.message);
  }
  let result = { operation: "mean", value: findMean(nums) };
  return res.json(result);
});

// Median route
app.get("/median", function (req, res, next) {
  if (!req.query.nums) {
    return next(new ExpressErrror("Nums are required", 400));
  }
  let numStrings = req.query.nums.split(",");
  let nums = convertToNumberArray(numStrings);
  if (nums instanceof Error) {
    throw new ExpressErrror(nums.message);
  }
  let result = { operation: "median", value: findMedian(nums) };
  return res.json(result);
});

// Mode route
app.get("/mode", function (req, res, next) {
  if (!req.query.nums) {
    return next(new ExpressErrror("Nums are required", 400));
  }
  let numStrings = req.query.nums.split(",");
  let nums = convertToNumberArray(numStrings);
  if (nums instanceof Error) {
    throw new ExpressErrror(nums.message);
  }
  let result = { operation: "mode", value: findMode(nums) };
  return res.json(result);
});

// 404 handler
app.use(function (err, req, res, next) {
  const err = new ExpressErrror("Not Found", 404);
  return next(err);
});

// Generic error handler
app.use(function (err, req, res, next) {
  res.status(err.status || 500);
  return res.json({
    error: {
      message: err.message,
      status: err.status,
    },
  });
});

// Start the server
app.listen(3000, function () {
  console.log("Server running on port 3000");
});

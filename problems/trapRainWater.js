const { test } = require("../test");

// Write a function called trapRainWater(heights) that returns the total amount of water that can be trapped between vertical bars after raining. Each bar has width 1, and each height is a non-negative integer.

function trapRainWater(heights) {
  let left = 0;
  let right = heights.length - 1;
  let maxHeightLeft = 0;
  let maxHeightRight = 0;
  let trappedRainWater = 0;

  while (left < right) {
    if (heights[left] < heights[right]) {
      maxHeightLeft = Math.max(maxHeightLeft, heights[left]);
      trappedRainWater += maxHeightLeft - heights[left];
      left++;
    } else {
      maxHeightRight = Math.max(maxHeightRight, heights[right]);
      trappedRainWater += maxHeightRight - heights[right];
      right--;
    }
  }

  return trappedRainWater;
}

test(trapRainWater([3, 0, 1, 0, 2, 0, 4, 0, 1]), 13);
test(trapRainWater([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6); // 6
test(trapRainWater([4, 2, 0, 3, 2, 5]), 9); // 9
test(trapRainWater([1, 0, 1]), 1); // 1
test(trapRainWater([3, 0, 2, 0, 4]), 7); // 7
test(trapRainWater([1, 2, 3, 4]), 0); // 0
test(trapRainWater([4, 3, 2, 1]), 0); // 0
test(trapRainWater([5]), 0); // 0
test(trapRainWater([]), 0); // 0
test(trapRainWater([2, 2, 2, 2]), 0); // 0
test(trapRainWater([0, 0, 0, 0]), 0); // 0
test(trapRainWater([5, 0, 0, 0, 5]), 15); // 15
test(trapRainWater([0, 3, 0, 2, 0, 4]), 7); // 7
test(trapRainWater([4, 0, 3]), 3); // 3

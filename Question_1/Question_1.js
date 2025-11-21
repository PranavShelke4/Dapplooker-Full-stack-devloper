function solvePuzzle(arrayX, arrayY) {
  if (!arrayX || arrayX.length === 0) {
    return false;
  }

  // Find the most significant element in Array X (highest magic count/frequency)
  const frequencyMap = {};
  let maxFrequency = 0;
  let significantElement = null;

  for (const num of arrayX) {
    frequencyMap[num] = (frequencyMap[num] || 0) + 1;
    if (frequencyMap[num] > maxFrequency) {
      maxFrequency = frequencyMap[num];
      significantElement = num;
    }
  }

  console.log(
    `Most significant element in Array X: ${significantElement} (Count: ${maxFrequency})`
  );

  // Check if the significant element exists in Array Y
  const existsInY = arrayY.includes(significantElement);

  return existsInY;
}

// Test Cases
const testCases = [
  {
    x: [1, 2, 3, 5, 5],
    y: [5, 4, 3, 2, 1]
  },
  {
    x: [1, 2, 3, 5, 5],
    y: [4, 3, 2, 1]
  },
];

testCases.forEach((test, index) => {
  const result = solvePuzzle(test.x, test.y);
  console.log(`Test Case ${index + 1}: ${result}`);
});

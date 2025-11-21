function solveArrayVille(arr) {
  let dummy = { val: 0, next: null };
  let current = dummy;

  // Build the list
  for (let num of arr) {
    current.next = { val: num, next: null };
    current = current.next;
  }

  let prefixSum = 0;
  let sumMap = new Map();
  current = dummy;

  // First pass: record the last node for each prefix sum
  while (current) {
    prefixSum += current.val;
    sumMap.set(prefixSum, current);
    current = current.next;
  }

  // Second pass: skip zero-sum segments
  prefixSum = 0;
  current = dummy;
  while (current) {
    prefixSum += current.val;
    // Jump to the node after the last occurrence of the same prefix sum
    current.next = sumMap.get(prefixSum).next;
    current = current.next;
  }

  // Collect results
  let result = [];
  current = dummy.next;
  while (current) {
    result.push(current.val);
    current = current.next;
  }

  return result;
}

// Running test cases
const cases = [
  [1, 2, -3, 3, 1],
  [1, 2, 3, -3, 4],
  [1, 2, 3, -3, -2],
  [0, 1, 2],
  [1, -1],
];

cases.forEach((input, idx) => {
  const output = solveArrayVille(input);
  console.log(`Test ${idx + 1}: [${input}] -> [${output}]`);
});

# ArrayVille Problem Statement:

In the town of ArrayVille, ordinary citizens faced a peculiar puzzle in their daily lives. The friendly neighbourhood programmer, armed with algorithms, helped them navigate a array maze. Together, they erased segments whose sums equaled zero. The townsfolk, relieved of the burdensome nodes, rejoiced as their ArrayVille list transformed. Grateful, they bid farewell to the programmer, carrying the final head of the list—a testament to the power of community and algorithms in the heart of ArrayVille.

Considering you are the programmer, please write a program to solve the problem.

## Sample Input/Ouptut

```
Input: [1, 2, -3, 3, 1]
Output: [1, 2, 1] or [3, 1]

In Array [1,2,-3,3,1], (-3 and 3) and (1, 2, -3) are subsquence making sum as 0 so that is removed resulting output as [1,2,1] or [3, 1]
```

## How I Approached This

I solved this using a linked list combined with a clever prefix sum technique. Here's my thought process:

The key insight is that if two positions in an array have the same prefix sum (cumulative sum up to that point), then the elements between those positions must sum to zero!

My approach:

1. **Build a linked list** from the input array (easier to remove nodes)
2. **Calculate prefix sums** as I traverse and store the last occurrence of each sum
3. **Jump over zero-sum segments** by connecting nodes that have the same prefix sum
4. **Collect the final result**

This way, I automatically remove all overlapping zero-sum sequences in one clean sweep.

Here's the step-by-step flow:

```javascript
// For [1, 2, -3, 3, 1]:
// Prefix sums: 0 → 1 → 3 → 0 → 3 → 4
// Notice: position 0 and 2 both have sum 0 (segment [1,2,-3] sums to 0!)
// Also: position 1 and 3 both have sum 3 (segment [2,-3,3] would sum to 0!)
```

## Running the Solution

To run the solution:

```bash
node Question_2.js
```

You'll see output like this:

```
Test 1: [1,2,-3,3,1] -> [3,1]
Test 2: [1,2,3,-3,4] -> [1,2,4]
Test 3: [1,2,3,-3,-2] -> [1]
Test 4: [0,1,2] -> [2]
Test 5: [1,-1] -> []
```

## More Examples to Understand

### Example 1: Simple Pair

```
Input: [1, -1]
Output: []
```

The entire array sums to zero, so nothing remains!

### Example 2: Middle Cancellation

```
Input: [1, 2, 3, -3, 4]
Output: [1, 2, 4]
```

The `[3, -3]` pair cancels out, leaving the rest intact.

### Example 3: Cascading Removals

```
Input: [1, 2, 3, -3, -2]
Output: [1]
```

After removing `[3, -3]`, we're left with `[1, 2, -2]`. Then `[2, -2]` gets removed, leaving just `[1]`.

### Example 4: Leading Zero

```
Input: [0, 1, 2]
Output: [2]
```

The sequence `[0, 1]` has a prefix sum that repeats, so it gets removed!

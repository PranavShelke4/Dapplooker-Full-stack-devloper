# Quest for the Hidden Treasure Problem Statement:

In the realm of Puzzlaria, two mysterious arrays, Array X and Array Y, held the secret to a hidden treasure. The enigmatic guardians of Puzzlaria set forth a challenge for the aspiring wizards. Their quest began with Array X, where the wizards needed to discern the most significant element – the one with the highest "magic count." Armed with their wits and keen observation, the wizards had to identify this mystical element.

Having discovered the magical element in Array X, the wizards faced the second part of the challenge. Array Y, a mystical counterpart, awaited exploration. Here, the wizards needed to ascertain whether the magical element from Array X existed within the enchanting Array Y. The guardians emphasized creativity and problem-solving, urging the wizards to devise a clever strategy without delving into complex algorithms.

Considering yourself as wizard and looking for treasure write an algorithm to solve the puzzle to check if getting treasure is possible or not.

## Sample 1

```
Array X: 1  2  3  5  5
Array Y: 5  4  3  2  1
As 5 is the most significant element in Array X and also present in Array Y. Then output will be true
```

## Sample 2

```
Array X: 1  2  3  5  5
Array Y: 4  3  2  1
As 5 is the most significant element in Array X and it is not present in Array Y. Then output will be false
```

## How I Solved It

My approach was pretty straightforward. I created a frequency map to count how many times each number appears in Array X. While building this map, I kept track of which element had the highest count – that's our magical element.

Once I found the magical element, I simply checked if it exists in Array Y using JavaScript's `includes()` method. Easy and effective!

Here's the basic flow:

1. Count the frequency of each element in Array X
2. Find the element with the maximum frequency
3. Check if that element exists in Array Y
4. Return the result

## Running the Solution

To run the solution:

```bash
node Question_1.js
```

You should see output like this:

```
Most significant element in Array X: 5 (Count: 2)
Test Case 1: true
Most significant element in Array X: 5 (Count: 2)
Test Case 2: false
```

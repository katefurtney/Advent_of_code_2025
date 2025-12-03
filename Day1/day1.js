// PART 1
const fs = require('fs');

let atZero = 0;
// PART @
let pastZero = 0;
const startingPosition = 0;
let currentPosition = 50;
let previousPosition = 0;

// use mod 100 to simulate circular buffer

// parse input.txt
fs.readFile('input.txt', (err, data) => {
    if (err) throw err;

    stringData = data.toString();
    stringData = stringData.trim().split("\n");
    stringData.forEach(line => {
        // get direction
        direction = line[0];

        // get numerical value
        value = parseInt(line.replace(/^\D+/g, ''));
        // console.log('line: ', line);

        previousPosition = currentPosition;

        // if 'R' add,if 'L' subtract
        if (direction === 'R') {
            currentPosition += value;
        }
        else if (direction === 'L') {
            currentPosition -= value;
            if (previousPosition === 0) pastZero--;
            if (currentPosition % 100 === 0) pastZero++;
        }

        // console.log(currentPosition);

        // if negative, continually add 100 until positive
        while (currentPosition < 0) {
            currentPosition += 100;
            pastZero++;
        }

        // if over 99, subtract 100 until between 0 and 99
        while (currentPosition > 99) {
            currentPosition -= 100;
            pastZero++;
        }

        // console.log(currentPosition)

        if (currentPosition === 0) {
            atZero++;
            // pastZero++;
        }

        // console.log('atZero: ', atZero);
        // console.log('pastZero: ', pastZero);
    });
    console.log('at zero: ', atZero);
    console.log('past zero: ', pastZero);
    // 6580 is too high
    // 1, 1, 2, 2, 3, 4, 4, 5, 5, 6

    // Answers:
    // Part 1: 1135
    // Part 2: 6558
});
/*
JavaScript Functions Boot Camp
Complete each TODO. Run often.
*/

// Simple test helper (so we can verify quickly)
function test(label, actual, expected) {
    const pass = actual === expected;
    console.log(`${pass ? "✅" : "❌"} ${label} | got: ${actual} | expected: ${expected}`);
}

// ------------------------------------------------------------
// PART A: Warm-up (no parameters)
// ------------------------------------------------------------

function sayHello() {
    console.log("Hello");
}

sayHello();
sayHello();


// ------------------------------------------------------------
// PART B: Parameters + Arguments
// ------------------------------------------------------------

/*
Write a function named shout that takes 1 parameter: word
It should RETURN the word in all caps.
Example: shout("hey") -> "HEY"
*/
function shout(word) {
    return word.toUpperCase();
}

test("B1 shout('hey')", shout("hey"), "HEY");
test("B1 shout('JavaScript')", shout("JavaScript"), "JAVASCRIPT");

/*
TODO B2:
Write a function named fullName that takes (first, last)
Return "first last" with a single space between.
Example: fullName("Ada", "Lovelace") -> "Ada Lovelace"
*/
function fullName(first, last) {
    return first + " " + last;
}


/*
TODO B3:
Write a function named isEven that takes (n)
Return true if n is even, false otherwise.
Hint: use the % operator.
*/
const isEven = n => n % 2 === 0;

test("B3 isEven(4)", isEven(4), true);
test("B3 isEven(7)", isEven(7), false);

// ------------------------------------------------------------
// PART C: Return values used later
// ------------------------------------------------------------

/*
TODO C1:
Write a function named add that takes (a, b)
Return the sum.
*/
const add = (a, b) => a + b

/*
TODO C2:
Write a function named average that takes (a, b)
Return the average of the two numbers.
Example: average(10, 20) -> 15
*/
const average = (a, b) => (a + b) / 2


// ------------------------------------------------------------
// PART D: Small logic inside functions
// ------------------------------------------------------------

/*
TODO D1:
Write a function named clamp that takes (value, min, max)
- If value < min, return min
- If value > max, return max
- Otherwise return value
*/
const clamp = (value, min, max) => value < min ? min : value > max ? max : value;

/*
TODO D2:
Write a function named repeatWord that takes (word, times)
Return a single string where word is repeated times times with "-" between.
Example: repeatWord("go", 3) -> "go-go-go"
Hint: loop
*/
const repeatWord = (word, times) => {
    word = word += "-";
    let clone = word.repeat(times);
    clone = clone.substring(0, clone.length - 2);
    return clone;
};

// ------------------------------------------------------------
// PART E: Function expression
// ------------------------------------------------------------

/*
TODO E1:
Create a function expression stored in a const named subtract.
It should take (a, b) and RETURN a - b.
*/
const subtract = (a, b) => a-b;

// ------------------------------------------------------------
// PART F: Tiny “real world” mini-task
// ------------------------------------------------------------

/*
You are building a points system for a simple game.

TODO F1:
Write a function named calculateScore that takes (coins, gems)
Rules:
- Each coin is worth 10 points
- Each gem is worth 50 points
Return total score.

TODO F2:
Write a function named scoreMessage that takes (name, score)
Return: "<name>'s score is <score>."
Example: scoreMessage("Nick", 120) -> "Nick's score is 120."
*/
const calculateScore = (coins, gems) => (10*coins)+(50*gems);
const scoreMessage = (name, score) => `${name}: ${score}`;

// Final output check (should be readable)
const finalScore = calculateScore(5, 1);
console.log(scoreMessage("Player1", finalScore));

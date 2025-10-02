/*Assignment 4 js question 3*/
console.log("Santiago's Output from Tutorial 4 Example 3");

let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

while (true) {
  let guess = Number(prompt("Guess a number between 1 and 100:"))
  attempts++;

  if (guess == secret){
    console.log("Correct! It took you " + attempts + " attempts to guess the correct number.");
    break;
  } else if (guess < secret) {
    console.log("Too low, guess again");
  } else {
    console.log("Too high, guess again");
  }

} 
console.log("Santiago's Output from Tutorial 4 Example 5");

// Function to determine if a number entered is even
const isEven = (n1) => {
  return n1 % 2 === 0;
}
  // Test the function with the numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(`${i} - ${isEven(i)}`);
}
  
// Test with 4 and 5
const is4even = isEven(4);
const is5even = isEven(5);
console.log(is4even);
console.log(is5even);
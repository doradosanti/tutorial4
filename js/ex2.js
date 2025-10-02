/* Assignment 4 JS question 2*/
console.log("Santiago's Output from Tutorial 4 Example 2");

let arr1 = [4, 8, 12, 5, 20]
let arr2 = ["a", 2, "Hello", 6, [4,5], "bye", {name: "Alice", score: 98}]

function elementArr(arr) {
  return {
    firstElement: arr[0],
    lastElement: arr[arr.length - 1],
    length: arr.length
  }
}

console.log(elementArr(arr1));
console.log(elementArr(arr2));
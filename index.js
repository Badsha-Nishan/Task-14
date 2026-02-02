// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.

// function temperature(val) {
//   return (val * 9) / 5 + 32;
// }
// const celsius = 10;
// const fahrenheit = temperature(celsius);
// console.log(fahrenheit);

// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array.
// sample-input: numbers = [5,6,11,12,98, 5]
// find: 5
// output: 2
// sample-input:
// numbers = [5,6,11,12,98, 5]
// find: 25
// output: 0

// function count(arr, find) {
//   return arr.filter((val) => val === find).length;
// }
// const numbers = [5, 6, 11, 12, 98, 5];
// const result = count(numbers, 5);
// console.log(result);

// Task-3:
// Write a function to count the number of vowels in a string.

// function vowels(str) {
//   const low = str.toLowerCase();
//   let count = 0;
//   for (const char of low) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// }

// const name = "Programming Hero is the best";
// const total = vowels(name);
// console.log(total);

// Task-4:
// Write a function to find the longest word in a given string.
// sample-input: I am learning Programming to become a programmer
// sample-output: Programming

// function longest(str) {
//   const divide = str.split(" ");
//   let long = "";
//   for (const val of divide) {
//     if (val.length > long.length) {
//       long = val;
//     }
//   }
//   return long;
// }
// const sentence = "I am learning Programming to become a programmer";
// const result = longest(sentence);
// console.log(result);

// Task-5:
// Generate a random number between 10 to 20.

const random = Math.floor(Math.random() * 11 + 10);

console.log(random);

// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.

function temperature(val) {
  return (val * 9) / 5 + 32;
}
const celsius = 10;
const fahrenheit = temperature(celsius);
console.log(fahrenheit);

const readline = require("readline-sync");

let num1 = parseInt(readline.question("Enter first number: "));
let num2 = parseInt(readline.question("Enter second number: "));

const add = function(a, b) {
    return a + b;
};

console.log("Result:", add(num1, num2));
const readline = require("readline-sync");

let num = parseInt(readline.question("Enter a number: "));

function square(n) {
    return n * n;
}

const squareArrow = (n) => n * n;

console.log("Square using function:", square(num));
console.log("Square using arrow function:", squareArrow(num));
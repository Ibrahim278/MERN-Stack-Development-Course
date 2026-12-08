// Conditionals 

let age = 19;

if (age >= 18) {
    console.log("You are an adult.");
} else if (age >= 18 && age <= 10) {
    console.log("You are a minor.");
} else {
    console.log("You are a child.");
}

/* Ternary Operator - The ternary operator is a shorthand for an if-else statement. 
It takes three operands: a condition, a result for true, and a result for false. */
let isAdult = age >= 18 ? "You are an adult." : "You are not an adult.";
console.log(isAdult);
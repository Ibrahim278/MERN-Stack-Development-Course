// More complex function with multiple parameters

// Arrow Function
const divide = (m, n) => m / n;

let quotient = divide(20, 4); // Calling the arrow function
console.log("Quotient: " + quotient); // Output: Quotient: 5

// Arrow Function with return statement
const subtract = (p, q) => {
    return p - q;
};

let difference = subtract(15, 5); // Calling the arrow function with return statement
console.log("Difference: " + difference); // Output: Difference: 10

// Function with default parameters
function greetWithDefault(name = "Guest") {
    console.log("Hello, " + name + "!");
}

greetWithDefault(); // Calling the function without an argument
greetWithDefault("Ali"); // Calling the function with an argument

function order(item, quantity = 1) {
    console.log("You have ordered " + quantity + " " + item + "(s).");
}

order("Pizza"); // Calling the function with default quantity
order("Burger", 3); // Calling the function with specified quantity
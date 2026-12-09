/* Functions are reusable blocks of code that perform a specific task. They can take inputs, called parameters, 
and return an output. Functions help to organize code, make it more readable, and avoid repetition. */

// Function Declaration
function greet()
{
    console.log("Hello, World!");
}

greet(); // Calling the function

// Function with Parameters
function greetPerson(name)
{
    console.log("Hello, " + name + "!");
}

greetPerson("Ibrahim"); // Calling the function with an argument
greetPerson("Bilal"); // Calling the function with another argument

// Function with Return Value
function add(a, b)
{
    return a + b;
}

let sum = add(5, 10); // Calling the function and storing the return value
console.log("Sum: " + sum); // Output: Sum: 15

// Function Expression
const multiply = function(x, y)
{
    return x * y;
};

let product = multiply(4, 5); // Calling the function expression
console.log("Product: " + product); // Output: Product: 20

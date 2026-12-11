/*Spread Operators allow an iterable such as an array or string to be expanded in places where zero or more arguments
(for function calls) or elements (for array literals) are expected, or an object expression to be expanded in places where 
zero or more key-value pairs (for object literals) are expected.*/

// Example 1: Using spread operator with arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combinedArr = [...arr1, ...arr2];
console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]

// Example 2: Using spread operator with function arguments
function sum(a, b, c) {
    return a + b + c;
}

const numbers = [1, 2, 3];
console.log(sum(...numbers)); // Output: 6

// Example 3: Using spread operator with objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const combinedObj = { ...obj1, ...obj2 };
console.log(combinedObj); // Output: { a: 1, b: 2, c: 3, d: 4 }

// Example 4: Using spread operator with strings
const str = "Hello";
const chars = [...str];
console.log(chars); // Output: ['H', 'e', 'l', 'l', 'o']

// Example 5: Using spread operator to create a dictionary from an array of key-value pairs
const entries = [['name', 'Alice'], ['age', 25], ['city', 'New York']];
const dict = { ...Object.fromEntries(entries) };
console.log(dict); // Output: { name: 'Alice', age: 25, city: 'New York' }

/*Enhanced Object Literals allow you to create objects in a more concise way, 
especially when the property names are the same as the variable names.*/
// Example 1: Using enhanced object literals
const name = 'Alice';
const age = 25;
const person = { name, age };
console.log(person); // Output: { name: 'Alice', age: 25 }

// Example 2: Using enhanced object literals with methods
const objWithMethod = {
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    },
    name: 'Bob'
};

objWithMethod.greet(); // Output: Hello, my name is Bob
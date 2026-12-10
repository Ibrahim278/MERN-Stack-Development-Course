// old way - template literals

const name = "Alice";
const age = 30;
const message = "Hello, my name is " + name + " and I am " + age + " years old.";
console.log(message);
// Output: Hello, my name is Alice and I am 30 years old.

// new way - template literals
const message2 = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(message2);
// Output: Hello, my name is Alice and I am 30 years old.

const
    multiLineMessage = `This is a message
that spans multiple
lines.`;

// array destructuring
const numbers = [1, 2, 3];
const [first, second, third] = numbers;
console.log(first); // Output: 1
console.log(second); // Output: 2
console.log(third); // Output: 3

// object destructuring
const person = { name: "Bob", age: 25 };
const { name: personName, age: personAge } = person;
console.log(personName); // Output: Bob
console.log(personAge); // Output: 25

// arrow functions
const add = (a, b) => a + b;
console.log(add(5, 3)); // Output: 8

// default parameters
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Charlie")); // Output: Hello, Charlie!

// rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4)); // Output: 10

// spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // Output: [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // Output: { a: 1, b: 2, c: 3 }
// Arrays in TypeScript are used to store multiple values in a single variable. They can hold elements of any type, including primitive types, objects, and even other arrays. TypeScript provides strong typing for arrays, allowing you to specify the type of elements that an array can contain.

// Here's an example of how to define and use arrays in TypeScript:

// Defining an array of numbers
const numbers: number[] = [1, 2, 3, 4, 5];

// Accessing elements in the array
console.log(numbers[0]); // Output: 1
console.log(numbers[2]); // Output: 3

// Adding elements to the array
numbers.push(6);
console.log(numbers); // Output: [1, 2, 3, 4, 5, 6]

// Defining an array of strings
const fruits: string[] = ["Apple", "Banana", "Cherry"];

// Iterating over the array using a for loop
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
// Output:
// Apple
// Banana
// Cherry

// You can also use the for...of loop to iterate over arrays
for (const fruit of fruits) {
    console.log(fruit);
}
// Output:
// Apple
// Banana
// Cherry

// Defining an array of objects
interface Person {
    name: string;
    age: number;
}

const people: Person[] = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];

// Accessing properties of objects in the array
console.log(people[0]?.name); // Output: Alice
console.log(people[1]?.age); // Output: 25

// Iterating over the array of objects
for (const person of people) {
    console.log(`${person.name} is ${person.age} years old.`);
}
// Output:
// Alice is 30 years old.
// Bob is 25 years old.
// Charlie is 35 years old. 
//Non-primitive data types in JavaScript
// Objects, Arrays, Functions

// Object - Objects are collections of key-value pairs
let user = {
    name: "Ibrahim",
    age: 25,
    isStudent: false
};

// Printing the object and its properties
console.log(user);

// Accessing object properties
console.log("User Name:", user.name);
console.log("User Age:", user.age);
console.log("Is User a Student?", user.isStudent);

// Array - Arrays are ordered collections of values
let fruits = ["Apple", "Banana", "Cherry", "Date"];

// Printing the array and its elements
console.log(fruits);

// Accessing array elements
console.log("First Fruit:", fruits[0]);
console.log("Second Fruit:", fruits[1]);
console.log("Third Fruit:", fruits[2]);
console.log("Fourth Fruit:", fruits[3]);
console.log("All Fruits:", fruits.join(", "));

// Print data type of a variable
let age = 30;
console.log("Data type of age:", typeof age); // Output: number

let name = "Ibrahim";
console.log("Data type of name:", typeof name); // Output: string

let isStudent = true;
console.log("Data type of isStudent:", typeof isStudent); // Output: boolean

let userObject = { name: "Ibrahim", age: 25 };
console.log("Data type of userObject:", typeof userObject); // Output: object

let fruitsArray = ["Apple", "Banana", "Cherry"];
console.log("Data type of fruitsArray:", typeof fruitsArray); // Output: object (arrays are a type of object)

let greetFunction = function() {
    console.log("Hello!");
};
console.log("Data type of greetFunction:", typeof greetFunction); // Output: function

// Change the data type of a variable
let variable = 42; // Initially a number
console.log("Data type of variable before conversion:", typeof variable); // Output: number

variable = String(variable); // Convert to string
console.log("Data type of variable after conversion:", typeof variable); // Output: string

variable = Boolean(variable); // Convert to boolean
console.log("Data type of variable after conversion:", typeof variable); // Output: boolean

variable = { key: "value" }; // Convert to object
console.log("Data type of variable after conversion:", typeof variable); // Output: object

variable = [1, 2, 3]; // Convert to array
console.log("Data type of variable after conversion:", typeof variable); // Output: object (arrays are a type of object)

variable = function() { return "Hello!"; }; // Convert to function
console.log("Data type of variable after conversion:", typeof variable); // Output: function
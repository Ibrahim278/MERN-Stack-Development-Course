// Data Types in TypeScript
// TypeScript provides several built-in data types that you can use to define the shape of your data. 
// Here are some of the most commonly used data types:

// 1. String
let firstName: string = "Alice";
let lastName: string = 'Smith';

// 2. Number
let age: number = 30;
let height: number = 5.9;

// 3. Boolean
let isStudent: boolean = true;
let hasGraduated: boolean = false;

// 4. Array
let scores: number[] = [85, 90, 78];
let names: string[] = ["Alice", "Bob", "Charlie"];

// 5. Tuple
let person: [string, number] = ["Alice", 30];

// 6. Enum
enum Color {
    Red,
    Green,
    Blue
}
let favoriteColor: Color = Color.Green;

// 7. Any
let randomValue: any = "Hello";
randomValue = 42; // 'randomValue' can be assigned any type

// 8. Void
function logMessage(message: string): void {
    console.log(message);
}

// 9. Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;

// 10. Object
let personObject: { name: string; age: number } = {
    name: "Alice",
    age: 30
};

// 11. Never
function throwError(message: string): never {
    throw new Error(message);
}

// 12. Union Types
let unionValue: string | number;
unionValue = "Hello"; // valid
unionValue = 42; // valid

// 13. Type Aliases
type Point = {
    x: number;
    y: number;
};
let point: Point = { x: 10, y: 20 };

// 14. Interfaces
interface Person {
    name: string;
    age: number;
}
let personInterface: Person = { name: "Alice", age: 30 };

// 15. Type Assertions
let someValue: any = "This is a string";
let strLength: number = (someValue as string).length;

// 16. Literal Types
let direction: "up" | "down" | "left" | "right";
direction = "up"; // valid
// direction = "forward"; // invalid, will cause a TypeScript error

// 17. Function Types
function add(a: number, b: number): number {
    return a + b;
}

// 18. Generics
function identity<T>(arg: T): T {
    return arg;
}
let output1 = identity<string>("Hello");
let output2 = identity<number>(42);

// These are some of the fundamental data types in TypeScript that help you write type-safe code and catch errors at compile time.

// Reassigning a variable with a different type will cause a TypeScript error, which helps prevent bugs in your code.
// Changing the value of 'firstName' to a number will result in an error because it is declared as a string.
// firstName = 123; // This will cause a TypeScript error because 'firstName' is declared as a string and cannot be assigned a number.

console.log(`First Name: ${firstName}, Last Name: ${lastName}, Age: ${age}, Height: ${height}`);
console.log(`Is Student: ${isStudent}, Has Graduated: ${hasGraduated}`);
console.log(`Scores: ${scores.join(", ")}, Names: ${names.join(", ")}`);
console.log(`Person Tuple: Name - ${person[0]}, Age - ${person[1]}`);
console.log(`Favorite Color: ${Color[favoriteColor]}`);
console.log(`Random Value: ${randomValue}`);
logMessage("This is a log message.");
console.log(`Null Value: ${nullValue}, Undefined Value: ${undefinedValue}`);
console.log(`Person Object: Name - ${personObject.name}, Age - ${personObject.age}`);
try {
    throwError("This is an error message.");
} catch (error) {
    console.error(error);
}
console.log(`Union Value: ${unionValue}`);
console.log(`Point: x - ${point.x}, y - ${point.y}`);
console.log(`Person Interface: Name - ${personInterface.name}, Age - ${personInterface.age}`);
console.log(`String Length: ${strLength}`);
console.log(`Direction: ${direction}`);
console.log(`Add Function Result: ${add(5, 10)}`);
console.log(`Identity Function Output1: ${output1}, Output2: ${output2}`);
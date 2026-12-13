// Functions in TypeScript

// Function with parameters and return type
function add(a: number, b: number): number {
    return a + b;
}

// Function with optional parameter
function greet(name: string, greeting?: string): string {
    return `${greeting || 'Hello'}, ${name}!`;
}

// Function with default parameter
function multiply(a: number, b: number = 1): number {
    return a * b;
}

// Function with rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

// Function with void return type
function logMessage(message: string): void {
    console.log(message);
}

// Function with never return type
function throwError(message: string): never {
    throw new Error(message);
}

// Function with generic type
function identity<T>(arg: T): T {
    return arg;
}

// Callback function example
function processArray<T>(arr: T[], callback: (item: T) => void): void {
    arr.forEach(callback);
}

// Example usage of the functions
const sumResult = add(5, 10);
console.log(`Sum: ${sumResult}`);

const greetingMessage = greet('Alice');
console.log(greetingMessage);

const product = multiply(5);
console.log(`Product: ${product}`);

const total = sum(1, 2, 3, 4, 5);
console.log(`Total Sum: ${total}`);

logMessage('This is a log message.');

try {
    throwError('This is an error message.');
} catch (error) {
    console.error(error);
}

const identityResult = identity<string>('Hello TypeScript');
console.log(`Identity Result: ${identityResult}`);

processArray<number>([1, 2, 3], (item) => {
    console.log(`Processing item: ${item}`);
});

// Optional parameter and default parameter usage
const greetWithDefault = greet('Bob', 'Hi');
console.log(greetWithDefault);

const greetWithoutOptional = greet('Charlie');
console.log(greetWithoutOptional);

const multiplyWithDefault = multiply(5, 2);
console.log(`Multiply with default: ${multiplyWithDefault}`);
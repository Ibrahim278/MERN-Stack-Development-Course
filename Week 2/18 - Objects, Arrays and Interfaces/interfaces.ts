// Interfaces in TypeScript are used to define the structure of an object. They can be used to describe the shape of an object, including its properties and methods. Here's an example of how to define and use an interface in TypeScript:
// Defining an interface for a Person object
interface Person {
    name: string;
    age: number;
    greet(): void;
}

// Implementing the Person interface in a class
class Employee implements Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// Creating an instance of the Employee class
const employee = new Employee("John", 25);
employee.greet(); // Output: Hello, my name is John and I am 25 years old.
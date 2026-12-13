// Objects in TypeScript are a way to group related data and functionality together. They can be created using object literals, classes, or interfaces. Objects can have properties and methods, and they can be used to model real-world entities in your code.

// Here's an example of an object literal in TypeScript:
const person = {
    name: "Alice",
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};

// You can access properties and call methods on the object:
console.log(person.name); // Output: Alice
person.greet(); // Output: Hello, my name is Alice and I am 30 years old.

// You can also define a class to create objects with a specific structure:
class Car {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    displayInfo() {
        console.log(`Car: ${this.make} ${this.model}, Year: ${this.year}`);
    }
}

// Creating an instance of the Car class:
const myCar = new Car("Toyota", "Camry", 2020);
myCar.displayInfo(); // Output: Car: Toyota Camry, Year: 2020

// Interfaces in TypeScript allow you to define the shape of an object. They can be used to enforce a contract for objects and classes.
interface Animal {
    name: string;
    sound(): void;
}

// Implementing the Animal interface in a class:
class Dog implements Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    sound() {
        console.log(`${this.name} says Woof!`);
    }
}

// Creating an instance of the Dog class:
const myDog = new Dog("Buddy");
myDog.sound(); // Output: Buddy says Woof!
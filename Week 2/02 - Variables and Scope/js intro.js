// Variables and Scope
// Types of Variables (var, let, const)

// var keyword is function scoped, can be reassigned and redeclared
/* var name = "Ibrahim"; // var is function scoped
name = "Irfan"; // can be reassigned
console.log(name); */

//let keyword is block scoped, can be reassigned but cannot be redeclared
/*let name2 = "Ibrahim"; // let is block scoped
name2 = "Irfan"; // can be reassigned
console.log(name2);*/

//const keyword is block scoped, cannot be reassigned or redeclared
/*const name3 = "Ibrahim"; // const is block scoped
name3 = "Irfan"; // cannot be reassigned
console.log(name3);*/

//Types of Scope (Global, Function, Block)
/*let name = "Ibrahim"; // Global Scope

function greet() {
    let name = "Irfan";
    console.log(name);
}

greet();*/

//Function Scope
/*function greet2() {
    let name = "Ibrahim"; // Function Scope
    console.log(name);
}

greet2();*/

//Block Scope
if (true) {
    let age = 25; // Block Scope
    var age2 = 30; // Function Scope - var is not block scoped
    console.log(age);
    console.log(age2);
}
console.log(age); // ReferenceError: age is not defined
console.log(age2); // 30 - var is function scoped, so it is accessible outside the block

/*let keyword is block scoped, so it is not accessible outside the block and 
var keyword is function scoped, so it is accessible outside the block.*/    
/*Arrays in Javascript are used to store multiple values in a single variable. They can hold values of different data types, 
including numbers, strings, objects, and even other arrays.*/

// Creating an array
let courses = ["Introduction to Programming", "Data Structures", "Algorithms", "Web Development"];

// Accessing array elements
console.log(courses[0]); // Output: Introduction to Programming
console.log(courses[2]); // Output: Algorithms

// Push method adds a new element to the end of the array
courses.push("Database Management");
console.log(courses); // Output: ["Introduction to Programming", "Data Structures", "Algorithms", "Web Development", "Database Management"]

// Pop method removes the last element from the array
courses.pop();
console.log(courses); // Output: ["Introduction to Programming", "Data Structures", "Algorithms", "Web Development"]

// Shift method removes the first element from the array
courses.shift();
console.log(courses); // Output: ["Data Structures", "Algorithms", "Web Development"]

// Unshift method adds a new element to the beginning of the array
courses.unshift("Computer Networks");
console.log(courses); // Output: ["Computer Networks", "Data Structures", "Algorithms", "Web Development"]

// Length property returns the number of elements in the array
console.log(courses.length); // Output: 4

// Looping through an array using for loop
for (let i = 0; i < courses.length; i++) {
    console.log(courses[i]);
}

// Looping through an array using forEach method
courses.forEach(function(course) {
    console.log(course);
});

// Finding the index of an element in the array
let index = courses.indexOf("Algorithms");
console.log(index); // Output: 2

// Checking if an element exists in the array
let exists = courses.includes("Web Development");
console.log(exists); // Output: true

// Slicing an array to create a new array
let newCourses = courses.slice(1, 3);
console.log(newCourses); // Output: ["Data Structures", "Algorithms"]

// Concatenating two arrays
let additionalCourses = ["Machine Learning", "Artificial Intelligence"];
let allCourses = courses.concat(additionalCourses);
console.log(allCourses); // Output: ["Computer Networks", "Data Structures", "Algorithms", "Web Development", "Machine Learning", "Artificial Intelligence"]

// Looping through an array using for...of loop
for (let course of courses) {
    console.log(course);
}

// for each loop with arrow function
courses.forEach(course => console.log(course));

// map method to create a new array with modified values
let courseLengths = courses.map(course => course.length);
console.log(courseLengths); // Output: [17, 15, 9, 15]

// filter method to create a new array with elements that meet a condition
let longCourses = courses.filter(course => course.length > 10);
console.log(longCourses); // Output: ["Computer Networks", "Data Structures", "Web Development"]

// reduce method to accumulate values in an array
let totalLength = courses.reduce((total, course) => total + course.length, 0);
console.log(totalLength); // Output: 56
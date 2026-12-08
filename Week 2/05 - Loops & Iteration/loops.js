// Loops - For, While, Do While

// For Loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// While Loop
let j = 0;
while (j < 5) {
    console.log(j);
    j++;
}

// Do While Loop
let k = 0;
do {
    console.log(k);
    k++;
} while (k < 5);

// Array Iteration using forEach
const fruits = ['apple', 'banana', 'cherry'];
fruits.forEach(function(fruit) {
    console.log(fruit);
});

// Array Iteration using for...of
for (const fruit of fruits) {
    console.log(fruit);
}

// Array Iteration using for...in (not recommended for arrays)
for (const index in fruits) {
    console.log(fruits[index]);
}
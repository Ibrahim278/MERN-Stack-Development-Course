/*Lexical scope is the ability of a function to remember the variables from the context in which it was created, 
even after that context has finished executing. This means that functions can access variables from their outer scope, 
allowing for powerful programming patterns like closures. */

/*Closures are created when a function is defined inside another function, allowing the inner function to "close over" the 
variables of the outer function. This enables the inner function to maintain access to those variables even after the outer 
function has finished executing.*/

function outerFunction() {
    let outerVariable = 'I am from the outer scope';

    function innerFunction() {
        console.log(outerVariable); // Accessing variable from outer scope
    }

    return innerFunction;
}

const closureFunction = outerFunction();
closureFunction(); // Output: I am from the outer scope

function createBankAccount(initialBalance) {
    let balance = initialBalance; // This variable is in the outer scope of the inner function

    return {
        deposit: function(amount) {
            balance += amount; // Accessing and modifying the outer variable
            console.log(`Deposited: ${amount}. New balance: ${balance}`);
        },
        withdraw: function(amount) {
            if (amount <= balance) {
                balance -= amount; // Accessing and modifying the outer variable
                console.log(`Withdrew: ${amount}. New balance: ${balance}`);
            } else {
                console.log('Insufficient funds');
            }
        },
        getBalance: function() {
            console.log(`Current balance: ${balance}`); // Accessing the outer variable
        }
    };
}

const myAccount = createBankAccount(100);
myAccount.deposit(50); // Output: Deposited: 50. New balance: 150
myAccount.withdraw(30); // Output: Withdrew: 30. New balance: 120
myAccount.getBalance(); // Output: Current balance: 120
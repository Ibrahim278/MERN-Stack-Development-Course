// Asynchronous JavaScript

console.log('Loading...');

// setTimeout
setTimeout(function() {
    console.log('This message is shown after 2 seconds');
}, 2000);

function greet(name) {
    console.log(`Hello, ${name}!`);
}

const loadUserData = (userId, callback) => {
    console.log(`Loading user data for user ${userId}...`);
    setTimeout(() => {
        const userData = { id: userId, name: 'John Doe' };
        callback(userData);
    }, 3000);
};

greet('Ibrahim');

function login(username, password) {
    return new Promise((resolve, reject) => {
        if (username === 'admin' && password === 'password') {
            resolve('Login successful');
        } else {
            reject('Invalid username or password');
        }
    });
}

login('admin', 'password')
    .then(message => {
        console.log(message);
    })
    .catch(error => {
        console.error(error);
    });

console.log('End of script');
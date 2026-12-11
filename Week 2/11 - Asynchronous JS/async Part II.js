// More advanced topics of asynchronous JS

// Using a normal function in a promise
async function sayHello() {
    return "Hello";
}

const response = sayHello();
console.log(response); // Promise { 'Hello' }

sayHello().then(message => {
    console.log(message); // Hello
});

function getUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = [
                { id: 1, name: 'Alice' },
                { id: 2, name: 'Bob' },
                { id: 3, name: 'Charlie' }
            ];
            resolve(users);
        }, 2000);
    });

    async function fetchUsers() {
        try {
            const users = await getUsers();
            console.log(users);
        } catch (error) {
            console.error(error);
        }
    }

    fetchUsers();
}
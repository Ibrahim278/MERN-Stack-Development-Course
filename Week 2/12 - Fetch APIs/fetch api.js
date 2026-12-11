// Fetch APIs
// JSON - Javascript Object Notation
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => console.log(data))
  
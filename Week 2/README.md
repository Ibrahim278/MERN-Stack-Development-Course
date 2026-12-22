# Week 2 — JavaScript and TypeScript Foundations

Week 2 develops core JavaScript skills, from values, scope, and control flow to
DOM updates, asynchronous work, HTTP requests, and browser storage. A TODO app
combines several of these ideas. The final lessons introduce TypeScript's type
system and its support for describing structured data.

## Learning goals

- Use JavaScript variables, types, operators, conditions, loops, and functions.
- Explain lexical scope and closures.
- Work with arrays and modern JavaScript syntax.
- Update a browser page through the DOM and handle asynchronous operations.
- Fetch JSON data and persist browser data with `localStorage`.
- Describe common TypeScript annotations, interfaces, and advanced types.

## Lessons

### 1. JavaScript introduction

`01 - JavaScript Introduction` is a browser-based introduction to writing and
running JavaScript. It sets the stage for using JavaScript to add behavior to
the HTML and CSS pages from Week 1.

### 2. Variables and scope

`02 - Variables and Scope` compares `var`, `let`, and `const`, and introduces
global, function, and block scope. Prefer `const` when a binding will not be
reassigned and `let` when reassignment is needed. Understanding scope helps
explain where a variable can be accessed and why block-scoped declarations
cannot be used outside their block.

### 3. Data types

`03 - Data Types` introduces JavaScript's primitive values, including strings,
numbers, booleans, `null`, `undefined`, and symbols, and also explores
non-primitive values such as objects and arrays. The examples inspect values
and their types. Objects and arrays are reference values, so assigning them
does not copy their contents.

### 4. Operators and conditionals

`04 - Operators & Conditionals` introduces operators for calculations and
comparisons, logical expressions, `if`/`else` branching, and the ternary
operator. These tools let a program choose a result or action based on data.

### 5. Loops and iteration

`05 - Loops & Iteration` demonstrates `for`, `while`, and `do...while` loops,
as well as iteration over arrays with `forEach` and `for...of`. Choose an
iteration style that makes the loop's intent clear; use `for...of` for array
values rather than `for...in`, which enumerates property keys.

### 6. Functions

`06 - Functions` covers declarations, parameters, arguments, return values,
and function expressions. The examples demonstrate how to package behavior,
pass in data, and return a result for reuse.

### 7. Closures

`07 - Closures` explains lexical scope: an inner function can access variables
from the scope where it was created. The examples include a returned function
that retains access to its outer variable and a bank-account object whose
methods share access to a private balance.

### 8. ES6+ features

`08 - ES6+ Features` introduces modern JavaScript syntax and patterns:
template literals, multi-line strings, array and object destructuring, arrow
functions, default parameters, rest parameters, and spread syntax. These
features can make common operations concise while keeping data flow explicit.

### 9. DOM manipulation

`09 - DOM Manipulation` introduces the Document Object Model, element
selection with APIs such as `getElementById`, `querySelector`, and
`querySelectorAll`, and changing page content or styles in response to an
event. Use DOM APIs in browser JavaScript to interact with the page; React
projects later use state and rendering instead of manually changing the same
DOM nodes.

### 10. Arrays and methods

`10 - Arrays and Methods` covers creating and accessing arrays, their
`length`, adding and removing elements, searching, slicing, and concatenation.
It also demonstrates iteration and the commonly used `map`, `filter`, and
`reduce` methods for transforming, selecting, and accumulating array data.

### 11. Asynchronous JavaScript

`11 - Asynchronous JS` introduces delayed and non-blocking work with
`setTimeout`, callbacks, and Promises. A Promise represents work that may
complete later, either with a resolved value or a rejection; `.then()` and
`.catch()` handle those outcomes.

### 12. Fetch APIs

`12 - Fetch APIs` introduces `fetch()` for making HTTP requests and parsing a
JSON response. The example requests a post from JSONPlaceholder. A robust
request flow also checks `response.ok` and handles network or parsing errors
instead of assuming every response succeeded.

### 13. Local storage

`13 - Local Storage` demonstrates the browser's `localStorage` API and
serializing an object with `JSON.stringify()` before saving it. Since storage
values are strings, use `JSON.parse()` when restoring structured data.
`localStorage` persists in the browser across reloads, unlike ordinary
JavaScript variables, but it is not a server-side database.

### 14. Mini project: TODO app

`14 - Mini Project (TODO App)` combines HTML, CSS, JavaScript, event handlers,
arrays of task objects, DOM rendering, and local storage. Users can add tasks,
toggle their completion, and delete them; changes are saved and the list is
rendered again. This demonstrates how an interface can be driven by data and
persisted between visits in the same browser.

### 15. TypeScript introduction

`15 - TypeScript Introduction` introduces TypeScript as JavaScript with a
static type system. The example annotates variables and shows how a
type-checking error can be found before running the program. Type annotations
are checked during development and compilation; browsers ultimately run
JavaScript.

### 16. TypeScript data types

`16 - TypeScript Data Types` explores declaring values with appropriate
TypeScript types. Types communicate what values a variable can hold and help
catch incompatible assignments while writing code.

### 17. Functions and annotations

`17 - Functions & Annotations` applies types to function parameters and return
values. Annotations make a function's input and output expectations clear and
allow TypeScript to report type mismatches.

### 18. Objects, arrays, and interfaces

`18 - Objects, Arrays and Interfaces` practices typed arrays and objects, then
uses interfaces to describe an object's properties and methods. Its example
defines a `Person` contract and implements it in an `Employee` class.

### 19. Advanced types in TypeScript

`19 - Advanced Types in TypeScript` introduces union and intersection types,
type guards, and discriminated unions. These patterns model values that can
have more than one shape and let code safely narrow a value before using
shape-specific properties.

## JavaScript and TypeScript at a glance

- **JavaScript** is the language executed by browsers and Node.js.
- **TypeScript** adds static type checking and language features that compile
  to JavaScript.
- **DOM APIs** are browser interfaces; Node.js programs do not have a browser
  page to manipulate.
- **Promises and `fetch()`** are useful for asynchronous work, such as
  retrieving JSON from an API.
- **`localStorage`** stores string data in a browser origin, not in a remote
  database.

## Run and view the examples

### Run a JavaScript file with Node.js

Install [Node.js](https://nodejs.org/) if needed. From the repository root, run
a lesson file with `node`, quoting paths that contain spaces. For example:

```bash
node "Week 2/06 - Functions/Functions.js"
```

Browser-based lessons such as DOM manipulation, Fetch APIs, local storage, and
the TODO app should be opened in a browser using the HTML file in that lesson
folder (for DOM manipulation, use `dom.html` or `dom II.html`; other lessons
provide `index.html`). Browser examples that make network requests need an
internet connection.

### TypeScript files

The TypeScript lessons are standalone `.ts` examples rather than a configured
application. To type-check or run them, install or use a TypeScript compiler
and compile the selected file to JavaScript, then run that output with Node.js
or in a browser as appropriate.

## Suggested practice

1. Refactor a `var` declaration to `let` or `const` and explain the scope
   difference.
2. Use `filter` and `map` to find and transform items in an array.
3. Add a clear error path to a `fetch()` example.
4. Extend the TODO app with an empty state or a filter for completed tasks.
5. Add a typed interface for a task and use it in a TypeScript function.

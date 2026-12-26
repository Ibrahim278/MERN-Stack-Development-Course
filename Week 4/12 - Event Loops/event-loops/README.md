# JavaScript Call Stack and Event Loop

This lesson explains how JavaScript runs synchronous code and schedules
asynchronous callbacks in the browser.

## The call stack

The **call stack** keeps track of the functions that are currently running.
JavaScript pushes a function onto the stack when it is called and removes it
when it returns. The stack is last-in, first-out: a nested function must finish
before the function that called it can continue.

```js
function first() {
  second()
  console.log('first finished')
}

function second() {
  console.log('second finished')
}

first()
```

`first` calls `second`, so `second` runs first. After it returns, `first`
continues. The output is:

```text
second finished
first finished
```

## The event loop

JavaScript runs one piece of synchronous code at a time on the main thread.
The browser provides APIs for work such as timers, network requests, and user
events. When that work is ready, its callback is queued rather than interrupting
the code already on the call stack.

The **event loop** coordinates the stack and callback queues. When the current
stack is empty, the browser can run queued callbacks. This lets the page remain
responsive while it waits for asynchronous work to finish.

There are two important kinds of queued work:

- **Tasks** (often called macrotasks) include timer callbacks and many user
  event callbacks.
- **Microtasks** include Promise handlers such as `.then()` and callbacks
  scheduled with `queueMicrotask()`.

After a synchronous job finishes, the browser drains the microtask queue before
moving on to the next task.

## Predicting execution order

```js
console.log('A: synchronous')

setTimeout(() => {
  console.log('C: timer task')
}, 0)

Promise.resolve().then(() => {
  console.log('B: Promise microtask')
})

console.log('A: still synchronous')
```

The output order is:

```text
A: synchronous
A: still synchronous
B: Promise microtask
C: timer task
```

Both synchronous logs run before either callback. Once the stack is empty, the
Promise handler runs as a microtask before the timer callback, which runs as a
task. A `setTimeout` delay of `0` does not mean “run immediately”; it means the
callback can be queued after the delay, when the browser is able to process it.

## Why this matters in React

A click handler and the synchronous code it calls run on the JavaScript stack.
Long-running synchronous work blocks the browser from handling input, painting,
and processing callbacks. Keep event handlers focused, and use asynchronous
operations for work that waits on a network or timer.

These same basic ideas apply to Node.js, although Node.js has its own runtime
APIs and event-loop details.

## Interactive examples

The app in `src/App.jsx` turns these ideas into two runnable demonstrations:

- **Call stack:** step through `outer()` and `inner()` while watching execution
  frames get pushed onto and popped off the stack.
- **Event loop:** run the synchronous logs, a Promise callback, and a timer, then
  compare the displayed order and queue for each message.

## Try it

1. Predict the output before running the example.
2. Use the call-stack walkthrough to identify which function is currently
   running and which one is waiting.
3. Run the event-loop demo and compare it with the output shown above.
4. Add another `Promise.resolve().then(...)` or put a Promise handler inside
   the timer callback. Predict where it appears before trying it.
5. Try a long synchronous loop before the timer. Observe that the timer cannot
   interrupt the loop.

Run the Vite example from this directory with:

```bash
npm install
npm run dev
```

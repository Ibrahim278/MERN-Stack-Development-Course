import { useState } from 'react'
import './App.css'

const stackSteps = [
  {
    label: 'The script starts',
    frames: ['Global execution'],
  },
  {
    label: 'outer() is called',
    frames: ['Global execution', 'outer()'],
  },
  {
    label: 'inner() is called',
    frames: ['Global execution', 'outer()', 'inner()'],
  },
  {
    label: 'inner() returns',
    frames: ['Global execution', 'outer()'],
  },
  {
    label: 'outer() returns',
    frames: ['Global execution'],
  },
  {
    label: 'The script finishes',
    frames: [],
  },
]

const eventLoopCode = `console.log('A: synchronous start')

setTimeout(() => {
  console.log('D: timer task')
}, 0)

Promise.resolve().then(() => {
  console.log('C: Promise microtask')
})

console.log('B: synchronous end')`

function App() {
  const [stackStep, setStackStep] = useState(-1)
  const [eventLog, setEventLog] = useState([])
  const [eventDemoRunning, setEventDemoRunning] = useState(false)

  const currentStack =
    stackStep >= 0 ? stackSteps[stackStep] : { frames: [] }

  function advanceStack() {
    setStackStep((current) =>
      current >= stackSteps.length - 1 ? 0 : current + 1,
    )
  }

  function runEventLoopDemo() {
    if (eventDemoRunning) return

    setEventLog([])
    setEventDemoRunning(true)
    let nextId = 0

    function record(queue, message) {
      const id = nextId++
      const queueClass = queue.toLowerCase().replaceAll(' ', '-')
      setEventLog((entries) => [
        ...entries,
        { id, queue, queueClass, message },
      ])
    }

    record('Call stack', 'A: synchronous start')

    setTimeout(() => {
      record('Task queue', 'D: timer task')
      setEventDemoRunning(false)
    }, 0)

    Promise.resolve().then(() => {
      record('Microtask queue', 'C: Promise microtask')
    })

    record('Call stack', 'B: synchronous end')
  }

  return (
    <main className="lesson-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="JavaScript Lab home">
          <span className="brand-mark" aria-hidden="true">
            JS
          </span>
          <span>JavaScript Lab</span>
        </a>
        <span className="lesson-label">Week 4 / Lesson 12</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Behind every callback</p>
        <h1 id="page-title">Call stack &amp; event loop</h1>
        <p>
          Step through nested function calls, then run a live example to see
          synchronous code, Promise microtasks, and timer tasks in order.
        </p>
      </section>

      <div className="demo-grid">
        <section className="demo-card" aria-labelledby="stack-title">
          <div className="card-heading">
            <div>
              <p className="eyebrow">01 / Synchronous JavaScript</p>
              <h2 id="stack-title">The call stack</h2>
            </div>
            <span className="heading-icon" aria-hidden="true">
              LIFO
            </span>
          </div>
          <p className="card-description">
            Each function call is pushed onto the stack. When it returns, its
            frame is popped and the caller resumes.
          </p>

          <pre className="code-block">
            <code>{`function outer() {
  inner()
}

function inner() {
  console.log('inside inner')
}

outer()`}</code>
          </pre>

          <div className="stack-panel" aria-live="polite">
            <div className="stack-panel-heading">
              <span>Stack frames</span>
              <span>
                {stackStep < 0
                  ? 'Ready'
                  : `Step ${stackStep + 1} of ${stackSteps.length}`}
              </span>
            </div>
            {currentStack.frames.length > 0 ? (
              <ol className="stack-frames">
                {currentStack.frames.map((frame, index) => (
                  <li
                    className={
                      index === currentStack.frames.length - 1 ? 'is-active' : ''
                    }
                    key={`${frame}-${index}`}
                  >
                    <span>{frame}</span>
                    <small>
                      {index === currentStack.frames.length - 1
                        ? 'running'
                        : 'waiting'}
                    </small>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="stack-empty">No active frames. The stack is empty.</p>
            )}
            <p className="step-caption">
              {stackStep < 0
                ? 'Start the walkthrough to see frames pushed and popped.'
                : stackSteps[stackStep].label}
            </p>
          </div>

          <div className="button-row">
            <button
              className="button button-primary"
              type="button"
              onClick={advanceStack}
            >
              {stackStep < 0
                ? 'Start walkthrough'
                : stackStep === stackSteps.length - 1
                  ? 'Restart walkthrough'
                  : 'Next step'}
            </button>
            <button
              className="button button-secondary"
              type="button"
              disabled={stackStep < 0}
              onClick={() => setStackStep(-1)}
            >
              Reset
            </button>
          </div>
        </section>

        <section className="demo-card" aria-labelledby="event-title">
          <div className="card-heading">
            <div>
              <p className="eyebrow">02 / Asynchronous JavaScript</p>
              <h2 id="event-title">The event loop</h2>
            </div>
            <span className="heading-icon" aria-hidden="true">
              LOOP
            </span>
          </div>
          <p className="card-description">
            The stack runs to completion. When it empties, Promise callbacks
            run before the next queued timer task.
          </p>

          <pre className="code-block">
            <code>{eventLoopCode}</code>
          </pre>

          <div className="output-panel" aria-live="polite">
            <div className="stack-panel-heading">
              <span>Execution log</span>
              <span>{eventLog.length ? `${eventLog.length} entries` : 'Ready'}</span>
            </div>
            {eventLog.length > 0 ? (
              <ol className="log-entries">
                {eventLog.map((entry, index) => (
                  <li key={entry.id}>
                    <span className="log-number">{index + 1}</span>
                    <span className={`queue-tag queue-${entry.queueClass}`}>
                      {entry.queue}
                    </span>
                    <code>{entry.message}</code>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="stack-empty">
                Run the example to compare the actual callback order.
              </p>
            )}
          </div>

          <div className="button-row">
            <button
              className="button button-primary"
              type="button"
              disabled={eventDemoRunning}
              onClick={runEventLoopDemo}
            >
              {eventDemoRunning ? 'Running demo...' : 'Run event-loop demo'}
            </button>
            <button
              className="button button-secondary"
              type="button"
              disabled={!eventLog.length || eventDemoRunning}
              onClick={() => setEventLog([])}
            >
              Clear log
            </button>
          </div>
        </section>
      </div>

      <aside className="takeaway">
        <span className="takeaway-mark" aria-hidden="true">
          i
        </span>
        <p>
          <strong>Remember:</strong> a timer delay of <code>0</code> does not
          interrupt synchronous code or mean “run immediately.” Its callback
          waits until the stack is clear and the browser can process the task.
        </p>
      </aside>

      <footer className="page-footer">
        Event-loop demos run in your browser. Try changing the code and predict
        the output before running it.
      </footer>
    </main>
  )
}

export default App

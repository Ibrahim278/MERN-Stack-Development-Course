# React Props

Props (short for properties) are used to pass data from a parent component to a child component. Props make components reusable because the same component can receive and display different data.

Props are read-only in the child component. A child can use a prop, but it should not change the prop's value.

## Props Syntax

### Passing props

Props are passed to a component as attributes in JSX:

```jsx
<Student name="John Doe" age={20} grade="A" />
```

In this example:

- `name="John Doe"` passes a string.
- `age={20}` passes a number.
- `grade="A"` passes a string.

### Receiving props

A function component receives props as an object:

```jsx
function Student(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Grade: {props.grade}</p>
    </div>
  );
}
```

Props can also be received using destructuring:

```jsx
function Student({ name, age, grade }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Grade: {grade}</p>
    </div>
  );
}
```

Destructuring makes it easier to read and use individual props.

### Default props

Default values can be assigned with destructuring in case a prop is not provided:

```jsx
function Student({ name = "Unknown", grade = "Not assigned" }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Grade: {grade}</p>
    </div>
  );
}
```

## Prop Data Types

React props can contain many JavaScript data types.

| Data type | Example |
| --- | --- |
| String | `name="John Doe"` |
| Number | `age={20}` |
| Boolean | `isActive={true}` |
| Array | `subjects={["HTML", "CSS", "JavaScript"]}` |
| Object | `student={{ name: "John", age: 20 }}` |
| Function | `onSelect={handleSelect}` |
| React element or component | `icon={<Icon />}` |
| Children | `<Card><p>Card content</p></Card>` |

Use quotation marks for string values. Use curly braces (`{ }`) for JavaScript expressions, including numbers, arrays, objects, booleans, functions, and variables.

### Passing an array

```jsx
<Student name="John Doe" subjects={["HTML", "CSS", "JavaScript"]} />
```

```jsx
function Student({ name, subjects }) {
  return (
    <div>
      <h2>{name}</h2>
      <ul>
        {subjects.map((subject) => (
          <li key={subject}>{subject}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Passing an object

```jsx
<Student student={{ name: "John Doe", age: 20, grade: "A" }} />
```

```jsx
function Student({ student }) {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>
    </div>
  );
}
```

### Passing a function

```jsx
function App() {
  function handleSelect(name) {
    console.log(`${name} was selected`);
  }

  return <Student name="John Doe" onSelect={handleSelect} />;
}
```

```jsx
function Student({ name, onSelect }) {
  return <button onClick={() => onSelect(name)}>Select {name}</button>;
}
```

### Passing children

Content written between a component's opening and closing tags is available through the `children` prop:

```jsx
<Card>
  <p>Student information</p>
</Card>
```

```jsx
function Card({ children }) {
  return <section>{children}</section>;
}
```

## Project Example

In this project, `App` is the parent component and `Student` is the child component:

```jsx
// App.jsx
{students.map((student) => (
  <Student
    key={student.name}
    name={student.name}
    age={student.age}
    grade={student.grade}
  />
))}
```

```jsx
// Students.jsx
function Student({ name, age, grade }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Grade: {grade}</p>
    </div>
  );
}
```

`key` is a special React prop used to identify list items. It helps React update the correct item when the list changes.

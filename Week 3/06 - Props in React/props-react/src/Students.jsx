// Props are used to pass data from a parent component to a child component in React. 
// They are read-only and cannot be modified by the child component. In this example, 
// we will create a simple React application that demonstrates how to use props to display student information.

function Student(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Grade: {props.grade}</p>
    </div>
  );
}

export default Student
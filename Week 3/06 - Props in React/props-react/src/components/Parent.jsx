import Card from './Card'
import Child from './Child'
import Student from './Students'

function Parent() {
  const students = [
    { id: 1, name: 'John Doe', age: 20, grade: 'A' },
    { id: 2, name: 'Jane Smith', age: 22, grade: 'B' },
    { id: 3, name: 'Michael Johnson', age: 19, grade: 'C' },
  ]

  return (
    <main>
      <h1>React Props</h1>
      <Card title="Passing props between components">
        <p>
          The parent passes data to the child, which forwards it to the
          grandchild.
        </p>
        <Child
          studentName="Avery"
          message="This data started in the parent and traveled through the child."
        />
      </Card>

      <Card title="Passing data to a list">
        <p>
          The parent passes an array of student objects to the Students
          component.
        </p>
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              <Student
                name={student.name}
                age={student.age}
                grade={student.grade}
              />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}

export default Parent
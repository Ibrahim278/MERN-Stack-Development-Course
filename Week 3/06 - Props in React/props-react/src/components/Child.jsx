import Grandchild from './Grandchild'

function Child({ studentName, message }) {
  return (
    <div>
      <h2>Child component</h2>
      <p>Received the student name and message as props.</p>
      <Grandchild studentName={studentName} message={message} />
    </div>
  )
}

export default Child
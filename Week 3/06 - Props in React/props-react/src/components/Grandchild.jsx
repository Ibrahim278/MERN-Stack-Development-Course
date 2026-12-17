function Grandchild({ studentName, message }) {
  return (
    <div>
      <h3>Grandchild component</h3>
      <p>Student: {studentName}</p>
      <p>{message}</p>
    </div>
  )
}

export default Grandchild
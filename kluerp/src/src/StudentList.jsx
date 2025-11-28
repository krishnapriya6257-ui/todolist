function StudentList({ students, dispatch }) {
  return (
    <div>
      {students.map(student => (
        <div key={student.id} style={{ marginBottom: "15px" }}>
          <strong>{student.name}</strong>

          <button
            onClick={() => dispatch({ type: "PRESENT", id: student.id })}
            style={{ marginLeft: "10px" }}
          >
            Present
          </button>

          <button
            onClick={() => dispatch({ type: "ABSENT", id: student.id })}
            style={{ marginLeft: "5px" }}
          >
            Absent
          </button>

          <span style={{ marginLeft: "15px" }}>
            {student.status ? student.status : "Not Marked"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default StudentList;

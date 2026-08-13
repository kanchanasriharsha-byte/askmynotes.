function Studentcard({ students }) {
  return (
    <div className="student-card">
      {students.map((student) => (
        <div
          key={student.name}
          style={{
            border: "2px solid red",
            margin: "10px",
            padding: "10px",
            borderRadius: "10px",
            width: "250px",
            backgroundColor: "white",
            color: "black",
          }}
        >
          <h2>{student.name}</h2>
          <p>Course : {student.course}</p>
          <p>Year : {student.year}</p>
        </div>
      ))}
    </div>
  );
}

export default Studentcard;
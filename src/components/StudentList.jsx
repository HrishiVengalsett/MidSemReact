import { getGrade } from "../utils/grade";

const StudentList = ({ students }) => {
  if (students.length === 0) {
    return (
      <div className="panel">
        <p className="panel-label">STUDENTS</p>
        <p className="empty-msg">No students found.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <p className="panel-label">STUDENTS — [{students.length}]</p>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Marks</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              const { name, email, marks } = student;
              const grade = getGrade(marks);

              return (
                <tr key={index}>
                  <td className="muted">{String(index + 1).padStart(2, "0")}</td>
                  <td>{name}</td>
                  <td className="muted">{email}</td>
                  <td>{marks}</td>
                  <td>
                    <span className={`grade-tag grade-${grade.toLowerCase()}`}>
                      {grade}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;

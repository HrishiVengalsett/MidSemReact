import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import { getGrade } from "./utils/grade";
import Filter from "./components/Filter";
import Summary from "./components/Summary";
import "./App.css";

const initialStudents = [
  { name: "Arun",  email: "arun@mail.com",  marks: 88 },
  { name: "Meena", email: "meena@mail.com", marks: 95 },
  { name: "Rahul", email: "rahul@mail.com", marks: 72 },
];

const App = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchText, setSearchText] = useState("");
  const [gradeFilter, setGradeFilter] = useState("All");

  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const filteredStudents = students.filter((student) => {
    const { name, email, marks } = student;
    const searchLower = searchText.toLowerCase();
    const matchesSearch =
      name.toLowerCase().includes(searchLower) ||
      email.toLowerCase().includes(searchLower);
    const matchesGrade =
      gradeFilter === "All" || getGrade(marks) === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  const firstMatch = students.find(
    (s) => gradeFilter !== "All" && getGrade(s.marks) === gradeFilter
  );

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-title">Student Score Manager</span>
        <span className="header-sub">Full Stack Development</span>
      </header>

      <main className="app-body">
        <Summary students={students} />

        <div className="two-col">
          <AddStudent onAdd={handleAddStudent} />
          <Filter
            searchText={searchText}
            gradeFilter={gradeFilter}
            onSearch={(val) => setSearchText(val)}
            onGrade={(val) => setGradeFilter(val)}
          />
        </div>

        {firstMatch && (
          <div className="find-strip">
            <span className="find-label">find() —</span> First match for grade{" "}
            <strong>{gradeFilter}</strong>: {firstMatch.name} &middot;{" "}
            {firstMatch.email} &middot; {firstMatch.marks} marks
          </div>
        )}

        <StudentList students={filteredStudents} />
      </main>
    </div>
  );
};

export default App;

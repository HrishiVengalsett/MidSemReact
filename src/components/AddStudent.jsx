import { useState } from "react";

const AddStudent = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [marks, setMarks] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || marks === "") {
      setError("All fields are required.");
      return;
    }

    const marksNum = Number(marks);
    if (marksNum < 0 || marksNum > 100) {
      setError("Marks must be between 0 and 100.");
      return;
    }

    const newStudent = { name: name.trim(), email: email.trim(), marks: marksNum };
    onAdd(newStudent);
    setName("");
    setEmail("");
    setMarks("");
    setError("");
  };

  return (
    <div className="panel">
      <p className="panel-label">ADD STUDENT</p>

      {error && <p className="error-msg">{error}</p>}

      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="marks">Marks (0 – 100)</label>
          <input
            id="marks"
            type="number"
            placeholder="0 – 100"
            value={marks}
            min="0"
            max="100"
            onChange={(e) => setMarks(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;

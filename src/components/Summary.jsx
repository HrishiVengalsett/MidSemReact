const Summary = ({ students }) => {
  if (students.length === 0) {
    return (
      <div className="panel summary-panel">
        <p className="panel-label">SUMMARY</p>
        <p className="empty-msg">No data yet.</p>
      </div>
    );
  }

  const total = students.length;
  const allMarks = students.map((s) => s.marks);
  const highest = Math.max(...allMarks);
  const lowest = Math.min(...allMarks);
  const average = (
    students.reduce((sum, student) => sum + student.marks, 0) / total
  ).toFixed(1);

  const stats = [
    { label: "Total", value: total },
    { label: "Highest", value: highest },
    { label: "Lowest", value: lowest },
    { label: "Average", value: average },
  ];

  return (
    <div className="panel summary-panel">
      <p className="panel-label">SUMMARY</p>
      <div className="stats-row">
        {stats.map(({ label, value }) => (
          <div key={label} className="stat-block">
            <span className="stat-num">{value}</span>
            <span className="stat-lbl">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Summary;

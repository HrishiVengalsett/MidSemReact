const Filter = ({ searchText, gradeFilter, onSearch, onGrade }) => {
  return (
    <div className="panel filter-panel">
      <p className="panel-label">SEARCH & FILTER</p>

      <div className="filter-row">
        <div className="field filter-field">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Name or email..."
            value={searchText}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <div className="field filter-field">
          <label htmlFor="grade-filter">Grade</label>
          <select
            id="grade-filter"
            value={gradeFilter}
            onChange={(e) => onGrade(e.target.value)}
          >
            {["All", "A", "B", "C", "D", "Fail"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filter;

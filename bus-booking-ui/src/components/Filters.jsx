const filters = ["AC", "Sleeper", "Seater", "18:00 – 24:00", "High Rated"];

export default function Filters({ selectedFilters, setSelectedFilters }) {
  const toggle = (f) => {
    if (selectedFilters.includes(f)) {
      setSelectedFilters(selectedFilters.filter(x => x !== f));
    } else {
      setSelectedFilters([...selectedFilters, f]);
    }
  };

  return (
    <div className="filters">
      <h3>Filter Buses</h3>
      {filters.map(f => (
        <div
          key={f}
          className={`filter-item ${selectedFilters.includes(f) ? "active" : ""}`}
          onClick={() => toggle(f)}
        >
          {f}
        </div>
      ))}
    </div>
  );
}

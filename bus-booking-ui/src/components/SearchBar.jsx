import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
  onSearch({
    from: from.trim().toLowerCase(),
    to: to.trim().toLowerCase(),
    date,
  });
};

  return (
    <div className="search-bar">
      <input
        placeholder="From"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
      />

      <input
        placeholder="To"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="search-btn" onClick={handleSearch}>
        Search Buses
      </button>
    </div>
  );
}

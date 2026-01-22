export default function BusCard({ onViewSeats, selectedTime, setSelectedTime }) {
  const timings = ["08:00 PM", "09:30 PM", "11:00 PM"];

  return (
    <div className="bus-card">
      <div>
        <h4>Sleeper AC Bus</h4>
        <p>Ahmedabad → bangalore</p>

        <p><strong>Select Departure Time:</strong></p>
        <div className="timings">
          {timings.map(t => (
            <span
              key={t}
              className={`time-chip ${selectedTime === t ? "selected" : ""}`}
              onClick={() => setSelectedTime(t)}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <button
        className="view-seat-btn"
        disabled={!selectedTime}
        onClick={onViewSeats}
      >
        View Seats
      </button>
    </div>
  );
}

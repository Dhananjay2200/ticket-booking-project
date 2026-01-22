import { useEffect, useState } from "react";
import { fetchSeats, bookSeat } from "../api";

export default function SeatLayout({ onProceed }) {
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load seats from backend
    fetchSeats().then((data) => {
      // Expand seats manually (mock enhancement)
      const extendedSeats = [
        // LOWER DECK
        { seat_id: "L1", status: "booked" },
        { seat_id: "L2", status: "available" },
        { seat_id: "L3", status: "available" },
        { seat_id: "L4", status: "booked" },
        { seat_id: "L5", status: "available" },
        { seat_id: "L6", status: "available" },
        { seat_id: "L7", status: "booked" },
        { seat_id: "L8", status: "available" },
        { seat_id: "L9", status: "available" },
        { seat_id: "L10", status: "booked" },

        // UPPER DECK
        { seat_id: "U1", status: "available" },
        { seat_id: "U2", status: "booked" },
        { seat_id: "U3", status: "available" },
        { seat_id: "U4", status: "available" },
        { seat_id: "U5", status: "booked" },
        { seat_id: "U6", status: "available" },
        { seat_id: "U7", status: "available" },
        { seat_id: "U8", status: "booked" },
        { seat_id: "U9", status: "available" },
        { seat_id: "U10", status: "available" },
      ];

      setSeats(extendedSeats);
    });
  }, []);

  const handleBookSeat = async () => {
    setLoading(true);
    try {
      const res = await bookSeat(selectedSeat, "Demo User");
      onProceed(res.booking_id);
    } catch (err) {
      alert("Seat already booked!");
    } finally {
      setLoading(false);
    }
  };

  const lowerDeck = seats.filter((s) => s.seat_id.startsWith("L"));
  const upperDeck = seats.filter((s) => s.seat_id.startsWith("U"));

  return (
    <div className="seat-layout">
      <h2>Select Your Seat</h2>

      {/* LOWER DECK */}
      <h3>Lower Deck</h3>
      <div className="deck">
        {lowerDeck.map((seat) => (
          <div
            key={seat.seat_id}
            className={`seat ${seat.status} ${
              selectedSeat === seat.seat_id ? "selected" : ""
            }`}
            onClick={() =>
              seat.status === "available" && setSelectedSeat(seat.seat_id)
            }
          >
            🛏️ {seat.seat_id}
          </div>
        ))}
      </div>

      {/* UPPER DECK */}
      <h3>Upper Deck</h3>
      <div className="deck">
        {upperDeck.map((seat) => (
          <div
            key={seat.seat_id}
            className={`seat ${seat.status} ${
              selectedSeat === seat.seat_id ? "selected" : ""
            }`}
            onClick={() =>
              seat.status === "available" && setSelectedSeat(seat.seat_id)
            }
          >
            🛏️ {seat.seat_id}
          </div>
        ))}
      </div>

      <button
        className="next-btn"
        disabled={!selectedSeat || loading}
        onClick={handleBookSeat}
      >
        {loading ? "Booking..." : "Book Seat"}
      </button>
    </div>
  );
}

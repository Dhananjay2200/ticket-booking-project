import { useState } from "react";
import { cancelBooking } from "../api";

export default function Confirmation({ meal, time, filters }) {
  const [isCancelled, setIsCancelled] = useState(false);
  const [loading, setLoading] = useState(false);

  // Demo booking ID (generated earlier by backend in real case)
  const bookingId = 12345;

  const handleCancelBooking = async () => {
    setLoading(true);
    try {
      await cancelBooking(bookingId);
      setIsCancelled(true);
    } catch (err) {
      alert("Failed to cancel booking");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------ CANCELLED STATE ------------------ */
  if (isCancelled) {
    return (
      <div className="success">
        <h1 style={{ color: "#d32f2f" }}>❌ Booking Cancelled</h1>
        <p>Your booking has been cancelled successfully.</p>

        <p>
          <strong>Booking ID:</strong> BK{bookingId}
        </p>

        <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
          If this was a mistake, you can start a new booking.
        </p>
      </div>
    );
  }

  /* ------------------ SUCCESS STATE ------------------ */
  return (
    <div className="success">
      <h1 style={{ color: "#2e7d32" }}>🎉 Booking Successful!</h1>
      <p>Your sleeper bus ticket has been confirmed.</p>

      <hr />

      <div className="success-details">
        <p>
          <strong>Booking ID:</strong> BK{bookingId}
        </p>

        <p>
          <strong>Route:</strong> Ahmedabad → Mumbai
        </p>

        <p>
          <strong>Departure Time:</strong> {time}
        </p>

        <p>
          <strong>Selected Filters:</strong>{" "}
          {filters && filters.length ? filters.join(", ") : "None"}
        </p>

        <p>
          <strong>Meal Selected:</strong> {meal.name} (₹{meal.price})
        </p>
      </div>

      <hr />

      <button
        onClick={handleCancelBooking}
        disabled={loading}
        style={{
          marginTop: "15px",
          background: "#d32f2f",
          color: "white",
          border: "none",
          padding: "10px 18px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        {loading ? "Cancelling..." : "Cancel Booking"}
      </button>

      <p style={{ marginTop: "12px", fontSize: "13px", color: "#666" }}>
        You can cancel your booking anytime before departure.
      </p>
    </div>
  );
}

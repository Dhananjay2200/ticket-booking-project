const BASE_URL = "http://127.0.0.1:8000";

export async function fetchSeats() {
  const res = await fetch(`${BASE_URL}/seats`);
  return res.json();
}

export async function bookSeat(seatId, passengerName) {
  const res = await fetch(`${BASE_URL}/book-seat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      seat_id: seatId,
      passenger_name: passengerName,
    }),
  });
  return res.json();
}

export async function bookMeal(bookingId, mealName) {
  const res = await fetch(`${BASE_URL}/book-meal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      booking_id: bookingId,
      meal_name: mealName,
    }),
  });
  return res.json();
}

export async function getBookingProbability() {
  const res = await fetch(`${BASE_URL}/booking-probability`);
  return res.json();
}
export async function cancelBooking(bookingId) {
  const res = await fetch("http://127.0.0.1:8000/cancel-booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ booking_id: bookingId }),
  });
  return res.json();
}

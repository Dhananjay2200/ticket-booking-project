from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from data import STATIONS, SEATS, BOOKINGS
from models import (
    SeatBookingRequest,
    MealBookingRequest,
    CancelBookingRequest,
    BookingResponse
)
import random

app = FastAPI(title="Sleeper Bus Ticket Booking API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Stations
# -----------------------------
@app.get("/stations")
def get_stations():
    return {"stations": STATIONS}

# -----------------------------
# Seats
# -----------------------------
@app.get("/seats")
def get_seats():
    return {"seats": SEATS}

# -----------------------------
# Book Seat
# -----------------------------
@app.post("/book-seat", response_model=BookingResponse)
def book_seat(request: SeatBookingRequest):
    for seat in SEATS:
        if seat["seat_id"] == request.seat_id:
            if seat["status"] == "booked":
                raise HTTPException(status_code=400, detail="Seat already booked")

            seat["status"] = "booked"
            booking_id = len(BOOKINGS) + 1

            BOOKINGS.append({
                "booking_id": booking_id,
                "seat_id": request.seat_id,
                "passenger": request.passenger_name,
                "meal": None
            })

            return {
                "booking_id": booking_id,
                "seat_id": request.seat_id,
                "status": "confirmed"
            }

    raise HTTPException(status_code=404, detail="Seat not found")

# -----------------------------
# Book Meal
# -----------------------------
@app.post("/book-meal")
def book_meal(request: MealBookingRequest):
    for booking in BOOKINGS:
        if booking["booking_id"] == request.booking_id:
            booking["meal"] = request.meal_name
            return {"message": "Meal added successfully"}

    raise HTTPException(status_code=404, detail="Booking not found")

# -----------------------------
# Cancel Booking
# -----------------------------
@app.post("/cancel-booking")
def cancel_booking(request: CancelBookingRequest):
    for booking in BOOKINGS:
        if booking["booking_id"] == request.booking_id:
            BOOKINGS.remove(booking)

            for seat in SEATS:
                if seat["seat_id"] == booking["seat_id"]:
                    seat["status"] = "available"

            return {"message": "Booking cancelled"}

    raise HTTPException(status_code=404, detail="Booking not found")

# -----------------------------
# AI/ML Mock Prediction
# -----------------------------
@app.get("/booking-probability")
def booking_probability():
    probability = random.randint(70, 95)
    return {
        "booking_confirmation_probability": f"{probability}%"
    }

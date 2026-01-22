# models.py
from pydantic import BaseModel
from typing import Optional, List

class SeatBookingRequest(BaseModel):
    seat_id: str
    passenger_name: str

class MealBookingRequest(BaseModel):
    booking_id: int
    meal_name: str

class CancelBookingRequest(BaseModel):
    booking_id: int

class BookingResponse(BaseModel):
    booking_id: int
    seat_id: str
    status: str

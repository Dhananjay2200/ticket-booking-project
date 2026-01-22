# Sleeper Bus Ticket Booking System  
(Ahmedabad → Bangalore)

## Project Overview
This project is a web-based Sleeper Bus Ticket Booking System developed as part of a Software Engineer assignment.  
The application demonstrates an end-to-end booking flow for a sleeper bus operating between Ahmedabad and Mumbai.

Users can search for buses, apply filters, select departure timings, choose sleeper seats, add meals, confirm bookings, and cancel bookings.

The system uses a **React frontend** and a **FastAPI backend** with mock data and APIs.  
Payment gateway integration is intentionally excluded as per the assignment requirements.

---

## Features
1. Route-based bus search (Ahmedabad → Mumbai)
2. Desktop-first UI inspired by real bus booking platforms
3. Interactive search bar with hover and focus effects
4. Bus filtering options (AC, Sleeper, Time Range, Rating)
5. Multiple departure time selection
6. Sleeper seat selection with **Lower & Upper deck**
7. Mixed seat availability (Booked & Available)
8. Integrated meal selection during checkout:
   - Gujarati Thali
   - Punjabi Thali
   - Pizza
   - Burger
   - Jain Meal
9. Booking confirmation screen with full summary
10. Cancel booking functionality from confirmation screen
11. Backend APIs for seat availability, booking, meal booking, and cancellation

---

## UI / UX Flow
Search Route →  
Select Bus Timing →  
Apply Filters →  
View Seats →  
Select Sleeper Seat (Upper / Lower) →  
Choose Meal →  
Booking Confirmation →  
(Optional) Cancel Booking

The UI is designed for **desktop view only** to keep the flow simple and clear.

---

## Tech Stack

### Frontend
- React (Vite)
- JavaScript
- HTML5
- CSS3

### Backend
- FastAPI (Python)
- Pydantic
- Uvicorn

---

## Backend APIs

| Method | Endpoint | Description |
|------|--------|------------|
| GET | `/stations` | Fetch list of stations |
| GET | `/seats` | Get seat availability |
| POST | `/book-seat` | Book a selected seat |
| POST | `/book-meal` | Add meal to booking |
| POST | `/cancel-booking` | Cancel an existing booking |

Swagger UI:
---

## How to Run the Project

### 1. Backend (FastAPI)
```bash
cd bus-booking-ui/backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend runs on:
http://127.0.0.1:8000

Frontend (React)
```bash
cd bus-booking-ui
npm install
npm run dev
```
Frontend runs on:
http://localhost:5173


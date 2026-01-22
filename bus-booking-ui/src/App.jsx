import { useState } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import BusCard from "./components/BusCard";
import SeatLayout from "./components/SeatLayout";
import MealSelection from "./components/MealSelection";
import Confirmation from "./components/Confirmation";

export default function App() {
  const [search, setSearch] = useState(null);
  const [showSeats, setShowSeats] = useState(false);
  const [showMeals, setShowMeals] = useState(false);

  const [bookingId, setBookingId] = useState(null);
  const [meal, setMeal] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const isRouteAvailable =
    search &&
    search.from === "ahmedabad" &&
    search.to === "bangalore";

  return (
    <>
      <SearchBar onSearch={setSearch} />

      <div className="main-layout">
        <Filters
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />

        <div className="content">
          {!search && (
            <p>Please enter route details and click Search Buses</p>
          )}

          {search && !isRouteAvailable && (
            <div className="bus-card">
              ❌ No buses available from {search.from} to {search.to}
            </div>
          )}

          {isRouteAvailable && !showSeats && (
            <BusCard
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              onViewSeats={() => setShowSeats(true)}
            />
          )}

          {showSeats && !showMeals && (
            <SeatLayout
              onProceed={(id) => {
                setBookingId(id);
                setShowMeals(true);
              }}
            />
          )}

          {showMeals && !meal && (
            <MealSelection
              bookingId={bookingId}
              onConfirm={setMeal}
            />
          )}

          {meal && (
            <Confirmation
              meal={meal}
              time={selectedTime}
              filters={selectedFilters}
            />
          )}
        </div>
      </div>
    </>
  );
}

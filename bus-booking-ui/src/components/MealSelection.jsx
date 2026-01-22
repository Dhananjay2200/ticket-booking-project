import { useState } from "react";
import { bookMeal } from "../api";

export default function MealSelection({ bookingId, onConfirm }) {
  const [selectedMeal, setSelectedMeal] = useState(null);

  const meals = [
    { name: "Gujarati Thali", price: 180 },
    { name: "Punjabi Thali", price: 200 },
    { name: "Pizza", price: 150 },
    { name: "Burger", price: 120 },
    { name: "Jain Meal", price: 160 },
  ];

  const handleConfirm = async () => {
    await bookMeal(bookingId, selectedMeal.name);
    onConfirm(selectedMeal);
  };

  return (
    <div className="meal-box">
      <h3>Select Meal</h3>

      {meals.map((meal) => (
        <div
          key={meal.name}
          className={`meal-card ${
            selectedMeal?.name === meal.name ? "selected" : ""
          }`}
          onClick={() => setSelectedMeal(meal)}
        >
          <span>🍽️ {meal.name}</span>
          <span>₹{meal.price}</span>
        </div>
      ))}

      <button
        className="next-btn"
        disabled={!selectedMeal}
        onClick={handleConfirm}
      >
        Confirm Meal
      </button>
    </div>
  );
}

import React, { useState } from "react";

function App() {
  // List of favorite foods
  const favoriteFoods = ["Pizza", "Burger", "Pasta", "Ice Cream"];

  // State to store the message
  const [message, setMessage] = useState("Select a food that you love!");

  // Function to handle button click
  const handleFoodClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Favorite Foods</h2>

      <ul>
        {favoriteFoods.map((food, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {food}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleFoodClick(food)}
            >
              Love it 
            </button>
          </li>
        ))}
      </ul>

      <p><strong>{message}</strong></p>
    </div>
  );
}

export default App;

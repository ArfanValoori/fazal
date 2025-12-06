import React from "react";
import "./Restaurentmenu.css";

const appetizers = [
  { name: "Fried Red Snapper Bites", price: "$18" },
  { name: "Corn Ribs", price: "$12" },
  { name: "Fire Cracker Salmon", price: "$26" },
  { name: "Lamb Chops", price: "$31" },
  { name: "Oxtail Pizza", price: "$24" },
  { name: "Fried Cauliflower", price: "$10" },
  { name: "Whole Wings", price: "$12" },
  { name: "Crab Cake", price: "$24" }
];

const salads = [
  { name: "House Salad", price: "$6" },
  { name: "Caesar Salad", price: "$9" }
];

const Restaurantmenu = () => {
  return (
    <div className="menu-container">
      <h2 className="section-title">APPETIZERS</h2>

      <ul className="menu-list">
        {appetizers.map((item, index) => (
          <li key={index}>
            <span>{item.name}</span>
            <span>{item.price}</span>
          </li>
        ))}
      </ul>

      <h2 className="section-title">SALADS</h2>

      <ul className="menu-list">
        {salads.map((item, index) => (
          <li key={index}>
            <span>{item.name}</span>
            <span>{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Restaurantmenu;

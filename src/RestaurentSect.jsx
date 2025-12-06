import React from "react";
import "./RestaurantSect.css";

const RestaurentSect = () => {
  return (
    <section className="banner">
      <h1>MENU</h1>
      <p>
        Classic takes a leap into modern dining. Enjoy our signature dishes
        crafted with fresh ingredients.
      </p>

      <div className="menu-tabs">
        <button>FOOD</button>
        <button>DRINKS</button>
        <button>BRUNCH</button>
      </div>
    </section>
  );
};

export default RestaurentSect;

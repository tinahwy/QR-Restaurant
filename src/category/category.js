// import { useState } from "react";
// import { menuItems } from "../menu/menuItems";
import "../styles.css";

function Category({ onCategoryChange }) {
  // const [selectedCategory, setSelectedCategory] = useState("All");
  // const filteredMenu = menuItems.filter((item) => {
  //   return selectedCategory === "All" || item.category === selectedCategory;
  // });
  return (
    <div className="sideBar">
      <button onClick={() => onCategoryChange("All")}>All</button>
      <br />
      <button onClick={() => onCategoryChange("Appetizer")}>Appetizer</button>
      <br />
      <button onClick={() => onCategoryChange("Main")}>Main Courses</button>
      <br />
      <button onClick={() => onCategoryChange("Dessert")}>Dessert</button>
      <br />
    </div>
  );
}

export default Category;
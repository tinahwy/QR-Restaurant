// import { useState } from "react";
import DishCard from "./dishCard";
import "../styles.css";

function Menu({ selectedCategory,searchTerm, addItemToCart, menuItems }) {

  //Test start
  // console.log("Menu received:", menuItems);
// console.log("Menu is Array:", Array.isArray(menuItems));
//Test end



  // const [selectedCategory, setSelectedCategory] = useState("All");
  var filteredMenu = menuItems.filter((item) => {
    return selectedCategory === "All" || item.category === selectedCategory;
  });
  searchTerm = searchTerm === null || searchTerm === undefined ? '' : searchTerm.toString().toLowerCase();
  filteredMenu = filteredMenu.filter((menu ) => {
      return searchTerm == ''
      || menu.name.toLowerCase().includes(searchTerm)
      || menu.description.toLowerCase().includes(searchTerm)
      | menu.category.toLowerCase().includes(searchTerm)
    });

  return (
    <>
      {/* <Trolley /> */}
      {/* <button onClick={() => setSelectedCategory("All")}> All </button>
      <button onClick={() => setSelectedCategory("Appetizer")}>
        {" "}
        Appetizer
      </button>
      <button onClick={() => setSelectedCategory("Main")}>
        {" "}
        Main Courses{" "}
      </button>
      <button onClick={() => setSelectedCategory("Dessert")}> Dessert </button> */}

      <div className="menu-list">
      {filteredMenu.map((item) => (
  <DishCard
    key={item.id}
    item={item}
    addItemToCart={addItemToCart}
  />
))}
      </div>

      {/* <thead>
        <tr>
          <th>ID</th>
          <th>Dategory</th>
          <th>Name</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {filteredMenu.map((p, index) => (
          <tr key={index}>
            <td>{p.id}</td>
            <td>{p.category}</td>
            <td>{p.name}</td>
            <td>{p.description}</td>
          </tr>
        ))}
      </tbody> */}
    </>
  );
}
export default Menu;
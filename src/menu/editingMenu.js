// CHRISTINA'S CODE!!! DO NOT DELETE!!!

import React, { useState } from "react";

function EditingMenu({ addMenuItem }) {

  // Store the values entered into the form
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Appetizer");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  // Runs when the form is submitted
  async function handleSubmit(event) {
    event.preventDefault(); // Prevents the page from refreshing

    // Create a new menu item using the form inputs
    const newItem = {
      name,
      category,
      description,
      price: Number(price),
      img
    };

    // Send the new item to App.js
    await addMenuItem(newItem);
  }

  return (
    <div className="menu-editor">
      <h2>Edit the menu</h2>
      <h3>Add New Menu Item</h3>

      <form onSubmit={handleSubmit}>

        {/* Dish name */}
        <label>Dish Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Category */}
        <label>Category:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Appetizer">Appetizer</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
        </select>

        {/* Description */}
        <label>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        {/* Price */}
        <label>Price (€):</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        {/* Image */}
        <label>Image Path:</label>
        <input
          type="text"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          placeholder="/img/01.png"
        />

        {/* Submit button */}
        <button type="submit">
          Add Menu Item
        </button>

      </form>
    </div>
  );
}

export default EditingMenu;

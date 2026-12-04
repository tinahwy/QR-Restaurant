import React, { useState, useEffect, useRef } from "react";
import "./styles.css";
import Header from "./header/header";
import Menu from "./menu/menu";
import Category from "./category/category";
import Trolley from "./trolley/trolley";
import CartPanel from "./trolley/cartPanel";
import OrdersPage from "./orders/ordersPageForStaff";
import EditingMenu from "./menu/editingMenu";
import placeOrder from "./orders/placeOrder";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

function App() {
  useEffect(() => {
    async function loadMenu() {
      try {
        const snapshot = await getDocs(collection(db, "menuItems"));
        const items = snapshot.docs.map((document) => document.data());
        items.sort((a, b) => a.id - b.id);
        setMenuItems(items);
      } catch (error) {
        console.error("Failed to load menu:", error);
      }
    }
    loadMenu();
  }, []);

  useEffect(() => {
    async function loadOrders() {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const savedOrders = snapshot.docs.map((document) => document.data());
        savedOrders.sort((a, b) => a.id - b.id);
        setOrders(savedOrders);
      } catch (error) {
        console.error("Failed to load orders:", error);
      }
    }
    loadOrders();
  }, []);
  
  const orderSubmitted = useRef(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [orders, setOrders] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [cart, setCart] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [showEditingMenu, setShowEditingMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState([]);

  async function addMenuItem(newItem) {
    // The earlier backend implementation was intentionally disabled.
  }

  function addItemToCart(item) {
    setCart([...cart, item]);
  }

  function removeItemFromCart(index) {
    setCart(cart.filter((item, i) => i !== index));
  }

  function submitOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setShowConfirmation(true);
  }


  async function confirmOrder() {
    if (orderSubmitted.current) return;
    orderSubmitted.current = true;
    try{
      const success = await placeOrder(cart);
      
      if (success) {
        window.location.href =`/OrderSuccess${window.location.search}`;
      }else{
        orderSubmitted.current = false;
      }
    }catch{
      orderSubmitted.current = false;
      console.error("Order submission failed:", error);
    }

  }

  return (
    <div className="App">
      <Header   
      searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} />

      {showOrders || showEditingMenu ? (
        <div className="staff-page">
          <h2>Staff Dashboard</h2>

          <div className="staff-navigation">
            <button
              onClick={() => {
                setShowOrders(true);
                setShowEditingMenu(false);
              }}
            >
              Orders
            </button>

            <button
              onClick={() => {
                setShowOrders(false);
                setShowEditingMenu(true);
              }}
            >
              Menu Management
            </button>
          </div>

          {showOrders ? (
            <OrdersPage orders={orders} />
          ) : (
            <EditingMenu addMenuItem={addMenuItem} />
          )}
        </div>
      ) : showConfirmation ? (
        <div className="order-confirmation">
          <h2>Order Confirmation</h2>

          {cart.map((item, index) => (
            <p key={index}>
              {item.name} - €{item.price.toFixed(2)}
            </p>
          ))}

          <button onClick={() => setShowConfirmation(false)}>Back</button>
          <button onClick={confirmOrder}>Order</button>
        </div>
      ) : (
        <>
          <Category
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="menu-layout">
            <main className="menu-content">
              <Menu
                selectedCategory={selectedCategory}
                searchTerm = {searchTerm}
                addItemToCart={addItemToCart}
                menuItems={menuItems}
              />
            </main>
          </div>

          <div className="trolley-layout">
            <CartPanel cart={cart} removeItemFromCart={removeItemFromCart} />
            <Trolley submitOrder={submitOrder} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
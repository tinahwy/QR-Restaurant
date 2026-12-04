import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

async function placeOrder(cart) {
    //get the table number
    const params = new URLSearchParams(window.location.search);
    const tableNumber = params.get("table");
    
    if (!tableNumber) {
        alert("Table number is missing!");
        return false;
    }
    
    //get the total price
    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    },0); 
    
    const newOrder = {
        tableNumber: tableNumber,
        items: cart,
        total: total,
        status: "Pending"
    };
    
    console.log("New order:", newOrder);
    try {
        const docRef = await addDoc(collection(db, "orders"), newOrder);
        console.log("Order saved successfully:", docRef.id);
        return true;
    } catch (error) {
        console.error("Failed to save order:", error);
        return false;
    }

}

export default placeOrder;
import { useState, useEffect } from "react";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

function KitchenPage(){
    const [orders, setOrders] = useState([]);

    useEffect(() => {
    const unsubscribe = onSnapshot(
        collection(db, "orders"),
        (snapshot) => {
        const realOrders = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        setOrders(realOrders);
        },
        (error) => {
        console.error("Failed to load kitchen orders:", error);
        }
    );

    return () => unsubscribe();
    }, []);

    async function startPreparing(orderId) {
    try {
        const orderRef = doc(db, "orders", orderId);

        await updateDoc(orderRef, {
        status: "Preparing"
        });

        console.log("Order status updated!");
    } catch (error) {
        console.error("Failed to update order:", error);
    }
    }

    async function completeOrder(orderId) {
    try {
        const orderRef = doc(db, "orders", orderId);

        await updateDoc(orderRef, {
        status: "Complete"
        });

        console.log("Order completed successfully!");
    } catch (error) {
        console.error("Failed to complete order:", error);
    }
    }

    const activeOrders = orders.filter(
        (order) => order.status !== "Complete"
    );

    const completedOrders = orders.filter(
        (order) => order.status === "Complete"
    );

    return (
    <>
        <h2>Active Orders ({activeOrders.length})</h2>
        {activeOrders.length === 0 && (<p>No active orders.</p>)}
        {activeOrders.map((order) => (
        <div key={order.id}>
            <h3>Table {order.tableNumber}</h3>
            <ul>
                {order.items
                .map((item, index) => (
                    <li key={index}>
                    {item.name} - €{item.price}
                    </li>
                ))}
            </ul>
            <p>Total: €{order.total}</p>
            <p>Status: {order.status}</p>

            { order.status === "Pending" && (
                <button onClick={() => startPreparing(order.id)}> 
                    Start Preparing
                </button>
            )}

            { order.status === "Preparing" && (
                <button onClick={() => completeOrder(order.id)}> 
                    Complete Order
                </button>
            )}
        </div>
        ))}

        <h2>Completed Orders ({completedOrders.length})</h2>
        {completedOrders.map((order) =>(
        <div>
        <h3>Table {order.tableNumber}</h3>
            <ul>
                {order.items
                .map((item, index) => (
                    <li key={index}>
                    {item.name} - €{item.price}
                    </li>
                ))}
            </ul>
            <p>Total: €{order.total}</p>
            <p>Status: {order.status}</p>
        </div>
        ))};
    </>
    )
}

export default KitchenPage;
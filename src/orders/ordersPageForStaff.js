function OrdersPage({ orders }) {
    return (
        <div className="orders-page">
            <h1>Customer Orders</h1>

            {/* checking if there are submitted orders. 
        * if there are no orders, say there are none. */}
            {orders.length === 0 ? (
                <p>No orders at the moment.</p>
            ) : (
                orders.map((order) => (
                    <div key={order.id}
                        className="order-card">
                        <h2>Order #{order.id}</h2>
                        <p>Table: {order.number}</p>
                        <h3>Ordered items:</h3>
                        {/* loops through placed orders to show them*/}
                        {order.items.map((item) => (
                            <div key={item.id}>
                                <p>
                                    {item.name} x {item.quantity}
                                </p>
                                <p>
                                    €{(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}
                        <h3>Total: €{order.total?.toFixed(2)}</h3>
                        <p>Status: {order.status}</p>
                    </div>
                ))
            )}
        </div>
    )
}
export default OrdersPage;
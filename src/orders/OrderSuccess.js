function OrderSuccess() {
  const params = new URLSearchParams(window.location.search);
  const tableNumber = params.get("table");

  return (
    <div className="order-success">
      <h2>Order Placed Successfully!</h2>
      <p>Your order has been sent to the kitchen.</p>

      <button
        onClick={() => {
          window.location.href = `/?table=${tableNumber}`;
        }}
      >
        Back to Menu
      </button>
    </div>
  );
}

export default OrderSuccess;
import { useState } from "react";

function cartPanel({ cart, setCart }) {
  // console.log(cart);
  const [isOpen, setIsOpen] = useState(false);

  // function addItemToCart(item) {
  //   setCart(previousCart => [...previousCart, item]);
  // }
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price;
  }, 0);

  return (
    <div className="cart-panel">


      <div className="cart-details">
        {/* <p>{cart.length} items added to cart</p> */}
        <p>Total Price: ${totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default cartPanel;
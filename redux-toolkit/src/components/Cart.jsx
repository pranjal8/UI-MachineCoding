import React from "react";
import { useSelector } from "react-redux";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      {" "}
      <h4>Cart</h4>
      {cart.length === 0 && <p>Your cart is empty</p>}
     
     
      {cart.length > 0 && (
        <h3 style={{ marginTop: "20px" }}>Total: ${total}</h3>
      )}
    </div>
  );
};

export default Cart;

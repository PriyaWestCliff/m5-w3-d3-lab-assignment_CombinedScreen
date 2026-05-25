import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Checkout(props) {
  const location = useLocation();
  const navigate = useNavigate();

  const name = location.state ? location.state.name : "";

  const cartItems = props.products.filter(product => product.quantity > 0);

  const totalQuantity = cartItems
    .map(product => product.quantity)
    .reduce((total, quantity) => total + quantity, 0);

  return (
    <div className="checkout-page">
      <h2>Check Out</h2>

      <div className="checkout-box">
        <div className="welcome-area">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
            className="welcome-icon"
          />

          <p className="welcome-message">
            Welcome Back {name}!
          </p>
        </div>

        <p>Time to check out?</p>

        <p>
          You have <strong>{totalQuantity}</strong> item(s) in your cart.
        </p>

        <div className="checkout-items">
          {cartItems.map(product => (
            <div className="checkout-product" key={product.id}>
              <img src={product.image} alt={product.desc} />

              <div>
                <p>{product.desc}</p>
                <p>
                  <strong>Quantity: {product.quantity}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="btn btn-success btn-sm mt-3"
          onClick={() => navigate("/")}
        >
          Continue Shop
        </button>
      </div>
    </div>
  );
}

export default Checkout;
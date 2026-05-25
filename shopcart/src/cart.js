import React from "react";
import { Link } from "react-router-dom";

function Cart(props) {
  const cartItems = props.products.filter(product => product.quantity > 0);
  const totalQuantity = cartItems
    .map(product => product.quantity)
    .reduce((total, quantity) => total + quantity, 0);

  return (
    <div className="cart-page">
      <h2>Your Cart Items</h2>

      {totalQuantity === 0 ? (
        <React.Fragment>
          <p>There are 0 items in your cart.</p>

          <Link to="/">
            <button className="btn btn-success btn-sm">
              Continue Shop
            </button>
          </Link>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <div className="cart-items">
            {cartItems.map(product => (
              <div className="cart-product" key={product.id}>
                <div>
                  <img src={product.image} alt={product.desc} />
                  <p>{product.desc}</p>
                </div>

                <p>
                  <strong>Quantity: {product.quantity}</strong>
                </p>
              </div>
            ))}
          </div>

          <Link to="/signin">
            <button className="btn btn-primary btn-sm checkout-button">
              Check Out
            </button>
          </Link>
        </React.Fragment>
      )}
    </div>
  );
}

export default Cart;
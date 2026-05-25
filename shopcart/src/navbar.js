import React from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";

function Navbar(props) {
  return (
    <div className="navbar">
      <Link to="/" className="logo-link">
        <h1>
          Shop 2 <span className="logo-circle">R</span>eact
        </h1>
      </Link>

      <Link to="/cart" className="cart-link">
        <FontAwesomeIcon icon={faShoppingCart} />
        <span>{props.totalQuantity} items</span>
      </Link>
    </div>
  );
}

export default Navbar;
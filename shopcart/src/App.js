import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import productsData from "./products";
import Navbar from "./navbar";
import DisplayProducts from "./displayProducts";
import Cart from "./cart";
import SignIn from "./signin";
import Checkout from "./checkout";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      products: productsData,
      sortPrice: "Normal"
    };
  }

  addQuantity = id => {
    const products = this.state.products.map(product => {
      if (product.id === id) {
        return {
          ...product,
          quantity: product.quantity + 1
        };
      }

      return product;
    });

    this.setState({ products });
  };

  subtractQuantity = id => {
    const products = this.state.products.map(product => {
      if (product.id === id && product.quantity > 0) {
        return {
          ...product,
          quantity: product.quantity - 1
        };
      }

      return product;
    });

    this.setState({ products });
  };

  handleSortPrice = event => {
    this.setState({
      sortPrice: event.target.value
    });
  };

  getSortedProducts = () => {
    const products = [...this.state.products];

    if (this.state.sortPrice === "Lowest") {
      products.sort((a, b) => a.price - b.price);
    } else if (this.state.sortPrice === "Highest") {
      products.sort((a, b) => b.price - a.price);
    } else {
      products.sort((a, b) => a.id - b.id);
    }

    return products;
  };

  render() {
    const totalQuantity = this.state.products
      .map(product => product.quantity)
      .reduce((total, quantity) => total + quantity, 0);

    return (
      <Router>
        <div className="App">
          <div className="app-container">
            <Navbar totalQuantity={totalQuantity} />

            <Routes>
              <Route
                path="/"
                element={
                  <DisplayProducts
                    products={this.getSortedProducts()}
                    addQuantity={this.addQuantity}
                    subtractQuantity={this.subtractQuantity}
                    sortPrice={this.state.sortPrice}
                    handleSortPrice={this.handleSortPrice}
                  />
                }
              />

              <Route
                path="/cart"
                element={<Cart products={this.state.products} />}
              />

              <Route path="/signin" element={<SignIn />} />

              <Route
                path="/checkout"
                element={<Checkout products={this.state.products} />}
              />
            </Routes>
          </div>
        </div>
      </Router>
    );
  }
}

export default App;
import React, { useState } from "react";
import { Modal } from "react-bootstrap";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusCircle, faMinusCircle } from "@fortawesome/free-solid-svg-icons";

function DisplayProducts(props) {
  const [show, setShow] = useState(false);
  const [showImage, setShowImage] = useState({});

  const handleClose = () => setShow(false);

  const handleShow = product => {
    setShow(true);
    setShowImage(product);
  };

  return (
    <div>
      <div className="sort-area">
        <label>Sort Price By:&nbsp;</label>

        <select value={props.sortPrice} onChange={props.handleSortPrice}>
          <option value="Normal">Normal</option>
          <option value="Lowest">Lowest</option>
          <option value="Highest">Highest</option>
        </select>
      </div>

      {props.products.map(product => (
        <div className="product" key={product.id}>
          <h3>
            {product.desc}
            <span className="product-price"> ${product.price}</span>
          </h3>

          <div className="product-info">
            <img
              src={product.image}
              alt={product.desc}
              onClick={() => handleShow(product)}
            />

            <button
              className="btn btn-secondary btn-sm quantity-button"
              onClick={() => props.addQuantity(product.id)}
            >
              <FontAwesomeIcon icon={faPlusCircle} />
            </button>

            <button
              className="btn btn-secondary btn-sm quantity-button"
              onClick={() => props.subtractQuantity(product.id)}
            >
              <FontAwesomeIcon icon={faMinusCircle} />
            </button>

            <div className="quantity-area">
              <span>Quantity</span>

              <div className="quantity-box">
                {product.quantity}
              </div>
            </div>
          </div>
        </div>
      ))}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header>
          <Modal.Title>{showImage.desc}</Modal.Title>

          <button
            className="custom-close-button"
            onClick={handleClose}
          >
            ×
          </button>
        </Modal.Header>

        <Modal.Body>
          <img
            src={showImage.image}
            alt={showImage.desc}
            className="modal-img"
          />

          <p>
            <span className="text-dark">Ratings:</span>{" "}
            {showImage.ratings}/5
          </p>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default DisplayProducts;
import React from "react";
import ProductData from "../utils/data.json";
import { useDispatch } from "react-redux";
import {addItem } from '../redux/cartSlice'

const Product = () => {
  const dispatch = useDispatch();
  const handleAdd = (product) => {
    dispatch(addItem(product))
  };

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {ProductData.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              width: "180px",
            }}
          >
            {" "}
            <img src={item.image} alt={item.productName} width="100%" />
            <h4> {item.productName} </h4>
            <p> ${item.price} </p>
            <button onClick={(e) => handleAdd(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;

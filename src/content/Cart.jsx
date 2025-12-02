import React from 'react'
import './Css/Cart.css';    // import CSS file
import { useState } from "react";


const Cart = ({ product ,isCart}) => {

  return (
    <>
      {/* <button onClick={() => setOpen(true)} className="open-btn">
        Open Drawer
      </button> */}

      {/* Overlay */}
      <div
        className={`drawer-overlay ${open ? "show" : ""}`}
        onClick={() => isCart(prev => !prev)}
      ></div>

      {/* Drawer */}
      <div className={`drawer ${open ? "open" : ""}`}>
        
        <div className="drawer-header">
          <h2>Shopping Cart</h2>
          <button onClick={() => isCart(prev => !prev)} className="close-btn text-black">X</button>
        </div>

        <div className="drawer-body">
          {product.map((item, index) => (
            <Cartbox key={index} product={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Cart;



export function Cartbox({ product }){
  return (
    <div className="cart-item">
      <img src={product.image} height={"100px"} alt="product" />
      <div>
        <h4>Product Name: {product.title}</h4>
        <p>$ {product.price}</p>
      </div>
    </div>
  );
}

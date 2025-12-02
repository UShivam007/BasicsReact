import React, { useContext } from "react";
import './Css/Navbar.css';
import Toggler from "./Toggler";
import { Link } from "react-router";
import { useSelector } from "react-redux";

const Navbar = () =>{

const products = useSelector((state)=> state.cart.value);
  return (
  <>
  <nav className="navbar">
  <div className="logo">
    <span className="logo-icon">S</span> Shivam
  </div>

  <ul className="nav-menu">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About Us</Link></li>
    <li><Link to="/service">Services</Link></li>
    <li><Link to="/product">Product</Link></li>
    <li><Link to="/contact">Contact</Link></li>
    <li><Link to="#">Cart :[{products.length}]</Link></li>
    <li><Link to="/login">Login</Link></li>
    <li><Link to="/register">Register</Link></li>
  </ul>

  <div className="search-box">
    <input type="text" placeholder="🔍 Search here..." />
    <Toggler />
  </div>
</nav>
</>
  );
}

export default Navbar;

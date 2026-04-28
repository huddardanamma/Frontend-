import React from 'react';
import './navbar.css'
const Navbar = () => {
  return (
    <div className="navbar">
        <h1 className="logo">ShopEasy</h1>
        <ul className="nav-links">
            <li>home</li>
            <li>products</li>
            <li>cart</li>
            <li>contact</li>
        </ul>
       
      
    </div>
  );
}

export default Navbar;

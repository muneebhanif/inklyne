import React from 'react';
import { Link } from 'react-router-dom';

const NavItems = () => {
  return (
    <ul className="nav-items">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/how-it-works">How it Works</Link></li>
      <li><Link to="/pricing">Pricing</Link></li>
      <li><Link to="/blog">Blog</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/contact">Contact</Link></li>
    </ul>
  );
};

export default NavItems;
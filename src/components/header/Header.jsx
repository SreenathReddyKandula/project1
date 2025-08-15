// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../assets/logo black.png';

function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <img src={logo} alt="School Logo" className="logo" />
            </div>

            <div className="header-center">
                <h2>Sai Baba High School</h2>
            </div>

            <nav className="header-right">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/blogs">Blogs</Link>
                <Link to="/contact">Contact us</Link>
            </nav>
        </header>
    );
}

export default Header;

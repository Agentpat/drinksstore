import { useState } from "react";
import { Link } from "react-router-dom";
import {
    HiOutlineShoppingBag,
    HiOutlineMenuAlt3,
    HiOutlineX,
} from "react-icons/hi";

import "./Navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <div className="store-bar">
                <div className="store-bar-inner">
                    <span>DELIVERY ACROSS LAGOS</span>
                    <span className="store-bar-dot">•</span>
                    <span>ORDER BEFORE 8PM</span>
                    <span className="store-bar-dot">•</span>
                    <span>18+ ONLY</span>
                </div>
            </div>

            <header className="navbar">
                <div className="navbar-inner">
                    <Link to="/" className="navbar-logo" onClick={closeMenu}>
                        <span className="logo-main">JAPATA</span>
                        <span className="logo-sub">& CO.</span>
                    </Link>

                    <nav className={`navbar-links ${menuOpen ? "is-open" : ""}`}>
                        <Link to="/" onClick={closeMenu}>
                            Home
                        </Link>

                        <Link to="/shop" onClick={closeMenu}>
                            Shop
                        </Link>

                        <Link to="/shop?category=gin" onClick={closeMenu}>
                            Gin
                        </Link>

                        <Link to="/shop?category=bitters" onClick={closeMenu}>
                            Bitters
                        </Link>

                        <Link to="/shop?category=beer-stout" onClick={closeMenu}>
                            Beer
                        </Link>

                        <Link to="/about" onClick={closeMenu}>
                            Our Story
                        </Link>
                    </nav>

                    <div className="navbar-actions">
                        <Link to="/cart" className="cart-button">
                            <HiOutlineShoppingBag />
                            <span>Cart</span>
                            <span className="cart-count">0</span>
                        </Link>

                        <button
                            type="button"
                            className="menu-button"
                            onClick={() => setMenuOpen((current) => !current)}
                            aria-label="Toggle navigation"
                        >
                            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
                        </button>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navbar;
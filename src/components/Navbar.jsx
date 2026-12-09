import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="logo" onClick={closeMenu}>
          Brick &amp; Basil
        </NavLink>

        <button
          className={open ? "menu-toggle open" : "menu-toggle"}
          onClick={() => setOpen(!open)}
          aria-label="Open navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={open ? "links open" : "links"}>
          <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <NavLink to="/cart" className="cart-link" onClick={closeMenu}>
            Cart ({count})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
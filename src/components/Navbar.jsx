import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">Brick &amp; Basil</NavLink>

      {/* Three lines drawn with CSS, only shown on phones */}
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Open navigation">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={open ? "links open" : "links"}>
        <NavLink to="/menu" onClick={() => setOpen(false)}>Menu</NavLink>
        <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;